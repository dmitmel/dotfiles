" TODO: Proper syntax highlighting for `==UserScript==` metadata blocks.
"
" There is no single specification for the syntax of the metadata block of
" UserScripts (the closest thing to that can be found on the GreaseMonkey wiki
" <http://wiki.greasespot.net/Metadata_block>, or in the documentation of
" Violentmonkey <https://violentmonkey.github.io/api/metadata-block/>), but we
" can establish some general baseline by looking at how it is parsed by
" different UserScript managers/runtimes/hosts:
"
" UserScript managers:
" 1. <https://github.com/greasemonkey/greasemonkey/blob/4.14/peg.txt>,
"    <https://github.com/greasemonkey/greasemonkey/blob/4.14/src/parse-user-script.js>
" 2. <https://github.com/violentmonkey/violentmonkey/blob/v2.50.3/src/common/consts.js#L11-L23>,
"    <https://github.com/violentmonkey/violentmonkey/blob/v2.50.3/src/background/utils/script.js#L53-L100>,
"    <https://github.com/violentmonkey/violentmonkey/blob/v2.50.3/src/common/ui/code-userscript-hint.js>
" 3. <https://github.com/scriptscat/scriptcat/blob/v1.5.2/src/pkg/utils/script.ts#L66-L89>
" 4. <https://github.com/quoid/userscripts/blob/8b743e37dd7dfc8a510aff4e5e2ab8b1cc9210df/xcode/Ext-Safari/Functions.swift#L97-L178>
"
" Online script hosting sites:
" 1. <https://github.com/OpenUserJS/OpenUserJS.org/blob/cc54f82e764289b959b23b117c6e7f6a1463f84e/public/pegjs/blockUserScript.pegjs>,
"    <https://github.com/OpenUserJS/OpenUserJS.org/blob/cc54f82e764289b959b23b117c6e7f6a1463f84e/controllers/scriptStorage.js#L1024-L1175>
" 2. <https://github.com/greasyfork-org/greasyfork/blob/723cef631f7346ada102e3be99867b4a5ab22ea9/lib/js_parser.rb>
"
" Web browsers with support for UserScripts built-in:
" 1. <https://github.com/chromium/chromium/blob/161.0.8199.2/extensions/browser/user_script_loader.cc#L109-L211>
" 2. <https://github.com/qt/qtwebengine/blob/v6.140.0/src/core/user_script.cpp#L132-L215>
" 3. <https://github.com/KDE/falkon/blob/v26.11.90/src/plugins/GreaseMonkey/gm_script.cpp#L225-L361>
" 4. <https://github.com/qutebrowser/qutebrowser/blob/v3.7.0/qutebrowser/browser/greasemonkey.py#L88-L129>
"
" Linters and other tools:
" 1. <https://github.com/Yash-Singh1/eslint-plugin-userscripts/blob/0.5.6/lib/utils/parse.ts>
"
" NOTE: I wanted to use a `syntax region` with `contains=TOP` because, strictly
" speaking, these metadata sections are not some special syntax, and looking at
" the code of the parsers I linked above, virtually all of them just ignore the
" lines that they can't recognize in between the `==UserScript==` and
" `==/UserScript==`, whether they be lines of code or comments containing an
" unknown `@key`, so it would make sense to have a region that contains the
" normal JS syntax plus the special metadata comments (they can be plugged into
" the region by means of `containedin=...`). HOWEVER, I can't define a region
" that ends on `// ==/UserScript==` because the syntax file for JS that I use
" (<https://github.com/pangloss/vim-javascript>) decided to slap `extend` onto
" `jsComment` 10 years ago to fix a highlighting bug that occurs when a comment
" sits inside a function's argument list:
" <https://github.com/pangloss/vim-javascript/pull/363>. Taking this into
" account, I need to either exclude the `jsComment` group from `contains=TOP`,
" or add my own group for normal comments inside the `// ==UserScript==` block,
" or use some hacky workaround like matching the end of the region on a line
" before (`end=/\n\ze...`), or something like that. I give up on trying to find
" good workarounds for now.
"
" It would be cool if we could highlight whitespace issues such as this:
" <https://github.com/Tampermonkey/tampermonkey/issues/1326>.
"
" Empty lines and empty comments should be permitted, though:
" <https://github.com/Yash-Singh1/eslint-plugin-userscripts/issues/8>
"
" There is a TextMate grammar for VS Code for UserScripts:
" <https://github.com/andywang425/vscode-scriptmonkey/blob/main/syntaxes/userjs.tmLanguage.json>.
" It was forked from another project:
" <https://github.com/kufii/vscode-userscript/blob/master/syntaxes/userjs.tmLanguage.json>.

syntax match jsUserScriptHeaderComment `// ==\/\?UserScript==`lc=3
  \ contained containedin=jsComment,javaScriptComment

" This group in particular must be defined before the script
" <https://github.com/pangloss/vim-javascript/blob/master/syntax/javascript.vim>
" is processed, so that it has lower precedence than the group `jsDocTags`.
syntax match jsUserScriptCommentKey `// @[a-zA-Z\-_:]\+\>`lc=3
  \ contained containedin=jsComment,javaScriptComment
  \ skipwhite nextgroup=jsuserScriptCommentKeyValue

" `/.*\S/` is the same as `/.\{-}\ze\s*$/`, but *should* be faster.
syntax match jsuserScriptCommentKeyValue excludenl /.*\S/
  \ contained contains=@Spell,jsCommentTodo,javaScriptCommentTodo

highlight default link jsUserScriptHeaderComment   PreProc
highlight default link jsUserScriptCommentKey      Keyword
highlight default link jsuserScriptCommentKeyValue String
