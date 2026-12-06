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

  const MY_PREFS = {
    colorMode: 'auto',
    darkTheme: 'dark_dimmed',
    lightTheme: 'light',
  };

  function setThemeAttributes() {
    for (let key in MY_PREFS) {
      if (document.documentElement.dataset[key] !== MY_PREFS[key]) {
        document.documentElement.dataset[key] = MY_PREFS[key];
      }
    }
  }

  function loadThemeStylesheets() {
    for (let theme of [MY_PREFS.darkTheme, MY_PREFS.lightTheme]) {
      for (let link of document.head.querySelectorAll(
        `link[rel=stylesheet][data-color-theme="${CSS.escape(theme)}"][data-href]:not([href])`,
      )) {
        let href = link.getAttribute('data-href');
        if (!document.head.querySelector(`link[rel=stylesheet][href="${CSS.escape(href)}"]`)) {
          link = link.cloneNode(/* deep */ false);
          link.setAttribute('href', href);
          link.removeAttribute('data-href');
          link.removeAttribute('data-color-theme');
          document.head.append(link);
        }
      }
    }
  }

  setThemeAttributes();

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', loadThemeStylesheets, { once: true });
  } else {
    loadThemeStylesheets();
  }

  let observer = new MutationObserver(setThemeAttributes);
  observer.observe(document.documentElement, {
    subtree: false,
    childList: false,
    attributes: true,
  });
})();
