// ==UserScript==
// @name        Set the theme on GitHub.com without login
// @namespace   https://github.com/dmitmel
// @version     1.1
// @description Sets my preferred theme on GitHub.com without the need for logging in
// @author      dmitmel
// @icon        https://github.githubassets.com/favicons/favicon-dark.svg
// @match       *://github.com/*
// @match       *://gist.github.com/*
// @grant       none
// @run-at      document-start
// ==/UserScript==

(() => {
  'use strict';

  let $html = document.documentElement;
  $html.dataset.colorMode = 'dark';
  $html.dataset.darkTheme = 'dark_dimmed';
  $html.dataset.lightTheme = 'light';
})();
