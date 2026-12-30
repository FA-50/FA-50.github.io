---
title: Docker - 가상화 , VM, VMM, HVM, 컨테이너 개념
date: 2025-09-30 16:22:16 +0900
categories:
- 도커
tags: []
permalink: /posts/docker---vm-vmm-hvm-6feb751cfb47/
math: true
render_with_liquid: false
velog_id: ea2bfa8d-9fe1-4cb7-9db4-57905fb6c539
last_modified_at: 2026-12-14 22:11:03 +0900
fa50_velog: true
fa50_links: {"Docker-리눅스-Namespace-원리": "/posts/docker---namespace-009bdfab7950/", "Linux-컨트롤-그룹-원리-및-실습": "/posts/linux-b19710500590/"}
---

> **`가상화` ( Virtualization )**
   ![](../images/c98dbf4785fdb11e8dc1910265fdb30e882fe5b5e043a9496d2827c7890e84bb.png)
  。`HW`에 종속된 `자원`을 활용해 여러 개의 `VM`을 구축하는 `논리적 기술`
  ▶ 물리적인 `HW Resource`를 논리적 단위로 분할
<span>
。단일 `컴퓨터 HW Resource`를 다수의 `가상머신`으로 분할.
    ▶ 주로 `Cloud Computing`에서 활용되는 방식으로서 `데이터센터`의 `HW Resource`에서 `클라이언트`에게 필요한 `HW Resource`만큼 분할한 `가상머신`을 제공 
<br>
  >- **`가상화` 기술 필요성**
![](../images/9a2e32d6a68cc6ccd26e249f653ab54cfc96f2a8812e76ef0abc0d0e71d46d78.png)
。기존 `HW`은 `OS`를 통해 의존하고있는 단일 `서비스`에만 자원을 할당하여 서비스를 수행
▶ `HW`의 가용가능한 모든 `자원`이 활용되지 않고 `유휴자원`이 존재하는 단점이 존재
<SPAN>
  。`가상화` 기술을 통해 단일 `HW`에 여러개의 `가상머신`을 추가로 구축하여 각 `VM`마다 의존하는 `서비스`를 추가로 수행하여 `HW`의 자원을 효율적으로 사용
  >> **`서버 가상화`**
               。단일 `HW Resource`를 기반으로 논리적으로 자원을 분할하여 구축한 서버에 필요한 `OS` / `SW` / `어플리케이션`을 구축
▶ `Client`는 필요한 `자원`을 `Customize`한 서버를 할당받을 수 있음.





> **`가상 머신` ( `VM` : Virtual Machine )**
  。`컴퓨터 Hardware Pool`을 기반으로  `SW`를 통해 `추상화`하여 논리적으로 구축한 또 다른 `가상 컴퓨터 환경`
▶ `VMM = HyperVisor`에 의해 생성 및 `HyperVisor` 상에서 구동
       <SPAN>
  。하나의 물리적 컴퓨터( `Host Machine` )상에 `가상화`를 통해 `SW`로 구현된 여러 독립적인 논리적 컴퓨터( `가상 머신` )를 생성
▶ 각 `가상머신`은 독립적인 `OS`를 갖추고 있으므로 각각 독립적으로 `프로그램`을 실행 가능
           ![](../images/e32f8f58dcb44935bff187734f95f7097844f2e5cb497d2cfef10a671a1e3ce0.jpg)
 `좌 : 단일 OS를 실행하는 컴퓨터 / 우 : VMM을 기반으로 생성된 각 VM을 실행하는 컴퓨터`
           <SPAN>
。단일 컴퓨터 `HW`에서도 `VMM`을 통해 여러개의 `OS` ( ex. `Linux` , `Windows` , `Mac OS` )등의 환경을 가진 `가상머신`들을 생성하여 각 `VM`의 프로그램들을 동시에 실행가능
             ▶ **`HW`의 모든 자원을 효율적으로 사용**
<SPAN>
  。 **`VM` 사용 시 `의존성` 관리가 간편**
▶ `VM Image`는 기본적인 `컴퓨터환경`( `Application` , `OS` , `의존성` 등 )이 모두 포함되어있으므로 `이미지 복제`만으로 동일한 `개발 , 운영 환경`을 구축 가능.
       ▶ 개발자가 일일이 `환경`을 구축할 필요가 없으며 `백업` 및 `유지보수`가 간편


             
             
             
>**`VMM` ( Virtual Machine Manager ) = `하이퍼바이저` ( Hyper Visor )**
    ![](../images/d847fe53c152565b5821f9a70e53bdf9e9cca53a18f7dd0210fc4139aa06d7c2.png)
 。`OS`와 `HW` 사이에 존재하여 `VM`의 생성, 관리를 지원하고 `가상화 컴퓨팅 환경`의 운영을 관리하는 `SW` 
 ▶ `Host`에서 다수의 `VM`에 의한 `OS`를 동시에 실행 및 관리를 수행하는 논리적 `플랫폼`
<span>
。`물리적 HW`와 `VM` 사이에서 중계를 수행하는 `역할`
<span>
  。`VMM`에 의해 `Host`의 `물리적 자원`을 분할 및 추상화되어 `VM`으로 제공하여 `VM`에서 `OS`를 통해 `Application`을 실행하도록 기능
    <br>
     > **`VMM` 분류**
<BR>
  >- **`1형 하이퍼바이저` ( `Native-type1` )** : 
![](../images/298efeec719b9111e780b58170930bbb4b4d5a0a5088b764f6bf7618079b677b.png)
。`HW`에 `OS` 대신 `HyperVisor`를 설치하고, 해당 `HyperVisor` 상에서 `VM`을 설치하는 방식
  ▶ `베어메탈 하이퍼바이저` ( bare-metal )라고 한다.
<span>
ex )  `Xen` , `KVM` , `ESXi` 등
  <BR>
>- **`2형 하이퍼바이저` ( `Hosted -type2` )** :
![](../images/5e907a2c85acab86e34093362a1e0ac09cfb8f9879e238256ce05d1042a2be87.png)
。`OS` 상에 `HyperVisor`를 설치하고, 해당 `HyperVisor` 상에서 `VM`을 구동하는 방식
▶ `Hosted Hypervisor`이라고 한다.
<SPAN>
。`Host`의 `OS`에서 `프로그램`처럼 실행하는 방식으로서, `1형`에 비해서 `속도`가 느린 단점이 존재.
▶ `1형`과 달리 `HW -> OS -> HyperVisor -> VM` 순으로 구동
<span>
。`Host OS`와 `Guest OS`가 존재
▶ `Host OS` : `Hardware` 상에서 구동하는 `OS`
▶ `Guest OS` : `HyperVisor` 상에서 구동하는 `OS`
<span>
  ex ) `Vmware` 등
>> **`WSL` ( Windows Subsystem for Linux )**
。`Window OS` 상에서 `Linux OS`를 사용할 수 있도록 조성하는 `Hypervisor`
▶ `Window OS` 상의 `가상머신`을 생성 및 `Linux OS`를 설치하여 사용


  
 
  > **`HVM` ( Hardware Virtual Machine )**
   。`하드웨어`에서 직접 `가상화`를 지원하는 방식의 `VM` 
    <span>
 。`HVM`의 `OS`가 직접 `HW`와 통신하여 매우 빠른 특징이 존재 ( near bare-metal )
  ▶ 기존 `VM`이 `VMM`을 경유하여 `HW`와 통신하는 방식에 비해 성능이 매우 향상.
      <SPAN>
  。보통 `AWS`에서 제공하는 `VM`은 `HVM`
    ![](../images/9cb88b2c37dfda99c6c23edcb3187b6ea16ad19810b390cd5994ecfc56c0666b.png)

    
  
  > **`컨테이너` ( Container )**
    。`Host`의 `OS`에서 각 `마이크로 서비스`를 `이미지`로 `격리 및 독립된 공간`에서 실행할 수 있도록하는 `어플리케이션 환경`
    ▶ 기존 `OS` 내부에 **`라이브러리`와 `어플리케이션`을 포함한 `패키지`( = `이미지` )로 패키징하는 기술** 
    ▶ 이후 `VM`처럼 각각의 `컨테이너`에 `Host`의 `물리적 자원`을 할당
    <SPAN>
  。 **`격리` ( isolate )** : 여러 `컨테이너`를 동일한 `OS`에서 실행시에도 각 `컨테이너`는 다른 `컨테이너`로부터 격리
  <span>
    。`컨테이너`의 경우 `OS`에서의 `가상화 개념`을 통해 `격리된 공간`을 만드는 기술
  ▶ `컨테이너` : 특정 `OS`의 영역을 분리 및 격리
  ▶ `VM` : `HW 전체`를 `가상화`하여 영역을 분리 및 격리
    <SPAN>
  。 `VMM`에 비해 `HW`를 `가상화`하여 구현하지 않으므로 **가벼우며 `오버헤드`가 적고 `물리서버`( `베어메탈` ) 수준으로 속도는 빠르지만**, `VM`처럼 완전한 `OS 환경`은 구현하지 못한다
      ▶ `컨테이너`는 `App`만 포함하지만, `VM`은 `OS + VM + App`을 포함하므로. 
![](../images/c1f4283f4730253608e60b1105e9693dd2bd6386d0d1f7f50fe5b5c50c462a35.png)
( 좌 : `레거시` , 중 : `VM` , 우 : `컨테이너` )
>> **`마이크로 서비스` ( Micro Service )**
  。단일 `어플리케이션` 내 핵심기능이 독립적으로 수행되는 소규모 `시스템`
    <SPAN>
   `MSA` : `마이크로 서비스`간 명확하고 절대적으로 분리된 `인터페이스`에 의해 긴밀하게 통신하는 `아키텍처` 기반 접근 구현 방식
      
      
> **`도커 컨테이너`에서 사용되는 `리눅스` 기술**
      <br>
>- **`Linux namespace` : `컨테이너 격리`** [리눅스 Namespace 원리](https://velog.io/@wjdtn747/Docker-%EB%A6%AC%EB%88%85%EC%8A%A4-Namespace-%EC%9B%90%EB%A6%AC)
 。전역으로 관리되는 `시스템 자원`을  `namespace`라는 `격리공간`으로 격리하여 `프로세스` 실행 시 해당 `namespace`의 자원만 사용할 수 있도록하는 `가상화` 기술
 ▶ 격리된 `namespace`는 독립된 시스템처럼 기능
   ▶ `프로세스`는 소속한 `namespace`에 배분된 `자원`에 접근가능하며 다른 `namespace`의 `자원`에 접근이 불가능.
        <br>
      >- **`Linux -cgroup` ( `Control Group` ) : `시스템 자원 양 할당`** [리눅스 cgroup 원리](https://velog.io/@wjdtn747/Linux-%EC%BB%A8%ED%8A%B8%EB%A1%A4-%EA%B7%B8%EB%A3%B9-%EC%9B%90%EB%A6%AC-%EB%B0%8F-%EC%8B%A4%EC%8A%B5)
   。`프로세스`가 사용할 수 있는 `시스템 자원`( `CPU` , `메모리` , `I/O` 등 )의 양을 `제한`하여 할당하거나 `모니터링`하는 역할   
<br>
      >- **`Linux Bridge`**
      。여러 NIC를 하나의 네트워크 세그먼트로 연결( Bridge )하여 하나의 논리적 네트워크처럼 동작하여 서로 통신하도록 구성하는 인터페이스
▶ 여러개의 컨테이너를 가상 NIC를 통해 연결하여 동일한 네트워크를 구성하도록 기능
      
      
> **`Docker`에서 추가적으로 사용되는 `리눅스` 기술**
>- **`linux` : `Union Mount File System` : `Repository의 공간확보`**
。동일 `디렉토리`에 여러 개의 `파일시스템`을 `단일 파일시스템`으로 `마운트`하는 기술
▶ `원본`에 영향을 주지 않고 `변경사항`이 발생된 부분만 따로 보관하여 기록
<span>
。 `mount` 명령어에 `--union` 옵션을 붙여서 `마운트`
▶ 겹치는 `파일`이 존재하는 경우 마지막에 반영된 파일을 우선

  
  
  
>`컨테이너`를 사용하는 이유 ?
  >- **기존 `Application`의 수동적인 `배포`( `Legacy Deloyment` ) 방식 개선**
。`배포 절차`는 `문서`에 기술되어있어 절차대로 설치를 수행.
▶ 복잡하고 실수할 가능성이 높음.
<span>
> **`배포` ( `Deployment` )** : 
  。다른 사용자들이 `Application`을 인터넷을 통해 사용할 수 있게 만드는 것.
ex ) `로컬환경`에서 구축한 `Server App'`을 `Client`에서 사용할 수 있도록 인터넷 상에 `배포`
>>- **기존 `Application`의 `배포절차`**
。하드웨어 설정
。`OS` 설정 ( ex. `Linux` , `Windows` , `Mac` , ... etc )
。필요한 `SW` 설치 ( ex. `Java` , `Python` , `Node.js` ... etc )
▶ `Java` 기반 `App'`인 경우 `Java`를 설치.
。`Application Dependency` 설정
。`Application` 설치
  <br>
>>- **`Docker Container`를 통해 Application 실행 시 해당 절차를 생략하여 Application의 실행이 가능** 
ex) `docker container run -d -p 5000:5000 in28min/hello-world-python:0.0.1.RELEASE`
      ▶ `Python`이 설치되지않은 환경에서도 `포트번호 5000`에서 `Python Application`을 실행가능.
  