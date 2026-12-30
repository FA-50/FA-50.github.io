---
title: 운영체제 - 데이터 불일치 ( Data Inconsistency )
date: 2026-02-11 15:04:27 +0900
categories:
- 운영체제
tags: []
permalink: /posts/data-inconsistency-b9dfab355cf5/
math: true
render_with_liquid: false
velog_id: 9218d4ea-c41b-4a9d-bf76-0d62e8cdb96d
last_modified_at: 2026-12-12 19:16:12 +0900
fa50_velog: true
fa50_links: {"운영체제-프로세스간-통신": "/posts/velog-225aea5fa8e2/"}
---


> **`스레드 / 프로세스` 간 `공유 자원`에 접근 시 주의사항**
。`스레드`간 통신( `IPC` )은 `프로세스`의 `논리적 주소공간`을 `공유자원`으로서 공유
    ▶ `Shared Memory`와 `Message Passing`
<BR>
>- **`데이터 불일치`( Data Inconsistency )** 문제
  。복수의 `스레드 / 프로세스`가 서로간의 공유중인 `논리적 주소공간` 또는 `공용 데이터`에 `Concurrent`하게 접근하는 경우 `Race Condition` 발생
<span>
。 `프로세스`들이 `Concurrent`하게 공유되고있는 데이터 접근 시 `Data Consistency`를 유지하기위해 `순차적`으로 접근하도록 설정
>>- **`프로세스 / 스레드`간 `공유자원`에 `Concurrent Execution`하는 경우**
ex) `Execution` 중인 `프로세스`가 `선점`( `preemtive` ) 등의 이유로 `인터럽트`되어 다른 `프로세스`로 `Context Switch`하는 경우에서 `데이터 불일치` 문제가 발생할 수 있다.
<br>
>>- **`프로세스 / 스레드`간 `공유자원`에 `Parallel Execution`하는 경우**
  ex) 2개 또는 3개 이상의 `프로세스`들이 `CPU`의 각각의 `코어`들에 의해 동시에 실행되고 있을때 `데이터 불일치` 문제가 발생할 수 있다
 
  



>**`데이터 불일치` ( Data Inconsistency )**
  。`동일 데이터`의 `공유`를 통해 생성된 `여러 사본이` `일관성 없이` 서로 `다른 값`을 가지고 있는 상태
<br>
>- **`데이터 불일치` 문제가 발생하는 예시**
  。`Race Condition`에 의해 `프로세스 / 스레드`에 의한 `공유메모리` 접근순서에 따라 결과가 각각 변화
  >>- **`생산자-소비자 문제`** [IPC](https://velog.io/@wjdtn747/%EC%9A%B4%EC%98%81%EC%B2%B4%EC%A0%9C-%ED%94%84%EB%A1%9C%EC%84%B8%EC%8A%A4%EA%B0%84-%ED%86%B5%EC%8B%A0)
  。여러 `프로세스`가 공유메모리( ex. `버퍼` )에 동시에 접근 시 발생하는 `동기화`( Syncronization ) 문제
  <br>
 >>- **`IPC-Shared Memory` 예제 활용 시**
 。전역변수로 `공유버퍼`로서 활용할 `buffer`외 전역변수 `int count = 0;`를 추가 설정하여 각 `프로세스`에서 참조 시 `생산자 / 소비자 프로세스` 코드를 다음처럼 정의
  <SPAN>
 。`생산자 프로세스`
>>```c
  while(true){
    // 버퍼가 가득찬 경우 아무 작업도 하지않기
    while(count == BUFFER_SIZE) ; 
    //
    // 버퍼가 빈 경우 item input
    buffer[in] = next_produced;
    in = (in + 1) % BUFFER_SIZE;
    count++;
  };
>>```
   。`소비자 프로세스`
>>```c
  while (true) {
    // 버퍼가 비어있는경우 아무 작업하지 않기
    while ( count == 0 ) ; 
    next_consumed = buffer[out];
    out = (out + 1) % BUFFER_SIZE;
    count--;
  }
    >>```
。두개 `프로세스`가 전역변수인 `공유 버퍼`내 동일 데이터에 **`Concurrent`하게 접근**하는 경우, `생산자 프로세스`에 `CPU` 배정 후 `버퍼`에 작성 및 `Context Switching`을 통해 `소비자 프로세스`에 `CPU` 배정 후 `버퍼`에서 데이터를 읽어온다.
  ▶ `Parallel`이 아닌 `Concurrent`하게 작용하므로 **이론상으로는 공유데이터의 일관성에 문제없으나 실제로는 `데이터 불일치` 발생**
  <span>
 ex ) 전역변수 `count = 5` 일때 위 두 `프로세스`가 `Concurrent`하게 접근하는 경우 
`count++`과 `count--`에 의해 `count = 5`가 되야하지만, `count`는 `4 or 5 or 6`이 될 수 있음
  
    
    
> **`데이터 불일치` 문제가 발생하는 이유**
   。두 `프로세스`가 `Concurrent`하게 `공유메모리`에 접근 시 **`CPU Scheduler`에 `Context Switching`에 의한 `save` / `restore` 과정에서 `데이터 불일치`문제가 발생할 수 있음**
 ▶ 각 `프로세스` 간 `문맥교환`으로 명령어들이 임의 순서로 `interleaving`되면서 `데이터 불일치`문제가 발생
    ▶ 해당 상황을 **`Race Condition`**이라고 한다.
    <span>
    。위 `생산자 - 소비자 문제`의 전역변수 `count`의 소스코드 `count++`와 `count--`는 `저급언어` 단계에서 다음처럼 표현됨
    >```c
  register1 = count // LOAD
  register1 = register1 + 1 // ADD
  count = register1 // STORE
    >```
    >```c
  register2 = count // LOAD
  register2 = register2 - 1  // SUB
  count = register2 // STORE
    >```
。`count++`와 `count--`를 `Concurrent`하게 실행 시 `register = count` ,  `count = register`가 아닌 **`register = register + 1`단계에서 `Context Switch`가 발생하면  `데이터 불일치` 문제 발생**
▶ `CPU Scheduler`에 `Context Switching`에 의한 `save` / `restore` 과정에서 `레지스터` 값의 `데이터 불일치` 문제가 발생
      <span>
 。해당 코드를 **`임계영역`**으로 설정하여 중간에 `문맥교환`이 발생안하도록하여 문제해결이 가능.
        
        
> **`Race Condition` 상황에서의 `데이터 불일치` 발생 원리**
    。전역변수 `int count = 5`일때
    <br>
 >- ** `생산자 프로세스`에서 `CPU`를 배정받아 `count++`를 실행 중 `register1 = register1 + 1`에서 `Context Switch`가 발생**
     。`register1 = register1 + 1`에서 `문맥교환`이 발생하여 문제가 발생하는 단계
    <span>
    。`생산자 프로세스`는 `register1 = 5+1 = 6` 정보만을 저장 후 전역변수 `count`에 대해 값 할당없이 `소비자 프로세스`로 `Context Switch`
   <br>
>- **`소비자 프로세스`에 `CPU` 배정 후 `count--` 실행 중 작업을 정상적으로 완료**
      。문제가 없는 단계
      <span>
      。`소비자 프로세스`는 전역변수 `count = 5`를 가져온 후 `Register2 = 5-1 = 4`를 통해 `count = 4`로 할당후 `Context Switch`
  <br>
  >- **`생산자 프로세스`로 다시 `CPU` 배정 시**
  。이전 작업에서 수행 못한 명령어 `count = register1`에서 작업을 재개 시 기존 `PCB`에 저장된 `register1 = 6`이므로 `count = 6`을 할당
     <span>
   。해당 작업의 결과는 `5`가 나와야 정상이지만, `count++`의 `count = 6`이 수행되기 전 `Context Switching`이 발생하여 결과적으로 `6`을 할당하게됨.
▶ `Context Switch` 위치에따라 `데이터 불일치`가 발생
![](../images/a61f9c4fcadb5487d6a949665767536c8329c679aebeb7a36bd6d4945ffe9577.jpg)
。만약 `소비자 프로세스`의 `count--`에서  `register2 = register2 - 1`에서 `문맥교환` 발생 시 다음 결과 ( `count = 4` )가 도출
  
       
       
     
          


              

                    
                    
                    
    
 > 문제1
    ![](../images/82e5659d4138d19c7cfb57aaa044b4a5fc9d368fddbd2796c6580d50d7a2f008.jpg)
> 문제2
![](../images/423d87cde0f49cb2d43a6d7513fdc1b07550c71dfd2aacc41a41aa391efb2884.jpg)

    