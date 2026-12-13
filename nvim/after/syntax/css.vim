if hlexists('cssComment')
  if hlexists('cssTodo') | syntax clear cssTodo | endif
  execute 'syntax match cssTodo contained containedin=cssComment' dotfiles#todo_comments#get_pattern()
  highlight default link cssTodo Todo
endif
