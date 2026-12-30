---
title: 'Transport Layer : TCP / UDP'
date: 2025-10-26 12:31:39 +0900
categories:
- 컴퓨터네트워크
tags: []
permalink: /posts/transport-layer-tcp-udp-848ffa7bd1bc/
math: true
render_with_liquid: false
velog_id: 3c363d49-8037-4c54-a87c-8469191f3c32
last_modified_at: 2026-12-15 18:51:15 +0900
image:
  path: /assets/images/velog/8669efa7aeb2658d487f5e420782e47df7034c2a4eadb1bbcd71790083b17be4.png
fa50_velog: true
fa50_links: {"TCP-연결-3-Way-4-Way-Hand-Shaking": "/posts/tcp---3-way-4-way-hand-shaking-bab281cd5e6f/"}
---
> **트랜스포트 계층 프로토콜 종류**
。`TCP` / `UDP`
![](../images/8669efa7aeb2658d487f5e420782e47df7034c2a4eadb1bbcd71790083b17be4.png)



> **`TCP` ( Transmission Control Protocol )**
    。`연결지향형 프로토콜` ( Connection-Oriented )
    ▶ 사전에 `송 수신자` 간 연결을 구축 후 `패킷`에 `세그먼트`를 포함하여 송수신
    ▶ `1:1 연결`을 지향 및 신뢰할 수 있는 `통신` 제공
    <SPAN>
 。`TCP Segment`의 크기는 대략 `20~60 Byte`
  ▶ `신뢰성` 및 `순서제어`를 위한 속성들이 추가되어있으므로.
    <span>
  。`어플리케이션 계층`의 `HTTP / HTTPS / FTP / SSH 프로토콜`에 활용
    <SPAN>
 。`TCP`는 `장치` 간 `TCP 연결`을 `성립` 및 `종료`하기 위해 [3-way handshaking / 4-way handshaking](https://velog.io/@wjdtn747/TCP-%EC%97%B0%EA%B2%B0-3-Way-4-Way-Hand-Shaking) 방법을 사용
        <span>
    。데이터 전송의 `정확성`과 `올바른 순서`를 보장하며 `수신자`쪽의 `메시지 수신여부`를 확인가능
    ▶ `수신 Host`에서 데이터 수신여부를 확인하는 `신호`를 전송하므로 `데이터 손실 위험 X`
   ▶ `Flow control`과 `Congestion control` 기능을 제공하여  `Congestion`을 방지
          <span>
。`TCP`의 `Flow Control`로 인해 `Throughput`이 감소하여 `Application`에게 보장해야할 최소한의 `Throughput`를 준수하지 못할 수 있다. 
   ▶ `동영상` 등의 재생을 위한   최소한의 `Throughput`를 보장해야하는 `어플리케이션`에는 `TCP`는 부적합.
   <span>
    。일회성 `Transaction`이 발생하는 `어플리케이션`에는 부적합
     ▶ 사전에 `송수신자` 간 `연결`을 구축해야하는 비용이 크므로
               <span>
。사전에 `TCP Connection`을 구축하므로 `UDP`와 달리 `패킷`에 목적지를 명시하지않음.
    ▶ `UDP`에서 `DatagramPacket`을 따로 정의하는것과는 다른 경우
            <span>
   。`UDP`와 달리 `TCP Connection`이 종료될떄까지 다른 `TCP Client Socket`으로 부터 연결이 될 수 없다.
       ▶ `UDP Server Socket`은 `UDP Client Socket`으로부터 응답이 끝나자마자 다른 `UDP Client Socket`에서 `Datagram`을 수신 가능
>>- **`흐름제어` ( Flow Control )**
            。`Sender`의 송신하는 량이 `Receiver`의 배출량보다 많아져서 `Receiver`의 `Buffer`가 꽉차는것을 방지하는 기법
            <br>
 >>- **`혼잡제어` ( Congestion Control )**
            。`Sender`와 `Receiver` 사이 `네트워크`의 경로상의 `패킷스위치`의 `Buffer`가 꽉차는것을 방지하는 기법

     
> **`UDP` ( User Datagram Protocol )**    
    。`비연결형 프로토콜`( Connetionless )
    ▶ 사전에 `송수신자` 간 `연결`을 구축하지 않아도 된다.     
              ▶ `1:N 연결`을 지향 및 신뢰할 수 없는 `통신` 제공
              <span>
     。`UDP Segment`의 크기는 대략 `8 Byte`
     <SPAN>
。`TCP`에 비해 속도는 빠르지만 신뢰성이 부족하여 `데이터손실` 및 `순서오류` 발생가능
  ▶ `TCP`처럼 `데이터`의 수신여부를 알아낼 방법이 없어 `데이터 손실` 위험 존재
 ▶  데이터를 `TCP`처럼 순서대로 보내는게 아닌 중구난방으로 전송하여 `순서`대로 도착한다는 보장이 없다.
       <SPAN>
  。`Flow control`과 `Congestion control` 기능을 제공하지 않아서 데이터를 원하는 속도로 전송가능
     ▶ `동영상` 등의 원활한 재생을 위해 최소한의 `Throughput`이 보장되야하는 `어플리케이션`( `스트리밍 서비스` )에 적합
                <SPAN>
  。`Client`에서는 각각의 `패킷`에 `IP Address`와 `Port번호`를 붙여서 `Server`로 데이터 전송
           <SPAN>
。`UDP Server Port번호`는 `개발자`에 의해 지정됨
   ▶ `Server`는 수신한 `Datagram`에서 `IP Addess`와 `Port번호`를 추출하여 `Client Port번호`를 확인 후 반환