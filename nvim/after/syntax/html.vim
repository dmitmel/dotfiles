" <https://github.com/vim/vim/blob/23984602327600b7ef28dcedc772949d5c66b57f/runtime/syntax/xml.vim#L82>
syn match htmlEqual '=' containedin=htmlTag

if hlexists('htmlComment')
  if hlexists('htmlTodo') | syntax clear htmlTodo | endif
  execute 'syntax match htmlTodo contained containedin=htmlComment' dotfiles#todo_comments#get_pattern()
  highlight default link htmlTodo Todo
endif
