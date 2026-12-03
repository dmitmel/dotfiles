// ==UserScript==
// @name     GitHub icon vertical alignment fix
// @version  4
// @match    https://github.com/*
// @match    https://gist.github.com/*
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
