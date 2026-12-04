// ==UserScript==
// @name        Python 2 to 3 documentation redirector
// @namespace   https://github.com/dmitmel
// @version     1.1
// @description Automatically follows the link in the "This is an old version of Python" banner
// @author      dmitmel
// @icon        https://docs.python.org/3/_static/py.svg
// @match       *://docs.python.org/2*
// @grant       none
// @run-at      document-end
// ==/UserScript==

(() => {
  'use strict';

  let link = document.querySelector(
    'body > #outdated-warning > a[href^="https://docs.python.org/3"]',
  );
  if (link != null) {
    window.location.pathname = link.pathname;
  }
})();
