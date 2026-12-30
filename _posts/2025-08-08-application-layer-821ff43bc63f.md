---
title: 컴퓨터네트워크 - Application Layer 개요
date: 2025-08-08 16:47:20 +0900
categories:
- 컴퓨터네트워크
tags: []
permalink: /posts/application-layer-821ff43bc63f/
math: true
render_with_liquid: false
velog_id: 1fb89910-1e15-4c72-af1a-f1a830b1429c
last_modified_at: 2026-04-27 11:07:02 +0900
fa50_velog: true
fa50_links: {"IP-CIDR-Subnet-Mask-ARP-Port": "/posts/ip-cidr-subnet-mask-arp-port-5d8bca0b40f9/", "운영체제-프로세스간-통신": "/posts/velog-225aea5fa8e2/"}
---
> **`어플리케이션 계층` ( Application Layer ) = `L7 `** 
。`사용자`와 `네트워크`가 직접 `상호작용`하는 계층으로서 `어플리케이션`이 동작하는 `계층`
▶ `하위계층`으로부터 수신한 `데이터`의 처리 및 활용을 정의
▶  `네트워크 어플리케이션`과 `네트워크 어플리케이션`을 지원하는 각각의 `어플리케이션 계층 프로토콜`을 포함
<SPAN>
。`어플리케이션 계층 PDU` : `Message`
<span>
 。`사용자`의 `요청`을 `서버`에 전달하기 위해 이해할 수 있는 `Message`로 변환하여 `전송 계층`으로 전달하는 역할을 수행.
  ▶ `OSI 모델`의 `표현계층` 역할을 겸하여 수행
<SPAN>
 。`HTTP`( `웹 어플리케이션`의 요청 및 전송  ) , `SMTP`( `전자메일` 전송 ) , `FTP`( 두 `End System` 간 파일전송 ) 등의 프로토콜을 포함
  <span>
  。`어플리케이션 계층`의 `프로토콜`은 여러 `End System`에 분산됨
   ▶ `End System`의 `어플리케이션`이 다른 `End System`의 `어플리케이션`과 `Message`를 교환 시 해당 `프로토콜`을 사용해야한다.
   <span>
  。**`어플리케이션`에서 생성한 데이터를 `Message`로 변환 후 `Message`를 `destination host`의 `어플리케이션`으로 전송을 위해 `소켓`을 통해 `전송 계층`으로 전달**



> **네트워크 어플리케이션 ( Network Application )**
。여러 `End System`에서 동작하고 `네트워크`를 통해 서로 통신하는 프로그램
![](../images/361977bbf718ff72bf43fabe4577dd342b70f6f7fc6f31c6d4f06a727cd4974e.png)
。`종단시스템`의 `어플리케이션 계층`에서 `어플리케이션` 간 통신이 발생
<span>
ex ) `email` , `web` , `network game` , `streaming stored vider`( ex. `Youtube` ) , ...
  <br>
  >- **어플리케이션 구조 ( Application Structure )**
  。`어플리케이션 개발자`가 설계하여 `어플리케이션`이 다양한 `End System`에서 어떻게 조직되는지를 정의
  <span>
  。해당 구조에 따라서 지원되는 `프로토콜`도 다르다.
  >>- **Client-Server Architecture**
      ![](../images/968f8a8dedcd5a4ed3516452afbd5ce09a28cf68afa8e500d177baf8e505e103.png)
      。`네트워크` 상의 `Host`인 `Client`의 `프로세스`와 `Server`의 `프로세스` 간 상호작용을 통해 서비스를 요청 및 제공하는 구조
<span>
  **`Server`** : 
  。항상 `네트워크`에 연결되어 `Application`을 구동
  。영구적인 `IP Address`를 할당받음
  。`Data Center`를 통해 `Client` 수에 대해 가변적으로 대응
  <span>
  **`Client`** :
    。`네트워크`에 항상 연결되어야하는 `서버`와 달리 `네트워크`에 간헐적으로 연결
    。동적으로 `IP Address`를 할당받음
  <br>
 >>- **`P2P` ( Peer-to-Peer Architecture )**
![](../images/54923112c1a752eca7221267d4e9c6c60a6d0bfe1bd9598636f2146c662c7182.jpg)
 。`중앙서버`가 없어도 네트워크에 상호연결된 여러 `Peer`들이 직접 데이터를 주고받으며 서비스를 제공하면서 자원을 공유하는 방식
       <span>
    。`Block Chain`은 `P2P`의 결과물
         <span>
。**`self scalability`** : `Peer` 수가 많아져 시스템 규모가 증대되어도 분산처리를 통해 시스템 자체의 용량도 함께 증가
    ▶ `Client-Server 구조`처럼 `Server`를 따로 증대할 필요가 없다.
    <span>
  。각 `Peer`는 `네트워크`에 간헐적으로 연결되면서 동시에 동적으로 `IP Address`를 변경하므로 관리가 힘들다
>>> **`Peer`**
      。하나의 `Computing Node`로서 네트워크 상에서 동등한 권한을 지닌 참여자
      <SPAN>
     。각 `Peer`는 `Server`일 수도, `Client`일 수도 있다
    >>- <br>
        <br>
 >>-  **클라우드 컴퓨팅(Cloud Computing) = Edge Computing** 
            [클라우드 서비스](https://velog.io/@wjdtn747/Spring-Boot-3-Spring-Framework-6-Section-23-AWS-%EB%B0%8F-Cloud)
      ![](../images/53939db65c3ca85c4dff462c3011ad805dc1dfc1dadf2a42b0af551c1b22a28c.png)
。`Cient`에게 인터넷을 통해 가상화된 `Computing Resource` 제공하는 서비스
▶ 인터넷을 통해 `서버` , `Storage` , `DB` , `네트워크` 등 `Computing Resource`를 제공하는 기술

        
 > **네트워크 상에서 `프로세스간 통신` : `IPC`**
        <SPAN>
> **`소켓` ( Sockets )** [OS - 소켓](https://velog.io/@wjdtn747/%EC%9A%B4%EC%98%81%EC%B2%B4%EC%A0%9C-%ED%94%84%EB%A1%9C%EC%84%B8%EC%8A%A4%EA%B0%84-%ED%86%B5%EC%8B%A0)
![](../images/c89fd7afd671d7a6783b9c3b51bc1504050c94f449f68a178a62db16c91d0fd5.jpg)
   。`네트워크` 상에서 연결된 두 컴퓨터의 `프로세스` 간 `IPC`를 위한 **`Endpoint`**
   ▶ `IPC`를 수행할 `네트워크` 상 `컴퓨터`의 `프로세스`는 `소켓번호`로 식별
         <SPAN>
 。**`Client Socket`과 `Server Socket`으로 구분**되어 `소켓`을 연결하여 두 `프로세스` 간 네트워크 통신을 가능하게함.
           <SPAN>
 。`프로토콜 계층` 상에서 `어플리케이션 계층`의 `프로세스`와 `트랜스포트 계층`의 `프로토콜` 간 `Message`를 전달하는 `Interface` 역할을 수행
![](../images/87c75de8e00524137ba743e5892d0d2e703ab6feb93b932e884accc4a5cc4a2b.png)
。`프로토콜 계층` 中 `어플리케이션 계층`에서 `어플리케이션`에서 생성한 `Message`를 다른 `Host`의 `어플리케이션`으로 전달하기위해 **`소켓`을 통해 `트랜스포트 계층`으로 `Message`를 송수신**
▶ `어플리케이션 계층`의 `프로세스`는 개발자에 의해 제어되고, 그 이하 `계층`의 `프로세스` `OS`에 의해 제어됨
                        <BR>
        >- **네트워크 상 `소켓` 식별**
    。네트워크 통신을 수행할 **각 `프로세스`는 하나의 `소켓`**을 가진다.
        ▶ `소켓`을 생성하는 경우 `전송 계층`에서 `Port Number`가 식별자로서 각각의 `소켓`에 할당됨
    ![](../images/be9a261f64aa6ed3101bdc957e4519b6072f8e68bca54e70c424c35d267609c2.png)
  。**`Socket` =  [IP주소 + 포트](https://velog.io/@wjdtn747/IP-CIDR-Subnet-Mask-ARP-Port)**
   ▶ **`32bit`의 `IP Address` 번호**와 각 `Host`의 `프로세스`를 연결하는 `파이프` 용도의 **`Port`의 번호**를 조합하여 `네트워크`로 연결된 `Host`를 식별 후 `IPC`를 수행
             <span>
    ex) `www.google.com:8080`의 경우 `도메인 주소`로 변환한 `IP Addrss`의 `서버컴퓨터`에서 `Port`를 통해 데이터를 요청 
               
               
  > **`트랜스포트 계층 프로토콜`이 `어플리케이션`에게 제공하는 서비스**
     。`어플리케이션 계층`의 `어플리케이션`이 `Message`를 `소켓`을 통해 `트랜스포트 계층`에 전달 시 해당 계층의 `프로토콜`이 보장해야하는 사항
               <SPAN>
   。현존하는 `트랜스포트 계층 프로토콜` 중 다음 4가지 사항을 완벽히 보완한 `프로토콜`은 없다.
 ▶  기존 `TCP`와 `UDP`의 경우 완전한 `Timing` , `Throughput` , `Security`를 보장하지 못함.
         <br>
    >- **Data Integrity**
      。`어플리케이션` 간 데이터 전송 중 `데이터`가 안전하게 전달해야함
               <span>
     。단. 멀티미디어 앱 등의 `loss tolerant application`의 경우 어느정도의 데이터 손실을 감수할 수 있다.
               <br>
    >- **Timing**
   。데이터 전송중 최대한 `low delay`가 발생하도록 보장해야한다
     <br>
     >- **Throughput**
  。최소한의 `sender`와 `receiver`간 단위시간 당 전송한 `Traffic`의 양을 보장해야한다.
     ▶ 동영상, 오디오의 경우 원활한 재생을 위해 최소한의 Throughput이 보장되야함.
               <br>
    >- **Security**
        。전달하는 데이터를 암호화 및 복호화를 할 수 있어야한다.
 ![](../images/7f89903305fea9a6a7d35c02c366e5832fbc48805956b8780e0c3a8dbf123c75.png)
。`email` , `Web` 등의 데이터의 `무결성`이 중요한 `Application`의 경우 `트랜스포트 계층 프로토콜`을 `TCP`를 사용
                 <SPAN>
 。`동영상` 등의 경우 데이터 `무결성`보다는 상대적으로 재생을 위한 최소한의 `Throughput`의 보장이 중요하므로 `Flow Control`이 없는 `UDP`를 주로사용
                   
 
                   
 > **어플리케이션 계층 프로토콜**
  。`End System`에서 실행되는 `어플리케이션`의 `프로세스` 간 `Message`를 전송하는 양식을 정의하는 통신규약
<br>
>- **공개여부에 따른 `프로토콜` 구분**
 `open protocol` :
  。`RFC`에 정의되어있으며 누구나 확인가능한 공개된 `프로토콜`
    ex ) `HTTP` , `SMTP` ,...
     <SPAN>
`proprietary protocol` :
。공개되지 않은 `프로토콜`
   ex ) `Skype`
                   <br>
>- **`프로토콜` 정의 내용**
>>- **Types of Message**
      。교환하는 `Message`의 종류를 정의
    ex ) `Request Message` , `Response Message`
                   <br>
>>- **Message Syntax**
     。`Message`의 `Field` 및 `Field`에 따른 구분을 정의
                   <br>
   >>- **Message Semantics**
     。`Message`의 해석방법에 대해 정의
                   <br>
  >>- **Rules**
       。`Message`의 송신 또는 수신 시 `Action`을 정의
