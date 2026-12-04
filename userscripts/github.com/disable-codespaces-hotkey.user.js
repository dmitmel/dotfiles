// ==UserScript==
// @name        Disable the GitHub Codespaces hotkey
// @namespace   https://github.com/dmitmel
// @version     1.4
// @description Stops GitHub.com from opening Codespaces when you accidentally hit the dot (.) key
// @author      dmitmel
// @icon        https://github.githubassets.com/favicons/favicon-dark.svg
// @match       *://github.com/*
// @grant       none
// @run-at      document-start
// ==/UserScript==

(() => {
  'use strict';

  function blockEvent(/** @type {Event} */ e) {
    e.preventDefault();
    e.stopPropagation();
  }

  function main() {
    document.querySelectorAll('[data-hotkey]').forEach((elem) => {
      // Make sure only one listener is ever installed if this script gets
      // triggered repeatedly
      elem.removeEventListener('click', blockEvent, /* useCapture */ true);

      if (
        elem instanceof HTMLAnchorElement &&
        (elem.hostname === 'github.dev' ||
          (elem.hostname === 'github.com' && elem.pathname.startsWith('/codespaces/')))
      ) {
        elem.addEventListener('click', blockEvent, /* useCapture */ true);
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', main, { once: true });
  } else {
    main();
  }

  document.addEventListener('turbo:load', main);
  document.addEventListener('turbo:frame-load', main);
})();
