// ==UserScript==
// @name        Fix vertical alignment of icons on GitHub
// @namespace   https://github.com/dmitmel
// @version     1.4
// @description NO LONGER NECESSARY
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
    .btn-sm .octicon {
      vertical-align: middle;
    }
  `);
})();
