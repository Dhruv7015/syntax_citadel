from flask import Flask, request, jsonify
from flask_cors import CORS
from flask_jwt_extended import (
    JWTManager, create_access_token, jwt_required, get_jwt_identity
)
from model import db, User, Progress, Activity, Submission
from dotenv import load_dotenv
from datetime import datetime, timezone, timedelta, date
from sqlalchemy.exc import IntegrityError
import os
import json

load_dotenv()

app = Flask(__name__)
app.config["SQLALCHEMY_DATABASE_URI"] = os.environ.get("DATABASE_URL", "sqlite:///app.db")
app.config["JWT_SECRET_KEY"] = os.environ.get("JWT_SECRET_KEY", "dev-secret-change-this")
app.config["JWT_ACCESS_TOKEN_EXPIRES"] = timedelta(days=365)

db.init_app(app)
jwt = JWTManager(app)
allowed_origins = [
    os.environ.get("FRONTEND_URL", "http://localhost:3000"),
    "http://localhost:3000",
    "http://127.0.0.1:3000",
    "http://localhost:3001",
    "http://127.0.0.1:3001",
]
CORS(app, origins=list(dict.fromkeys(allowed_origins)), supports_credentials=True)

with app.app_context():
    db.create_all()

MAX_LIVES = 5

# Progressive heart renewal schedule in minutes based on current lives:
# - 4 lives (lost 1st heart): 5 minutes
# - 3 lives (lost 2nd heart): 15 minutes (10 minutes more than the 1st)
# - 2 lives (lost 3rd heart): 20 minutes
# - 1 life  (lost 4th heart): 30 minutes
# - 0 lives (lost 5th heart / all): 35 minutes
REGEN_MINUTES_BY_LIVES = {
    0: 35,
    1: 30,
    2: 20,
    3: 15,
    4: 5,
}

def get_regen_seconds_for_life(current_lives):
    return REGEN_MINUTES_BY_LIVES.get(current_lives, 5) * 60

def regenerate_lives(user):
    now = datetime.now(timezone.utc)
    if user.lives >= MAX_LIVES:
        user.last_life_regen_at = now
        return

    last = user.last_life_regen_at
    if last is None:
        last = now
        user.last_life_regen_at = now
        return

    if last.tzinfo is None:
        last = last.replace(tzinfo=timezone.utc)

    # Step-by-step renewal: each heart consumes its specific time duration
    while user.lives < MAX_LIVES:
        needed_seconds = get_regen_seconds_for_life(user.lives)
        elapsed_seconds = (now - last).total_seconds()

        if elapsed_seconds >= needed_seconds:
            user.lives += 1
            last = last + timedelta(seconds=needed_seconds)
            user.last_life_regen_at = last
        else:
            break

    if user.lives >= MAX_LIVES:
        user.last_life_regen_at = now

def get_seconds_until_next_life(user):
    if user.lives >= MAX_LIVES:
        return 0
    now = datetime.now(timezone.utc)
    last = user.last_life_regen_at or now
    if last.tzinfo is None:
        last = last.replace(tzinfo=timezone.utc)

    needed_seconds = get_regen_seconds_for_life(user.lives)
    elapsed_seconds = max(0, (now - last).total_seconds())
    return max(0, int(needed_seconds - elapsed_seconds))

def update_streak_on_login(user):
    """Calendar-day based, like LeetCode: one login per day counts, missing a full day resets to 0."""
    today = date.today()

    if user.last_login_date == today:
        return  # already logged in today, no change

    if user.last_login_date == today - timedelta(days=1):
        user.streak += 1
    else:
        user.streak = 1  # first login, or a day (or more) was missed

    user.last_login_date = today

    exists = Activity.query.filter_by(user_id=user.id, activity_date=today).first()
    if not exists:
        db.session.add(Activity(user_id=user.id, activity_date=today))
        try:
            db.session.flush()
        except IntegrityError:
            db.session.rollback()

@app.post("/api/register")
def register():
    data = request.get_json()
    email = data.get("email", "").strip().lower()
    password = data.get("password", "")

    if not email or not password:
        return jsonify({"error": "Email and password required"}), 400
    if len(password) < 8:
        return jsonify({"error": "Password must be at least 8 characters"}), 400
    if User.query.filter_by(email=email).first():
        return jsonify({"error": "Email already registered"}), 409

    user = User(email=email)
    user.set_password(password)
    db.session.add(user)
    db.session.commit()

    update_streak_on_login(user)
    db.session.commit()

    username = user.email.split('@')[0] if user.email else "Player"
    token = create_access_token(identity=str(user.id), expires_delta=timedelta(days=365))
    return jsonify({
        "token": token,
        "email": user.email,
        "id": user.id,
        "username": username,
        "points": user.points,
        "lives": user.lives,
        "streak": user.streak
    }), 201

@app.post("/api/login")
def login():
    data = request.get_json()
    email = data.get("email", "").strip().lower()
    password = data.get("password", "")

    user = User.query.filter_by(email=email).first()
    if not user or not user.check_password(password):
        return jsonify({"error": "Invalid email or password"}), 401

    update_streak_on_login(user)
    db.session.commit()

    username = user.email.split('@')[0] if user.email else "Player"
    token = create_access_token(identity=str(user.id), expires_delta=timedelta(days=365))
    return jsonify({
        "token": token,
        "email": user.email,
        "id": user.id,
        "username": username,
        "points": user.points,
        "lives": user.lives,
        "streak": user.streak
    })

@app.get("/api/me")
@jwt_required()
def me():
    user = User.query.get(get_jwt_identity())
    if not user:
        return jsonify({"error": "User not found"}), 404
    username = user.email.split('@')[0] if user.email else "Player"
    return jsonify({
        "id": user.id,
        "email": user.email,
        "username": username,
        "points": user.points,
        "lives": user.lives,
        "streak": user.streak
    })

@app.get("/api/progress")
@jwt_required()
def get_progress():
    user = User.query.get(get_jwt_identity())
    if not user:
        return jsonify({"error": "User not found"}), 404

    regenerate_lives(user)
    db.session.commit()

    solved = Progress.query.filter_by(user_id=user.id, solved=True).all()
    return jsonify({
        "lives": user.lives,
        "streak": user.streak,
        "points": user.points,
        "next_life_seconds": get_seconds_until_next_life(user),
        "next_life_minutes": REGEN_MINUTES_BY_LIVES.get(user.lives, 5),
        "solved": [
            {"world": p.world, "level": p.level, "questionId": p.question_id}
            for p in solved
        ],
    })

@app.get("/api/activity")
@jwt_required()
def get_activity():
    user_id = get_jwt_identity()
    year = request.args.get("year", type=int) or date.today().year
    month = request.args.get("month", type=int) or date.today().month

    rows = Activity.query.filter_by(user_id=user_id).all()
    dates = [
        r.activity_date.isoformat()
        for r in rows
        if r.activity_date.year == year and r.activity_date.month == month
    ]
    return jsonify({"year": year, "month": month, "activeDates": dates})

@app.post("/api/progress/solve")
@jwt_required()
def mark_solved():
    user_id = get_jwt_identity()
    data = request.get_json() or {}
    world = data.get("world")
    try:
        level = int(data.get("level", 1))
    except (ValueError, TypeError):
        level = 1
    question_id = data.get("questionId")
    try:
        points_to_add = int(data.get("points") or data.get("xp") or 100)
    except (ValueError, TypeError):
        points_to_add = 100

    if not all([world, level, question_id]):
        return jsonify({"error": "world, level, and questionId required"}), 400

    existing = Progress.query.filter_by(
        user_id=user_id, world=world, level=level, question_id=question_id
    ).first()

    points_awarded = 0
    user = User.query.get(user_id)
    if not existing:
        db.session.add(Progress(
            user_id=user_id, world=world, level=level,
            question_id=question_id, solved=True
        ))
        if user:
            user.points += points_to_add
            points_awarded = points_to_add
            db.session.commit()
    elif not existing.solved:
        existing.solved = True
        if user:
            user.points += points_to_add
            points_awarded = points_to_add
            db.session.commit()

    return jsonify({
        "success": True,
        "points": user.points if user else 0,
        "pointsAwarded": points_awarded
    })

@app.post("/api/lives/lose")
@jwt_required()
def lose_life():
    user = User.query.get(get_jwt_identity())
    if not user:
        return jsonify({"error": "User not found"}), 404

    regenerate_lives(user)

    if user.lives > 0:
        user.lives -= 1
        user.last_life_regen_at = datetime.now(timezone.utc)

    db.session.commit()
    return jsonify({
        "lives": user.lives,
        "next_life_seconds": get_seconds_until_next_life(user),
        "next_life_minutes": REGEN_MINUTES_BY_LIVES.get(user.lives, 5)
    })

@app.post("/api/submit")
@jwt_required()
def submit_answer():
    user_id = get_jwt_identity()
    user = User.query.get(user_id)
    if not user:
        return jsonify({"error": "User not found"}), 404

    data = request.get_json() or {}
    world = str(data.get("world", "")).strip()
    try:
        level = int(data.get("level", 1))
    except (ValueError, TypeError):
        level = 1
    question_id = str(data.get("questionId", "")).strip()
    code = data.get("code")
    passed = bool(data.get("passed", False))
    try:
        points_to_add = int(data.get("points") or data.get("xp") or 100)
    except (ValueError, TypeError):
        points_to_add = 100

    if not world or not question_id:
        return jsonify({"error": "world and questionId are required"}), 400

    # Record submission history
    code_str = json.dumps(code) if isinstance(code, (dict, list)) else str(code or "")
    submission = Submission(
        user_id=user.id,
        world=world,
        level=level,
        question_id=question_id,
        code=code_str,
        passed=passed
    )
    db.session.add(submission)

    regenerate_lives(user)

    points_awarded = 0
    if passed:
        # Mark as solved in Progress table
        existing = Progress.query.filter_by(
            user_id=user.id, world=world, level=level, question_id=question_id
        ).first()

        if not existing:
            db.session.add(Progress(
                user_id=user.id, world=world, level=level,
                question_id=question_id, solved=True
            ))
            user.points += points_to_add
            points_awarded = points_to_add
        elif not existing.solved:
            existing.solved = True
            user.points += points_to_add
            points_awarded = points_to_add

        # Update streak on successful activity
        update_streak_on_login(user)
    else:
        # Deduct life on failed submission and restart renewal timer for this life
        if user.lives > 0:
            user.lives -= 1
            user.last_life_regen_at = datetime.now(timezone.utc)

    db.session.commit()

    next_sec = get_seconds_until_next_life(user)
    next_min = REGEN_MINUTES_BY_LIVES.get(user.lives, 5)

    if passed:
        msg = f"Challenge solved! +{points_awarded} Points Awarded!" if points_awarded > 0 else "Challenge solved! (Already completed)"
    else:
        msg = f"Incorrect answer! Life lost. Next heart renews in {next_min} min."

    return jsonify({
        "success": True,
        "passed": passed,
        "lives": user.lives,
        "points": user.points,
        "pointsAwarded": points_awarded,
        "streak": user.streak,
        "next_life_seconds": next_sec,
        "next_life_minutes": next_min,
        "message": msg
    })

@app.get("/api/submissions/<world>/<level>/<question_id>")
@jwt_required()
def get_submissions(world, level, question_id):
    user_id = get_jwt_identity()
    try:
        lvl = int(level)
    except (ValueError, TypeError):
        lvl = 1

    subs = Submission.query.filter_by(
        user_id=user_id, world=world, level=lvl, question_id=question_id
    ).order_by(Submission.submitted_at.desc()).limit(10).all()

    return jsonify({"submissions": [s.to_dict() for s in subs]})

if __name__ == "__main__":
    app.run(debug=True, port=5000)