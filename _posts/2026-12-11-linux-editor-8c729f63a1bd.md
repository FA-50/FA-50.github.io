---
title: Linux - Editor
date: 2026-12-11 00:38:16 +0900
categories:
- 리눅스
tags: []
permalink: /posts/linux-editor-8c729f63a1bd/
math: true
render_with_liquid: false
velog_id: 95a0a430-f527-41d4-8469-274f8eacd2c1
last_modified_at: 2026-12-14 08:18:44 +0900
fa50_velog: true
fa50_links: {"Linux-VI-VIM-편집기": "/posts/linux-vi-vim-ef1fa52423fc/"}
---



> **`에디터`**
。동작 방식에 따라 `모드형`과 `비모드형`으로 구분
<span>
。`GUI` : `gedit / kwrite`, `CLI` : `vi / vim / emacs / pico / nano`


> **`모드형` (modal)**
。`입력 / 명령모드`를 구분하는 방식 ( ex. `vi / vim` )
<br>
>- **[vi / vim](https://velog.io/@wjdtn747/Linux-VI-VIM-%ED%8E%B8%EC%A7%91%EA%B8%B0)**



> **`비모드형` (modeless)**
。`모드 구분` 없이 `Ctrl/Alt 조합키`로 편집 ( ex. `emacs`, `pico`, `nano`, `gedit` )
<BR>
>- **`pico`**
。`UNIX 기반 메뉴형 편집기`로서 `라이센스 문제`로 현재는 `nano`로 대체
▶ `모드형 편집기`에 비해 사용이 간편
<SPAN>
`Ctrl + O` : `파일 저장`
`Ctrl + X` : `파일 종료`
`Ctrl + A` : `커서`를 해당 `줄`의 시작으로 이동
`Ctrl + E` : `커서`를 해당`줄`의 `끝`으로 이동
<br>
>- **`nano`**
。`pico 기반`의 `메뉴형 편집기`로서 사용법이 동일.
<SPAN>
`Ctrl + I` : `탭 삽입`
<br>
  >- **`emacs`**
。`매크로 기반 비모드형 편집기`
▶ `고급형`이 `LISP`로 확장
<BR>
>- **`gedit`**
。`GNOME 데스크탑` 용 자유 `SW 텍스트 편집기`
<BR>
>- **`kwrite`**
。`KDE 환경`용 `텍스트 편집기`



