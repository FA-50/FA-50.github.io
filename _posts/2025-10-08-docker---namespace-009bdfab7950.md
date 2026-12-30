---
title: Linux - Namespace 원리 및 실습
date: 2025-10-08 14:17:54 +0900
categories:
- 도커
tags: []
permalink: /posts/docker---namespace-009bdfab7950/
math: true
render_with_liquid: false
velog_id: 8249314a-3578-45d6-9291-4d7ab8b56e0c
last_modified_at: 2026-12-13 20:04:16 +0900
image:
  path: /assets/images/velog/e8d63722295879e19035518313652f9a6fd27e28fc93f3a3d8ebe63b72038ab0.png
fa50_velog: true
fa50_links: {"운영체제-프로세스간-통신": "/posts/velog-225aea5fa8e2/"}
---
> **`도커 컨테이너`에서 사용되는 `리눅스` 기술**
。`namespace` , `cgroup`

> **`Linux namespace` : `컨테이너 격리`**
 。전역으로 관리되는 `시스템 자원`을  `namespace`라는 `격리공간`으로 격리하여 `프로세스` 실행 시 해당 `namespace`의 자원만 사용할 수 있도록하는 `가상화` 기술
 ▶ 격리된 `namespace`는 독립된 시스템처럼 기능
   ▶ `프로세스`는 소속한 `namespace`에 배분된 `자원`에 접근가능하며 다른 `namespace`의 `자원`에 접근이 불가능.
  <br>
  >- **`cgroup namespace`**
  。`프로세스`가 볼 수 있는 `cgroup`의 `계층구조`를 `Namespace` 별로 격리하는 역할을 수행
  ▶ `cgroup`에 의해 제한되고있는 `자원`의 상태를 확인가능
  
  
  
  > **`Linux Kernel`에서 지원하는 주요 `namespace` 유형**
  >- **`mnt` ( mount namespace )**
  。`파일시스템`의 `마운트포인트`를 격리
  ▶ `Host`의 `파일시스템`에 구애받지않고 독립적으로 `파일시스템`을 `마운트`하거나 `언마운트`
  <br>
  >- **`pid` ( PID namespace )**
  。`프로세스 ID`에 따른 공간을 격리
  ▶ 각 `PID`에 따라 독립적인 `프로세스 공간`을 할당
  <br>
  >- **`net` ( network namespace )**
  。`네트워크 인터페이스` , `IP Address` 등을 격리
  ▶ `namespace`간 `network` 충돌 방지 ( ex. 중복된 `포트 바인딩` )
  <br>
  >- **`ipc` ( IPC namespace )** [OS-IPC](https://velog.io/@wjdtn747/%EC%9A%B4%EC%98%81%EC%B2%B4%EC%A0%9C-%ED%94%84%EB%A1%9C%EC%84%B8%EC%8A%A4%EA%B0%84-%ED%86%B5%EC%8B%A0)
  。`System V IPC`( `semapore` , `공유메모리` , `Message Queue` ) 및 `POSIX Message Queue`를 격리 
  ▶ `프로세스` 간 `IPC`를 수행 시 독립적인 통신통로 할당.
  <br>
  >- **`uts` ( Hostname )**
  。`hostname` , `domain name`을 격리
  ▶ 독립적인 `hostname` 할당
  <br>
  >- **`user` ( UID )**
  。독립적인 사용자 할당
  
  
  > **`namespace`와 관련된 `Linux 명령어`**
  >- **`unshare`**
  。`리눅스 환경`에서 `프로세스`를  하나 이상의 `namespace`( `mnt` , `uts` ... 등 )에서 분리한 격리된 `namespace`에서 실행 시 사용하는 명령어
  ▶ `컨테이너`를 직접 생성하거나 `테스트` 용도의 격리환경을 생성 시 활용
  <span>
  。기존 `프로세스`가 공유하던 특정 `namespace`에서 일부를 분할하여 새로운 독립된 `namespace`를 생성 및 내부에서 `프로세스`를 실행
  ▶  `Host`의 `pid` , `mnt` 등의 `namespace`를 새로운 `namespace`로 분리하여 `격리된 환경`에서 지정된 `프로세스`를 실행하도록 기능
  <span>
  。`exit`으로 종료 가능
  <span>
 ex )  `unshare --fork --pid --mount-proc bash`
▶ 기존 `Host`의 `pid namespace`에서 독립된 새로운 `PID namespace`를 생성 및 현재 `프로세스`에서 `자식프로세스`를 새로운 `격리된 환경`의 `PID namespace` 내부에서 새로 생성하여 `bash`를 실행
    ![](../images/8f17b10aca8d7decb6af371304db048de5dbe6601927aa9b3ce53398433ad9f1.png)
▶ 
>> **`unshare` 옵션**
>>- **`--mount`, `--uts` , `--ipc` , `--net` , `--pid` , `--user`**
    。`unshare`에 의해 해당 `namespace`로 부터 분리된 새로운 `namespace`를 생성하도록 지시
    ▶ 명령을 실행되는 `프로세스`와 `자식프로세스`는 독립된 `pid namespace`를 갖게됨.
    >>>- **`--mount-proc`**
    。새로운 `namespace`를 사용 시 `/proc`의 `파일시스템`을 해당 `namespace`에 맞게 새로 `마운트`
    ▶ 해당 옵션 선언 시 `bash` 내부에서 `/proc`을 확인 시 격리된 `namespace`의 `프로세스` 정보만 확인가능
  >>-  <br>
    <br>
 >>- **`--fork`**
    。`원본 프로세스`가 속한 특정 `namespace`로 부터 분리된 `namespace`내에서 지정된 `명령`을 `자식프로세스`를 새로 생성( `fork` )하여 실행하도록 설정
    ▶ 선언하지않는 경우 `원본 프로세스`가 분리된 `namespace`로 교체 후 `exec`
 <br>
  >>- **`bash`**
    。상위 `옵션`이 적용된 독립된 `namespace`에서 `프로세스`에 의해 `bash shell`을 실행
>- <br>
   <br>
>- **`lsns`**
    。`리눅스 커널`에 의해 `namespace`의 목록을 조회
    ▶ `namespace id` 등을 확인
    ▶ `도커`에 의해 배포된 `컨테이너`에 할당된 `namespace`를 확인가능.
   ![](../images/e8d63722295879e19035518313652f9a6fd27e28fc93f3a3d8ebe63b72038ab0.png)
ex ) ``init``을 수행하는 `1번 프로세스`는 `time` , `cgroup` , `pid` , `user` , `uts` , `ipc` , `net` , `mnt`의 `namespace`를 별도로 가져서 활동하는 것을 관측가능
    >> **`도커`에서 `nginx 이미지`를 활용하여  `컨테이너` 배포 시 **
    `docker run -d -p 80:80 --name nx nginx:1.28.0`
    ![](../images/96e35270a82b28c3be6efa370ebab58cd29fb2157fe00fbe9902ffd97f3e519a.png)
    ▶ `mnt` , `uts` , `ipc` , `pid` , `cgroup` , `net`의 `namespace`에서 분리한 새로운 `namesapce`를 사용하고 있음을 관측가능.
 >-   <br>
    <br>
   >- **`nsenter -t 프로세스ID --all`**
    。이미 생성된 `namespace`를 사용하는 `프로세스`의 `pid`를 통해 동일한 `namespace`를 사용하도록 접근 가능
    ![](../images/b86fa31fc3cf2ba581e07e6aad36880adae3030e4f13d8508d3b5903f7a1b7f4.png)
▶ `프로세스ID`에 해당하는 `도커 컨테이너` 내부로 진입하여 해당 `도커컨테이너`가 사용하는 `namespace`로 변경됨
    <br>
  >- **`ls -l /proc/프로세스ID/ns`**
    。해당 `프로세스ID`가 어떤 `namespace`를 사용하는지 확인하는 명령어
    ▶ `프로세스`가 사용하는 각 `namespace`들을 `inode`로 지시
    ▶ `lsns`와 동일한 정보를 조회
    ![](../images/513b76c42bf494ac67b779711441b2d3ca55ba85acf11200a6cce90501f6636e.png)

    