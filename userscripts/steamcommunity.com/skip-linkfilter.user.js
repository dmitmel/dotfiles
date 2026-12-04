// ==UserScript==
// @name        Skip the linkfilter on steamcommunity.com
// @namespace   https://github.com/dmitmel
// @version     1.1
// @description Automatically skips the "Continue to external site" prompt that appears for outgoing links
// @author      dmitmel
// @icon        https://steamcommunity.com/favicon.ico
// @match       *://steamcommunity.com/linkfilter/*
// @grant       none
// @run-at      document-start
// ==/UserScript==

(() => {
  'use strict';
  let searchParams = new URLSearchParams(window.location.search);
  let url = searchParams.get('url');
  if (url) {
    window.location.replace(url);
  }
})();
