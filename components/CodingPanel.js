'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import dynamic from 'next/dynamic';
import { useAuth } from '@/app/context/AuthContext';
import {
  DSA_LANGUAGES,
  DEFAULT_WEB_DEV_STARTER,
  extractDsaSignature,
  generateDsaStarterCode
} from '@/constants/languages';
import { evaluateWebDevProblem } from '@/services/webDevEvaluator';

// Load Monaco Editor dynamically on client-side only
const Editor = dynamic(() => import('@monaco-editor/react'), { ssr: false });

// Helper to guarantee Monaco receives a valid string value
const safeString = (val) => {
  if (typeof val === 'string') return val;
  if (typeof val === 'number') return String(val);
  if (typeof val === 'object' && val !== null) {
    return JSON.stringify(val, null, 2);
  }
  return '';
};

// Smart detector for Web Development mode
const checkIsWebDev = (q) => {
  if (!q) return false;

  // Explicit DSA problems use string starterCode or input/output test cases
  if (
    typeof q.starterCode === 'string' ||
    (Array.isArray(q.examples) && q.examples.length > 0) ||
    (Array.isArray(q.hiddenTestCases) && q.hiddenTestCases.length > 0) ||
    (Array.isArray(q.testCases) && q.testCases.length > 0)
  ) {
    return false;
  }

  if (
    q.html !== undefined ||
    q.css !== undefined ||
    q.js !== undefined ||
    q.initialHtml !== undefined ||
    q.initialCss !== undefined ||
    q.initialJs !== undefined ||
    (typeof q.initialCode === 'object' && q.initialCode !== null) ||
    (typeof q.starterCode === 'object' && q.starterCode !== null) ||
    (typeof q.answer === 'object' && q.answer !== null) ||
    (Array.isArray(q.tags) && q.tags.some(t => ['html', 'css', 'js', 'web', 'dom'].includes(t.toLowerCase())))
  ) {
    return true;
  }

  const searchableText = [
    q.type,
    q.category,
    q.domain,
    q.topic,
    q.world,
    q.kind,
    q.mode,
    q.section,
    ...(Array.isArray(q.tags) ? q.tags : [])
  ]
    .filter(Boolean)
    .join(' ')
    .toLowerCase();

  const webKeywords = ['web', 'frontend', 'html', 'css', 'dom', 'ui'];
  return webKeywords.some(keyword => searchableText.includes(keyword));
};

function getStarterWebState(q) {
  const webStarter = DEFAULT_WEB_DEV_STARTER || { html: '', css: '', js: '' };
  let html = q?.initialHtml ?? q?.html;
  let css = q?.initialCss ?? q?.css;
  let js = q?.initialJs ?? q?.js;

  if (typeof q?.initialCode === 'object' && q?.initialCode !== null) {
    if (html === undefined) html = q.initialCode.html;
    if (css === undefined) css = q.initialCode.css;
    if (js === undefined) js = q.initialCode.js;
  }
  if (typeof q?.starterCode === 'object' && q?.starterCode !== null) {
    if (html === undefined) html = q.starterCode.html;
    if (css === undefined) css = q.starterCode.css;
    if (js === undefined) js = q.starterCode.js;
  }

  const hasQuestionWebConfig =
    html !== undefined ||
    css !== undefined ||
    js !== undefined ||
    (typeof q?.starterCode === 'object' && q?.starterCode !== null) ||
    (typeof q?.answer === 'object' && q?.answer !== null);

  const finalHtml = safeString(hasQuestionWebConfig ? (html ?? '') : (webStarter.html || ''));
  const finalCss = safeString(hasQuestionWebConfig ? (css ?? '') : (webStarter.css || ''));
  const finalJs = safeString(hasQuestionWebConfig ? (js ?? '') : (webStarter.js || ''));

  const ans = q?.answer || {};
  let preferredTab = 'html';
  if (ans.js && !ans.html && !ans.css) {
    preferredTab = 'js';
  } else if (ans.css && !ans.html) {
    preferredTab = 'css';
  } else if (!finalHtml && finalJs && !finalCss) {
    preferredTab = 'js';
  } else if (!finalHtml && finalCss) {
    preferredTab = 'css';
  }

  return { html: finalHtml, css: finalCss, js: finalJs, preferredTab };
}

function parseWebSubmissionCode(rawCode) {
  if (!rawCode) return null;
  if (typeof rawCode === 'object') return rawCode;
  try {
    const parsed = JSON.parse(rawCode);
    if (parsed && typeof parsed === 'object') return parsed;
  } catch {
    // Plain code fallback
  }
  return null;
}

function formatSubmissionTime(isoString) {
  if (!isoString) return '';
  try {
    const d = new Date(isoString);
    return d.toLocaleString(undefined, {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  } catch {
    return isoString;
  }
}

export default function CodingPanel({
  question,
  questionData,
  levelData,
  currentLevel = 1,
  world = 'forest',
  onSolve,
  onClose
}) {
  const [mounted, setMounted] = useState(false);
  const [mobileTab, setMobileTab] = useState('code'); // 'brief' | 'code' | 'preview' | 'console'
  const [rightTab, setRightTab] = useState('preview'); // 'preview' | 'results' | 'split'
  const [showBrief, setShowBrief] = useState(true);
  const [briefTab, setBriefTab] = useState('problem'); // 'problem' | 'hints' | 'history'
  const [revealedHints, setRevealedHints] = useState(0);
  const [submitStatus, setSubmitStatus] = useState(null);

  const [submissions, setSubmissions] = useState([]);
  const [loadingSubmissions, setLoadingSubmissions] = useState(false);

  const { submitAnswer, fetchSubmissions, progress } = useAuth() || {};

  useEffect(() => {
    setMounted(true);
  }, []);

  const currentQuestion = question || questionData || {};
  const isWebDev = checkIsWebDev(currentQuestion);
  const hintsList = Array.isArray(currentQuestion?.hints) ? currentQuestion.hints : [];
  const examplesList = Array.isArray(currentQuestion?.examples) ? currentQuestion.examples : [];
  const constraints = currentQuestion?.constraints || null;

  const dsaLanguages = DSA_LANGUAGES || [];
  const defaultLang = dsaLanguages[0] || { id: 63, name: 'JavaScript', key: 'javascript', defaultCode: '' };

  const [selectedLang, setSelectedLang] = useState(defaultLang);
  const [dsaCode, setDsaCode] = useState('');
  const [dsaDraftsByLang, setDsaDraftsByLang] = useState({});

  const [activeWebTab, setActiveWebTab] = useState('html');
  const [htmlCode, setHtmlCode] = useState('');
  const [cssCode, setCssCode] = useState('');
  const [jsCode, setJsCode] = useState('');

  const [testResults, setTestResults] = useState([]);
  const [lastRunType, setLastRunType] = useState(null); // null | 'examples' | 'submit'
  const [isEvaluating, setIsEvaluating] = useState(false);
  const iframeRef = useRef(null);

  const applySubmissionToEditor = useCallback((sub) => {
    if (!sub?.code) return false;
    if (isWebDev) {
      const parsed = parseWebSubmissionCode(sub.code);
      if (parsed) {
        setHtmlCode(safeString(parsed.html ?? ''));
        setCssCode(safeString(parsed.css ?? ''));
        setJsCode(safeString(parsed.js ?? ''));
        return true;
      }
      return false;
    } else {
      setDsaCode(safeString(sub.code));
      return true;
    }
  }, [isWebDev]);

  const resetToStarterCode = useCallback(() => {
    if (isWebDev) {
      const starter = getStarterWebState(currentQuestion);
      setHtmlCode(starter.html);
      setCssCode(starter.css);
      setJsCode(starter.js);
      setActiveWebTab(starter.preferredTab);
    } else {
      const generated = generateDsaStarterCode(currentQuestion, selectedLang?.id || 63);
      setDsaCode(safeString(generated));
      setDsaDraftsByLang((prev) => ({ ...prev, [selectedLang?.id || 63]: safeString(generated) }));
    }
    setSubmitStatus(null);
  }, [currentQuestion, isWebDev, selectedLang?.id]);

  const loadSubmissionHistory = useCallback(async (autoLoadIfSolved = false) => {
    if (!fetchSubmissions || !currentQuestion?.id) return;
    setLoadingSubmissions(true);
    try {
      const list = await fetchSubmissions(world, currentLevel, currentQuestion.id);
      setSubmissions(list);

      if (autoLoadIfSolved && list.length > 0) {
        const isAlreadySolved = progress?.solved?.some(
          (p) =>
            p.world === world &&
            Number(p.level) === Number(currentLevel) &&
            p.questionId === currentQuestion.id
        );
        if (isAlreadySolved) {
          const latestPassed = list.find((s) => s.passed) || list[0];
          applySubmissionToEditor(latestPassed);
        }
      }
    } finally {
      setLoadingSubmissions(false);
    }
  }, [fetchSubmissions, world, currentLevel, currentQuestion?.id, progress?.solved, applySubmissionToEditor]);

  // Initialize Code from starterCode or initialCode, and load past submissions
  useEffect(() => {
    if (isWebDev) {
      const starter = getStarterWebState(currentQuestion);
      setHtmlCode(starter.html);
      setCssCode(starter.css);
      setJsCode(starter.js);
      setActiveWebTab(starter.preferredTab);
      setRightTab('preview');
    } else {
      setSelectedLang(defaultLang);
      const code = generateDsaStarterCode(currentQuestion, defaultLang.id);
      setDsaCode(safeString(code));
      setDsaDraftsByLang({ [defaultLang.id]: safeString(code) });
      setRightTab('results');
    }
    setTestResults([]);
    setLastRunType(null);
    setSubmitStatus(null);
    setRevealedHints(0);
    setBriefTab('problem');
    setSubmissions([]);

    loadSubmissionHistory(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentQuestion?.id, isWebDev]);

  // Real-time live preview update
  useEffect(() => {
    if (isWebDev && iframeRef.current) {
      const combinedDocument = `
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="utf-8" />
            <base href="${typeof window !== 'undefined' ? window.location.origin : ''}/" />
            <style>
              body { margin: 12px; font-family: sans-serif; }
              ${cssCode || ''}
            </style>
          </head>
          <body>
            ${htmlCode || ''}
            <script>
              try {
                ${jsCode || ''}
              } catch (err) {
                console.error("Live Sandbox Error:", err);
              }
            </script>
          </body>
        </html>
      `;
      iframeRef.current.srcdoc = combinedDocument;
    }
  }, [isWebDev, htmlCode, cssCode, jsCode]);

  const editorOptions = {
    fontSize: 13,
    minimap: { enabled: false },
    automaticLayout: true,
    scrollBeyondLastLine: false,
    tabSize: 2,
    wordWrap: 'on',
    touchSupport: 'on',
    fixedOverflowWidgets: true,
    scrollbar: {
      verticalScrollbarSize: 6,
      horizontalScrollbarSize: 6
    }
  };

  const getActiveWebDevCode = () => {
    if (activeWebTab === 'html') return safeString(htmlCode);
    if (activeWebTab === 'css') return safeString(cssCode);
    return safeString(jsCode);
  };

  const getActiveWebDevLanguage = () => {
    if (activeWebTab === 'html') return 'html';
    if (activeWebTab === 'css') return 'css';
    return 'javascript';
  };

  const handleWebDevCodeChange = (value) => {
    const val = value || '';
    if (activeWebTab === 'html') setHtmlCode(val);
    else if (activeWebTab === 'css') setCssCode(val);
    else setJsCode(val);
  };

  const buildDsaTestPayload = (examplesOnly = false) => {
    const taggedExamples = (currentQuestion?.examples || []).map((tc) => ({ ...tc, isExample: true }));
    if (examplesOnly) return taggedExamples;
    const taggedHidden = (currentQuestion?.hiddenTestCases || []).map((tc) => ({ ...tc, isExample: false }));
    const taggedExtra = (currentQuestion?.testCases || []).map((tc) => ({ ...tc, isExample: tc.isExample ?? false }));
    return [...taggedExamples, ...taggedHidden, ...taggedExtra];
  };

  const handleRunExamples = async () => {
    if (isWebDev) return;
    const exampleCases = buildDsaTestPayload(true);
    if (exampleCases.length === 0) return;

    setIsEvaluating(true);
    setTestResults([]);
    setSubmitStatus(null);
    setLastRunType('examples');

    try {
      const { fnName } = extractDsaSignature(currentQuestion);
      const response = await fetch('/api/execute', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sourceCode: dsaCode,
          languageId: selectedLang?.id || 63,
          functionName: fnName,
          testCases: exampleCases
        })
      });

      const data = await response.json();
      if (!response.ok || !data.success) {
        throw new Error(data.error || 'Execution failed.');
      }

      const evaluated = data.results || [];
      setTestResults(evaluated);
      const allExamplesPassed = evaluated.length > 0 && evaluated.every((r) => r.passed);
      setSubmitStatus({
        passed: allExamplesPassed,
        message: allExamplesPassed
          ? `All ${evaluated.length} example test(s) passed! Click "Submit & Test" to submit against hidden cases.`
          : 'Some example tests failed (no life deducted). Check output details below.'
      });
      setRightTab('results');
      if (typeof window !== 'undefined' && window.innerWidth < 1024) {
        setMobileTab('console');
      }
    } catch (err) {
      setTestResults([{ passed: false, statusLabel: 'Error', error: err.message || 'Execution error.' }]);
      setSubmitStatus({ passed: false, message: err.message || 'Execution error' });
      setRightTab('results');
    } finally {
      setIsEvaluating(false);
    }
  };

  const handleRunEvaluation = async () => {
    setIsEvaluating(true);
    setTestResults([]);
    setSubmitStatus(null);
    setLastRunType('submit');

    let evaluatedResults = [];

    try {
      if (isWebDev) {
        evaluatedResults = await evaluateWebDevProblem({
          html: htmlCode,
          css: cssCode,
          js: jsCode,
          testSuite: currentQuestion?.testSuite || currentQuestion?.testCases || [],
          question: currentQuestion,
          iframeElement: iframeRef.current
        });
        setTestResults(evaluatedResults || []);
      } else {
        const { fnName } = extractDsaSignature(currentQuestion);
        const response = await fetch('/api/execute', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            sourceCode: dsaCode,
            languageId: selectedLang?.id || 63,
            functionName: fnName,
            testCases: buildDsaTestPayload(false)
          })
        });

        const data = await response.json();

        if (!response.ok || !data.success) {
          throw new Error(data.error || 'Execution failed.');
        }

        evaluatedResults = data.results || [];
        setTestResults(evaluatedResults);
      }

      // Switch to results tab so user immediately sees evaluation outcome
      setRightTab('results');
      if (typeof window !== 'undefined' && window.innerWidth < 1024) {
        setMobileTab('console');
      }

      // Determine pass/fail
      const allPassed = evaluatedResults.length > 0 && evaluatedResults.every((r) => r.passed);

      // Question XP
      const questionXp = currentQuestion?.xp || currentQuestion?.points || 100;
      const questionId = currentQuestion?.id || 'q1';
      const submittedCode = isWebDev ? { html: htmlCode, css: cssCode, js: jsCode } : dsaCode;

      if (submitAnswer) {
        const res = await submitAnswer({
          world: world || 'forest',
          level: currentLevel || 1,
          questionId,
          code: submittedCode,
          passed: allPassed,
          results: evaluatedResults,
          points: questionXp
        });

        if (allPassed) {
          const awarded = res?.pointsAwarded ?? questionXp;
          setSubmitStatus({
            passed: true,
            message: res?.message || `Challenge solved! +${awarded} Points Awarded!`
          });
          if (onSolve) onSolve(questionId, awarded);
        } else {
          setSubmitStatus({
            passed: false,
            message: res?.message || 'Incorrect solution! Life lost. Check details below.'
          });
        }

        // Refresh submission history so the newly submitted attempt appears immediately
        loadSubmissionHistory(false);
      } else {
        if (allPassed) {
          setSubmitStatus({ passed: true, message: `All tests passed! +${questionXp} Points!` });
          if (onSolve) onSolve(questionId, questionXp);
        } else {
          setSubmitStatus({ passed: false, message: 'Tests did not pass.' });
        }
      }
    } catch (err) {
      console.error('Evaluation Error:', err);
      const errResult = [{ passed: false, error: err.message || 'An evaluation error occurred.' }];
      setTestResults(errResult);
      setSubmitStatus({ passed: false, message: err.message || 'Evaluation error' });
      setRightTab('results');
      if (typeof window !== 'undefined' && window.innerWidth < 1024) {
        setMobileTab('console');
      }
    } finally {
      setIsEvaluating(false);
    }
  };

  if (!mounted) {
    return (
      <div className="flex items-center justify-center h-full text-slate-400 font-mono text-xs">
        Initializing Workspace...
      </div>
    );
  }

  const passedCount = testResults.filter((t) => t.passed).length;
  const totalCount = testResults.length;

  return (
    <div className="flex flex-col h-full bg-slate-900 text-slate-100 p-2 sm:p-4 gap-3 sm:gap-4 font-sans select-none overflow-hidden">
      
      {/* HEADER BAR */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center bg-slate-800 p-3 sm:px-4 sm:pr-12 rounded-lg border border-slate-700 shrink-0 gap-3">
        <div>
          <div className="flex items-center gap-2 flex-wrap pr-8 sm:pr-0">
            <span className="text-lg">{currentQuestion?.icon || '📜'}</span>
            <h2 className="font-bold text-base sm:text-lg text-white leading-tight">
              {currentQuestion?.title || 'Coding Challenge'}
            </h2>
            <span className="text-[11px] font-mono font-bold px-2 py-0.5 rounded-full bg-amber-950/80 text-amber-300 border border-amber-600/50">
              +{currentQuestion?.xp || currentQuestion?.points || 100} XP
            </span>
            {currentQuestion?.difficulty && (
              <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-slate-700/80 text-slate-300 border border-slate-600">
                {currentQuestion.difficulty}
              </span>
            )}
          </div>
          <span className="text-[11px] sm:text-xs text-slate-400 font-mono">
            Mode: {isWebDev ? 'Web Development (HTML/CSS/JS)' : 'DSA Mode'}
          </span>
        </div>

        <div className="flex items-center justify-between sm:justify-end w-full sm:w-auto gap-2 flex-wrap">
          <button
            type="button"
            onClick={() => setShowBrief((prev) => !prev)}
            className={`hidden lg:inline-flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-semibold border transition cursor-pointer ${
              showBrief
                ? 'bg-indigo-950/60 border-indigo-500/60 text-indigo-200'
                : 'bg-slate-700/70 border-slate-600 text-slate-300 hover:text-white'
            }`}
            title="Toggle Problem Prompt, Hints & Past Code"
          >
            <span>📖</span>
            <span>{showBrief ? 'Hide Brief' : 'Show Brief'}</span>
          </button>

          {!isWebDev && dsaLanguages.length > 0 && (
            <select
              className="bg-slate-700 text-white px-2.5 py-1.5 rounded text-xs sm:text-sm border border-slate-600 focus:outline-none cursor-pointer"
              value={selectedLang?.id || defaultLang.id}
              onChange={(e) => {
                const selectedId = Number(e.target.value);
                const lang = dsaLanguages.find((l) => Number(l.id) === selectedId);
                if (lang) {
                  // Save current language draft before switching
                  const currentId = selectedLang?.id || defaultLang.id;
                  const updatedDrafts = { ...dsaDraftsByLang, [currentId]: dsaCode };
                  const nextCode =
                    updatedDrafts[selectedId] !== undefined
                      ? updatedDrafts[selectedId]
                      : generateDsaStarterCode(currentQuestion, selectedId);
                  setDsaDraftsByLang({ ...updatedDrafts, [selectedId]: safeString(nextCode) });
                  setSelectedLang(lang);
                  setDsaCode(safeString(nextCode));
                }
              }}
            >
              {dsaLanguages.map((lang) => (
                <option key={lang.id} value={lang.id}>{lang.name}</option>
              ))}
            </select>
          )}

          {!isWebDev && examplesList.length > 0 && (
            <button
              type="button"
              onClick={handleRunExamples}
              disabled={isEvaluating}
              className="bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white px-3 py-1.5 sm:py-2 rounded font-semibold text-xs transition cursor-pointer"
              title="Test your code against visible examples without losing a life"
            >
              ▶ Run Examples
            </button>
          )}

          <button
            type="button"
            onClick={resetToStarterCode}
            className="bg-slate-700 hover:bg-slate-600 text-slate-200 px-3 py-1.5 sm:py-2 rounded font-semibold text-xs border border-slate-600 transition cursor-pointer"
            title="Reset editor to starter code"
          >
            ↺ Reset
          </button>

          <button
            onClick={handleRunEvaluation}
            disabled={isEvaluating}
            className={`text-white px-4 sm:px-5 py-1.5 sm:py-2 rounded font-semibold text-xs sm:text-sm transition cursor-pointer disabled:opacity-50 ml-auto sm:ml-0 shadow-md ${
              isEvaluating
                ? 'bg-amber-600 cursor-wait'
                : 'bg-emerald-600 hover:bg-emerald-500'
            }`}
          >
            {isEvaluating ? 'Evaluating...' : 'Submit & Test'}
          </button>
        </div>
      </div>

      {/* MOBILE TOP NAVIGATION */}
      <div className="flex lg:hidden bg-slate-800 p-1 rounded-lg border border-slate-700 shrink-0 text-xs font-semibold">
        <button
          onClick={() => setMobileTab('brief')}
          className={`flex-1 py-1.5 rounded transition ${mobileTab === 'brief' ? 'bg-indigo-600 text-white' : 'text-slate-400'}`}
        >
          Problem
        </button>
        <button
          onClick={() => setMobileTab('code')}
          className={`flex-1 py-1.5 rounded transition ${mobileTab === 'code' ? 'bg-indigo-600 text-white' : 'text-slate-400'}`}
        >
          Editor
        </button>
        {isWebDev && (
          <button
            onClick={() => setMobileTab('preview')}
            className={`flex-1 py-1.5 rounded transition ${mobileTab === 'preview' ? 'bg-indigo-600 text-white' : 'text-slate-400'}`}
          >
            Preview
          </button>
        )}
        <button
          onClick={() => setMobileTab('console')}
          className={`flex-1 py-1.5 rounded transition ${mobileTab === 'console' ? 'bg-indigo-600 text-white' : 'text-slate-400'}`}
        >
          Results {totalCount > 0 && `(${passedCount}/${totalCount})`}
        </button>
      </div>

      {/* WORKSPACE AREA */}
      <div className="flex flex-col lg:flex-row gap-3 sm:gap-4 flex-1 min-h-0">

        {/* PROBLEM BRIEF / EXAMPLES / HINTS / PAST CODE DRAWER */}
        <div className={`flex-col bg-slate-800 rounded-lg border border-slate-700 overflow-hidden min-h-0 lg:w-80 xl:w-96 shrink-0 ${
          mobileTab === 'brief'
            ? 'flex flex-1'
            : showBrief
              ? 'hidden lg:flex'
              : 'hidden'
        }`}>
          {/* Drawer Tabs */}
          <div className="flex border-b border-slate-700 bg-slate-900/40 shrink-0">
            {[
              { id: 'problem', label: 'Problem' },
              { id: 'hints', label: `Hints (${hintsList.length})` },
              { id: 'history', label: `Past Code (${submissions.length})` }
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setBriefTab(tab.id);
                  if (tab.id === 'history') loadSubmissionHistory(false);
                }}
                className={`flex-1 py-2.5 px-2 text-xs font-bold border-b-2 transition cursor-pointer ${
                  briefTab === tab.id
                    ? 'border-indigo-500 bg-slate-800 text-white'
                    : 'border-transparent text-slate-400 hover:text-slate-200'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Drawer Content */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 text-xs select-text">
            {briefTab === 'problem' && (
              <>
                {Array.isArray(currentQuestion?.tags) && currentQuestion.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {currentQuestion.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-slate-900/70 text-emerald-300 border border-slate-700"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}

                <div>
                  <h3 className="text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-1.5 font-bold">
                    Challenge Prompt
                  </h3>
                  <p className="text-sm text-slate-200 leading-relaxed whitespace-pre-wrap">
                    {currentQuestion?.description || 'Complete the challenge in the editor.'}
                  </p>
                </div>

                {/* Examples (DSA or explicit examples) */}
                {examplesList.length > 0 && (
                  <div className="space-y-2.5">
                    <h3 className="text-[11px] font-mono uppercase tracking-wider text-slate-400 font-bold">
                      Examples
                    </h3>
                    {examplesList.map((ex, idx) => (
                      <div
                        key={idx}
                        className="bg-slate-900/70 border border-slate-700/80 rounded-lg p-3 font-mono space-y-1.5"
                      >
                        <div className="text-[11px] font-bold text-indigo-300">Example {idx + 1}</div>
                        <div>
                          <span className="text-slate-400">Input: </span>
                          <code className="text-emerald-300 break-all">{JSON.stringify(ex.input)}</code>
                        </div>
                        <div>
                          <span className="text-slate-400">Output: </span>
                          <code className="text-amber-300 break-all">{JSON.stringify(ex.output)}</code>
                        </div>
                        {ex.explanation && (
                          <p className="text-[11px] text-slate-400 font-sans pt-0.5">
                            {ex.explanation}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                )}

                {/* Constraints */}
                {constraints && (
                  <div className="bg-slate-900/50 border border-slate-700/70 rounded-lg p-3 space-y-1 font-mono text-[11px]">
                    <div className="text-slate-400 font-bold uppercase mb-1">Constraints</div>
                    {constraints.inputConstraints && (
                      <div className="text-slate-300">Input: {constraints.inputConstraints}</div>
                    )}
                    {constraints.timeComplexity && (
                      <div className="text-slate-400">Target Time: {constraints.timeComplexity}</div>
                    )}
                    {constraints.spaceComplexity && (
                      <div className="text-slate-400">Target Space: {constraints.spaceComplexity}</div>
                    )}
                  </div>
                )}
              </>
            )}

            {briefTab === 'hints' && (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-[11px] font-mono uppercase tracking-wider text-slate-400 font-bold">
                    Step-by-Step Hints
                  </h3>
                  {hintsList.length > 0 && revealedHints < hintsList.length && (
                    <button
                      type="button"
                      onClick={() => setRevealedHints((n) => Math.min(hintsList.length, n + 1))}
                      className="text-[11px] bg-amber-600/20 hover:bg-amber-600/30 text-amber-300 border border-amber-500/40 px-2.5 py-1 rounded font-semibold cursor-pointer transition"
                    >
                      Reveal Hint #{revealedHints + 1}
                    </button>
                  )}
                </div>

                {hintsList.length === 0 ? (
                  <p className="text-slate-500 font-mono py-4">No hints available for this challenge.</p>
                ) : (
                  <div className="space-y-2.5">
                    {hintsList.map((hint, idx) => {
                      const isRevealed = idx < revealedHints;
                      return (
                        <div
                          key={idx}
                          className={`rounded-lg border p-3 transition ${
                            isRevealed
                              ? 'bg-amber-950/20 border-amber-600/40 text-amber-100'
                              : 'bg-slate-900/60 border-slate-700/70 text-slate-500'
                          }`}
                        >
                          <div className="flex items-center justify-between mb-1">
                            <span className="font-mono font-bold text-[11px] text-amber-400">
                              💡 Hint {idx + 1}
                            </span>
                            {!isRevealed && (
                              <button
                                type="button"
                                onClick={() => setRevealedHints(idx + 1)}
                                className="text-[10px] text-amber-300 underline cursor-pointer"
                              >
                                Show
                              </button>
                            )}
                          </div>
                          {isRevealed ? (
                            <p className="leading-relaxed font-mono text-xs break-words">{hint}</p>
                          ) : (
                            <p className="italic text-[11px]">Click &ldquo;Show&rdquo; to reveal this hint.</p>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {briefTab === 'history' && (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-[11px] font-mono uppercase tracking-wider text-slate-400 font-bold">
                    Past Submissions
                  </h3>
                  <button
                    type="button"
                    onClick={() => loadSubmissionHistory(false)}
                    className="text-[11px] text-indigo-300 hover:text-indigo-200 cursor-pointer"
                  >
                    ↻ Refresh
                  </button>
                </div>

                {loadingSubmissions ? (
                  <p className="text-slate-400 font-mono py-4">Loading submission history...</p>
                ) : submissions.length === 0 ? (
                  <div className="text-slate-500 font-mono py-6 text-center bg-slate-900/40 rounded-lg border border-slate-700/50">
                    No submissions saved yet for this question.
                  </div>
                ) : (
                  <div className="space-y-2.5">
                    {submissions.map((sub, idx) => {
                      const webObj = isWebDev ? parseWebSubmissionCode(sub.code) : null;
                      const previewText = webObj
                        ? [
                            webObj.html ? `<!-- HTML -->\n${webObj.html}` : '',
                            webObj.css ? `/* CSS */\n${webObj.css}` : '',
                            webObj.js ? `// JS\n${webObj.js}` : ''
                          ]
                            .filter(Boolean)
                            .join('\n')
                        : safeString(sub.code);

                      return (
                        <div
                          key={sub.id || idx}
                          className={`rounded-lg border p-3 space-y-2 ${
                            sub.passed
                              ? 'bg-emerald-950/25 border-emerald-700/50'
                              : 'bg-rose-950/20 border-rose-800/50'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className={`font-bold text-xs ${sub.passed ? 'text-emerald-300' : 'text-rose-300'}`}>
                              {sub.passed ? '✅ Passed' : '❌ Failed'}
                            </span>
                            <span className="text-[10px] text-slate-400 font-mono">
                              {formatSubmissionTime(sub.submitted_at)}
                            </span>
                          </div>

                          <pre className="bg-slate-950/80 border border-slate-800 rounded p-2 text-[11px] font-mono text-slate-300 overflow-x-auto max-h-28 whitespace-pre-wrap break-words">
                            {previewText || '(empty)'}
                          </pre>

                          <button
                            type="button"
                            onClick={() => {
                              if (applySubmissionToEditor(sub)) {
                                setSubmitStatus({
                                  passed: sub.passed,
                                  message: `Loaded ${sub.passed ? 'passing' : 'previous'} attempt into editor.`
                                });
                                if (typeof window !== 'undefined' && window.innerWidth < 1024) {
                                  setMobileTab('code');
                                }
                              }
                            }}
                            className="w-full py-1.5 rounded bg-slate-700 hover:bg-indigo-600 text-white text-[11px] font-semibold transition cursor-pointer"
                          >
                            Load into Editor
                          </button>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* EDITOR + PREVIEW/RESULTS GRID */}
        <div className={`grid grid-cols-1 lg:grid-cols-2 gap-4 flex-1 min-h-0 ${
          mobileTab === 'brief' ? 'hidden lg:grid' : 'grid'
        }`}>
        
          {/* MIDDLE COLUMN: MONACO CODE EDITOR */}
          <div className={`flex-col bg-slate-800 rounded-lg border border-slate-700 overflow-hidden min-h-0 ${
            mobileTab === 'code' ? 'flex flex-1' : 'hidden lg:flex'
          }`}>
            {isWebDev ? (
              <>
                {/* HTML / CSS / JS Tabs */}
                <div className="flex border-b border-slate-700 bg-slate-850 shrink-0">
                  {[
                    { id: 'html', label: 'HTML', color: 'text-orange-400' },
                    { id: 'css', label: 'CSS', color: 'text-blue-400' },
                    { id: 'js', label: 'JS', color: 'text-yellow-400' }
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveWebTab(tab.id)}
                      className={`px-4 py-2 text-xs font-bold tracking-wider border-b-2 transition cursor-pointer flex items-center gap-1.5 ${
                        activeWebTab === tab.id
                          ? 'border-indigo-500 bg-slate-800 text-white'
                          : 'border-transparent text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      <span className={`font-mono ${tab.color}`}>{tab.label}</span>
                    </button>
                  ))}
                </div>

                <div className="flex-1 min-h-0 relative">
                  <Editor
                    height="100%"
                    theme="vs-dark"
                    language={getActiveWebDevLanguage()}
                    value={getActiveWebDevCode()}
                    onChange={handleWebDevCodeChange}
                    options={editorOptions}
                    loading={<div className="p-4 text-xs font-mono text-slate-400">Loading Editor...</div>}
                  />
                </div>
              </>
            ) : (
              <div className="flex-1 min-h-0 relative">
                <Editor
                  height="100%"
                  theme="vs-dark"
                  language={selectedLang.key || 'javascript'}
                  value={safeString(dsaCode)}
                  onChange={(value) => setDsaCode(value || '')}
                  options={editorOptions}
                  loading={<div className="p-4 text-xs font-mono text-slate-400">Loading Editor...</div>}
                />
              </div>
            )}
          </div>

          {/* RIGHT COLUMN: PREVIEW & RESULTS PANELS */}
          <div className={`flex-col gap-3 min-h-0 ${
            mobileTab !== 'code' && mobileTab !== 'brief' ? 'flex flex-1' : 'hidden lg:flex'
          }`}>
            
            {/* TAB HEADER FOR DESKTOP (PREVIEW vs RESULTS vs SPLIT) */}
            {isWebDev && (
              <div className="hidden lg:flex items-center justify-between bg-slate-800 px-3 py-1.5 rounded-lg border border-slate-700 shrink-0">
                <div className="flex gap-1 text-xs">
                  <button
                    onClick={() => setRightTab('preview')}
                    className={`px-3 py-1 rounded transition font-semibold cursor-pointer ${
                      rightTab === 'preview'
                        ? 'bg-indigo-600 text-white'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    🌐 Live Preview
                  </button>
                  <button
                    onClick={() => setRightTab('results')}
                    className={`px-3 py-1 rounded transition font-semibold cursor-pointer ${
                      rightTab === 'results'
                        ? 'bg-indigo-600 text-white'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    🧪 Results {totalCount > 0 && `(${passedCount}/${totalCount})`}
                  </button>
                  <button
                    onClick={() => setRightTab('split')}
                    className={`px-3 py-1 rounded transition font-semibold cursor-pointer ${
                      rightTab === 'split'
                        ? 'bg-indigo-600 text-white'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    ◫ Split View
                  </button>
                </div>

                {submitStatus && (
                  <span className={`text-[11px] font-mono font-semibold px-2 py-0.5 rounded ${
                    submitStatus.passed
                      ? 'bg-emerald-950 text-emerald-300 border border-emerald-700/60'
                      : 'bg-rose-950 text-rose-300 border border-rose-700/60'
                  }`}>
                    {submitStatus.passed ? '✓ PASSED' : '✗ FAILED'}
                  </span>
                )}
              </div>
            )}

            {/* LIVE PREVIEW IFRAME */}
            {isWebDev && (
              <div className={`bg-white rounded-lg border border-slate-700 overflow-hidden relative shadow-inner ${
                mobileTab === 'preview'
                  ? 'flex-1 h-full'
                  : rightTab === 'preview'
                    ? 'flex-1 h-full'
                    : rightTab === 'split'
                      ? 'h-1/2 shrink-0'
                      : 'hidden'
              }`}>
                <div className="absolute top-2 right-2 text-[10px] bg-slate-900/80 text-slate-200 px-2 py-0.5 rounded z-10 font-mono shadow">
                  Live DOM Preview
                </div>
                <iframe
                  ref={iframeRef}
                  title="Web Dev Sandbox Preview"
                  sandbox="allow-scripts allow-same-origin"
                  className="w-full h-full border-none bg-white"
                />
              </div>
            )}

            {/* RESULTS TAB / CONSOLE */}
            <div className={`bg-slate-800 p-4 rounded-lg border border-slate-700 overflow-y-auto ${
              !isWebDev
                ? 'h-full flex-1'
                : mobileTab === 'console'
                  ? 'h-full flex-1'
                  : rightTab === 'results'
                    ? 'flex-1 h-full'
                    : rightTab === 'split'
                      ? 'h-1/2 flex-1'
                      : 'hidden'
            }`}>
              
              {/* STATUS BANNER */}
              {submitStatus && (
                <div className={`p-3 rounded-lg mb-3 border text-xs font-semibold flex items-center justify-between ${
                  submitStatus.passed
                    ? 'bg-emerald-950/60 border-emerald-600 text-emerald-200'
                    : 'bg-rose-950/60 border-rose-600 text-rose-200'
                }`}>
                  <span>{submitStatus.message}</span>
                  <span className="text-sm">{submitStatus.passed ? '🎉' : '⚠️'}</span>
                </div>
              )}

              <div className="flex flex-wrap justify-between items-center gap-2 mb-3">
                <div className="flex items-center gap-2">
                  <h3 className="font-semibold text-slate-200 text-sm tracking-wide">
                    Evaluation Results
                  </h3>
                  {lastRunType && (
                    <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full border ${
                      lastRunType === 'examples'
                        ? 'bg-indigo-950/70 text-indigo-300 border-indigo-600/50'
                        : 'bg-slate-900 text-slate-300 border-slate-600'
                    }`}>
                      {lastRunType === 'examples' ? 'Example Run (Free)' : 'Full Submission'}
                    </span>
                  )}
                </div>
                {totalCount > 0 && (
                  <span className={`text-xs font-mono font-bold px-2.5 py-0.5 rounded ${
                    passedCount === totalCount
                      ? 'bg-emerald-900/60 text-emerald-300 border border-emerald-700/50'
                      : 'bg-rose-950/60 text-rose-300 border border-rose-700/50'
                  }`}>
                    {passedCount} / {totalCount} Passed
                  </span>
                )}
              </div>

              {testResults.length === 0 ? (
                <div className="text-center py-8 text-slate-500 font-mono text-xs">
                  <p>
                    {isWebDev
                      ? 'Click "Submit & Test" to evaluate your HTML/CSS/JS.'
                      : 'Click "Run Examples" to test freely, or "Submit & Test" to evaluate all cases.'}
                  </p>
                  <p className="text-[11px] text-slate-600 mt-1">
                    {isWebDev
                      ? 'Live preview updates automatically as you type.'
                      : 'Console output (console.log / print / cout / System.out) is captured per test case.'}
                  </p>
                </div>
              ) : (
                <div className="flex flex-col gap-2.5 select-text">
                  {testResults.map((res, idx) => (
                    <div
                      key={idx}
                      className={`p-3 rounded-lg border text-xs font-mono transition ${
                        res.passed
                          ? 'bg-emerald-950/25 border-emerald-700/50 text-emerald-200'
                          : 'bg-rose-950/25 border-rose-700/50 text-rose-200'
                      }`}
                    >
                      <div className="flex flex-wrap justify-between items-center gap-2 mb-1.5">
                        <span className="font-bold flex items-center gap-1.5">
                          {res.passed ? '✅' : '❌'}{' '}
                          {res.description || res.caseLabel || `Test #${idx + 1}`}
                        </span>
                        <div className="flex items-center gap-2">
                          {res.statusLabel && (
                            <span className={`text-[10px] px-2 py-0.5 rounded font-semibold ${
                              res.passed
                                ? 'bg-emerald-900/60 text-emerald-300'
                                : 'bg-rose-900/60 text-rose-300'
                            }`}>
                              {res.statusLabel}
                            </span>
                          )}
                          {res.executionTime && (
                            <span className="text-[10px] text-slate-400">⏱ {res.executionTime}</span>
                          )}
                        </div>
                      </div>

                      {res.input !== undefined && (
                        <div className="text-[11px] text-slate-300 space-y-1 mt-1.5 bg-slate-950/60 p-2.5 rounded border border-slate-800/80">
                          <div className="break-all">
                            <span className="text-slate-400">Input:    </span>
                            <span className="text-slate-200">{JSON.stringify(res.input)}</span>
                          </div>
                          <div className="break-all">
                            <span className="text-slate-400">Expected: </span>
                            <span className="text-emerald-300">{JSON.stringify(res.expected)}</span>
                          </div>
                          {res.actual !== undefined && (
                            <div className="break-all">
                              <span className="text-slate-400">Actual:   </span>
                              <span className={res.passed ? 'text-emerald-300' : 'text-rose-300'}>
                                {JSON.stringify(res.actual)}
                              </span>
                            </div>
                          )}
                        </div>
                      )}

                      {Array.isArray(res.logs) && res.logs.length > 0 && (
                        <div className="mt-2 bg-slate-950/80 border border-slate-700/80 rounded p-2 text-[11px]">
                          <div className="text-[10px] text-indigo-300 font-bold uppercase mb-1">
                            Console Output (stdout)
                          </div>
                          <pre className="text-slate-300 whitespace-pre-wrap break-words">
                            {res.logs.join('\n')}
                          </pre>
                        </div>
                      )}

                      {res.error && (
                        <pre className="text-rose-300 mt-2 bg-rose-950/50 p-2.5 rounded border border-rose-900/60 whitespace-pre-wrap break-words text-[11px]">
                          {res.error}
                        </pre>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
