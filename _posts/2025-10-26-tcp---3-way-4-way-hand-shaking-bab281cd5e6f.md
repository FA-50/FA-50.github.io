---
title: 'TCP 연결 : 3-Way , 4-Way Hand Shaking'
date: 2025-10-26 12:55:05 +0900
categories:
- 컴퓨터네트워크
tags: []
permalink: /posts/tcp---3-way-4-way-hand-shaking-bab281cd5e6f/
math: true
render_with_liquid: false
velog_id: e893055b-3075-47ac-bbd5-568d10361e31
last_modified_at: 2026-12-11 15:28:11 +0900
image:
  path: /assets/images/velog/11ea8f0e51379b78cfc38629d33cbea7335fb73b41bdfb6eab011b836b026096.png
fa50_velog: true
fa50_links: {"컴퓨터-네트워크-Transport-Network": "/posts/transport-network-01f802d24173/"}
---

> **`TCP Handshake`**
> 。`TCP 프로토콜`의 `장치` 간 `통신`을 성립하기위해 연결하는 첫 과정
<span>
。`장치 간 연결 성립` : `3-Way HandShaking`
。`장치 간 연결 종료` : `4-Way HandShaking`
  
  
  
  
> **`3-Way HandShaking`**
。`TCP` 장비 간(= `클라이언트, 서버`) `TCP 연결`을 `성립`하기위해 주고받는 **`3번의 제어메시지`** 
<BR>
> **`3-Way HandShaking` 과정**
  。`전송계층 PDU`인 `세그먼트`에 포함된 
[SYN / ACK ](https://velog.io/@wjdtn747/%EC%BB%B4%ED%93%A8%ED%84%B0-%EB%84%A4%ED%8A%B8%EC%9B%8C%ED%81%AC-Transport-Network)를 통해 `세그먼트`를 송수신하면서 의사표시하면서 `TCP 연결`을 구축
  ▶ `ISNs` : `server_isn`
  ▶ `ISNc` : `client_isn`
![](../images/11ea8f0e51379b78cfc38629d33cbea7335fb73b41bdfb6eab011b836b026096.png)
 ![](../images/140b56419a29cfb20b509a5c58a6c34ba0df28fd297880a2e83b0c13c87eef7c.png)
1. **`SYN` : `클라이언트`는 `서버`에 `접속`을 `요청`하는 `클라이언트 SYN 패킷`을 포함한 `세그먼트`를 전송**
 。`클라이언트`에서 `서버`로 새로운 `TCP 연결`을 생성하고 싶다는 의사표시로서 `SYN` (= `ISNc`)를 전송
  <SPAN>
。`클라이언트 상태`는 전송 직후 `서버 SYN 패킷 + ACK`를 수신하기위한 `SYN_SENT 상태`로 변경
<br>
2. **`SYN-ACK` : `서버`는 `클라이언트 SYN 패킷`을 수신 후 `접속`을 수락 시 `ACK 패킷`과 `서버 SYN 패킷`을 포함한 `세그먼트`를 `클라이언트`로 `응답`**
 。`서버`는 `ACK` ( = `ISNc + 1` )와 `SYN = ISNs` 를 포함한 `세그먼트`를 `클라이언트`로 `응답`
  <SPAN>
 。`서버 상태`는 응답 직후 `클라이언트`로부터 `ACK 패킷`을 수신하기위한 `SYN_RCVD 상태`로 변경
   <BR>
 3. **`ACK` : `클라이언트`는 `연결이 수립`되었다고 알려주기 위해 `서버`에 `ACK 패킷`을 포함한 `세그먼트`를 전송**
   。`클라이언트`는 `ACK` ( = `ISNs + 1` )를 포함한 `세그먼트`를 `서버`로 전송 후 `ESTABLISHED`상태로 전환
     <span>
   。`서버`는 `ACK` 수신 후 `ESTABLISHED`상태가 되어 이후 `TCP 연결`이 구축되어 `데이터 통신`이 가능 
>> **`Host`의 `상태`**
     <span>
 **`CLOSED`** :
    。`클라이언트`와 `서버` 간 `연결`을 수립하기 전의 기본적인 `상태`
    <SPAN>
     **`LISTEN`** :
      。`Host`의 `포트`가 열린 상태로 `상대 Host`로부터 `연결요청` 대기중
    <SPAN>
       **`SYN-SENT`** :
     。`상대 Host`에 `SYN 요청`을 전송한 상태
      ▶  `상대 Host`로부터 `상대 SYN 패킷` + `ACK`을 수신을 대기중
    <SPAN>
       **`SYN-RCVED`( `SYN-RECEIVED` )** :
      。`SYN 요청`을 수신 후 `상대 Host`의 `응답`을 대기
      ▶ `상대 Host`로 `SYN/ACK` 전송 후 `ACK 패킷`을 수신을 대기
    <SPAN>
       **`ESTABLISHED`** :
      。`서버`와 `클라이언트` 간 `TCP 연결`이 수립된 상태로서 서로 `데이터 통신`이 가능한 상태
      
      
      
      
> **`4-way HandShaking`**
。`클라이언트`와 `서버`의 구축된 `TCP 연결`을 `종료`하기위해 주고받는 **`4번의 제어메시지`** 
      <br>
 > **`4-Way HandShaking` 과정**
   。`서버`와 `클라이언트`는 `TCP 연결`이 구축된 `ESTABLISHED  상태`
![](../images/c2bf88413b78e0dcd3ec79b6bdd70454a774aa11fe6243208de9dda498889e90.png)
1. **`클라이언트`가 `CLOSE()`를 호출하면서 `서버`로 `FIN Segment`를 전송**
  。`클라이언트 상태`는 전송 직후 `FIN_WAIT_1 상태`로 변경
     <br> 
 2. **`FIN Segment` 수신 시 `서버`는 `클라이언트`로 `ACK segment`를 전송**
   。`서버 상태`는 `CLOSE_WAIT 상태`로 변환
      <BR>
 3. **`클라이언트`에서 `ACK Segment` 수신 및 `서버`는 `CLOSE()`를 호출하여 `서버`의 `FIN Segment`를 `클라이언트`로 전송**
        。`ACK Segment` 수신 시 `클라이언트 상태`는 `FIN_WAIT_2 상태`로 변환
     <br>
 4. **`클라이언트`에서 `FIN Segment` 수신 시 `서버`로 `ACK Segment`를 전송**
  。`클라이언트 상태`는 `TIME_WAIT 상태`로 변환
  ▶ 모든 과정이 끝난 경우 `서버`와 `클라이언트`는 `CLOSED 상태`로 변환
  >> **`Host`의 상태**
      <SPAN>
  >> **`CLOSE-WAIT`**
      。`상대 Host`에게 `FIN`(= `종료요청`)을 받은 `상태`
      ▶ `상대 Host`의 `FIN`에 `ACK`로 응답 및 `어플리케이션`에 종료요청
        <SPAN>
 >> **`LAST-ACK`**
 。`CLOSE-WAIT 상태` 처리 후 자신의 `FIN`을 전송하여 `FIN`에 대한 `ACK`의 수신을 대기하는 `상태`
          <SPAN>
    >> **`FIN-WAIT-1`**
 。자신이 전송한 `FIN`에 대해 `ACK`를 대기하거나 `상대 Host`의 `FIN`의 수신을 대기하는 `상태`
          <SPAN>
     >> **`FIN-WAIT-2`**
 。자신이 전송한 `FIN`에 대해 `ACK`를 수신 및 `상대 Host`의 `FIN`의 수신을 대기하는 `상태`
          <SPAN>
      >> **`CLOSING`**
 。`상대 Host`의 `FIN`에 대한 `ACK`를 응답했으나 자신의 `FIN`에 대한 `ACK`를 수신하지 못한 상태
          <SPAN>
      >> **`LAST-ACK`**
 。모든 `FIN`에 대한 `ACK`를 수신 후 `연결종료`가 완료된 `상태`
            ▶ 새 `TCP 연결`과 겹치지 않도록 일정시간동안 대기 후 `CLOSED`로 전이