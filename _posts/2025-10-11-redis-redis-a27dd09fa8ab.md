---
title: Redis - 개요
date: 2025-10-11 19:38:46 +0900
categories:
- Redis
tags: []
permalink: /posts/redis-redis-a27dd09fa8ab/
math: true
render_with_liquid: false
velog_id: e781b377-b448-4ca2-bf11-6e04a48bc251
last_modified_at: 2026-12-10 03:36:45 +0900
image:
  path: /assets/images/velog/44e0ceb8f6ce92ef5a2fa2292dc3f133f2762b8a72cf5cb131a819318105e018.png
fa50_velog: true
fa50_links: {"Redis-캐싱-개요": "/posts/redis-e63b6d109137/", "해시법-Hashing": "/posts/hashing-19a24914e53d/"}
---
> **`Redis` ( Remote Dictionary Server )**
![](../images/142e1843935a6c89ef765b2a4d2aac3fa9efe9138f7965484a7f52c31b16427f.png)
。`Map 데이터`( `Key:Value` )를 저장하는 `In-Memory NoSQL DB`
▶ **고성능의 빠른 `읽기`와 `쓰기`**를 지원하며, 주로 `프로그래밍 언어`에서 `라이브러리`를 통해 `Redis`으로 `명령`을 전달하여 `결과`를 처리
<span>
。`NoSQL`이므로, `샤딩`을 통해 `수평확장`을 수행하여 `분산`을 수행
 <span>
  。주로 [`캐싱`](https://velog.io/@wjdtn747/Redis-%EC%BA%90%EC%8B%B1-%EA%B0%9C%EC%9A%94) , [`인증관리`]() , `DB 동시성제어` 등에서 활용
▶ `key:value`의 간단한 데이터만 사용되어 굳이 `RDBMS`의 복잡한 형식이 필요없고 고성능의 `읽기&쓰기 작업`이 요구되는 경우에 사용
<SPAN>
  ex ) `웹서버`에서 `Client`에게 로그인 후 `인증값`을 발급 시 `Server-side`에서는 해당 각 `Client`에게 발급된 `인증값`을 `User명:난수값` 형태로 `Redis`에서 저장하여 관리
  <span>
。`Windos OS`에서 지원하지않고, `Linux OS`에서 사용가능  
    <span>
。`Redis` ( `pub/sub` or `stream` )를 통해 실시간으로 `메시지`를 전달하는 `채팅 서비스`를 구현할 수 있으나 `인메모리` 특성상 `메시지`를 안정적으로 저장할 수 없으므로 `메시지`를 사용하는 서비스는 `kafka`를 사용하는게 좋다.
    <BR>
    >- **`Redis`는 총 16개 ( `0 ~ 15` )의 `DB`로 구성**
   。 최초 접속 시 `default`로 `0번`에 접속되며 `select DB번호`를 통해 접속 가능.
        <SPAN>
。예를들어 `0번 : 인증` , `1번 : 캐싱` , .. 등으로 용도별로 `DB`를 분류하여 활용 











 
 > **`Redis` 특징**
 >- **`싱글스레드 구조`로 순차처리를 수행하므로 `동시성 문제`가 발생하지 않는다**
  。`명령`을 기본적으로 `메모리`에서 `읽기 / 쓰기`를 수행하므로, `빠른처리속도`를 보장하므로 `멀티스레드`가 아니더라도,  `싱글스레드`로도 충분한 성능을 보장
    <BR>
>- **`데이터`가 `key:value`의 단순한 `Map 구조`이므로 `SQL` 불필요하며 `해시값` 기반 `Hash Table`을 사용**
  ▶ `NoSQL DB`이면서 `해시값`을 사용하여 기존 `RDBMS`에 비해 빠른속도로 `데이터 조회`가 가능
   ▶ `해시값` 사용 시 `시간복잡도`가 감소
      [자료구조-해시법](https://velog.io/@wjdtn747/%ED%95%B4%EC%8B%9C%EB%B2%95-Hashing)
  <BR>
>- `In-Memory NoSQL DB`로서 고성능을 보장
    ▶ **`주기억장치`를 기반으로 동작**하므로 빠른 `읽기&쓰기 성능`을 보장
      <BR>
>- **`인메모리`의 `데이터`를 주기적으로 `Snapshot Disk`에 저장하여 `백업`**
    ▶ `주기억장치`의 `휘발성`을 극복
        <BR>     
>- `Redis`는 주로 `임시데이터` 저장용도로 많이 활용하므로 `명령어`를 통해 `데이터`에 `만료시간`을 설정할 수 있다.
    ▶ `데이터`를 영구적으로 저장하는 `RDBMS`와 차이 존재


  > **`Redis 서버` 구성 ( `Replication` )**
      ![](../images/79d29ae03ab6adb98fa44c8a2ae1d84a79e7c28e5698baf624df13ea914f2b6d.png)
 。단일 `Master DB 서버`( `Write-Only` )와 복수의 `Slave DB 서버`( `Read-Only` )로 구성
          <span>
  。 `Master 서버`가 `Write 작업`을 처리하고 여러 `Slave 서버`가 `Master 서버`의 `데이터`를 실시간으로 `복제`하여 백업함으로써 `Read 작업`을 처리
    ▶ **`데이터 저장` 시 `Master Server`에 요청 및 `데이터 조회` 시 `Slave Server`에 요청하도록하여 `트래픽`을 분산    **
        
        
    
  > **`도커`를 통해 `Redis` 설치 및 실행**
  >[DockerHub - Redis](https://hub.docker.com/_/redis)
>- **`Linux OS`의 `VM 환경` 구성 및 `도커`를 통해 `Redis` 설치**
        。`vagrant`로 `VM 환경` 구성
        ▶ `VM Port : 80`
     。`docker`를 통해 `Redis 컨테이너` 설치
 >```
docker pull redis:latest
docker run -d -p 80:6379 --name redis-container redis:latest
docker exec -it redis-container redis-cli
 >```
 **▶ `Redis 컨테이너` 내에서 `redis-cli` 명령을 실행하여 `Redis DB`로 접속**
        ![](../images/44e0ceb8f6ce92ef5a2fa2292dc3f133f2762b8a72cf5cb131a819318105e018.png)

        
        