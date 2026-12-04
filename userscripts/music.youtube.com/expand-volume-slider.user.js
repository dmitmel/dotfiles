// ==UserScript==
// @name        Expand the volume slider on YouTube Music
// @namespace   https://github.com/dmitmel
// @version     1.0
// @description Does exactly what it says on the tin
// @author      dmitmel
// @icon        https://music.youtube.com/img/favicon_96.png
// @match       *://music.youtube.com/*
// @grant       GM_addStyle
// @run-at      document-start
// ==/UserScript==

(() => {
  'use strict';

  // TODO: Change the slider to use exponential scaling, see
  // <https://github.com/DamienTaubman/youtube-volume/blob/86813bc310113777551b327eaa80e523a1a9dcb9/src/inject.js>
  // <https://gist.github.com/bhagman/f3043b28fa6bdf6a630bb192a8bf4a37>
  // <https://greasyfork.org/en/scripts/397686-youtube-music-fix-volume-ratio/code>

  GM_addStyle(`
    .ytMusicMiniPlayerVolumePopup:has(> .ytSliderShapeVertical) { height: min(70vh, 200px); }
    .ytMusicMiniPlayerVolumePopup > .ytSliderShapeVertical { height: 100%; }
  `);
})();
