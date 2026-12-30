---
title: Spring Cloud - Eureka
date: 2025-10-19 14:26:19 +0900
categories:
- Spring Cloud
tags: []
permalink: /posts/spring-cloud-eureka-19cb01c8beb4/
math: true
render_with_liquid: false
velog_id: 90385f7c-86e0-4356-a46f-3a92e48455c3
last_modified_at: 2026-12-15 22:28:07 +0900
fa50_velog: true
---
> **`Eureka` ( Spring Cloud Service Registry )**
。`분산시스템`을 구성하는 각 **`마이크로서비스`의 `위치정보` ( `IP : Port` )를 등록 및 검색**하는 `레지스트리 서버`
▶ `Service Discovery , Register`
<span>
。모든 `마이크로서비스`의 `위치정보`를 저장하며 추가되는 각 `마이크로 서비스`들의 `위치정보`를 `Eureka`에 등록
  <span>
。`쿠버네티스`에서는 따로 `Eureka`처럼 `Service Discovery`를 지원하는 `모듈`을 제공하므로 사용하지는 않는다.
  <span>
。 `클라이언트`에서 `요청`을 전송 시 `API Gateway`가 해당 `URL Pattern`에 해당하는 `마이크로 서비스`의 위치정보를 `Eureka`에게 요청 후 해당 위치로 `라우팅`을 수행
  ▶ `API Gateway`가 재실행할 필요없이 `Eureka`에 `마이크로서비스`를 추가 시 `API Gateway`에서 추가된 `마이크로서비스`를 조회가능
    <span>
   。기본적인 `Eureka Server`의 `port번호 : 8761`임에 유의
 <br>
  >- **`Eureka` 작동방식**
   。각 `마이크로서비스`들이 `Eureka 서버`로 `위치`를 등록하고 주기적으로 `Heartbeat`를 전달하여 `가용상태`를 지속적으로 알림
    <span>
 。다른 `서버`( `API Gateway` 등 )가 특정 `마이크로 서비스`의 `위치`를 요구 시 `Eureka 서버`를 통해 조회
      <span>
   。각 `마이크로 서비스`들은 `마이크로서비스명`으로 조회가능 
   ▶ `마이크로서비스`의 `위치`( `IP`, `Port` )는 고정적이지 않으므로 `Eureka 서버`내 저장된 고정적인 `서비스명`으로 조회하여 변경된 `위치`를 자동으로 감지 