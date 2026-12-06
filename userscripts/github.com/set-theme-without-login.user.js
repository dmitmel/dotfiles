// ==UserScript==
// @name        Set the theme on GitHub.com without login
// @namespace   https://github.com/dmitmel
// @version     1.3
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

  const MY_PREFS = {
    colorMode: 'auto',
    darkTheme: 'dark_dimmed',
    lightTheme: 'light',
  };

  /** @type {MutationObserver?} */
  let observer = null;

  function setThemeAttributes() {
    let anyChanges = false;
    for (let key in MY_PREFS) {
      if (document.documentElement.dataset[key] !== MY_PREFS[key]) {
        document.documentElement.dataset[key] = MY_PREFS[key];
        anyChanges = true;
      }
    }
    if (anyChanges && observer != null) {
      // Avoid triggering the observer for the modifications we've just made
      observer.takeRecords();
    }
  }

  function onThemesAvailable() {
    setThemeAttributes();

    if (observer != null) {
      // This should never happen, but just to be sure...
      observer.disconnect();
    }

    observer = new MutationObserver(setThemeAttributes);
    observer.observe(document.documentElement, {
      subtree: false,
      childList: false,
      attributes: true,
    });
  }

  function loadThemeStylesheets() {
    let promises = [];

    for (let theme of [MY_PREFS.darkTheme, MY_PREFS.lightTheme]) {
      for (let dummyLink of document.head.querySelectorAll(
        `link[rel=stylesheet][data-color-theme="${CSS.escape(theme)}"][data-href]:not([href])`,
      )) {
        let href = dummyLink.getAttribute('data-href');
        let realLink = document.head.querySelector(
          `link[rel=stylesheet][href="${CSS.escape(href)}"]`,
        );

        if (realLink == null) {
          realLink = dummyLink.cloneNode(/* deep */ false);
          realLink.setAttribute('href', href);
          realLink.removeAttribute('data-href');
          realLink.removeAttribute('data-color-theme');
          document.head.appendChild(realLink);
        }

        if (realLink.sheet == null) {
          promises.push(waitForLoad(realLink));
        }
      }
    }

    if (promises.length > 0) {
      Promise.all(promises).then(onThemesAvailable);
    } else {
      onThemesAvailable();
    }
  }

  function waitForLoad(/** @type {Element} */ element) {
    return new Promise((resolve, reject) => {
      function callback(/** @type {Event} */ event) {
        element.removeEventListener('load', callback);
        element.removeEventListener('error', callback);
        event.type === 'load' ? resolve(event) : reject(event);
      }
      element.addEventListener('load', callback);
      element.addEventListener('error', callback);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', loadThemeStylesheets, { once: true });
  } else {
    loadThemeStylesheets();
  }
})();
