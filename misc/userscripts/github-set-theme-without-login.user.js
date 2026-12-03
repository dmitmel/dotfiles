// ==UserScript==
// @name     GitHub set theme without login
// @version  1.1
// @icon     https://github.githubassets.com/favicons/favicon-dark.svg
// @match    *://github.com/*
// @match    *://gist.github.com/*
// @grant    none
// @run-at   document-start
// ==/UserScript==

(() => {
  'use strict';

  let $html = document.documentElement;
  $html.dataset.colorMode = 'dark';
  $html.dataset.darkTheme = 'dark_dimmed';
  $html.dataset.lightTheme = 'light';
})();
