// ==UserScript==
// @name     GitHub icon vertical alignment fix
// @version  1.4
// @icon     https://github.githubassets.com/favicons/favicon-dark.svg
// @match    *://github.com/*
// @match    *://gist.github.com/*
// @grant    GM_addStyle
// @run-at   document-end
// ==/UserScript==

(() => {
  'use strict';
  GM_addStyle(`
    .btn-sm .octicon {
      vertical-align: middle;
    }
  `);
})();
