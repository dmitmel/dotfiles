if hlexists('dosiniTodo') | syntax clear dosiniTodo | endif
execute 'syntax match dosiniTodo contained containedin=dosiniComment' dotfiles#todo_comments#get_pattern()
highlight default link dosiniTodo Todo
