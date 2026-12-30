---
title: 운영체제 - 임계영역문제 해결방안 ( Kernel, Hardware )
date: 2026-02-11 16:35:28 +0900
categories:
- 운영체제
tags: []
permalink: /posts/kernel-hardware-2efe393cc009/
math: true
render_with_liquid: false
velog_id: 721f5c39-3493-42e7-8e70-1d28a4bf3fd1
last_modified_at: 2026-11-11 06:10:53 +0900
fa50_velog: true
fa50_links: {"운영체제-Race-Condition-임계영역문제-CSP": "/posts/race-condition---csp-5235a7272451/"}
---
 > **`인터럽트 지연처리`**
[입출력 인터럽트가 발생하여 Race Condition 발생 시](https://velog.io/@wjdtn747/%EC%9A%B4%EC%98%81%EC%B2%B4%EC%A0%9C-Race-Condition-%EC%9E%84%EA%B3%84%EC%98%81%EC%97%AD%EB%AC%B8%EC%A0%9C-CSP)
       。`프로세스`가 `공유자원`에 접근 및 조작하는 동안 `입출력`등에 의한 `인터럽트`를 차단 
       ▶ 현재 처리중인 `Sequence of instruction`를 `선점`하여 다른 `프로세스`로의 `Context Switching` 없이 반드시 처리완료하도록 보장
              <SPAN>
     。`멀티프로세서` 환경에서는 효율때문에 적용이 힘든 방식이므로 `싱글코어 환경`에서 적용
              <span>
         ex ) `count++`을 수행하는 동안 `interrupt disable`
                
                
                
                
> **`커널 기반 임계영역 문제 해결` ( Kernel-based Solution )**
       [커널모드에서 Context Switching 발생하여 Race Condition을 유발하는 경우](https://velog.io/@wjdtn747/%EC%9A%B4%EC%98%81%EC%B2%B4%EC%A0%9C-Race-Condition-%EC%9E%84%EA%B3%84%EC%98%81%EC%97%AD%EB%AC%B8%EC%A0%9C-CSP) 사용하는 해결방법
                <br>
 >- **`비선점형 커널` ( Non-Preemtive Kernel )**
      。특정 `프로세스`가 `커널 모드`에서 작동 시 `커널모드`에서 `exit`하거나 `Block`되거나 `CPU`를 자발적으로 양보할때까지 `CPU`를 배정
  ▶ `임계영역 문제`로 인한 `Race Condition`이 발생할 일이 없다.
        <span>
    。`비선점형` 특징으로 반응성이 떨어져 성능이 좋지 않음
          ▶ `Preemtive Kernel` 사용
                <BR>
>- **`선점형 커널`( Preemtive Kernel )**
         。특정 `프로세스`가 `커널 모드`에서 작동 시 `선점`될 수 있음
          ▶ `동기화` 문제가 발생하므로 다루기는 어렵다.
                  <span>
         。`Non-Preemtive Kernel`보다 `반응성`이 좋으므로 많이 사용
          

 >**Hardware-based Solution**
 。`하드웨어 명령어`를 활용해 `원자성`( `atomicty` )를 보장하여 `임계영역문제` 해결
▶ `하드웨어 명령어`를 활용해 즉시 동기화하여 사용하거나 다른 `메카니즘`의 요소로 사용
        <span>
 。`하드웨어 명령어`를 원자성있게 설계하여 `동기화`를 제공
<span>
  > **`임계영역문제` 해결을 위한 `Hardware Support`**
  。`memory barriers or fences` / `hardware instructions`( = `Atomic Instruction` )  / `atomic variables`
  
 > **`메모리 장벽` ( Memory Barriers or Memory Fence )**
     。`메모리`의 모든 변경사항을 다른 모든 `CPU 코어`로 전파하는 명령어
 ▶ 다른 `CPU 코어`에서 실행중인 `스레드`에 `메모리 변경사항`이 반영되는것을 보장

  

  > ** `Atomic Instruction`**
  。`멀티스레드`로 인한 `Race Condition` 해결을 위해 `복수의 기능을 포함한 코드`를 `원자적`( `atomically` )으로 실행할 수 있도록 구현한 특수한 `하드웨어 명령어`
    <span>
。`공유자원`에 대한 접근을 `원자성`( `Atomicity` )있는 `명령어`로 처리하여 여러 `스레드`에 의한 동시 접근을 방지하여 `데이터 일관성` 보장
 ▶ **`프로세스` 간 `CSP`의 `Mutual Exclusive`를 충족하지만 `Progress`와 `Bounded Waiting`를 충족시키지는 못한다.**
      <BR>
>- **`원자성` (Atomicity)** :
      。더이상 쪼갤 수 없는 물리적 단위
<br>
>-  **`atomic operation`** :  `인터럽트` 가 불가능한 연산단위
          <br>
>-  **Atomic Instruction의 명령어**
  。`Word`를 `원자적`으로 테스트 및 수정( `test_and_set()` )하거나 `Word` 간 `비교` 및 `Swap`을 수행( `compare_and_swap()` )하는 `명령어`
        ▶ `Hardware Instruction`으로서  `atomic`하게 작동되어 도중에 `인터럽트`가 발생하지않는다.
  <SPAN>
 。`코드`를 중간에 `인터럽트` 당하지 않도록 단일 `CPU Clock` 내 해결하도록 구현
   ▶ 다른 `프로세스`가 `인터럽트`하여 `선점`이 불가능
        <span>
 。다음 명령어 이름은 사용자 임의대로 변경하여 구현가능
  >>- **`test_and_set()`** : 
    。 `워드`의 테스트 및 수정을 동시에 수행하는 단일 `Hardware Instruction`
    ![](../images/a63db8abaa04f8b83cc77cd88eb8d77a271e8ae30f7083fb5f3c05767b2afb2e.jpg)
▶  다음 `소스코드`들을 작성하여 `test_and_set()` 이름의 단일 `Hardware Instruction`으로 구현
        <br>
  >>- **`CAS` : `compare_and_swap()`**
     。 두 `워드` 간 내용물을 `비교 및 교체`를 동시에 수행하는 단일 `Hardware Instruction`
 >>```
if (memory == expected)
    memory = newValue
 >>```
![](../images/d88367a0657e743fff3a68eb424796c3eb04833d797ba2bc8fff215c16e5d154.jpg)
▶  다음 `소스코드`들을 작성하여 `compare_and_swap()` 이름의 단일 `Hardware Instruction`으로 구현
          
          
          
          
          
          
>  **Atomic Instruction 활용례**
  。`Atomic Instruction`과 `lock`이 `entry section` 과 `exit section` 역할 수행
          <span>
   。`test_and_set()`의 경우 
    전역변수 `lock = false`인 경우
![](../images/ec00855d39c59891ad3cce039c290b263f00e8d87b1b2f2011b86c23aa1c7464.jpg)
 。`compare_and_swap()`의 경우
          전역변수 `lock = 0`인 경우
![](../images/d55f9acf6901dcefd9c72aeba43be304866cc390611d46d6b8729f13bd29c9e6.jpg)
  。다음 `Atomic Instruction`을 활용할 경우 `프로세스` 간 `상호배제`를 충족
        ▶ 단 `Progress`와 `Bounded Waiting`를 충족시키지는 못함.

            
 > **`원자적 변수` ( Atomic Variable )**
 。기본 데이터유형 ( `int`, `bool` )에 대한 `원자연산`을 제공용도로 `Atomic Instruction`을 기반으로 구현된 `원자적변수`
 ▶ `Race Condition`이 발생하여 `상호배제`가 필요한 `단일변수`를 대체하여 활용됨
            <span>
 。`임계영역 문제`를 해결하기위해 `공유자원`에 대한 접근을 `명령어`를 `하드웨어적`으로 구축하여 중간에 `인터럽트` 없이 `원자적`으로 동작
 <span>
 。`JAVA`는 `Atomic Variable`을 구현한 `Class`가 존재한다.
`java.util.concurrent.atomic.AtomicBoolean;`
   ▶ 해당 `Atomic Variable`는 `atomic instruction`인 `compare_and_swap()`으로 구현됨
>> **`피터슨 알고리즘`의 `생산자-소비자 문제`에서 `Atomic Variable` 적용하여 `동기화`를 해결한 예제**
  [JAVA - Atomic Variable 적용 ](https://velog.io/@wjdtn747/JAVA-%EC%8A%A4%EB%A0%88%EB%93%9C%EA%B4%80%EB%A0%A8)
   <span>
。  **`피터슨 알고리즘`의 `boolean[]`을 `Atomic Variable`을 구현한 `AtomicBoolean[]`으로 교체**
        ▶ `Entry Section`과 `Exit Section`에서 `문맥교환` 없이 `원자적`으로 작용하도록 하여 **`피터슨 알고리즘`이 정상작동하면서 `데이터 불일치`가 발생하지 않아 `상호배제`를 충족**

     

     
          