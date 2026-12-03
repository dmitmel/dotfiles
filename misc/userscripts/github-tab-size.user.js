// ==UserScript==
// @name     GitHub tab size 4
// @version  4
// @match    https://github.com/*
// @match    https://gist.github.com/*
// @grant    GM_addStyle
// @run-at   document-end
// ==/UserScript==

(() => {
  'use strict';

  const TAB_SIZE = '4';
  GM_addStyle(`
    * {
      -moz-tab-size: ${TAB_SIZE} !important;
      tab-size: ${TAB_SIZE} !important;
    }
  `);
})();
