---
title: Lang Chain - Runnable, Runnable Lambda
date: 2026-06-28 22:44:57 +0900
categories:
- Lang Chain / Lang Graph
tags: []
permalink: /posts/lang-chain-runnable-runnable-lambda-0a117565ee66/
math: true
render_with_liquid: false
velog_id: 537b80a1-5727-49dc-988f-52a7046e5f58
last_modified_at: 2026-12-09 22:41:27 +0900
---

> **`Runnable 인터페이스`** [Runnable](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable)
>
> ![](/assets/images/velog/d5b539b737a5f0e6c7d56db31b7415b2eb064d78f64f255e9fbec0d41914e1b2.png)
>
> 。`LLM 서비스` 사용 시 `공통 프로토콜` 역할의 `파이썬 클래스`  
> ▶ 대부분의 `LLM 제공자`의 `Runnable 인터페이스`가 구현되어 제공되므로 특정 `LLM`에 종속되지않은 설계가 가능.
>
> 。`Runnable` : `| 연산자`로 연결할 수 있는 모든 `객체`를 의미.
>
> 。`LangChain`을 구성하는 대부분의 `컴포넌트`들은 `Runnable 인터페이스`를 구현한 `클래스`  
> ▶  동일한 `invoke(), stream(), batch()`를 사용하므로 항상 동일한 `인터페이스`로서 사용할 수 있다.
>
> **`핵심 구현 메서드`**  
> 。`Runnable`의 `로직`을 수행하기위한 `메서드`  
> ▶ 앞에 `a`를 붙이면 `비동기`로 동작 ex ) `ainvoke()`
>
> > **`invoke()`**  
> > 。동기방식으로 동작하여 단일 입력값을 받아서 단일 출력값을 전달하는 `단일 실행 방식`  
> > ▶ 1개의 입력값을 받아서 한번만 실행해서 한번의 결과를 도출
>
> > **`batch()`**
> >
> > ![](/assets/images/velog/06a3b75606b12be0debb645ca7fa707c5d9f60ced729204cf8ec7b6b8a5665e2.png)
> >
> > 。여러 `입력값`을 한꺼번에 처리하기위한 `메서드`로서 `List`로 받아서 결과값을 포함한 `List`로 출력
> >
> > ```python
> > questions = [
> >     '원주의 맛있는 음식 1개를 이름만 알려줘',
> >     '원주의 유명한 관광지 1곳의 이름만 알려줘'
> > ]
> > results = model.batch(questions)
> > ```
> >
> > 。 `여러개`의 `입력값`을 받아서 여러번 실행해서 여러 결과를 도출  
> > ▶ `invoke()`를 반복하는 것 보다, 효율이 더욱 좋다.
>
> > **`stream()`**
> >
> > ![](/assets/images/velog/56ad68b2f875746e0f1fef36ef973125dc4200a164afe2e86f6a5f169e517c11.png)
> >
> > 。실행 중 발생한 `부분결과`를 부분으로 순차적으로 제공하는 방식.  
> > ▶ `Iterator 객체` ( = `Generator` )를 반환
> >
> > 。`Generator`를 통해 `일시중지`를 수행하면서 계속 `입력`을 전달 및 `결과`를 도출가능
> >
> > 。`chatgpt`에서 요청 시 응답하는건 `stream()`으로 응답하는 것.
> >
> > ```python
> > for chunk in model.stream(query):
> >     print(chunk.content, flush=True)
> > ```

> **`RunnableLambda`**  
> 。일반 `Python 함수`를 `LangChain`의 `Runnable`로 변환하는 `클래스`  
> ▶ 내가 구축한 `함수`를 `Lang Chain`의 `파이프라인`에서 사용할 수 있도록 변환하는 `어댑터`
>
> 。`uv add langchain-core`를 통해 설치하여 사용 가능.
>
> ```python
> from langchain_core.runnables import RunnableLambda
> ```
>
> > **`함수` 정의**
> >
> > ```python
> > from langchain_core.runnables import RunnableLambda
> > append_ten = lambda x : x + 10 # 함수 생성
> > run_append_ten = RunnableLambda(append_ten)
> > print(type(run_append_ten)) # <class 'langchain_core.runnables.base.RunnableLambda'>
> > invoke = run_append_ten.invoke(10)
> > print(invoke) # 20
> > ```
> >
> > 。 `함수`가 `Runnable`로 변환  
> > ▶  `invoke()`
