// ==UserScript==
// @name        Set tab size on GitHub.com to 4
// @namespace   https://github.com/dmitmel
// @version     1.4
// @description Sets my preferred tab size for code on GitHub.com without the need for logging in
// @author      dmitmel
// @icon        https://github.githubassets.com/favicons/favicon-dark.svg
// @match       *://github.com/*
// @match       *://gist.github.com/*
// @grant       GM_addStyle
// @run-at      document-end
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
