// ==UserScript==
// @name     steamcommunity.com linkfilter disabler
// @version  1.1
// @icon     https://steamcommunity.com/favicon.ico
// @match    *://steamcommunity.com/linkfilter/*
// @grant    none
// @run-at   document-start
// ==/UserScript==

(() => {
  'use strict';
  let searchParams = new URLSearchParams(window.location.search);
  let url = searchParams.get('url');
  if (url) {
    window.location.replace(url);
  }
})();
