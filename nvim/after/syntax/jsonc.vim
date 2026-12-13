if hlexists('jsonCommentTodo')
  syn clear jsonCommentTodo
  execute 'syn match jsonCommentTodo contained' dotfiles#todo_comments#get_pattern()
  " TODO: Contribute this line to Vim (it is absent from the stock runtime files).
  highlight default link jsonCommentTodo Todo
endif

if get(g:, 'vim_json_warnings', 1)
  syn clear jsonCommentError
  syn clear jsonTrailingCommaError
endif
