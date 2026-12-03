// ==UserScript==
// @name     GitHub tab size 4
// @version  1.4
// @icon     https://github.githubassets.com/favicons/favicon-dark.svg
// @match    *://github.com/*
// @match    *://gist.github.com/*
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
