---
title: Lang Chain - OutputParser
date: 2026-06-28 18:31:26 +0900
categories:
- Lang Chain / Lang Graph
tags: []
permalink: /posts/lang-chain-outputparser-7c4056902477/
math: true
render_with_liquid: false
velog_id: 9d9b9bde-bc2a-44f8-bd5f-1c7fae7ffd32
last_modified_at: 2026-12-09 22:42:12 +0900
fa50_velog: true
---


> **`OutputParser`**
。`LLM 모델`이 생성한 `응답`을 `어플리케이션`에서 원하는 `형태`로 `변환`( = `Parsing` )하는 `컴포넌트`
▶ `AI 모델`이 도출한 `응답`을 `OutputParser`를 통해 `사람`이 사용할 수 있는 형태로 변환
<SPAN>
。`Runnable 인터페이스`를 구현한 `클래스`
▶  `LLM 모델`에서 응답한 `Message 객체`를 `파싱`해야하므로, `파이프라인`으로서 구성되기 위해 `Runnable 구현`
<br>
>- **`StrOutputParser`**
。`LLM 모델`의 `응답`을 포함하는 `Message 객체`를 `문자열`로서 `변환`하여 반환.