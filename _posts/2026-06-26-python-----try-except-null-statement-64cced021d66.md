---
title: Python - 깊은복사 / 예외처리 ( try ~ except ) / raise / Null Statement
date: 2026-06-26 09:24:32 +0900
categories:
- Python
tags: []
permalink: /posts/python-----try-except-null-statement-64cced021d66/
math: true
render_with_liquid: false
velog_id: 1f528366-fcd3-4a83-af79-091b17c798cd
last_modified_at: 2026-12-11 16:27:01 +0900
---

> **`깊은 복사` ( Deep Copy )**  
> 。`얕은 복사`와 달리 새로운 `메모리 공간`을 생성하여 복사한 `객체` 생성
>
> 。`copy 모듈`을 `import`하여 활용
>
> ```python
> import copy
> x=1
> y = copy.deepcopy(x)
> ```

> **`try ~ except` : `예외 처리`**  
> 。`Java`의 `try ~ catch`에 해당
>
> ```python
> try:
>   코드
> except 예외명:
>   예외처리 코드
> ```

> **`raise`**  
> 。`개발자`가 명시적으로 `예외`를 발생 시 선언하는 `키워드`
>
> ```python
> if call_cnt >= max_calls:
>       raise RuntimeError("최대 실행횟수를 초과했습니다.")
> ```

> **`Null Statement`**  
> 。`개발` 중 `메서드 세부 기능`이 구현되지 않은 경우 임시로 정의만 하는 방법  
> ▶ `pass` / `""""""`로 `반환값`을 정의
>
> ```python
> def say_something():
>     pass
> say_something()
> #
> def say_something_else():
>     """"""""
> say_something_else()
> ```