---
title: Redis - pub / sub
date: 2025-10-14 21:32:55 +0900
categories:
- Redis
tags: []
permalink: /posts/redis-pub-sub-9d4518eecc63/
math: true
render_with_liquid: false
velog_id: e326147b-5653-42d4-b6ed-8c7942dc592c
last_modified_at: 2026-12-03 01:10:14 +0900
image:
  path: /assets/images/velog/98ebb5931d562b57dee17fc5027a9a3136900297ab1d7ca74bc2bf06c07e31c6.png
---

> **`Redis Pub / Sub` ( Publish / Subscribe )**
>
> ![](/assets/images/velog/98ebb5931d562b57dee17fc5027a9a3136900297ab1d7ca74bc2bf06c07e31c6.png)
>
> 。특정 `Redis Channel`을 통해 서버 간 `발행자-구독자` 관계로 `메시지`를 발행하는`서비스`
>
> 。특정 `웹서버`가 `Redis`의 특정 `채널`에 `메시지`를 발행( `Publish` )하는 경우 해당 `채널`을 `구독`하는 복수의 `웹서버`가 `메시지`를 수신  
> ▶ `Redis 채널`을 기준으로 `서버` 간 `메시지 송수신`이 수행
>
> 。`실시간`으로 `메시지`가 전달되므로 `알림` , `채팅` 등의 서비스에서 활용  
> ▶ `웹 서비스`와 달리 `사용자`가 `요청`하지않아도 `메시지`를 전달받아야하므로 `Redis 채널`을 `구독`하는 형태로 `메시지`를 수신
>
> 。한번 발송된 `메시지`는 저장되지 않는다.  
> ▶ `Redis Stream`을 사용 시 나중에 `메시지`를 다시 조회가능.

> **`Pub / Sub` 관련 명령어**
>
> > **`subscribe 채널명`**  
> > 。해당 `Redis Channel`로 구독  
> > ▶ 해당 `채널`로 발행되는 `메시지`를 실시간으로 수신
>
> > **`publish 채널명 "메시지"`**  
> > 。해당 `Redis Channel`의 `구독자`들에게 `메시지` 전달
> >
> > ![](/assets/images/velog/70bf9dfc07e80ffd81616827143598612bb43947f069b9a6e9648fc3fc5efaa4.png)
