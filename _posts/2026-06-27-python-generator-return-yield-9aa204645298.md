---
title: Python  - Generator ( return, yield )
date: 2026-06-27 19:27:42 +0900
categories:
- Python
tags: []
permalink: /posts/python-generator-return-yield-9aa204645298/
math: true
render_with_liquid: false
velog_id: d130666e-c88f-4610-8106-b1c4aab8068c
last_modified_at: 2026-12-15 22:01:01 +0900
image:
  path: /assets/images/velog/53be2fceed569a40cc28a34c9f17ab084b4d9e1ee20c2fd609316976f377b7ed.png
---

> **`Generator`**  
> 。 값을 한번에 모두 생성하지 않고, `요청`을 받을 때마다 값을 하나씩 생성하는 `Lazy 방식`으로 동작하는 `Iterator`
>
> 。`함수` 내 `yield 키워드`를 통해 `Generator 객체`가 반환  
> ▶ 해당 `Generator 객체`의 `next()`를 호출하면서 `데이터 순회`
>
> > **`Iterator`과 차이점?**  
> > 。`일반 Iterator` :  `함수 -> 로직실행 -> 결과 반환`
> >
> > 。`Generator` : `함수 -> 로직실행 -> 일시 정지 -> 값 반환 -> 일시정지 부분부터 로직 재실행 -> 일시정지 -> 값 반환`
>
> > **`return`**  
> > 。일반적으로 `함수`의 `return`의 경우 `함수`를 종료 후 `값 반환`  
> > ▶ `return`이 실행된 경우 `메모리 영역` 상 `함수`와 관련된 데이터가 삭제.
>
> > **`yield`**  
> > 。`yield`의 경우 `함수`를 `일시정지`하고  `Generator 반환`  
> > ▶ `yield 실행` 시 `함수`가 `일시정지`되며 `메모리 영역` 상 `함수`와 관련된 `데이터`가 유지
> >
> > 。`yield`는 `함수`를 정지하며 `Generator 객체`를 반환  
> > ▶ `일시정지`된 `함수`는 `for 루프` 또는 `next()`를 통해 `__next__()`가 호출 시 재실행
> >
> > ```python
> > def countdown(n):
> >     print(f'시작 = {n}')
> >     while n > 0:
> >         print(f'yield 전 n = {n}')
> >         yield n
> >         print(f'yield 후 n = {n}')
> >         n -= 1
> >     print(f'종료')
> > # yield 를 통해 generator 객체를 반환
> > for n in countdown(3):
> >     print(f'-> {n}')
> > ```
> >
> > ![](/assets/images/velog/53be2fceed569a40cc28a34c9f17ab084b4d9e1ee20c2fd609316976f377b7ed.png)
