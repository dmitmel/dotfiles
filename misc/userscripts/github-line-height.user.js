// ==UserScript==
// @name     GitHub line-height
// @version  6
// @grant    none
// @match    https://github.com/*
// @match    https://gist.github.com/*
// @grant    GM_addStyle
// @run-at   document-end
// ==/UserScript==

(() => {
  'use strict';
  GM_addStyle(`
    .blob-num,
    .blob-code,
    .markdown-body .highlight pre,
    .markdown-body pre,
    .cm-s-github-light .CodeMirror-lines,
    textarea.file-editor-textarea,
    .react-code-text,
    .react-code-cell,
    .react-code-cell > button,
    .react-code-blob-table .react-code-cell,
    .react-code-blob-table .react-code-cell > button
    {
      line-height: 1.2;
    }
  `);
})();
