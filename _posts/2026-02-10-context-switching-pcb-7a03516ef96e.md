---
title: '운영체제 - 프로세스 : Context Switching / PCB '
date: 2026-02-10 17:10:29 +0900
categories:
- 운영체제
tags: []
permalink: /posts/context-switching-pcb-7a03516ef96e/
math: true
render_with_liquid: false
velog_id: 5a83432e-e91a-4cd5-8f56-02d865052e24
last_modified_at: 2026-12-09 21:17:51 +0900
image:
  path: /assets/images/velog/f79115fdcc9aabd5feb736f85cc1a74bc4f89b4e5957d5038883988ed66ce0df.png
---

> **`PCB` ( Process Control Block ) = `TCB` ( Task Control Block )**
           ![](/assets/images/velog/859876a031928ed7cde0b3faade31e8d7197cb4614e7c141032dd36abb47f01a.png)
     。`OS`에서 **`Context Switching`에 필요한 `프로세스`의 정보(= `Context`)를 포함**하는 `커널` 내 `구조체`( `struct` )
    ▶ `프로세스 상태` / `CPU 레지스터값` / `메모리 정보` 등을 저장하는 `자료구조`
    <SPAN>
 。`프로세스 ID`, `우선순위`, `스케쥴링 정보` 등을 포함
      ![](/assets/images/velog/f49bf834ce464dc31eea2ccf7518b6b571e2af4b46335688d62dd3b6007d8df1.png)
      。`OS`에 의해 관리 및 활용되며 `n`개의 `프로세스`가 실행중 일 경우 $P_0,...,P_{n-1}$의 `PCB`가 존재
      
      
> **`PCB`가 포함하는 정보**
   。`PCB`가 저장하고있는 `프로세스`의 정보를 `Context`라고 한다.
 ![](/assets/images/velog/f79115fdcc9aabd5feb736f85cc1a74bc4f89b4e5957d5038883988ed66ce0df.png)
  >- **`Pointer`** :
  。`스케쥴링 큐`에 저장된 `프로세스`의 `PCB`를 지칭하는 용도
  <BR>
  >- **`Process ID`**
  。각 `프로세스`를 고유하게 `식별`
  <BR>
   >- **`Process State`** : 
           。`프로세스 생명주기`에 해당하는 `State`를 저장
           ▶ `new` / `ready` / `waiting` / `running` / `terminated`
           <BR>
     >- **`CPU Registers`** : 
  。`CPU` 실행 중 사용하는 `저장소`
 <SPAN>
   **`Program Counter`** : 
   。현재 실행될 `프로세스`가 위치한 `RAM` 상 주소값을 저장
   ▶ 다음에 실행할 `명령어 위치`를 저장
   <SPAN>
     。`PCB` 정보 중 `프로그램 카운터` 정보를 저장하는게 제일 중요
    ▶ `프로그램 카운터`를 복구하지 못할 경우 어떤 `명령어`를 실행할 지 알 수 없으므로.
  <span>
   `Instruction Register` , `Data Register`등의 정보도 저장
           <BR>
     >- **CPU Scheduling Information** : 
    。어떤 `프로세스`를 우선적으로 처리할지에 대한 `CPU 스케쥴링` 정보
             ▶ `우선순위` / `CPU 할당 시간` 등
    <br>
  >- **Memory-management Information** : 
     。`프로세스`의 `주기억장치 영역`( `Text / Data / Heap / Stack` )의 `주소` 및 `Memory Lock` 등에 대한 정보
             <BR>
  >- **Accounting Information** : 
     。특정 사용자가 `프로세스`를 생성했는지에 대한 정보
             <BR>
>- **I/O Status Information** : 
     。`입출력 작업` 중 어떤 `Device`와 어떤 `파일`을 사용중인지에 대한 정보






> **`프로세스 문맥` ( `Context` )**
   。`프로세스`가 실행되면서 `CPU`가 관리해야할 `프로세스 상태 정보`
       ▶ `PCB`가 저장하고있으며 `Context Switching` 시 참조하는 정보
   <br>
 > **`프로세스` 실행 중 `인터럽트`가 발생하여 다른 `프로세스`로 `작업 전환` 시 `Context Switching`을 통해 `Context` 저장 및 불러오기를 수행** 
 >- **실행중인 `프로세스`의 현재 `Context` 정보를 저장**
   。이후 `프로세스`는 `Waiting` 상태로 `대기큐`로 이동
   <span>
   。`PCB` 정보 중 `프로그램 카운터` 정보를 저장하는게 제일 중요
     ▶ `프로그램 카운터`를 복구하지 못할 경우 어떤 `프로세스`를 실행할 지 알 수 없으므로.
                       <BR>
 >- **`프로세스`를 `준비큐`에서 다시 실행 시 `Context` 정보를 복구**
    。`대기큐`에서 `인터럽트` 처리 후 `준비큐`로 이동하여 `Ready` 상태인 `프로세스`를 `CPU`에서 처리의 시작하여 **`Running` 상태일때 해당 `Context` 정보를 복구하여 사용**

  
> **`문맥교환` ( Context Switch )** 
 。`CPU`의 `코어`에서 **현재 실행중인 `프로세스` / `스레드`를 저장하고 다른 `프로세스` / `스레드`를 복구하여 교체**하는 과정
<span>
 。**`멀티프로그래밍`과 `시분할( Time Sharing )` 특징** 
  ▶ 각 `프로세스`를 작은 단위( = `quantum` )로 처리함으로써 `Context Switching`의 빈도를 증진시켜 `작업응답시간`을 최소화
               <SPAN>
   。`CPU`가 `프로세스`에서 다른 `프로세스`로 `Context Switching` 시 `PCB`에서 `기존 프로세스`의 `Context`를 저장 및 `새로운 프로세스`의 `Context`를 불러와서 `작업` 수행
                         <span>
     。`CPU Scheduler`와 `Dispatcher`에 의해 발생
    ▶ `선점형 스케쥴링` 또는 `비선점형 스케쥴링`으로 `Context Switching`을 통한 `프로세스` 교체가 발생
                           <br>
    >- **`문맥교환` 주요단계**
![](/assets/images/velog/0e2b7cfb3a482839d5d5849784bbe465bb5585a6c4bfad527fa0cf092783c4ee.jpg)
    1. **`프로세스` $P_0$에서 `인터럽트`가 발생하여 현재 `프로세스 상태`( =  `Context` )를 포함한 `PCB`( $PCB_0$ ) 저장**
   。현재 실행중인 $P_0$의 `CPU 레지스터`, 기타 정보를 $PCB_0$에 저장 및 `CPU 제어권` 회수
        ▶ $P_0$은 `스케쥴링 큐`로 이동
                           <BR>
 2. **`CPU 스케쥴러`에 의해 `Ready Queue`에서 `스케쥴링 알고리즘`에 따라 다음 `프로세스`$P_1$ 결정**
          <BR>
3. **선택한 $P_1$의 `Context`를 포함한 `PCB`( $PCB_1$ ) 복구**
  。$PCB_1$에 저장된 `정보`를 읽어서 `CPU 레지스터`에 복구 및 `CPU 제어권` 할당
<BR>
 4. **`디스패처`를 통해 새로운 `프로세스` $P_1$ 실행**
                      
                         
                         
>**`CPU` 상 `Context Switch`의 빈도측정 `명령어`**
                         <span>
    **`vmstat 측정시간(초) 측정횟수`**
▶ `vmstat`을 통해 `문맥교환`의 발생횟수를 알 수 있다.
![](/assets/images/velog/4e7b362cc300c60b5bfe635a6da7d062220f6a067b2d6d617dc71e7a91ea10bc.png)
  。`문맥교환`이 1초 당 약 183번 or 126번 정도 발생함을 확인가능.
   ▶ `컴퓨터`가 특정작업을 수행 시 더 많아질 수 있다.
                           <span>
    **`cat /proc/1/status | grep ctxt`**
  ▶ 해당 구문을 통해 `선점형 스케쥴링`과 `비선점형 스케쥴링`에 의한 `문맥교환`의 발생횟수를 관측가능
![](/assets/images/velog/5e488cae7db08a7c78dc4fd85c5c5bbb5a81943b591231b6342a23b7aa6c87b2.png)
。`Context Switching` 발생 시 `선점형 스케쥴링`에 의한 `문맥교환`은 134번, `비선점형 스케쥴링`에 의한 `문맥교환`은 10385번 발생함을 관측가능



