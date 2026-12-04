// ==UserScript==
// @name         Redirect YouTube shorts
// @namespace    https://github.com/dmitmel
// @version      1.0
// @description  Redirects YouTube shorts to the player for normal videos
// @author       dmitmel
// @icon         https://upload.wikimedia.org/wikipedia/commons/0/09/YouTube_full-color_icon_(2017).svg
// @match        *://youtube.com/*
// @match        *://www.youtube.com/*
// @match        *://m.youtube.com/*
// @grant        none
// @run-at       document-start
// ==/UserScript==

(() => {
  'use strict';

  // don't run inside iframes
  if (window.self !== window.top) {
    return;
  }

  function redirect() {
    let url = new URL(window.location.href);

    let match = url.pathname.match(/^\/shorts\/([\w\-]{11})\/?$/);
    if (match) {
      let videoId = match[1];

      let prevParams = new URLSearchParams(url.searchParams);
      url.pathname = '/watch';
      url.search = ''; // clears the `url.searchParams`
      url.searchParams.append('v', videoId);
      prevParams.delete('v');
      prevParams.forEach((value, key) => url.searchParams.append(key, value));

      window.location.replace(url);
    }
  }

  redirect();
  // desktop version
  window.addEventListener('yt-navigate-start', redirect);
  window.addEventListener('yt-navigate-finish', redirect);
  // mobile version
  window.addEventListener('state-navigatestart', redirect);
  window.addEventListener('state-navigateened', redirect);
})();
