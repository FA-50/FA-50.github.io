---
title: OS 가 적용되는 환경 ( Client-Server, Cloud, P2P 등 )
date: 2026-02-10 14:55:50 +0900
categories:
- 운영체제
tags: []
permalink: /posts/os-------client-server-cloud-p2p-ecf8d9c75f3e/
math: true
render_with_liquid: false
velog_id: 6b33b936-6fb5-4a70-826b-187650fdbedb
last_modified_at: 2026-12-13 02:11:27 +0900
---

> **`OS`가 적용되는 다양한 `Computing Environments`**
     。`OS`들은 해당 `Computing Environment`들이 제공하는 서비스를 잘 지원해줄수 있도록 설계되어야한다.


> **Traditional Computing**
    。`개인PC` , `file/print server` 등을 활용하는 기존 컴퓨팅 환경
    <span>
    。서버 관점에서는 `물리적 서버`, `데이터 센터`의 자원을 활용하여 컴퓨터 작업을 수행
      <span>
    `Traditional Computing` 사용 OS : 
        。`Windows OS` , `Linux OS` ( `ubuntu` )...
    >>특징
    。물리적 서버에 대한 유지관리와 모니터링할 인력이 필요
    。`물리적 서버`로 할당된 한정된 자원을 사용

        
  > **모바일 컴퓨팅( Mobile Computing )**
    。휴대기기를 활용하여 이동 중 데이터를 처리하고 전송하는 컴퓨팅 방식
    <span>
  `Mobile Computing` 사용 OS : 
        。`Apple IOS` / `Google Android`
 
      
 > **Client-Server Computing**
      ![](/assets/images/velog/968f8a8dedcd5a4ed3516452afbd5ce09a28cf68afa8e500d177baf8e505e103.png)
      。네트워크( `웹` ) 상에서 `Client`와 `Server` 간 상호작용을 통해 서비스를 요청 및 제공하는 분산 컴퓨팅 방식
      <span>
    。`웹`상에서 여러 `Client`는 `Device`의 `Web Brower`를 통해 `Request` 및 `Response`에 대한 확인만 담당하고 모든 작업은 `Server`( `Web Server` )에서 수행하는 방식
        <span>
     。`데이터`를 제공하는 주체는 `서버`고, `데이터`를 제공받는 주체는 `클라이언트`
          ▶ `웹서버`가 다른 `서버`로부터 `데이터`를 제공받는 경우 `클라이언트`
          <SPAN>
 `Server Computing` 사용 OS : 
   。`Ubuntu Server` , `CentOS`...
          <BR>
  >- **웹 `WWW` ( `World Wide Web` = `Web` = `W3` )**
。인터넷에 연결된 전세계 사용자들이 서로의 정보를 공유할 수 있는 공간
<span>
  。정보를 `하이퍼텍스트` 형식으로 표현 및 `하이퍼텍스트`를 따라 이동하면서 다양한 정보/문서들을 연결 및 제공
  <span>
。브라우저를 통해 접근되며 `HTTP`, `HTTPS` 프로토콜 사용.
<span>
。`Web`에는 수많은 `Web Site`가 존재하고, 각각의 `Web Site`는 `Web Page`들로 구성됨.
  ▶ `웹페이지` $\in$ `웹사이트` $\in$ `웹
 
  
 > **`클라우드 컴퓨팅` (Cloud Computing) = Edge Computing** 
            [클라우드 서비스](https://velog.io/@wjdtn747/Spring-Boot-3-Spring-Framework-6-Section-23-AWS-%EB%B0%8F-Cloud)
      ![](/assets/images/velog/53939db65c3ca85c4dff462c3011ad805dc1dfc1dadf2a42b0af551c1b22a28c.png)
。`Cient`에게 인터넷을 통해 가상화된 `Computing Resource` 제공하는 서비스
▶ 인터넷을 통해 `서버` , `Storage` , `DB` , `네트워크` 등 `Computing Resource`를 제공하는 기술
 ▶ 사용자는 `Cloud Computing`에서 제공하는 자원을 잘 조합해서 사용하면 된다.
<span>
。사용자는 `물리적 서버` 구축에 필요한 `데이터센터` 등의 Infrastructure를 구축할 필요없이, `클라우드` 서비스를 통해 서버를 임대하는 서비스를 제공받을 수 있음.
  ▶ `Traditional Computing`처럼 `물리적 서버`를 구현할 필요가 없다.
<span>
。정보를 `클라우드`로 연결된 다른 컴퓨터로 처리하는 기술
  <span>
。대표적인 클라우드 서비스 : `Amazon AWS` / `Microsoft Azure` / `Google Cloud`
    <span>
。**`클라우드 ( Cloud )`** : 인터넷 혹은 인터넷을 활용한 `Computing Resource`를 사용하는 행위
      <BR>
      >- **`Cloud Computing` 원리**
          ![](/assets/images/velog/8e2b34250d2076239308373cdc6a18e3020d7d672e1d75bbdbc001a356e1cf49.jpg)
   。 `Client`가 `Internet`을 통해 `Request`를 전송
     <span>
    。 `Request`를 `Cloud Customer Interface`를 통해 분석
      <span>
   。 `Cloud Management Commands`를 통해 `Cloud Management Service`와 연결
   `Cloud Management Service` : `Request`한 작업을 각각의 서버가 수행할 수 있도록 하는 서비스
      <span>
 。 `Client`는 `Load Balancer`를 통해 사용할 `Server`가 결정 시 해당 `Server`의 Service를 사용.
      <br>
 >- **서비스대상에 따른 `클라우드` 구분**
      <span>
   。`Private Cloud` : 누구나 가입해서 사용 가능하며 무료 / 유료일 수 있는 서비스
   <span>
   。`Public Cloud` : 특정그룹 내에서만 사용이 가능한 서비스
     <span>
   。`Hybrid Cloud` : `Public`과 `Private` 두가지 방식을 합친 방식
       <br>
>- **`클라우드 컴퓨팅` 특징**
>>- **On-Demand Resource Provisioning** :
。 사용자가 원할 때 사용자에게 필요한 환경으로 `Customizing`된 서버구축에 필요한 자원을 즉시 할당
<br>
>>- `Capital expense`( Infrastructure 구축비용 ) 대신 `Variable Expense`( Cloud 임대비용 ) 지불.
  <br>
>>- **규모의 경제 실현**
 。 클라우드 제공업체는 수백만개의 서버를 다루므로, 저렴하게 서비스 제공이 가능.
<br>
>>- **Resource의 용량에 구애받을 필요없음.**
 。필요한 경우 추가로 자원을 `Provisioning` 하여 사용.   

       
 > **`P2P` ( Peer-to-Peer Computing )**
![](/assets/images/velog/54923112c1a752eca7221267d4e9c6c60a6d0bfe1bd9598636f2146c662c7182.jpg)
 。중앙서버가 없어도 네트워크에 상호연결된 여러 `Peer`들이 직접 데이터를 주고받으며 자원을 공유하는 방식
       <span>
    。`Block Chain`은 `P2P`의 결과물
         <span>
。**`self scalability`** : `Peer` 수가 많아져 시스템 규모가 증대되어도 분산처리를 통해 시스템 자체의 용량도 함께 증가
    ▶ `Client-Server 구조`처럼 `Server`를 따로 증대할 필요가 없다.
    <span>
  。각 `Peer`는 `네트워크`에 간헐적으로 연결되면서 동시에 동적으로 `IP Address`를 변경하므로 관리가 힘들다
      <BR>
>- **`Peer`**
      。하나의 `Computing Node`로서 네트워크 상에서 동등한 권한을 지닌 참여자
      <SPAN>
     。각 `Peer`는 `Server`일 수도, `Client`일 수도 있다

        
  > **Real-Time Embedded System**
    。특정 시간 내 정해진 작업을 처리하도록 설계된 시스템
        <span>
`Embedded System` : 시스템 내부에 탑재된 컴퓨터로서 정해진 기능만을 수행하는 `System`
 >>**실시간 운영체제 ( `RTOS` : Real-Time Operating System )**
        。정해진 시간 내 작업을 완료해야하는 실시간 시스템에서 사용하는 운영체제
        ▶ 주로 `Embedded System`에서 활용됨
        <span>
       ex ) `VxWorks`