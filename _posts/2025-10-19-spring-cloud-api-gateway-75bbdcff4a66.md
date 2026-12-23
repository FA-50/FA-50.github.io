---
title: Spring Cloud - API Gateway
date: 2025-10-19 13:47:07 +0900
categories:
- Spring Cloud
tags: []
permalink: /posts/spring-cloud-api-gateway-75bbdcff4a66/
math: true
render_with_liquid: false
velog_id: 3cc4a7c8-33b5-482e-b60e-bfddf9570206
last_modified_at: 2026-12-11 09:45:16 +0900
image:
  path: /assets/images/velog/b163d53dbe88ecbcaff19d02ade0cd2293a158557a2d830e34df9c27b80ac9f4.png
---

>  `MSA 구조`에서 `API Gateway`를 사용하지 않는 경우 다음 문제가 도출.
>- **각 `호스트`의 유일한 `포트`를 보장하지 못한다**
  。`마이크로서비스` 구축 시 `호스트`를 구성하는 여러 `마이크로서비스`에 각각 `포트`를 할당해야 `클라이언트`에서 식별하여 활용이 가능
![](/assets/images/velog/b163d53dbe88ecbcaff19d02ade0cd2293a158557a2d830e34df9c27b80ac9f4.png)
   。`API Gateway`가 없는 경우 `클라이언트`에서 `서버 API`를 사용 시 일일이 각 `마이크로 서비스` 별 `포트번호` ( `호스트IP:포트번호` )에 `요청`을 전송해야하는 불상사가 존재

> **`API Gateway`**
![](/assets/images/velog/3fd4a94ae8537a9472b828fa703264bbdc428815ee8c84e7c564a099210825d4.png)
。모든 `클라이언트`의 `요청`을 수신하는 `진입점`으로서 `요청`의 `URL Pattern`을 기반으로 각 `마이크로서비스`( = `Spring App'` )의 `포트`로 `라우팅`하는 중계 역할의 `Spring Cloud 요소`이자 `서버`
▶ `클라이언트`는 `Server Host 포트번호`만 알고있으면 각 `마이크로서비스`를 사용가능
<span>
 。`요청`의 `URL Pattern`에 따라 각 `마이크로 서비스`의 위치정보를 `Eureka`에서 조회 후 `마이크로서비스`로 `요청`을 `라우팅`

  
 > **`API Gateway` 특징**
    <br>
>- **`단일 진입점`에서 수신한 모든 `요청`에 대해 `CORS` , `인증` 등을 처리하면서 각 `서비스`의 `Cross Cutting Concern` 방지**
。 `API Gateway`에 `CORS 처리`를 설정하여 `웹브라우저`와 직접 통신하지않는 `마이크로서비스`는 `CORS`를 처리하지 않음
  <SPAN>
    。`인증 실패` 시 `Gateway`에서 차단하여 성능향상
      <br>
 >- **`Spring Cloud LoadBalancer`를 활용하여 `라운드로빈`에 의해 `로드밸런싱`**도 함께 수행
   ▶ `트래픽`에 따라 각 `마이크로서비스`에 `라우팅`을 적절하게 결정  
<br>
 >- **`API Gateway`의 `서버`는 `Netty`( `tomcat X` )를 기반으로 `비동기 아키텍처`로 동작**
 。 기존 `톰캣 서버`는 `동기`로 동작 
        <br>
>- **보통 `Spring Security`가 아닌 `GlobalFilter`를 사용하여 `인증`처리**
  。 `Netty`의 `비동기 구조`에 최적화되었으므로 `GlobalFilter`를 사용
      ▶ `GlobalFilter`는 `API Gateway 서버`에 보통 내장
    
    
 > **`API Gateway` 유의사항**
    <br>
>- **각 `마이크로서비스`에서 필요한 `요청`의 `사용자인증정보`를 직접 `요청`의 `Header`에 포함하여 전송**
    。`API Gateway`에서 `요청`의 `인증`을 수행된 경우 각 `마이크로서비스`에 전달하는 `요청`에는 `인증`에 대한 데이터( `Token` 등 )이 미설정
    ▶ **`API Gateway`에서 `마이크로서비스`로 전달하는 `요청`의 `Header`에 해당 사용자인증정보( `id`, `role` ,... )를 포함**
    <span>
  ex ) `JWT Token`의 경우 `payload`에 각 `사용자`에 대한 `데이터`가 존재
    ▶ `게시물` 수정 시 `마이크로서비스`에서 특정 작업 시 해당 `사용자`의 `게시물`인지 검증할 필요가 존재
