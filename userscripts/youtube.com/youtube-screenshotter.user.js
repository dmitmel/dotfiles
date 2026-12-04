// ==UserScript==
// @name        YouTube screenshotter
// @namespace   https://github.com/dmitmel
// @version     1.4
// @description No longer necessary, as Firefox added an option to the context menu of videos for taking a snapshot of the video
// @author      dmitmel
// @icon        https://upload.wikimedia.org/wikipedia/commons/0/09/YouTube_full-color_icon_(2017).svg
// @match       *://www.youtube.com/*
// @grant       none
// @run-at      document-end
// ==/UserScript==

(() => {
  'use strict';

  function main() {
    window.__userscript__takeScreenshot = function (video, imageType = 'image/png') {
      if (!(video instanceof HTMLVideoElement)) {
        throw new Error('Assertion failed: video instanceof HTMLVideoElement');
      }

      let canvas = document.createElement('canvas');
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      let ctx = canvas.getContext('2d');
      ctx.drawImage(video, 0, 0, video.videoWidth, video.videoHeight);
      window.open(canvas.toDataURL(imageType), '_blank');
    };
  }

  let script = document.createElement('script');
  script.textContent = `(${main.toString()})();`;
  (document.body || document.head || document.documentElement).appendChild(script);
})();
