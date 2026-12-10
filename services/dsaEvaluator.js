import vm from 'node:vm';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const JUDGE0_API_URL = 'https://judge0-ce.p.rapidapi.com/submissions';
const MAX_LOG_LINES = 50;

/**
 * Deep equality helper for comparing actual vs expected outputs.
 */
function deepEqual(a, b) {
  if (a === b) return true;
  if (typeof a !== typeof b) return false;
  if (typeof a === 'number' && typeof b === 'number') {
    return isNaN(a) && isNaN(b) ? true : Math.abs(a - b) < 1e-9;
  }
  if (typeof a !== 'object' || a === null || b === null) return false;

  if (Array.isArray(a) && Array.isArray(b)) {
    if (a.length !== b.length) return false;
    for (let i = 0; i < a.length; i++) {
      if (!deepEqual(a[i], b[i])) return false;
    }
    return true;
  }

  const keysA = Object.keys(a);
  const keysB = Object.keys(b);
  if (keysA.length !== keysB.length) return false;
  for (const k of keysA) {
    if (!Object.prototype.hasOwnProperty.call(b, k)) return false;
    if (!deepEqual(a[k], b[k])) return false;
  }
  return true;
}

function formatLogArg(val) {
  if (typeof val === 'string') return val;
  if (val === undefined) return 'undefined';
  try {
    return JSON.stringify(val);
  } catch {
    return String(val);
  }
}

function extractFunctionName(code, langId = 63) {
  if (!code) return null;
  const id = Number(langId);

  if (id === 71) {
    const pyMatch = code.match(/def\s+([a-zA-Z_][a-zA-Z0-9_]*)\s*\(/);
    return pyMatch?.[1] || null;
  }

  if (id === 54 || id === 62) {
    const clean = code.replace(/\/\/.*$/gm, '').replace(/\/\*[\s\S]*?\*\//g, '');
    const fnRegex = /(?:public|private|protected|static|\s)+\s*[a-zA-Z0-9_<>\[\]&*]+\s+([a-zA-Z_][a-zA-Z0-9_]*)\s*\([^;]*\)\s*\{/g;
    let m;
    while ((m = fnRegex.exec(clean)) !== null) {
      const name = m[1];
      if (!['main', 'if', 'for', 'while', 'switch', 'catch'].includes(name)) {
        return name;
      }
    }
    return null;
  }

  const declMatch = code.match(/function\s+([a-zA-Z0-9_$]+)\s*\(/);
  if (declMatch?.[1]) return declMatch[1];

  const exprMatch = code.match(
    /(?:const|let|var)\s+([a-zA-Z0-9_$]+)\s*=\s*(?:async\s*)?(?:function|\([^)]*\)\s*=>|[a-zA-Z0-9_$]+\s*=>)/
  );
  return exprMatch?.[1] || null;
}

function normalizeArgs(input) {
  if (input === undefined || input === null) return [];
  if (Array.isArray(input)) return [input];
  if (typeof input === 'object') {
    return Object.values(input);
  }
  return [input];
}

function enrichCaseMetadata(testCases) {
  let exampleIdx = 0;
  let hiddenIdx = 0;

  return testCases.map((tc, i) => {
    const isExample =
      tc.isExample !== undefined
        ? Boolean(tc.isExample)
        : tc.output !== undefined && tc.expected === undefined;

    if (isExample) exampleIdx++;
    else hiddenIdx++;

    return {
      tc,
      index: i + 1,
      isExample,
      isHidden: !isExample,
      caseLabel: isExample ? `Example #${exampleIdx}` : `Hidden Test #${hiddenIdx}`
    };
  });
}

function resolveExecutable(candidates) {
  for (const cmd of candidates) {
    if (cmd.includes('\\') || cmd.includes('/')) {
      if (fs.existsSync(cmd)) return cmd;
    } else {
      try {
        execFileSync(cmd, ['--version'], { stdio: 'ignore', timeout: 1500 });
        return cmd;
      } catch {
        // try next
      }
    }
  }
  return null;
}

/**
 * Evaluates JavaScript DSA solutions locally inside a Node.js VM sandbox, capturing console output.
 */
function evaluateJavaScriptLocally({ sourceCode, testCases, functionName }) {
  const fnName = functionName || extractFunctionName(sourceCode, 63);
  const metaCases = enrichCaseMetadata(testCases);
  const results = [];

  for (const { tc, index, isHidden, caseLabel } of metaCases) {
    const expected = tc.expected !== undefined ? tc.expected : tc.output;
    const args = normalizeArgs(tc.input);
    const logs = [];

    const pushLog = (prefix, logArgs) => {
      if (logs.length >= MAX_LOG_LINES) return;
      const msg = logArgs.map(formatLogArg).join(' ');
      logs.push(prefix ? `${prefix} ${msg}` : msg);
    };

    const startTime = performance.now();
    try {
      const sandbox = {
        console: {
          log: (...a) => pushLog('', a),
          info: (...a) => pushLog('[info]', a),
          warn: (...a) => pushLog('[warn]', a),
          error: (...a) => pushLog('[error]', a)
        },
        Math,
        Array,
        Object,
        String,
        Number,
        Boolean,
        Map,
        Set,
        Date,
        JSON,
        parseInt,
        parseFloat,
        isNaN,
        isFinite
      };
      const context = vm.createContext(sandbox);

      vm.runInContext(sourceCode, context, { timeout: 2000 });

      const targetFn = fnName
        ? context[fnName]
        : Object.values(context).find((v) => typeof v === 'function');

      if (typeof targetFn !== 'function') {
        throw new Error(
          fnName
            ? `Function '${fnName}' not found. Please declare function ${fnName}(...).`
            : 'No callable function found in your code.'
        );
      }

      const actual = targetFn(...JSON.parse(JSON.stringify(args)));
      const duration = (performance.now() - startTime).toFixed(1);
      const passed = deepEqual(actual, expected);

      results.push({
        testCaseIndex: index,
        caseLabel,
        isHidden,
        input: tc.input,
        expected,
        actual,
        passed,
        statusLabel: passed ? 'Accepted' : 'Wrong Answer',
        executionTime: `${duration}ms`,
        logs,
        error: passed
          ? null
          : `Expected ${JSON.stringify(expected)}, but received ${JSON.stringify(actual)}`
      });
    } catch (err) {
      const duration = (performance.now() - startTime).toFixed(1);
      const isTimeout =
        err.code === 'ERR_SCRIPT_EXECUTION_TIMEOUT' || err.message?.includes('timed out');

      results.push({
        testCaseIndex: index,
        caseLabel,
        isHidden,
        input: tc.input,
        expected,
        actual: null,
        passed: false,
        statusLabel: isTimeout ? 'Time Limit Exceeded' : 'Runtime Error',
        executionTime: `${duration}ms`,
        logs,
        error: isTimeout
          ? 'Execution timed out (Time Limit Exceeded: > 2000ms)'
          : err.message || 'Execution error'
      });
    }
  }

  return results;
}

/**
 * Evaluates Python DSA solutions locally using temp file execution + stdout capture.
 */
function evaluatePythonLocally({ sourceCode, testCases, functionName }) {
  const pythonCmd = resolveExecutable([
    'C:\\Python314\\python.exe',
    'python',
    'python3'
  ]);

  const metaCases = enrichCaseMetadata(testCases);
  if (!pythonCmd) {
    return metaCases.map(({ tc, index, isHidden, caseLabel }) => ({
      testCaseIndex: index,
      caseLabel,
      isHidden,
      input: tc.input,
      expected: tc.expected !== undefined ? tc.expected : tc.output,
      actual: null,
      passed: false,
      statusLabel: 'Environment Error',
      executionTime: '0ms',
      logs: [],
      error: 'Python runtime not found on server.'
    }));
  }

  const fnName = extractFunctionName(sourceCode, 71) || functionName || '';
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'sc-py-'));
  const scriptPath = path.join(tmpDir, 'runner.py');

  const casesPayload = metaCases.map(({ tc }) => ({
    args: normalizeArgs(tc.input)
  }));

  const runnerScript = `import sys, io, json, time, traceback, contextlib
from typing import *

USER_CODE = ${JSON.stringify(sourceCode)}
FN_NAME = ${JSON.stringify(fnName)}
CASES = json.loads(${JSON.stringify(JSON.stringify(casesPayload))})

def run_all():
    ns = {}
    init_buf = io.StringIO()
    try:
        with contextlib.redirect_stdout(init_buf), contextlib.redirect_stderr(init_buf):
            exec(compile(USER_CODE, "solution.py", "exec"), ns)
    except Exception:
        tb = traceback.format_exc()
        return [{"compile_error": tb, "logs": init_buf.getvalue().splitlines()[:50]}]

    target = ns.get(FN_NAME) if FN_NAME and callable(ns.get(FN_NAME)) else None
    if target is None:
        fns = [v for k, v in ns.items() if callable(v) and not k.startswith("_") and k not in ("List", "Dict", "Set", "Tuple", "Optional", "Any")]
        if fns:
            target = fns[0]

    if target is None:
        return [{"runtime_error": f"Function '{FN_NAME or 'solution'}' not found in your Python code.", "logs": init_buf.getvalue().splitlines()[:50]}]

    out = []
    for c in CASES:
        buf = io.StringIO()
        t0 = time.perf_counter()
        try:
            with contextlib.redirect_stdout(buf), contextlib.redirect_stderr(buf):
                res = target(*c["args"])
            dt = round((time.perf_counter() - t0) * 1000, 1)
            logs = [line for line in (init_buf.getvalue() + buf.getvalue()).splitlines() if line != ""][:50]
            out.append({"success": True, "result": res, "ms": dt, "logs": logs})
        except Exception as e:
            dt = round((time.perf_counter() - t0) * 1000, 1)
            logs = [line for line in (init_buf.getvalue() + buf.getvalue()).splitlines() if line != ""][:50]
            out.append({"runtime_error": f"{type(e).__name__}: {e}", "ms": dt, "logs": logs})
    return out

print("__SC_PY_RESULT__" + json.dumps(run_all()))
`;

  try {
    fs.writeFileSync(scriptPath, runnerScript, 'utf8');
    const rawOut = execFileSync(pythonCmd, [scriptPath], {
      timeout: 5000,
      encoding: 'utf-8'
    });

    const markerIdx = rawOut.lastIndexOf('__SC_PY_RESULT__');
    const jsonPart = markerIdx !== -1 ? rawOut.slice(markerIdx + '__SC_PY_RESULT__'.length).trim() : '[]';
    const parsedCases = JSON.parse(jsonPart);

    if (parsedCases.length === 1 && parsedCases[0].compile_error) {
      return metaCases.map(({ tc, index, isHidden, caseLabel }) => ({
        testCaseIndex: index,
        caseLabel,
        isHidden,
        input: tc.input,
        expected: tc.expected !== undefined ? tc.expected : tc.output,
        actual: null,
        passed: false,
        statusLabel: 'Syntax / Compile Error',
        executionTime: '0ms',
        logs: parsedCases[0].logs || [],
        error: parsedCases[0].compile_error
      }));
    }

    if (parsedCases.length === 1 && parsedCases[0].runtime_error && metaCases.length > 1) {
      return metaCases.map(({ tc, index, isHidden, caseLabel }) => ({
        testCaseIndex: index,
        caseLabel,
        isHidden,
        input: tc.input,
        expected: tc.expected !== undefined ? tc.expected : tc.output,
        actual: null,
        passed: false,
        statusLabel: 'Runtime Error',
        executionTime: '0ms',
        logs: parsedCases[0].logs || [],
        error: parsedCases[0].runtime_error
      }));
    }

    return metaCases.map(({ tc, index, isHidden, caseLabel }, idx) => {
      const expected = tc.expected !== undefined ? tc.expected : tc.output;
      const item = parsedCases[idx] || {};

      if (item.runtime_error) {
        return {
          testCaseIndex: index,
          caseLabel,
          isHidden,
          input: tc.input,
          expected,
          actual: null,
          passed: false,
          statusLabel: 'Runtime Error',
          executionTime: `${item.ms ?? 0}ms`,
          logs: item.logs || [],
          error: item.runtime_error
        };
      }

      const actual = item.result;
      const passed = deepEqual(actual, expected);
      return {
        testCaseIndex: index,
        caseLabel,
        isHidden,
        input: tc.input,
        expected,
        actual,
        passed,
        statusLabel: passed ? 'Accepted' : 'Wrong Answer',
        executionTime: `${item.ms ?? 0}ms`,
        logs: item.logs || [],
        error: passed
          ? null
          : `Expected ${JSON.stringify(expected)}, but received ${JSON.stringify(actual)}`
      };
    });
  } catch (err) {
    const isTimeout = err.killed || err.signal === 'SIGTERM';
    return metaCases.map(({ tc, index, isHidden, caseLabel }) => ({
      testCaseIndex: index,
      caseLabel,
      isHidden,
      input: tc.input,
      expected: tc.expected !== undefined ? tc.expected : tc.output,
      actual: null,
      passed: false,
      statusLabel: isTimeout ? 'Time Limit Exceeded' : 'Execution Error',
      executionTime: '0ms',
      logs: [],
      error: isTimeout ? 'Python execution timed out (> 5000ms).' : (err.message || 'Python execution failed.')
    }));
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
}

function toCppLiteral(val) {
  if (typeof val === 'boolean') return val ? 'true' : 'false';
  if (typeof val === 'number') return String(val);
  if (typeof val === 'string') return `string(${JSON.stringify(val)})`;
  if (Array.isArray(val)) {
    const firstNonNull = val.find((v) => v !== null && v !== undefined);
    if (Array.isArray(firstNonNull)) {
      const innerFirst = firstNonNull.find((v) => v !== null && v !== undefined);
      const innerType = typeof innerFirst === 'string' ? 'string' : 'int';
      const inner = val.map((row) => `{${row.map(toCppLiteral).join(', ')}}`).join(', ');
      return `vector<vector<${innerType}>>{${inner}}`;
    }
    const elemType = typeof firstNonNull === 'string' ? 'string' : 'int';
    const elems = val.map((v) => (v === null ? 'INT_MIN' : toCppLiteral(v))).join(', ');
    return `vector<${elemType}>{${elems}}`;
  }
  return '0';
}

/**
 * Evaluates C++ DSA solutions locally via g++.
 */
function evaluateCppLocally({ sourceCode, testCases, functionName }) {
  const gppCmd = resolveExecutable(['C:\\MinGW\\bin\\g++.exe', 'g++']);
  const metaCases = enrichCaseMetadata(testCases);

  if (!gppCmd) {
    return metaCases.map(({ tc, index, isHidden, caseLabel }) => ({
      testCaseIndex: index,
      caseLabel,
      isHidden,
      input: tc.input,
      expected: tc.expected !== undefined ? tc.expected : tc.output,
      actual: null,
      passed: false,
      statusLabel: 'Environment Error',
      executionTime: '0ms',
      logs: [],
      error: 'C++ compiler (g++) is not installed on this server and RAPIDAPI_KEY is not configured.'
    }));
  }

  const fnName = extractFunctionName(sourceCode, 54) || functionName || 'solution';
  const hasClassSolution = /\bclass\s+Solution\b/.test(sourceCode);
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'sc-cpp-'));
  const cppPath = path.join(tmpDir, 'main.cpp');
  const exePath = path.join(tmpDir, 'main.exe');

  const caseBlocks = metaCases.map(({ tc }, idx) => {
    const args = normalizeArgs(tc.input);
    const argDecls = args
      .map((a, aIdx) => `    auto __arg_${idx}_${aIdx} = ${toCppLiteral(a)};`)
      .join('\n');
    const argNames = args.map((_, aIdx) => `__arg_${idx}_${aIdx}`).join(', ');
    const callTarget = hasClassSolution ? `__sol.${fnName}(${argNames})` : `${fnName}(${argNames})`;

    return `
  {
${argDecls}
    std::ostringstream __cap;
    std::streambuf* __old_cout = std::cout.rdbuf(__cap.rdbuf());
    auto __t0 = std::chrono::high_resolution_clock::now();
    auto __res = ${callTarget};
    auto __t1 = std::chrono::high_resolution_clock::now();
    std::cout.rdbuf(__old_cout);
    double __ms = std::chrono::duration<double, std::milli>(__t1 - __t0).count();
    std::cout << "__SC_CASE_${idx}__|" << __ms << "|" << __sc_to_json(__res) << "|";
    __sc_print_escaped(__cap.str());
    std::cout << "\\n";
  }`;
  }).join('\n');

  const driverCpp = `
#include <iostream>
#include <vector>
#include <string>
#include <sstream>
#include <chrono>
#include <algorithm>
#include <unordered_map>
#include <unordered_set>
#include <stack>
#include <queue>
#include <climits>
using namespace std;

${sourceCode.replace(/int\s+main\s*\([^)]*\)\s*\{[\s\S]*?\}\s*$/m, '')}

static string __sc_to_json(bool v) { return v ? "true" : "false"; }
static string __sc_to_json(int v) { return to_string(v); }
static string __sc_to_json(long long v) { return to_string(v); }
static string __sc_to_json(double v) { ostringstream os; os << v; return os.str(); }
static string __sc_to_json(const string& s) {
  string out = "\\"";
  for (char c : s) {
    if (c == '\\"' || c == '\\\\') { out += '\\\\'; out += c; }
    else if (c == '\\n') out += "\\\\n";
    else out += c;
  }
  out += "\\"";
  return out;
}
template <typename T>
static string __sc_to_json(const vector<T>& vec) {
  string out = "[";
  for (size_t i = 0; i < vec.size(); ++i) {
    if (i > 0) out += ",";
    out += __sc_to_json(vec[i]);
  }
  out += "]";
  return out;
}
static void __sc_print_escaped(const string& s) {
  for (char c : s) {
    if (c == '\\n') cout << "\\\\n";
    else if (c == '\\r') {}
    else cout << c;
  }
}

int main() {
  ${hasClassSolution ? 'Solution __sol;' : ''}
${caseBlocks}
  return 0;
}
`;

  try {
    fs.writeFileSync(cppPath, driverCpp, 'utf8');
    try {
      execFileSync(gppCmd, ['-O2', '-std=c++14', cppPath, '-o', exePath], {
        timeout: 15000,
        encoding: 'utf-8',
        stdio: 'pipe'
      });
    } catch (compileErr) {
      const compilerMsg = (compileErr.stderr || compileErr.message || 'C++ compilation failed.')
        .replace(new RegExp(cppPath.replace(/\\/g, '\\\\'), 'g'), 'solution.cpp')
        .trim();
      return metaCases.map(({ tc, index, isHidden, caseLabel }) => ({
        testCaseIndex: index,
        caseLabel,
        isHidden,
        input: tc.input,
        expected: tc.expected !== undefined ? tc.expected : tc.output,
        actual: null,
        passed: false,
        statusLabel: 'Compile Error',
        executionTime: '0ms',
        logs: [],
        error: compilerMsg
      }));
    }

    const stdout = execFileSync(exePath, [], { timeout: 4000, encoding: 'utf-8' });
    const lines = stdout.split(/\r?\n/);

    return metaCases.map(({ tc, index, isHidden, caseLabel }, idx) => {
      const expected = tc.expected !== undefined ? tc.expected : tc.output;
      const prefix = `__SC_CASE_${idx}__|`;
      const line = lines.find((l) => l.startsWith(prefix));

      if (!line) {
        return {
          testCaseIndex: index,
          caseLabel,
          isHidden,
          input: tc.input,
          expected,
          actual: null,
          passed: false,
          statusLabel: 'Runtime Error',
          executionTime: '0ms',
          logs: [],
          error: 'No output captured for this test case.'
        };
      }

      const rest = line.slice(prefix.length);
      const parts = rest.split('|');
      const ms = Number(parts[0] || 0).toFixed(1);
      const actualJson = parts[1] || 'null';
      const rawLogs = parts.slice(2).join('|');
      const logs = rawLogs ? rawLogs.split('\\n').filter(Boolean).slice(0, MAX_LOG_LINES) : [];

      let actual = actualJson;
      try {
        actual = JSON.parse(actualJson);
      } catch {
        // keep string
      }

      const passed = deepEqual(actual, expected);
      return {
        testCaseIndex: index,
        caseLabel,
        isHidden,
        input: tc.input,
        expected,
        actual,
        passed,
        statusLabel: passed ? 'Accepted' : 'Wrong Answer',
        executionTime: `${ms}ms`,
        logs,
        error: passed
          ? null
          : `Expected ${JSON.stringify(expected)}, but received ${JSON.stringify(actual)}`
      };
    });
  } catch (err) {
    const isTimeout = err.killed || err.signal === 'SIGTERM';
    return metaCases.map(({ tc, index, isHidden, caseLabel }) => ({
      testCaseIndex: index,
      caseLabel,
      isHidden,
      input: tc.input,
      expected: tc.expected !== undefined ? tc.expected : tc.output,
      actual: null,
      passed: false,
      statusLabel: isTimeout ? 'Time Limit Exceeded' : 'Runtime Error',
      executionTime: '0ms',
      logs: [],
      error: isTimeout ? 'Execution timed out (> 4000ms).' : (err.message || 'C++ runtime error')
    }));
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
}

function toJavaLiteral(val, useBoxedInt = false) {
  if (typeof val === 'boolean') return val ? 'true' : 'false';
  if (typeof val === 'number') return String(val);
  if (typeof val === 'string') return JSON.stringify(val);
  if (Array.isArray(val)) {
    const firstNonNull = val.find((v) => v !== null && v !== undefined);
    if (Array.isArray(firstNonNull)) {
      const innerFirst = firstNonNull.find((v) => v !== null && v !== undefined);
      const innerType = typeof innerFirst === 'string' ? 'String' : 'int';
      const rows = val.map((row) => `{${row.map((x) => toJavaLiteral(x)).join(', ')}}`).join(', ');
      return `new ${innerType}[][]{${rows}}`;
    }
    const hasNull = val.some((v) => v === null);
    if (typeof firstNonNull === 'string') {
      return `new String[]{${val.map((x) => toJavaLiteral(x)).join(', ')}}`;
    }
    const elemType = useBoxedInt || hasNull ? 'Integer' : 'int';
    return `new ${elemType}[]{${val.map((x) => (x === null ? 'null' : toJavaLiteral(x))).join(', ')}}`;
  }
  return '0';
}

/**
 * Evaluates Java DSA solutions locally via javac + java.
 */
function evaluateJavaLocally({ sourceCode, testCases, functionName }) {
  const javacCmd = resolveExecutable(['C:\\Program Files\\Common Files\\Oracle\\Java\\javapath\\javac.exe', 'javac']);
  const javaCmd = resolveExecutable(['C:\\Program Files\\Common Files\\Oracle\\Java\\javapath\\java.exe', 'java']);
  const metaCases = enrichCaseMetadata(testCases);

  if (!javacCmd || !javaCmd) {
    return metaCases.map(({ tc, index, isHidden, caseLabel }) => ({
      testCaseIndex: index,
      caseLabel,
      isHidden,
      input: tc.input,
      expected: tc.expected !== undefined ? tc.expected : tc.output,
      actual: null,
      passed: false,
      statusLabel: 'Environment Error',
      executionTime: '0ms',
      logs: [],
      error: 'Java compiler (javac/java) is not installed on this server and RAPIDAPI_KEY is not configured.'
    }));
  }

  const fnName = extractFunctionName(sourceCode, 62) || functionName || 'solution';
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'sc-java-'));
  const solPath = path.join(tmpDir, 'Solution.java');
  const mainPath = path.join(tmpDir, 'Main.java');

  const usesIntegerBoxed = /Integer\s*\[\s*\]/.test(sourceCode);

  // Strip `public` from `public class Solution` if needed or write as Solution.java
  const solutionSource = /\bclass\s+Solution\b/.test(sourceCode)
    ? sourceCode
    : `import java.util.*;\nclass Solution {\n${sourceCode}\n}`;

  const caseBlocks = metaCases.map(({ tc }, idx) => {
    const args = normalizeArgs(tc.input);
    const argExprs = args.map((a) => toJavaLiteral(a, usesIntegerBoxed)).join(', ');
    return `
      {
        PrintStream __oldOut = System.out;
        ByteArrayOutputStream __baos = new ByteArrayOutputStream();
        System.setOut(new PrintStream(__baos));
        long __t0 = System.nanoTime();
        Object __res = null;
        String __err = null;
        try {
          __res = __sol.${fnName}(${argExprs});
        } catch (Throwable __t) {
          __err = __t.toString();
        }
        long __t1 = System.nanoTime();
        System.setOut(__oldOut);
        double __ms = (__t1 - __t0) / 1_000_000.0;
        String __logs = __baos.toString().replace("\\r", "").replace("\\n", "\\\\n");
        if (__err != null) {
          System.out.println("__SC_ERR_${idx}__|" + __ms + "|" + __err + "|" + __logs);
        } else {
          System.out.println("__SC_CASE_${idx}__|" + __ms + "|" + __scToJson(__res) + "|" + __logs);
        }
      }`;
  }).join('\n');

  const mainSource = `
import java.io.*;
import java.util.*;

public class Main {
  private static String __scToJson(Object o) {
    if (o == null) return "null";
    if (o instanceof Boolean || o instanceof Number) return o.toString();
    if (o instanceof String) {
      String s = (String) o;
      return "\\"" + s.replace("\\\\", "\\\\\\\\").replace("\\"", "\\\\\\"").replace("\\n", "\\\\n") + "\\"";
    }
    if (o instanceof int[]) {
      int[] arr = (int[]) o;
      StringBuilder sb = new StringBuilder("[");
      for (int i = 0; i < arr.length; i++) {
        if (i > 0) sb.append(",");
        sb.append(arr[i]);
      }
      return sb.append("]").toString();
    }
    if (o instanceof Object[]) {
      Object[] arr = (Object[]) o;
      StringBuilder sb = new StringBuilder("[");
      for (int i = 0; i < arr.length; i++) {
        if (i > 0) sb.append(",");
        sb.append(__scToJson(arr[i]));
      }
      return sb.append("]").toString();
    }
    return "\\"" + o.toString() + "\\"";
  }

  public static void main(String[] args) {
    Solution __sol = new Solution();
${caseBlocks}
  }
}
`;

  try {
    fs.writeFileSync(solPath, solutionSource, 'utf8');
    fs.writeFileSync(mainPath, mainSource, 'utf8');

    try {
      execFileSync(javacCmd, [solPath, mainPath], {
        timeout: 15000,
        encoding: 'utf-8',
        stdio: 'pipe'
      });
    } catch (compileErr) {
      const compilerMsg = (compileErr.stderr || compileErr.message || 'Java compilation failed.')
        .replace(new RegExp(solPath.replace(/\\/g, '\\\\'), 'g'), 'Solution.java')
        .replace(new RegExp(mainPath.replace(/\\/g, '\\\\'), 'g'), 'Main.java')
        .trim();
      return metaCases.map(({ tc, index, isHidden, caseLabel }) => ({
        testCaseIndex: index,
        caseLabel,
        isHidden,
        input: tc.input,
        expected: tc.expected !== undefined ? tc.expected : tc.output,
        actual: null,
        passed: false,
        statusLabel: 'Compile Error',
        executionTime: '0ms',
        logs: [],
        error: compilerMsg
      }));
    }

    const stdout = execFileSync(javaCmd, ['-cp', tmpDir, 'Main'], {
      timeout: 5000,
      encoding: 'utf-8'
    });
    const lines = stdout.split(/\r?\n/);

    return metaCases.map(({ tc, index, isHidden, caseLabel }, idx) => {
      const expected = tc.expected !== undefined ? tc.expected : tc.output;
      const errPrefix = `__SC_ERR_${idx}__|`;
      const okPrefix = `__SC_CASE_${idx}__|`;
      const errLine = lines.find((l) => l.startsWith(errPrefix));
      const okLine = lines.find((l) => l.startsWith(okPrefix));

      if (errLine) {
        const parts = errLine.slice(errPrefix.length).split('|');
        const ms = Number(parts[0] || 0).toFixed(1);
        const errMsg = parts[1] || 'Runtime Error';
        const rawLogs = parts.slice(2).join('|');
        const logs = rawLogs ? rawLogs.split('\\n').filter(Boolean).slice(0, MAX_LOG_LINES) : [];
        return {
          testCaseIndex: index,
          caseLabel,
          isHidden,
          input: tc.input,
          expected,
          actual: null,
          passed: false,
          statusLabel: 'Runtime Error',
          executionTime: `${ms}ms`,
          logs,
          error: errMsg
        };
      }

      if (!okLine) {
        return {
          testCaseIndex: index,
          caseLabel,
          isHidden,
          input: tc.input,
          expected,
          actual: null,
          passed: false,
          statusLabel: 'Runtime Error',
          executionTime: '0ms',
          logs: [],
          error: 'No output captured for this test case.'
        };
      }

      const parts = okLine.slice(okPrefix.length).split('|');
      const ms = Number(parts[0] || 0).toFixed(1);
      const actualJson = parts[1] || 'null';
      const rawLogs = parts.slice(2).join('|');
      const logs = rawLogs ? rawLogs.split('\\n').filter(Boolean).slice(0, MAX_LOG_LINES) : [];

      let actual = actualJson;
      try {
        actual = JSON.parse(actualJson);
      } catch {
        // keep string
      }

      const passed = deepEqual(actual, expected);
      return {
        testCaseIndex: index,
        caseLabel,
        isHidden,
        input: tc.input,
        expected,
        actual,
        passed,
        statusLabel: passed ? 'Accepted' : 'Wrong Answer',
        executionTime: `${ms}ms`,
        logs,
        error: passed
          ? null
          : `Expected ${JSON.stringify(expected)}, but received ${JSON.stringify(actual)}`
      };
    });
  } catch (err) {
    const isTimeout = err.killed || err.signal === 'SIGTERM';
    return metaCases.map(({ tc, index, isHidden, caseLabel }) => ({
      testCaseIndex: index,
      caseLabel,
      isHidden,
      input: tc.input,
      expected: tc.expected !== undefined ? tc.expected : tc.output,
      actual: null,
      passed: false,
      statusLabel: isTimeout ? 'Time Limit Exceeded' : 'Runtime Error',
      executionTime: '0ms',
      logs: [],
      error: isTimeout ? 'Execution timed out (> 5000ms).' : (err.message || 'Java runtime error')
    }));
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
}

function runLocalByLanguage({ sourceCode, langId, testCases, functionName }) {
  if (langId === 71) return evaluatePythonLocally({ sourceCode, testCases, functionName });
  if (langId === 54) return evaluateCppLocally({ sourceCode, testCases, functionName });
  if (langId === 62) return evaluateJavaLocally({ sourceCode, testCases, functionName });
  return evaluateJavaScriptLocally({ sourceCode, testCases, functionName });
}

/**
 * Main DSA Problem Evaluator:
 * Supports JavaScript, Python, C++, and Java locally with console log capture,
 * and supports Judge0/RapidAPI when configured for JS or remote execution.
 */
export async function evaluateDsaProblem({ sourceCode, languageId = 63, testCases = [], functionName, apiKey }) {
  const langId = Number(languageId);
  const hasValidRapidKey = apiKey && apiKey !== 'your_rapidapi_key_here' && !apiKey.includes('your_');

  if ([63, 71, 54, 62].includes(langId) || !hasValidRapidKey) {
    if (![63, 71, 54, 62].includes(langId) && !hasValidRapidKey) {
      const metaCases = enrichCaseMetadata(testCases);
      return metaCases.map(({ tc, index, isHidden, caseLabel }) => ({
        testCaseIndex: index,
        caseLabel,
        isHidden,
        input: tc.input,
        expected: tc.expected !== undefined ? tc.expected : tc.output,
        actual: null,
        passed: false,
        statusLabel: 'Unsupported Language',
        executionTime: '0ms',
        logs: [],
        error: `Language ID ${langId} requires RAPIDAPI_KEY to be configured.`
      }));
    }
    return runLocalByLanguage({ sourceCode, langId, testCases, functionName });
  }

  try {
    const metaCases = enrichCaseMetadata(testCases);
    const results = await Promise.all(
      metaCases.map(async ({ tc, index, isHidden, caseLabel }) => {
        const expected = tc.expected !== undefined ? tc.expected : tc.output;
        const response = await fetch(
          `${JUDGE0_API_URL}?wait=true&base64_encoded=false&fields=*`,
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'X-RapidAPI-Key': apiKey,
              'X-RapidAPI-Host': 'judge0-ce.p.rapidapi.com'
            },
            body: JSON.stringify({
              source_code: sourceCode,
              language_id: langId
            })
          }
        );

        if (!response.ok) {
          throw new Error(`Judge0 API returned HTTP ${response.status}`);
        }

        const data = await response.json();
        const actualStr = (data.stdout || '').trim();
        let actual = actualStr;
        try {
          actual = JSON.parse(actualStr);
        } catch {
          // keep string
        }

        const passed = deepEqual(actual, expected);
        return {
          testCaseIndex: index,
          caseLabel,
          isHidden,
          input: tc.input,
          expected,
          actual,
          passed,
          statusLabel: passed ? 'Accepted' : (data.status?.description || 'Wrong Answer'),
          executionTime: data.time ? `${data.time}s` : 'N/A',
          logs: [],
          error: data.stderr || data.compile_output || (passed ? null : `Expected ${JSON.stringify(expected)}`)
        };
      })
    );

    return results;
  } catch (judgeErr) {
    console.warn('[Judge0] Remote failed, falling back to local evaluation:', judgeErr.message);
    return runLocalByLanguage({ sourceCode, langId, testCases, functionName });
  }
}
