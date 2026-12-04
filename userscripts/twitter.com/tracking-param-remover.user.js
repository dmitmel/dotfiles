// ==UserScript==
// @name        Twitter tracking URL parameter remover
// @namespace   https://github.com/dmitmel
// @version     1.4
// @description Removes the ?s=20 and ?t= query parameters from twitter.com and x.com URLs
// @author      dmitmel
// @icon        https://upload.wikimedia.org/wikipedia/sco/9/9f/Twitter_bird_logo_2012.svg
// @match       *://twitter.com/*
// @match       *://x.com/*
// @grant       none
// @run-at      document-start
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
