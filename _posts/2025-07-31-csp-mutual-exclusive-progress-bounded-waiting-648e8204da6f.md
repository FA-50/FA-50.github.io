---
title: '운영체제 - 임계영역 / 임계영역문제 ( CSP : Mutual Exclusive / Progress / Bounded Waiting
  )'
date: 2025-07-31 15:47:15 +0900
categories:
- 운영체제
tags: []
permalink: /posts/csp-mutual-exclusive-progress-bounded-waiting-648e8204da6f/
math: true
render_with_liquid: false
velog_id: 150fd89f-6d18-46b1-8db6-799488f7b141
last_modified_at: 2026-12-05 09:50:43 +0900
fa50_velog: true
fa50_links: {"CPU-스케쥴링-알고리즘": "/posts/cpu-2325d60eb9fe/"}
---
      
> **`프로세스`의 `코드영역`( Code Segment ) 종류**
   ![](../images/9d60e5f47da21f317f0a2424d365967aab381875be5b9bdee2ce8c9a5490d7b2.jpg)
     。각 `프로세스`의 `코드영역`는  `임계영역`을 포함.
     <br>
>- **Entry-Section**
        。`프로세스`가 `임계영역`에 접근하기위한 접근권한을 요청하는 영역
        ▶ `임계영역`에 접근하는 `프로세스`를 제어( `Lock` )
        <br>
>- **`임계영역` : Critical-Section**
        。`프로세스`가  `공유자원`에 접근 및 조작하는 `코드영역`
 ▶ **복수의 `스레드`에 의해 동시에 접근하면 `Race Condition`이 발생할 수 있는 구간**
     <span>
   。`동기화 메커니즘`을 적용하여 `Race Condition` 방지 및 `데이터 일관성`을 보장
    ex )  한번에 한 `프로세스 / 스레드`만 실행하도록 설정
        <span>
  。`동기화`가 필요없는 코드까지 `임계영역`으로 정의 시 비효율적
   ▶ 해당 코드는 `Remainder Section`으로 정의
        <span>
  ex ) `생산자-소비자 문제`에서 `count++`
 >```c
register1 = count // LOAD
register1 = register1 + 1 // ADD
count = register1 // STORE
 >```
 。 해당 코드영역을 `Critical Section`으로 간주하여 **코드영역 중간에 `문맥교환`이 발생하지 않도록 설정**
  ▶ `임계영역`에 한번에 하나의 `스레드`만 접근하도록 제한하여 `Race Condition`을 방지
        <br>
>- **Exit-Section**
        。`프로세스`가  `임계영역 접근권한`을 반납하여 `UnLock`하여 더 이상 `Critical Section`에 `프로세스`가 존재하지 않을 때 알리는 역할을 수행하는 영역
        <br>
>- **Remainder-Section**
        。위 코드들을 제외한 `동기화`가 필요없는 나머지 코드영역
        ▶ `Non-Critical Section`을 기입
  <span>
    。`코드영역` 상 위치는 상관 없다.
      







> **`임계영역 문제` ( `CSP` : The Critical Section Problem )**
    。여러 `스레드`가 `공유자원`을 사용하는 `임계영역`에서 발생하는 `Race Condition`을 해결하기 위한 **`동기화` 문제**
    <SPAN>
      。`임계영역`에 `프로세스 / 스레드 동기화`의 메카니즘을 적용하여 2개 이상의 `프로세스 / 스레드`가 단일 `임계영역`에 `동시접근`을 차단하도록 설정 
      ▶`임계영역`에 한번에 하나의 `스레드`만 접근하도록 제한하여 `Race Condition`을 방지
      <BR>
 >- **`임계영역문제` 해결의 충족조건 ( = `프로세스 동기화`가 충족해야하는 조건 )**
    。`Mutual Exclusion` , `Progress`, `Bounded Waiting`의 3가지 조건을 모두 충족해야 `Race Condition`으로 인한 `임계영역문제`를 해결
    ▶ 단. 3가지 모두 해결하는건 어려우므로 `상호배제`만 우선적으로 충족 후 `Dead Lock`이나 `Bounded Waiting` 발생 시 해결하는 방식으로 수행
        ex ) `임계영역문제`의 `SW 해결방안`인 **`Mutext Lock`, `Semaphore`, `Monitor`은 `Mutual Exclusion`만 충족**하며 
`Progress` , `Bounded Waiting`는 충족하지 못해 `Deadlock`과 `Starvation`에 취약
        
        
        
        
  > **`Mutual Exclusive` : `상호배제` 보장**
 。하나의 `프로세스`만 `임계영역`에 진입하도록 보장
 ▶ `임계영역`에서 특정 `프로세스` $P_i$가 `Execute`되고 있을때 해당 영역에서의 다른 `프로세스`의 `Execute`를 차단
<span>
 。`상호배제`가 충족되지 않으면 `Race Condition`으로 인해 동기화가 필요한 `임계영역` 부분에서 `문맥교환`이 발생하여 `데이터 불일치`가 발생한다.
  <br>
 >- **`Mutual Exclusive` 불충족 시**
。여러 `프로세스`가 동시에 `임계영역`의 `공유자원`에 접근하여 `데이터 일관성`이 붕괴  
  
  
  

> **`Progress` : 교착( Dead Lock ) 방지를 위해 `프로세스`들을 `Progress`하도록 설정**
   。`임계구역`에 `프로세스`가 없이 비어있는 상황에서 `프로세스`가 진입할 수 있게끔 보장
          <SPAN>
   。`Dead Lock`으로 인한 `프로세스`가 `임계영역`으로 진입하지 못하는 경우를 방지 
 <br>
  >- **`Progress` 불충족 시**
        。`임계영역`에 `프로세스`가 없는 상황에서도 새로운 `프로세스`의 진입이 불가능하여 `자원 낭비`
            <br>
 >- **`교착` ( Dead Lock )** : 
 。`임계영역`으로 진입 대기하고있는 `프로세스`들의 진입이 무한정으로 연기되는 경우
 >> **`Dead Lock` 예시**
。두 $P_0,P_1$이 `세마포어`로 `Concurrent`하게 실행하고 있을때
  ![](../images/3ecfb2f6f87e7dc274f70d6b91805585b0cf003796ea36f2d148b3ceef019255.jpg)
。 $P_0$에서 `wait(S)`를 실행 및 $P_1$에서 `wait(Q)`를 실행
 <SPAN>
 。$P_0$에서 `wait(Q)`를 실행하여 `무한루프` 및 $P_1$에서 `wait(S)`를 실행하여 `무한루프`로 대기
   <SPAN>
  。이때 $P_0$은 `wait(Q)`로 인한 `무한루프`에 있으므로 `signal(S)`를 실행하지 못하며 동시에 $P_1$의 경우도 `wait(S)`로 인한 `무한루프`에 있으므로 `signal(Q)`를 실행하지못한다.
     ▶ **두 `프로세스`가 `Unlock`을 하지 못해 영구적으로 대기하게됨**
            
> **`Bounded Waiting` : [기아( Starvation )](https://velog.io/@wjdtn747/CPU-%EC%8A%A4%EC%BC%80%EC%A5%B4%EB%A7%81-%EC%95%8C%EA%B3%A0%EB%A6%AC%EC%A6%98) 방지를 위해 `프로세스`의 `한정대기`( Bounded Waiting ) 설정**
   。대기중인 `프로세스`가 일정 시간 내 `임계영역`에 진입하도록 보장
▶ `프로세스`가 무한정 대기하는것을 방지
            <SPAN>
   。`프로세스`가 `임계구역` 진입을 위한 요청을 전송 후 허용될 때까지 다른 `프로세스`들이 `임계구역`에 들어가는 횟수에 한계가 존재해야함.
<br>
 >- **`Bounded Waiting` 불충족 시**
     。 `PCB`에서 높은 `우선 순위`를 지닌 `프로세스`가 계속 유입 시 특정 `프로세스`는 계속 대기해야하는 `기아 현상` 발생.
              
              
              
              
              
              

>**`임계영역 문제` 해결 방법**
  。`임계영역`에서 발생하는 `동기화 문제`를 해결하는 방안
  ▶ `Kernel` , `Software` , `Hardware` 기반 해결책들이 존재
              

                   
> 출처
      。[운영체제 공룡책 강의](https://www.inflearn.com/courses/lecture?courseId=326346&type=LECTURE&unitId=63016&tab=curriculum&subtitleLanguage=ko)