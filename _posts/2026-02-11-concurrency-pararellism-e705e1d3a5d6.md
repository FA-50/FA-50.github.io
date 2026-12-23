---
title: 운영체제 - Concurrency / Pararellism
date: 2026-02-11 12:55:27 +0900
categories:
- 운영체제
tags: []
permalink: /posts/concurrency-pararellism-e705e1d3a5d6/
math: true
render_with_liquid: false
velog_id: 6e8ee380-81d2-4dfe-b61f-6ed868d62834
last_modified_at: 2026-12-18 16:57:18 +0900
---

 > **`동시성` ( Concurrency )** : 
    。빠르게 `Context Switching`하면서 여러 작업을 수행함으로써 **여러 작업들을 동시에 실행되는 것처럼 보이게 하는 특성**
        <span>
     。논리적 개념으로서 `병렬성`와 비슷한 의미의 동시실행
  <BR>
  >- **`Concurrency`는 `멀티프로세스` 또는 `멀티스레드`로 구현**
   。물리적으로 동시실행이 불가능한 `싱글코어`에서 `멀티프로세싱` 또는 `프로세스`에서 `멀티스레딩`으로 적용될 수 있음
       >>**`병렬화` ( Parallelism )**
          。여러 `코어`에서 여러 작업을 동시에 수행하는 특성
          <span>
            。물리적 개념으로서 `싱글코어`는 한번에 하나의 `프로세스`만 실행되므로 `병렬성` 개념을 가질 수 없음  '
            
            
 
> **`병렬화` ( Parallelism )**
。여러 `코어`에서 여러 작업을 동시에 수행하는 특성
▶ `Concurrency`와 구분이 필요
 ![](/assets/images/velog/b23ce915675da02d2991cecba9b1eb970bc54b90d0b92ea43eeb3d52e78777ea.jpg)
   >- **Data Parallelism**
      。`DataSet`을 여러 부분집합으로 분할 후 이들 **부분집합을 대상으로 동일한 연산을 동시에 수행**
      <br>
>- **Task Parallelism**
      。동일한 **`DataSet`을 대상으로 다른 연산을 동시에 수행**

      
> **`암달의 법칙` ( Amdahl's Law )**
      。`병렬화` 시 성능향상의 정도를 예측
      ▶ 작업을 `Parallel`하게 처리하는 경우, 즉 `코어`가 많을수록 어느정도의 이점이 있는지에 대해 관측
      <span>
       。`프로그램`이 `순차적`으로( = `직렬` ) 실행되는 부분의 비율의 정도에 따라서 `코어`수의 영향이 변화
   ▶ 병렬처리가 가능한 작업의 비중이 적은 경우, `코어`수가 증가해도 전체 실행시간 단축의 한계가 존재
      <span>
  $\displaystyle speedup \le \frac{1}{s+\frac{(1-s)}{n}}$
        <span>
。$s$ : `System`에서 `직렬`( serially )로 실행되는 비율
          ▶ 병렬처리가 안되는 비율
。$n$ : `코어` 수
          <span>
ex )
 전체 `task` 中 `75%`만 병렬처리가 가능한 경우
  $s=0.25$ , $n=2$ ▶ $speedup=1.6$
  $s=0.25$ , $n=4$ ▶ $speedup=2.28$
      ![](/assets/images/velog/dbb81f7fb15e3b0cc5123d17f3ef2871f266e5e059828820f6a58f6fd7a9b069.jpg)
。 `50%` 만 병렬처리가 가능한 경우, `코어`수를 늘려도 성능의 큰 변화는 없는것을 확인가능
      