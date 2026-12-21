#!/usr/bin/env node
/// <reference types="node" />
import * as fs from 'fs';
import Path from 'path';
import Url from 'url';
import * as terser from 'terser';
import * as babelCodeFrame from '@babel/code-frame';
import * as sass from 'sass';

const __dirname = Path.dirname(Url.fileURLToPath(import.meta.url));

// eslint-disable-next-line require-await
async function main() {
  let templatePath = Path.resolve(__dirname, 'template.xslt');
  let stylesheetPath = Path.resolve(__dirname, 'styles.scss');
  let scriptPath = Path.resolve(__dirname, 'script.js');

  let stylesheetCompiled = '';
  try {
    let result = sass.compile(stylesheetPath, {
      style: 'compressed',
      importers: [new sass.NodePackageImporter()],
    });
    stylesheetCompiled = result.css;
  } catch (error) {
    if (error instanceof sass.Exception) {
      // The message of this error will already be nicely formatted by Dart-Sass
      // to include the file, location and the line of code where the error has
      // occurred + the Sass import stack.
      console.error(error.message);
      return 1;
    } else {
      throw error;
    }
  }

  let scriptSrc = fs.readFileSync(scriptPath, 'utf8');
  let scriptCompiled = '';
  try {
    let input = { [scriptPath]: scriptSrc };
    // There is no point in calling the asynchronous `terser.minify()` function
    // as Terser has not contained *any* async code for a long time now
    // <https://github.com/terser/terser/blob/v5.51.4/CHANGELOG.md?plain=1#L247>
    let result = terser.minify_sync(input, { mangle: false });
    scriptCompiled = result.code;
  } catch (error) {
    if (error.name === 'SyntaxError') {
      let location = { start: { line: error.line, column: error.col } };
      let message = `${error.name}: ${error.filename}:${error.line}:${error.col}: ${error.message}`;
      let code = babelCodeFrame.codeFrameColumns(scriptSrc, location, { highlightCode: true });
      if (code.length > 0) {
        message = `${message}\n\n${code}\n`;
      }
      console.error(message);
      return 1;
    } else {
      throw error;
    }
  }

  let templateSrc = fs.readFileSync(templatePath, 'utf8');
  let templateCompiled = templateSrc.replace(
    /(<!--\s*include\s+(\S+)\s+start\s*-->)[^]*(<!--\s*include\s+\2\s+end\s*-->)/g,
    (matched, includeStart, includedFile, includeEnd, matchedOffset) => {
      let code = null;
      let wordCharRegex = null;
      if (includedFile === 'styles.css') {
        code = stylesheetCompiled;
        wordCharRegex = /[A-Za-z0-9_\-#]/;
      } else if (includedFile === 'script.js') {
        code = scriptCompiled;
        wordCharRegex = /[A-Za-z0-9_$]/;
      } else {
        return matched;
      }

      // return `${includeStart}<![CDATA[${code}]]>${includeEnd}`;

      let prevLineEnd = templateSrc.lastIndexOf('\n', matchedOffset);
      let [indent] = templateSrc.slice(prevLineEnd + 1).match(/^\s*/);

      let xmlLines = [];
      // Note that wrapped text is not what gets interpreted by the browser, I
      // only wrap it to avoid having very long lines in the source code of the
      // XSLT template (long lines can easily grind syntax highlighting in Vim
      // to a halt). After the template is evaluated, the text that had been
      // broken up is re-assembled back into a single minified long line.
      let wrapWidth = 80;
      for (let line of wrapText(code, wrapWidth, wordCharRegex)) {
        xmlLines.push(`${indent}  <xsl:text>${xmlEscape(line)}</xsl:text>`);
      }
      return `${includeStart}\n${xmlLines.join('\n')}\n${indent}${includeEnd}`;
    },
  );
  fs.writeFileSync(templatePath, templateCompiled);

  return 0;
}

/**
 * @param {string} text
 * @param {number} width
 * @param {RegExp} wordCharRegex
 * @returns {Generator<string>}
 */
function* wrapText(text, width, wordCharRegex) {
  let lineStart = 0;
  let wordStart = 0;
  let inWord = false;
  for (let i = 0, len = text.length; i < len; i++) {
    if (!wordCharRegex.test(text.charAt(i))) {
      // On a boundary
      inWord = false;
    } else if (!inWord) {
      // Just entered a word, mark it
      inWord = true;
      wordStart = i;
    }
    let insertBreakAt = -1;
    if (i - lineStart >= width) {
      // The line started overflowing
      if (!inWord) {
        // Text can be broken freely on boundaries
        insertBreakAt = i;
      } else if (wordStart > lineStart) {
        // But if we are in a word, check if it isn't the first one on the line
        insertBreakAt = wordStart;
      }
    }
    if (i + 1 === text.length) {
      // This will emit the final line
      insertBreakAt = i + 1;
    }
    if (insertBreakAt > 0) {
      let line = text.slice(lineStart, insertBreakAt);
      lineStart = insertBreakAt;
      yield line;
    }
  }
}

/**
 * <https://github.com/python/cpython/blob/v3.10.3/Lib/html/__init__.py#L12-L25>
 * @param {string} s
 * @param {?boolean} quote
 * @returns {string}
 */
function xmlEscape(s, quote = false) {
  s = s.replace(/&/g, '&amp;');
  s = s.replace(/</g, '&lt;');
  s = s.replace(/>/g, '&gt;');
  if (quote) {
    s = s.replace(/"/g, '&quot;');
    s = s.replace(/'/g, '&#x27;');
  }
  return s;
}

main().then(
  (code) => {
    process.exitCode = code;
  },
  (error) => {
    console.error(error);
    process.exitCode = 1;
  },
);
