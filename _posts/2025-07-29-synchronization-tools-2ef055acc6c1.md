---
title: 운영체제 - 프로세스 / 스레드 동기화
date: 2025-07-29 18:37:36 +0900
categories:
- 운영체제
tags: []
permalink: /posts/synchronization-tools-2ef055acc6c1/
math: true
render_with_liquid: false
velog_id: 68b8732f-0d96-433e-b6ee-05dba527fdbf
last_modified_at: 2026-12-09 21:18:41 +0900
image:
  path: /assets/images/velog/7dd10b205849d9d1daee66d07533afc8b6a05a0958ed33bcbd1f23fd8bc96210.png
fa50_velog: true
---

      
   > **`프로세스 / 스레드 동기화` ( Synchronization )**
  。`Race Condition`의 문제 해결을 위해 특정시간동안 `공유자원`에 대해 오직 단일 `프로세스 / 스레드`가 접근 및 조작이 가능하게하고 순차적으로 실행될 수 있도록 하여 **`데이터 일관성`을 유지하는 방법**
   ▶ `멀티스레드` 환경에서 특정 `스레드`가 `공유메모리`에 접근 시 다른 `스레드`의 접근을 제한
      <SPAN>
 。`스레드`가 `공유자원`을 `Read-only`만 하는경우 `Race Condition`이 발생하지않으므로 `동기화`를 수행하지 않는다.
 
  
 > **`동기화` 목표** 
      。여러 `프로세스`간 `공유자원`의 `데이터 일관성` 유지
  。`임계영역`을 `Race Condition`으로부터 보호하면서 `프로세스`들을 관리
>- **`동기` ( Synchronous = `Blocking I/O` )**
  。특정 작업을 수행할 때 해당 작업의 완료를 기다린 후에 다음 작업을 진행하는 방식으로, 작업이 순차적으로 실행되는 것
  ▶ 저장소의 한 `변수`에 여러 `스레드`들이  차례대로 접근 및 사용하면서 `비동기문제` 발생
  <BR>
>- **`비동기` ( Asynchronous = `Non Blocking I/O` )**
  。이전 작업이 완료될 때까지 기다리지 않고 다른 작업을 동시에 실행하는 방식
  ▶ 저장소의 한 `변수`에 여러 `스레드`들에서 동시접근 및 동시사용하면서 `동기화 문제` 발생

    
    
    
  
    
    
    
                    
> 출처
      。[운영체제 공룡책 강의](https://www.inflearn.com/courses/lecture?courseId=326346&type=LECTURE&unitId=63016&tab=curriculum&subtitleLanguage=ko)