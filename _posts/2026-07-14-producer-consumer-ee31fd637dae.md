---
title: 카프카 - 카프카 클라이언트 ( Producer / Consumer ) , offset
date: 2026-07-14 18:45:24 +0900
categories:
- Apache Kafka
tags: []
permalink: /posts/producer-consumer-ee31fd637dae/
math: true
render_with_liquid: false
velog_id: 330ee757-e3f1-4743-bc66-75240ad62377
last_modified_at: 2026-12-03 22:59:42 +0900
fa50_velog: true
fa50_links: {"CPU-스케쥴링-알고리즘": "/posts/cpu-2325d60eb9fe/", "카프카-실습-Producer-Consumer-간-메시지-송수신-KafkaListener": "/posts/producer-consumer-------kafkalistener-ea842862a8e8/", "카프카-클러스터-브로커-Zookeeper": "/posts/zookeeper-4a2c00576e68/"}
---

> **`카프카 클라이언트` ( Kafka Client )**
。`카프카 클러스터`에 `명령`을 전달하거나, `데이터 송수신`을 위한 `라이브러리`
▶ `Kafka Producer` / `Kafka Consumer` / `Kafka Admin`을 제공
<span>
。`카프카 클라이언트`는 `라이브러리`이므로, `어플리케이션` 상에서 구현 및 실행해야함.
<br>
>- **`비동기`( Asynchronous )로 동작**
。`Spring Kafka` 등 대부분의 `카프카 관련 라이브러리`는 `비동기`로 동작
  
  
> **`발행자` ( Kafka Producer )**
。`메시지`를 `발행`하는 `주체`
▶ `Producer 역할`을 수행하는 `어플리케이션 서버`에서 `메시지`를 `카프카 브로커`로 발행
<span>
。`Kafka`에 필요한 `데이터`를 선언 및 `카프카 브로커`의 `특정 토픽`의 `파티션`으로 `메시지`를 전송하는 역할을 수행 
<br>
>- **`Producer`를 통해 발행 시 기본적으로 브로커는 `발행`된 `메시지`를 [Round Robin 알고리즘](https://velog.io/@wjdtn747/CPU-%EC%8A%A4%EC%BC%80%EC%A5%B4%EB%A7%81-%EC%95%8C%EA%B3%A0%EB%A6%AC%EC%A6%98)으로 `토픽` 내 `파티션`에 분산하여 저장**
<br>
>- **`Key`를 지정하여 `메시지 발행` 시 `파티션` 내 [`시간 순서`로 저장](https://velog.io/@wjdtn747/%EC%B9%B4%ED%94%84%EC%B9%B4-%ED%81%B4%EB%9F%AC%EC%8A%A4%ED%84%B0-%EB%B8%8C%EB%A1%9C%EC%BB%A4-Zookeeper)됨을 보장**
  。보통 `키값`을 지정하여 `메시지`를 발행.


> **`소비자` ( Consumer )**
。`Kafka 브로커`로부터 `메시지`를 `구독`하여 가져오는 `주체`
▶ `Producer`가 전송하여 `카프카 브로커`에 적재된 `데이터`를 가져와서 처리
<span>
。단일 `Consumer Server`는 여러 [`Consumer Listener`](https://velog.io/@wjdtn747/%EC%B9%B4%ED%94%84%EC%B9%B4-%EC%8B%A4%EC%8A%B5-Producer-Consumer-%EA%B0%84-%EB%A9%94%EC%8B%9C%EC%A7%80-%EC%86%A1%EC%88%98%EC%8B%A0-KafkaListener)를 정의하여 여러 `Topic`들을 동시에 `구독`할 수 있다. 



> **`Consumer Group`**
。동일한 `그룹 ID`를 가진 `Consumer`들을 하나의 `그룹`으로 구성하여 하나 이상의 `토픽`을 함께 `구독`하는 `논리적 단위`
<br>
>- **`단일 Consumer Group`이 `단일 Topic`을 `구독`하는 경우**
![](../images/86189f717687a4b8236672dd8899f55ee8871c1fa504f70e0fe0c7c274b1a92b.png)
。 `Consumer Group` 내 여러 `Consumer`는 `토픽` 내 `파티션`을 함께 나누어 점유
▶ 이를 통해 복수의 `Consumer`가 `단일 Partition`을 동시에 `구독`하는 일은 없다.
<span>
ex ) `상품 서버`는 `트래픽`에 따라서 `N개 서버`로 `동적 확장`된 상황에서 `주문 서버`에서 발행된 `메시지`를 `상품 서버`에서 `재고처리`를 위해 `메시지 수신`하는 경우
。 `N개의 상품 서버`를 동일한 `Group ID`로 묶어서 `파티션 분담`
▶ `주문 서버`의 `데이터`를 적재한 `카프카 브로커`에서 각 `Consumer Group` 내 `Consumer`는 독립적으로 배정된 각 `파티션`의 `데이터`를 한번만 수신
<br>
>- **`복수 Consumer Group`이 `단일 Topic`을 `구독`하는 경우**
![](../images/887d92f1f6a0779d75020b3302e62f6f5c298afd4c691981887d19d0258a9943.png)
。각 `Consumer Group`의 `Consumer`는 `토픽` 내 `파티션`을 각각 `점유`
▶ 하나의 `파티션`은 여러 `Consumer Group`의 `Consumer`으로부터 `구독`
<span>
。 각 `Consumer Group`의 `서버`는 동일한 `메시지`를 수신받으므로, `메시지 전파 효과` 발생
<span>
ex ) `Order Server`에서 `발행`된 `메시지`를 `상품 서버 / 주문통계 서버 / 알림 서버`에서 `구독`하는 경우
。각 `서버`는 동일한 `메시지`를 각각 `Consume`해야하므로, 각각 다른 `Group ID`로 설정 및 `서버`의 각 `Consumer`마다 각 `파티션`을 `구독`

  
> **`offset`**
。`토픽`의 각 `파티션` 내에서 `메시지 순서`를 지시하는 `고유 번호`
▶ `Consumer`가 `파티션` 내에서 현재까지 어떤 `메시지`를 `수신`했는지 `메시지 번호`를 기록
<SPAN>
。한 `토픽`에 대해 `Consumer Group` 마다 `고유한 Offset`을 보유
<br>
>- **`Consumer Group`에서의 `offset`**
。`Consumer Group` 마다 한 `토픽`에 대해  고유의 `commit`된 `offset`을 지닌다.
▶ `Consumer Group`에서 `메시지`를 정상적으로 `수신 및 처리`하는 경우 `offset`을 `commit` 후 `offset 값` 이동
<span>
。동일한 `Consumer Group` 내 `Consumer`는 동일한 `offset`을 공유하므로, `메시지`의 `중복 수신 및 처리`를 차단
<span>
。 다른 `Consumer Group`의 경우 `고유한 offset 번호`로 관리하므로 `Consumer Group` 간에는 `토픽` 내 `메시지`를 `중복처리` 가능
![](../images/4e7de7946a25012f6a8430fd09a0b44b33f1bc31bc6f3a239c971f836b946c9e.png)
。`Consumer Group A`의 `offset` : 6 / `Consumer Group B` : 9
▶ `Group A`가 `Group B`의 `메시지`에 접근하더라도, 각 `Consumer Group`은 같은 `파티션` 내 각기 고유한 `offset 번호`를 가지므로 `메시지 중복처리`가 가능.

  

  
> **`offset`의 `auto commit` 설정**
>```yml
spring:
  kafka:
    consumer:
      enable-auto-commit: true # false
>```
>- **`offset 자동 커밋` : `enable.auto.commit = true`**
。`메시지 수신` 이후 `정상처리여부`와 관계없이 주기적으로 `offset`을 `auto commit`하도록 설정
▶ `서버 재시작` 시 `commit`된 `offset` 이후의 `메시지`만 읽음
<span>
。 `수신 후 처리` 과정에서 `에러`가 발생하더라도,  `offset commit` 수행 및 이동
<span>
。 `spring kafka`의 `Consumer`의 `기본값 : true`
<span>
。`로그` 등 중요하지 않은 `데이터 처리` 시 `true 옵션`으로 `자동 커밋`하도록 설정하여 `메시지`를 빠르게 처리
<br>
>- **`offset 수동 커밋` : `enable.auto.commit = false`**
。`auto commit`을 해제하도록 설정하여 `메시지 처리 성공 시점`에서 `개발자`가 직접 `commit`을 선언하도록 설정
▶ `서버 재시작` 시 `commit` 되지 않은 `offset`의 `메시지`부터 읽음
<span>
。`수동`으로 `offset commit`을 수행하면서, `메시지 수신 및 처리`가 성공인 경우에만 `Commit`을 수행
▶ `메시지 실패`인 경우 `Commit`을 수행하지 않음.
<span>
。유실되면 안되는 `중요 데이터` 처리 시 `false 모드` 설정
▶ 일반적으로 `enable.auto.commit=false` 설정
>> **`수동 Commit` 사용 시 주의사항**
>>- `예외`가 발생할 경우 `Spring Kafka`에서 강제로 `offset commit`을 수행하므로, 적절한 `예외처리`가 필요
<br>
>>- `메시지 처리 실패` 이후 그 다음 `메시지`가 `정상 Commit`되면 `메시지`가 `재처리`되지 않는 문제가 존재.
。`실패메시지`를 별도의 `토픽`으로 발행하고, 별도의 `Consumer`에서 처리해야함.
<span>
。`DLQ 설계` ( Dead Letter Queue )를 통한 `재처리 매커니즘` 정의
  
  
  
> **`offset`의 `자동초기화` 설정**
。새로운 `Consumer Group`이 처음 `Topic`을 구독하는 경우, 기존에 저장된 `offset 정보`가 없는 경우, 어디서부터 `메시지`를 읽을지 결정하는 `옵션`
>```yml
spring:
  kafka:
    consumer:
      auto-offset-reset: latest # earliest
>```
>- **`auto-offset-reset = earliest`**
。`토픽` 내 가장 오래된 `메시지`부터 `읽음` 설정
<span>
。 새로 등록된 `Consumer Group`이 이전 `메세지`를 읽어야 하는 경우 설정
ex ) `로그 분석 서버`
<br>
>- **`auto-offset-reset = latest`**
。`토픽` 내 들어오는 `새 메시지`부터 `읽음` 설정 ( `default` )
<span>
。 새로운 `Consumer Group`이 `서버 실행` 이후 최신 메시지만 읽어야하는 경우 설정
ex ) `알림 서버`
  




