---
title: '병목현상 ( Bottleneck ) '
date: 2026-02-03 10:56:20 +0900
categories:
- 백엔드 성능 개선 관련 지식
tags: []
permalink: /posts/bottleneck-3f2dfa37ee8e/
math: true
render_with_liquid: false
velog_id: 55fc9e10-363a-4a82-bfd0-7623d78eac2c
last_modified_at: 2026-04-23 08:10:28 +0900
image:
  path: /assets/images/velog/9a241a13c6909fbc5c86e14538dbc241210bf4663aa79bbbbc7495e6263f9dff.png
---

> **`병목 현상` ( Bottleneck )**  
> 。`시스템 전체 성능`이 특정 `요소`의 `제한된 처리 능력`으로 인해 `저하`되는 현상  
> ▶ 특정 구간에서 `일정량`의 `트래픽`을 해소하지 못하고 정체
>
> ![](/assets/images/velog/9a241a13c6909fbc5c86e14538dbc241210bf4663aa79bbbbc7495e6263f9dff.png)
>
> 。 `프론트엔드-백엔드 구간 처리량 : 100`, `백엔드 - DB 구간 처리량 : 50` 일때 `60명`의 `트래픽`이 유입되는 경우 `백엔드 - DB 구간`에서 `병목 현상` 이 발생  
> ▶ `시스템 성능`을 향상하기위해 제한된 성능을 지닌 `백엔드 - DB 구간`을 찾아서 성능을 개선하는 노력이 필요.
>
> > **`병목 현상`을 해결하기위해서 우선 `아키텍처` 상 `병목`이 발생하는 부분을 관측 후 개선해야함**  
> > 。`모니터링`을 통해 해당 현상을 파악하고 `최적화`를 해야한다.  
> > ▶ 문제가 없는 부분을 `향상`하면 의미가 없음.
