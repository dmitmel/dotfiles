// ==UserScript==
// @name     twitter ?s=20 and ?t= query parameter remover
// @version  1.4
// @icon     https://upload.wikimedia.org/wikipedia/sco/9/9f/Twitter_bird_logo_2012.svg
// @match    *://twitter.com/*
// @grant    none
// @run-at   document-start
// ==/UserScript==

(() => {
  'use strict';
  let searchParams = new URLSearchParams(window.location.search);
  let dirty = false;
  for (let param of ['s', 't']) {
    if (searchParams.has(param)) {
      searchParams.delete(param);
      dirty = true;
    }
  }
  if (dirty) {
    window.location.search = searchParams.toString();
  }
})();
