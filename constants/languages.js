export const SUPPORTED_LANGUAGES = [
  {
    id: 63,
    name: 'JavaScript',
    key: 'javascript',
    extension: 'js',
    defaultCode: `function solution(nums, target) {
  // Write your code here
  return [];
}`
  },
  {
    id: 71,
    name: 'Python',
    key: 'python',
    extension: 'py',
    defaultCode: `def solution(nums, target):
    # Write your code here
    return []`
  },
  {
    id: 54,
    name: 'C++',
    key: 'cpp',
    extension: 'cpp',
    defaultCode: `#include <iostream>
#include <vector>
#include <string>
using namespace std;

class Solution {
public:
    vector<int> solution(vector<int>& nums, int target) {
        // Write your code here
        return {};
    }
};`
  },
  {
    id: 62,
    name: 'Java',
    key: 'java',
    extension: 'java',
    defaultCode: `import java.util.*;

class Solution {
    public int[] solution(int[] nums, int target) {
        // Write your solution here
        return new int[]{};
    }
}`
  },
  {
    id: 101,
    name: 'HTML',
    key: 'html',
    extension: 'html',
    defaultCode: `<div class="card">
  <h1 id="title">Counter App</h1>
  <p id="count">0</p>
  <button id="increment-btn">Increment</button>
</div>`
  },
  {
    id: 102,
    name: 'CSS',
    key: 'css',
    extension: 'css',
    defaultCode: `body {
  font-family: sans-serif;
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  margin: 0;
  background-color: #f4f4f9;
}`
  }
];

export const DSA_LANGUAGES = SUPPORTED_LANGUAGES.filter(
  (l) => !['html', 'css'].includes(l.key)
);

function inferType(value) {
  if (typeof value === 'boolean') return 'bool';
  if (typeof value === 'number') return Number.isInteger(value) ? 'int' : 'double';
  if (typeof value === 'string') return 'string';
  if (Array.isArray(value)) {
    if (value.length === 0) return 'int[]';
    const firstNonNull = value.find((v) => v !== null && v !== undefined);
    if (Array.isArray(firstNonNull)) {
      const inner = firstNonNull.find((v) => v !== null && v !== undefined);
      if (typeof inner === 'string') return 'string[][]';
      return 'int[][]';
    }
    if (typeof firstNonNull === 'string') return 'string[]';
    return 'int[]';
  }
  return 'int';
}

function toCppType(type, isParam = false) {
  switch (type) {
    case 'bool': return 'bool';
    case 'double': return 'double';
    case 'string': return isParam ? 'string' : 'string';
    case 'int[]': return isParam ? 'vector<int>&' : 'vector<int>';
    case 'string[]': return isParam ? 'vector<string>&' : 'vector<string>';
    case 'int[][]': return isParam ? 'vector<vector<int>>&' : 'vector<vector<int>>';
    case 'string[][]': return isParam ? 'vector<vector<string>>&' : 'vector<vector<string>>';
    default: return 'int';
  }
}

function cppDefaultReturn(type) {
  switch (type) {
    case 'bool': return 'false';
    case 'double': return '0.0';
    case 'string': return '""';
    case 'int[]':
    case 'string[]':
    case 'int[][]':
    case 'string[][]': return '{}';
    default: return '0';
  }
}

function toJavaType(type, hasNullInList = false) {
  switch (type) {
    case 'bool': return 'boolean';
    case 'double': return 'double';
    case 'string': return 'String';
    case 'int[]': return hasNullInList ? 'Integer[]' : 'int[]';
    case 'string[]': return 'String[]';
    case 'int[][]': return 'int[][]';
    case 'string[][]': return 'String[][]';
    default: return 'int';
  }
}

function javaDefaultReturn(type) {
  switch (type) {
    case 'bool': return 'false';
    case 'double': return '0.0';
    case 'string': return '""';
    case 'int[]': return 'new int[]{}';
    case 'string[]': return 'new String[]{}';
    case 'int[][]': return 'new int[][]{}';
    case 'string[][]': return 'new String[][]{}';
    default: return '0';
  }
}

export function extractDsaSignature(question) {
  const jsCode = typeof question?.starterCode === 'string'
    ? question.starterCode
    : (typeof question?.initialCode === 'string' ? question.initialCode : '');

  const match = jsCode.match(/function\s+([a-zA-Z0-9_$]+)\s*\(([^)]*)\)/);
  const fnName = match?.[1] || 'solution';
  const rawParams = match?.[2]
    ? match[2].split(',').map((p) => p.trim()).filter(Boolean)
    : [];

  const allCases = [
    ...(question?.examples || []),
    ...(question?.hiddenTestCases || []),
    ...(question?.testCases || [])
  ];
  const sample = allCases[0] || {};
  const inputObj = sample.input && typeof sample.input === 'object' && !Array.isArray(sample.input)
    ? sample.input
    : null;
  const inputKeys = inputObj ? Object.keys(inputObj) : [];

  const params = (rawParams.length > 0 ? rawParams : inputKeys.length > 0 ? inputKeys : ['input']).map((name, idx) => {
    const sampleVal = inputObj ? (inputObj[name] !== undefined ? inputObj[name] : Object.values(inputObj)[idx]) : sample.input;
    const hasNull = allCases.some((tc) => {
      const val = tc.input && typeof tc.input === 'object' ? (tc.input[name] ?? Object.values(tc.input)[idx]) : tc.input;
      return Array.isArray(val) && val.includes(null);
    });
    return {
      name,
      type: inferType(sampleVal),
      hasNull
    };
  });

  const sampleOut = sample.expected !== undefined ? sample.expected : sample.output;
  const returnType = inferType(sampleOut);

  return { fnName, params, returnType };
}

export function generateDsaStarterCode(question, langId) {
  const id = Number(langId);
  const lang = DSA_LANGUAGES.find((l) => Number(l.id) === id);

  if (id === 63) {
    if (typeof question?.starterCode === 'string' && question.starterCode.trim()) {
      return question.starterCode;
    }
    if (typeof question?.initialCode === 'string' && question.initialCode.trim()) {
      return question.initialCode;
    }
    return lang?.defaultCode || '';
  }

  const { fnName, params, returnType } = extractDsaSignature(question);

  if (id === 71) {
    const pyParams = params.map((p) => p.name).join(', ');
    return `def ${fnName}(${pyParams}):\n    # Write your solution here\n    pass\n`;
  }

  if (id === 54) {
    const cppParams = params.map((p) => `${toCppType(p.type, true)} ${p.name}`).join(', ');
    const cppRet = toCppType(returnType, false);
    const defRet = cppDefaultReturn(returnType);
    return `#include <iostream>\n#include <vector>\n#include <string>\n#include <algorithm>\n#include <unordered_map>\n#include <unordered_set>\n#include <stack>\n#include <queue>\n#include <climits>\nusing namespace std;\n\nclass Solution {\npublic:\n    ${cppRet} ${fnName}(${cppParams}) {\n        // Write your solution here\n        return ${defRet};\n    }\n};\n`;
  }

  if (id === 62) {
    const javaParams = params.map((p) => `${toJavaType(p.type, p.hasNull)} ${p.name}`).join(', ');
    const javaRet = toJavaType(returnType, false);
    const defRet = javaDefaultReturn(returnType);
    return `import java.util.*;\n\nclass Solution {\n    public ${javaRet} ${fnName}(${javaParams}) {\n        // Write your solution here\n        return ${defRet};\n    }\n}\n`;
  }

  return lang?.defaultCode || '';
}

export const DEFAULT_WEB_DEV_STARTER = {
  html: `<div class="card">
  <h1 id="title">Counter App</h1>
  <p id="count">0</p>
  <button id="increment-btn">Increment</button>
</div>`,
  css: `body {
  font-family: sans-serif;
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  margin: 0;
  background-color: #f4f4f9;
}

.card {
  background: white;
  padding: 2rem;
  border-radius: 8px;
  box-shadow: 0 4px 6px rgba(0,0,0,0.1);
  text-align: center;
}

button {
  padding: 0.5rem 1rem;
  background-color: #2563eb;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}`,
  js: `let count = 0;
const countEl = document.getElementById('count');
const btn = document.getElementById('increment-btn');

btn.addEventListener('click', () => {
  count++;
  countEl.innerText = count;
});`
};

export default DEFAULT_WEB_DEV_STARTER;
