---
title: SFDFDSAFDDSAAAAAAAAAAAAAAAAAAAAAAAAAAAA
date: 2026-06-01 22:39:30 +0900
categories: []
tags: []
permalink: /posts/sfdfdsafddsaaaaaaaaaaaaaaaaaaaaaaaaaaaa-c925fbb11a87/
math: true
render_with_liquid: false
velog_id: 011ad67c-097c-4171-90b3-68a191a77b09
last_modified_at: 2026-10-09 16:00:21 +0900
fa50_velog: true
---
>`DDD` : 
。`도메인`을 주도로 개발하는 전략
<span>
。`포트`만 만들면되고, `어댑터`를 추가로 구현하는 방식으로서 `확장성`이 매우 크다.
<span>
。`어니언 아키텍처`를 기반으로 개발을 수행


>`어니언 아키텍처`:
。`MSA`의 `상위 개념`
  <span>
。가장 핵심적인 도메인은 순수하고 외부 의존이 없는 도메인이어야 하며, `외부`와 철저히 격리하면서 개발하는 방법
▶ 외부에 의해 변화가 크면 안되므로.
<span>
。단 `외부 라이브러리` 중 `Lombok`과 `@Transactional`의 경우는 필요하므로, 이는 포함해도된다.
<span>
。`도메인 ( 비즈니스 로직 ) / 어플리케이션 ( 중간 조율 ) / 인프라스트럭처`
  <span>
。`도메인` : `VO`와 `Model`만 존재하는 `레이어` ( `DB` 등의 다른 `라이브러리`가 존재하지 않음 )
。`도메인` / `핵심도메인` / `하위도메인`
▶ 해당 `도메인`이 개발이 주도하므로, 도메인 주도 개발이라고 한다.
   → `도메인`은 절대 `외부 라이브러리`에 연관되면 안된다.
    <SPAN>
。`인프라스트럭처` : `어댑터 역할`을 수행하는 `레이어`
  ▶ `DAO`는 해당 분야에 존재하여, `포트 앤 어댑터 패턴`을 가지는 방식임.



> `Discover Service` /  `SAGA 방식` 

> `모듈러 모놀리식` : `Boundary Context`로 묶어서 내부에서 `외부`처럼 통신할 수 있게 구현하기

> `도메인주도개발 - 도메인 / BoundedContext / 유비쿼터스언어`
> `Bounded Context`를 `패키지 단위`로 묶는게 좋다.
      
      
> ***