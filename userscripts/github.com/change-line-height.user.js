// ==UserScript==
// @name        Decrease the line height of code on GitHub
// @namespace   https://github.com/dmitmel
// @version     1.6
// @description This script is most likely broken now!
// @author      dmitmel
// @icon        https://github.githubassets.com/favicons/favicon-dark.svg
// @match       *://github.com/*
// @match       *://gist.github.com/*
// @grant       GM_addStyle
// @run-at      document-end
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
