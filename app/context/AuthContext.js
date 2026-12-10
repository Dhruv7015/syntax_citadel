"use client";
import { createContext, useContext, useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";

const AuthContext = createContext(null);
const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:5000";

export function AuthProvider({ children }) {
  // Initialize states to null for clean SSR hydration match between server and client
  const [user, setUser] = useState(null);
  const [progress, setProgress] = useState(null);
  const [activeDates, setActiveDates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [previewUnlockAll, setPreviewUnlockAll] = useState(false);
  const router = useRouter();

  // Helper to persist user state both in React state and in localStorage
  const saveUserSession = useCallback((userData) => {
    if (!userData) {
      setUser(null);
      if (typeof window !== "undefined") {
        localStorage.removeItem("user");
      }
      return;
    }
    const profile = {
      id: userData.id,
      email: userData.email,
      username: userData.username || (userData.email ? userData.email.split("@")[0] : "Player"),
      points: userData.points ?? 0,
      lives: userData.lives ?? 5,
      streak: userData.streak ?? 0,
    };
    setUser(profile);
    if (typeof window !== "undefined") {
      localStorage.setItem("user", JSON.stringify(profile));
    }
  }, []);

  // Helper to persist game progress both in React state and in localStorage
  const saveProgressData = useCallback((progData) => {
    setProgress(progData);
    if (typeof window !== "undefined" && progData) {
      localStorage.setItem("progress", JSON.stringify(progData));
    }
  }, []);

  async function fetchProgress(token) {
    if (!token) return null;
    try {
      const res = await fetch(`${API_URL}/api/progress`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        const data = await res.json();
        saveProgressData(data);
        return data;
      }
    } catch (err) {
      console.warn("fetchProgress error (using local saved progress):", err.message);
    }
    return null;
  }

  async function fetchActivity(token, year, month) {
    if (!token) return;
    try {
      const now = new Date();
      const y = year ?? now.getFullYear();
      const m = month ?? now.getMonth() + 1;
      const res = await fetch(`${API_URL}/api/activity?year=${y}&month=${m}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        const data = await res.json();
        setActiveDates(data.activeDates || []);
      }
    } catch (err) {
      console.warn("fetchActivity error:", err.message);
    }
  }

  // Hydrate cached session on client mount, then sync with backend
  useEffect(() => {
    // 1. Restore cached user and progress immediately on client mount
    if (typeof window !== "undefined") {
      try {
        const savedUser = localStorage.getItem("user");
        if (savedUser) {
          setUser(JSON.parse(savedUser));
        }
        const savedProgress = localStorage.getItem("progress");
        if (savedProgress) {
          setProgress(JSON.parse(savedProgress));
        }
        const savedPreview = localStorage.getItem("syntax_citadel_preview_unlock");
        // Default to true for easy design preview unless explicitly turned off
        setPreviewUnlockAll(savedPreview !== "false");
      } catch (e) {
        console.warn("Could not parse cached local storage data:", e);
      }
    }

    const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;
    if (!token) {
      setLoading(false);
      return;
    }

    async function syncSession() {
      try {
        const res = await fetch(`${API_URL}/api/me`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (res.status === 401) {
          // Token is genuinely invalid or expired on server
          logout();
          return;
        }

        if (res.ok) {
          const data = await res.json();
          saveUserSession(data);
          await fetchProgress(token);
          await fetchActivity(token);
        }
      } catch (err) {
        // Network blip or server starting up: DO NOT log the player out!
        console.warn("Could not reach backend to sync profile, retaining offline saved profile:", err.message);
      } finally {
        setLoading(false);
      }
    }

    syncSession();
  }, [saveUserSession]);

  async function signup(email, password) {
    const res = await fetch(`${API_URL}/api/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    if (!res.ok) throw new Error((await res.json()).error);
    const data = await res.json();
    if (typeof window !== "undefined") {
      localStorage.setItem("token", data.token);
    }
    saveUserSession(data);
    await fetchProgress(data.token);
    await fetchActivity(data.token);
    router.push("/mainmenu");
  }

  async function login(email, password) {
    const res = await fetch(`${API_URL}/api/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    if (!res.ok) throw new Error((await res.json()).error);
    const data = await res.json();
    if (typeof window !== "undefined") {
      localStorage.setItem("token", data.token);
    }
    saveUserSession(data);
    await fetchProgress(data.token);
    await fetchActivity(data.token);
    router.push("/mainmenu");
  }

  function logout() {
    if (typeof window !== "undefined") {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      localStorage.removeItem("progress");
    }
    setUser(null);
    setProgress(null);
    setActiveDates([]);
    router.push("/login");
  }

  async function markSolved(world, level, questionId, points) {
    const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;
    if (!token) return;
    try {
      await fetch(`${API_URL}/api/progress/solve`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({ world, level, questionId, points: points || 100 }),
      });
      await fetchProgress(token);
    } catch (err) {
      console.warn("markSolved error:", err.message);
    }
  }

  async function loseLife() {
    const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;
    if (!token) return;
    try {
      const res = await fetch(`${API_URL}/api/lives/lose`, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        const data = await res.json();
        setProgress((prev) => {
          const next = prev ? {
            ...prev,
            lives: data.lives,
            next_life_seconds: data.next_life_seconds,
            next_life_minutes: data.next_life_minutes,
          } : prev;
          if (typeof window !== "undefined" && next) {
            localStorage.setItem("progress", JSON.stringify(next));
          }
          return next;
        });
      }
    } catch (err) {
      console.warn("loseLife error:", err.message);
    }
  }

  async function submitAnswer({ world, level, questionId, code, passed, results, points }) {
    const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;
    if (!token) return { success: false, error: "Not logged in" };

    try {
      const res = await fetch(`${API_URL}/api/submit`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ world, level, questionId, code, passed, results, points: points || 100 }),
      });

      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.error || "Submission request failed");
      }

      const data = await res.json();
      setProgress((prev) => {
        const next = prev ? {
          ...prev,
          lives: data.lives ?? prev.lives,
          points: data.points ?? prev.points,
          streak: data.streak ?? prev.streak,
          next_life_seconds: data.next_life_seconds,
          next_life_minutes: data.next_life_minutes,
          solved: passed && !prev.solved?.some((p) => p.world === world && Number(p.level) === Number(level) && p.questionId === questionId)
            ? [...(prev.solved || []), { world, level: Number(level), questionId }]
            : (prev.solved || []),
        } : prev;
        if (typeof window !== "undefined" && next) {
          localStorage.setItem("progress", JSON.stringify(next));
        }
        return next;
      });

      setUser((prev) => {
        if (!prev) return prev;
        const updated = {
          ...prev,
          lives: data.lives ?? prev.lives,
          points: data.points ?? prev.points,
          streak: data.streak ?? prev.streak,
        };
        if (typeof window !== "undefined") {
          localStorage.setItem("user", JSON.stringify(updated));
        }
        return updated;
      });

      return data;
    } catch (err) {
      console.warn("Backend submit error, using fallback:", err.message);
      if (passed) {
        await markSolved(world, level, questionId, points);
      } else {
        await loseLife();
      }
      return { success: false, error: err.message };
    }
  }

  async function fetchSubmissions(world, level, questionId) {
    const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;
    if (!token || !world || !questionId) return [];
    try {
      const res = await fetch(
        `${API_URL}/api/submissions/${encodeURIComponent(world)}/${encodeURIComponent(level || 1)}/${encodeURIComponent(questionId)}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      if (res.ok) {
        const data = await res.json();
        return data.submissions || [];
      }
    } catch (err) {
      console.warn("fetchSubmissions error:", err.message);
    }
    return [];
  }

  const togglePreviewUnlockAll = useCallback(() => {
    setPreviewUnlockAll((prev) => {
      const next = !prev;
      if (typeof window !== "undefined") {
        localStorage.setItem("syntax_citadel_preview_unlock", String(next));
      }
      return next;
    });
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        progress,
        activeDates,
        loading,
        previewUnlockAll,
        togglePreviewUnlockAll,
        signup,
        login,
        logout,
        markSolved,
        loseLife,
        submitAnswer,
        fetchProgress,
        fetchActivity,
        fetchSubmissions,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
