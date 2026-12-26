---
title: Intellij Profiler / Coverage
date: 2026-05-12 10:34:46 +0900
categories:
- Spring 외부 라이브러리
tags: []
permalink: /posts/intellij-profiler-8f1dab7994ee/
math: true
render_with_liquid: false
velog_id: 498f58b6-bada-47b0-afa1-fedf87dcef42
last_modified_at: 2026-12-01 13:21:44 +0900
image:
  path: /assets/images/velog/2316b3065f6eaa07743e6b54e968a10841efc05d4fdd2e6b156278280f50d2ec.png
---

> **`Intellij Profiler`**  
> 。`Intellij IDEA`에 내장되어 연동되어 사용되는 `어플리케이션 성능 분석 도구` ( Profiler )  
> ▶ `런타임`에서의 `성능정보` 분석 시 사용
>
> > **`Profiler`에서 도출하는 `지표`**  
> > 。`CPU 사용량`  
> > 。`메모리 사용량`  
> > 。`메서드 호출시간`  
> > 。`스레드 상태`  
> > 。`Garbage Collection`  
> > 。`병목지점`
>
> > **`Profiler`의 문제점**  
> > 。`프로파일링` 결과의 `Metric값`과 `실제 소요된 Metric값`은 차이가 존재할 수 있다.  
> > ▶ `프로파일링 결과`를 활용하기보다, `AOP`를 활용하여 직접 `Stop Watch`를 통해 `Metric`을 측정
>
> > **`Profiler`를 통한 `성능 측정`**  
> > 。기능을 정의한 `테스트 파일`의 우클릭 후 `More Run/Debug - Profile Test in "파일명" with Intellij Profiler`를 설정하여 `프로파일링`을 수행

> ![](/assets/images/velog/c010574378c0ac1a688d4fc267aec4469709f22bfa9bdf8dc9bb2b91f111b5f7.png)

> **`Coverage`**  
> 。`src/main` 내 `파일`의 `기능`과 `테스트코드` 간 `비율`  
> ▶ 보통 `90%`가 목표
>
> 。 **`Coverage`의 경우 `커버리지범위`를 `src/test`의 `파일`은 포함하지 않고, `src/main`의 `파일`만 `커버리지 범위` 내 포함**
>
> ![](/assets/images/velog/7369fac1b6abee45a0ca146edbd577fe809621afd44208bb8f6ff6e26663832e.png)
>
> ![](/assets/images/velog/2316b3065f6eaa07743e6b54e968a10841efc05d4fdd2e6b156278280f50d2ec.png)
>
> ▶ `gradle`이 `빌드` 전 `테스트` 수행 후 결과를 도출하는 `build - reports - tests - test - index.html` 에 생성