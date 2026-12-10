/**
 * Parses CSS into normalized { atRule, selector, prop, val } declarations,
 * properly handling nested blocks such as @media and @keyframes.
 */
export function extractCssDeclarations(cssString) {
  if (!cssString) return [];
  const cleanCss = cssString.replace(/\/\*[\s\S]*?\*\//g, '');
  const declarations = [];

  function parseBlock(blockText, currentAtRule = null) {
    let i = 0;
    const len = blockText.length;

    while (i < len) {
      const openBrace = blockText.indexOf('{', i);
      if (openBrace === -1) break;

      const header = blockText.slice(i, openBrace).trim().toLowerCase().replace(/\s+/g, ' ');

      // Find matching closing brace
      let depth = 1;
      let j = openBrace + 1;
      while (j < len && depth > 0) {
        if (blockText[j] === '{') depth++;
        else if (blockText[j] === '}') depth--;
        j++;
      }

      const body = blockText.slice(openBrace + 1, j - 1);

      if (body.includes('{')) {
        // Nested at-rule such as @media or @keyframes
        const nextAtRule = header.startsWith('@') ? header : currentAtRule;
        parseBlock(body, nextAtRule);
      } else if (header) {
        const decls = body.split(';');
        for (const d of decls) {
          const colonIdx = d.indexOf(':');
          if (colonIdx !== -1) {
            const prop = d.slice(0, colonIdx).trim().toLowerCase();
            const val = d.slice(colonIdx + 1).trim().toLowerCase().replace(/\s+/g, ' ');
            if (prop && val) {
              declarations.push({ atRule: currentAtRule, selector: header, prop, val });
            }
          }
        }
      }

      i = j;
    }
  }

  parseBlock(cleanCss);

  // Fallback for loose declarations written without a selector block
  if (declarations.length === 0 && cleanCss.includes(':') && !cleanCss.includes('{')) {
    const decls = cleanCss.split(';');
    for (const d of decls) {
      const colonIdx = d.indexOf(':');
      if (colonIdx !== -1) {
        const prop = d.slice(0, colonIdx).trim().toLowerCase();
        const val = d.slice(colonIdx + 1).trim().toLowerCase().replace(/\s+/g, ' ');
        if (prop && val) {
          declarations.push({ atRule: null, selector: '*', prop, val });
        }
      }
    }
  }

  return declarations;
}

function normalizeJsSnippet(str) {
  return (str || '')
    .replace(/\/\/.*$/gm, '')
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/['"`]/g, "'")
    .replace(/;/g, '')
    .replace(/\s+/g, ' ')
    .replace(/\s*([{}()[\],:<>=+\-*/!&|.?])\s*/g, '$1')
    .trim();
}

function normalizeAtRule(atRule) {
  if (!atRule) return '';
  return atRule.replace(/\s*([():,])\s*/g, '$1').replace(/\s+/g, ' ').trim();
}

/**
 * Evaluates Web Development (HTML, CSS, JS) solutions against:
 * 1. An explicit testSuite (assertions)
 * 2. An answer specification (answer.html, answer.css, answer.js)
 */
export async function evaluateWebDevProblem({
  html = '',
  css = '',
  js = '',
  testSuite = [],
  question = null,
  iframeElement = null
}) {
  const results = [];
  const currentQuestion = question || {};
  const expectedAnswer = currentQuestion.answer || {};

  // 1. Update the preview iframe if provided
  if (iframeElement) {
    const combinedDocument = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8" />
          <base href="${typeof window !== 'undefined' ? window.location.origin : ''}/" />
          <style>${css || ''}</style>
        </head>
        <body>
          ${html || ''}
          <script>
            try {
              ${js || ''}
            } catch (err) {
              console.error("User JS Sandbox Error:", err);
            }
          </script>
        </body>
      </html>
    `;
    iframeElement.srcdoc = combinedDocument;
  }

  await new Promise((resolve) => setTimeout(resolve, 80));

  // 2. If an explicit testSuite with assertions exists, run them
  if (testSuite && testSuite.length > 0) {
    const parser = new DOMParser();
    const userDoc = parser.parseFromString(html, 'text/html');

    for (let i = 0; i < testSuite.length; i++) {
      const test = testSuite[i];
      const startTime = performance.now();

      try {
        let passed = false;
        if (typeof test.assertion === 'string') {
          const fn = new Function('document', `return ${test.assertion}`);
          passed = Boolean(fn(userDoc));
        } else if (typeof test.test === 'function') {
          passed = Boolean(test.test(userDoc));
        }

        const duration = (performance.now() - startTime).toFixed(1);
        results.push({
          testCaseIndex: i + 1,
          passed,
          description: test.description || `Test Assertion #${i + 1}`,
          executionTime: `${duration}ms`,
          error: passed ? null : test.error || 'Assertion returned false.'
        });
      } catch (err) {
        results.push({
          testCaseIndex: i + 1,
          passed: false,
          description: test.description || `Test Assertion #${i + 1}`,
          error: err.message
        });
      }
    }
    return results;
  }

  // 3. Evaluate against expected answer (HTML, CSS, JS)
  let evaluatedAny = false;

  // A. Check HTML
  if (expectedAnswer.html) {
    evaluatedAny = true;
    const stripAll = s => (s || '').replace(/<!--[\s\S]*?-->/g, '').replace(/[^a-z0-9<>]/gi, '').toLowerCase();
    const cleanUser = (html || '').replace(/<!--[\s\S]*?-->/g, '').replace(/\s+/g, ' ').replace(/\s*\/>/g, '>').trim().toLowerCase();
    const cleanExp = expectedAnswer.html.replace(/<!--[\s\S]*?-->/g, '').replace(/\s+/g, ' ').replace(/\s*\/>/g, '>').trim().toLowerCase();

    if (
      cleanUser === cleanExp ||
      cleanUser.includes(cleanExp) ||
      (stripAll(html) && stripAll(expectedAnswer.html) && (
        stripAll(html) === stripAll(expectedAnswer.html) ||
        stripAll(html).includes(stripAll(expectedAnswer.html)) ||
        stripAll(expectedAnswer.html).includes(stripAll(html))
      ))
    ) {
      results.push({
        testCaseIndex: 1,
        passed: true,
        description: 'HTML structure and content matched successfully!'
      });
    } else {
      const parser = new DOMParser();
      const expDoc = parser.parseFromString(expectedAnswer.html, 'text/html');
      const userDoc = parser.parseFromString(html || '', 'text/html');

      const expectedElements = Array.from(expDoc.body.querySelectorAll('*'));

      if (expectedElements.length === 0) {
        const expText = expDoc.body.textContent.trim().toLowerCase();
        const userText = userDoc.body.textContent.trim().toLowerCase();
        const passed = userText.includes(expText);
        results.push({
          testCaseIndex: results.length + 1,
          passed,
          description: `HTML Content Check`,
          error: passed ? null : `Expected HTML to contain: "${expDoc.body.textContent.trim()}"`
        });
      } else {
        expectedElements.forEach((expectedEl) => {
          const tagName = expectedEl.tagName.toLowerCase();
          const candidateEls = Array.from(userDoc.body.getElementsByTagName(tagName));

          if (candidateEls.length === 0) {
            results.push({
              testCaseIndex: results.length + 1,
              passed: false,
              description: `<${tagName}> Element Check`,
              error: `Missing required <${tagName}> element in your HTML.`
            });
            return;
          }

          const reqAttrs = Array.from(expectedEl.attributes);
          const reqText = expectedEl.textContent.trim();

          let bestScore = -1;
          let missingReason = '';

          for (const candidate of candidateEls) {
            let score = 0;
            const candidateMissing = [];

            for (const attr of reqAttrs) {
              const attrName = attr.name.toLowerCase();
              const attrVal = attr.value.trim().toLowerCase();

              if (!candidate.hasAttribute(attrName)) {
                candidateMissing.push(`Missing attribute '${attrName}'`);
              } else {
                const userVal = candidate.getAttribute(attrName).trim().toLowerCase();
                if (attrVal && userVal !== attrVal) {
                  candidateMissing.push(`Attribute '${attrName}' is "${userVal}", expected "${attrVal}"`);
                } else {
                  score++;
                }
              }
            }

            if (reqText) {
              const normReqText = reqText.replace(/\s+/g, ' ').trim().toLowerCase();
              const normCandText = candidate.textContent.replace(/\s+/g, ' ').trim().toLowerCase();
              const cleanReq = reqText.replace(/[^a-z0-9]/gi, '').toLowerCase();
              const cleanCand = candidate.textContent.replace(/[^a-z0-9]/gi, '').toLowerCase();

              if (normCandText.includes(normReqText) || normReqText.includes(normCandText) || cleanCand.includes(cleanReq)) {
                score++;
              } else {
                candidateMissing.push(`Text content should include "${reqText}"`);
              }
            }

            if (score > bestScore) {
              bestScore = score;
              missingReason = candidateMissing.join(', ');
            }
          }

          const isMatch = missingReason === '';
          results.push({
            testCaseIndex: results.length + 1,
            passed: isMatch,
            description: `<${tagName}> Structure & Attributes`,
            error: isMatch ? null : missingReason || `Attributes or text did not match the requirements.`
          });
        });
      }
    }
  }

  // B. Check CSS
  if (expectedAnswer.css) {
    evaluatedAny = true;
    const expectedDecls = extractCssDeclarations(expectedAnswer.css);
    const userDecls = extractCssDeclarations(css || '');

    if (expectedDecls.length === 0) {
      const normExp = expectedAnswer.css.replace(/\s+/g, ' ').trim().toLowerCase();
      const normUser = (css || '').replace(/\s+/g, ' ').trim().toLowerCase();
      const passed = normUser.includes(normExp);
      results.push({
        testCaseIndex: results.length + 1,
        passed,
        description: `CSS Styling Check`,
        error: passed ? null : `CSS rules do not match the expected styling.`
      });
    } else {
      for (let i = 0; i < expectedDecls.length; i++) {
        const exp = expectedDecls[i];
        const matchFound = userDecls.some((u) => {
          const propMatches = u.prop === exp.prop;
          const valMatches = u.val.replace(/['"\s]/g, '') === exp.val.replace(/['"\s]/g, '');
          const selectorMatches =
            exp.selector === '*' ||
            u.selector === '*' ||
            u.selector.includes(exp.selector) ||
            exp.selector.includes(u.selector);
          const atRuleMatches =
            !exp.atRule ||
            normalizeAtRule(u.atRule) === normalizeAtRule(exp.atRule);
          return propMatches && valMatches && selectorMatches && atRuleMatches;
        });

        const scopeLabel = exp.atRule
          ? `${exp.atRule} -> ${exp.selector}`
          : exp.selector !== '*'
            ? exp.selector
            : '';

        results.push({
          testCaseIndex: results.length + 1,
          passed: matchFound,
          description: `CSS Rule: ${exp.prop}: ${exp.val}`,
          error: matchFound
            ? null
            : `Missing or incorrect CSS declaration: "${exp.prop}: ${exp.val}"${scopeLabel ? ` in ${scopeLabel}` : ''}`
        });
      }
    }
  }

  // C. Check JS
  if (expectedAnswer.js) {
    evaluatedAny = true;
    const normExp = normalizeJsSnippet(expectedAnswer.js);
    const normUser = normalizeJsSnippet(js);
    // Also support single-param arrow function without parentheses: e.g. `t=>t>800` vs `(t)=>t>800`
    const normExpNoParens = normExp.replace(/=\(([a-zA-Z0-9_$]+)\)=>/g, '=$1=>');
    const normUserNoParens = normUser.replace(/=\(([a-zA-Z0-9_$]+)\)=>/g, '=$1=>');

    const passed =
      Boolean(normExp) &&
      (normUser.includes(normExp) || normUserNoParens.includes(normExpNoParens));

    results.push({
      testCaseIndex: results.length + 1,
      passed,
      description: `JavaScript Logic Check`,
      error: passed ? null : `Expected script logic was not found.`
    });
  }

  // Never auto-pass if no evaluation criteria exist
  if (!evaluatedAny) {
    results.push({
      testCaseIndex: 1,
      passed: false,
      description: 'Challenge Evaluation Configuration',
      error: 'No test suite or expected answer is configured for this question.'
    });
  }

  return results;
}
