---
title: Spring Security - CORS ( Preflight Request, OPTIONS )
date: 2025-11-18 23:40:59 +0900
categories:
- Spring Security
tags: []
permalink: /posts/spring-security-cors-preflight-request-options-222812359572/
math: true
render_with_liquid: false
velog_id: 689293ff-aad0-4506-b636-8c13e76276a7
last_modified_at: 2026-11-23 16:22:28 +0900
fa50_velog: true
fa50_links: {"Spring-Security-WebMvcConfigurer를-통한-CORS-정책-지정-Global-Config-Local-Config": "/posts/spring-security-webmvcconfigurer----cors-----global-config-local-confi-b7ce7be116b9/"}
---

> **`Cross-Origin Request`** : 
      。특정 `Origin`에서 다른 `Origin`으로 `HTTP Request`를 전송하는것을 의미.
<BR>
      >- **`출처` : (`Origin`)** : 
            。웹브라우저에서 `Origin`은 `프로토콜 + 도메인 + 포트번호` 를 조합한 값.
            ▶ `https:// + example.com + :8080`


> **`CORS` ( Cross-Origin Resource Sharing )** : 
    。 **`브라우저`가 `Cross-Origin Request`의 허용여부를 결정**하는 웹 보안정책.
   ▶ `CORS`가 존재하지 않으면, `브라우저`가 `Cross-Origin Request`를 무조건 차단.
<SPAN>
。다른 `서버`에서 해당 `서버`의 `자원`을 가져갈 지 결정하는 `규칙`
▶ 허용된 `출처`에서만 `서버자원`을 가져갈 수 있게 설정
   <SPAN>
 。`서버 - 서버 간 통신`에는 적용되지 않으나, `브라우저 간 통신` 시 `CORS 정책`이 적용
  ▶ `브라우저`와 `Spring`이 통신 시 `CORS 정책`을 허용하는 `코드`를 정의
        <span>
        ex ) `http://localhost:3000/` ( React )에서 `http://localhost:8080/` ( Spring )으로 통신 시 `CORS`로 인한 `Spring Security`에 의해 차단.
 ▶ `리액트` : `포트 : 3000`이므로, `스프링 : 포트 : 8080`이므로, `포트`가 다르기에 서로 다른 `출처`임에 따라서 `CORS`에 규약됨.
<BR>
>- **`Spring Security`에서는 기본적으로 다른 `Origin`으로부터의 `Cross-Origin Request`를 차단**
   。 `필터 레벨`에서 `CORS 관련 설정`을 수행하지 않는 경우, `Spring Security Filter`에 의해 다른 `출처`의 `브라우저` 로부터의 `요청`을 차단이 수행됨
        ▶  [CORS 정책](https://velog.io/@wjdtn747/Spring-Security-WebMvcConfigurer%EB%A5%BC-%ED%86%B5%ED%95%9C-CORS-%EC%A0%95%EC%B1%85-%EC%A7%80%EC%A0%95-Global-Config-Local-Config)을 설정함으로써 `특정 도메인`에만 `HTTP Request`를 허용하도록 설정.
<SPAN>
。`Spring MVC 레벨`에서의 `WebMvcConfigurer`에서 설정한 `CORS 정책`을 `Spring Security`가 참고 후 `검증`을 통해 `Cross-Origin Request 허용`
▶  `CORS 정책`에서 설정된 `Origin, Method, Header` 등을 기반으로 `요청`을 `검증` 후 `허용`
 <BR>
>- **반드시 `CORS`를 설정하고, `외부 출처`를 `화이트리스트`로서 추가해서 허용하는 방식으로 운용해야한다.**
。`Spring Security` `범위`는 `*`로만 하면 안되고, `화이트리스트`를 통한 `허용 범위`를 설정하기
▶ `CorsRegistry객체.allowedOrigins("URL명")`을 통해 접속을 허락할 `외부출처`를 설정
          
          

 > **`Preflight Request`** : 
     。`브라우저`가 `CORS Policy`에 따라 `서버`에 실제 `HTTP Request`를 전달하기 전 사전에 확인용도로 `OPTIONS Request Method`를 사용하여 전달하는 `요청`
                    <span>
    。`Preflight Request`는 `CORS Policy`가 적용될때, 특정 조건을 만족 시 자동으로 발생.
                      <br>
    > **`Preflight Request` 발생 조건**
        。다음 조건을 만족하는 경우 `Preflight Request` 발생.
       >- **`Cross-Origin`** : 
        。다른 URL의 출처( `Origin` )으로 요청 시 발생.
        <br>
        >- **`Simple Request`에 해당하지 않는 경우.**
        。`PUT` , `DELETE` 등의 `HTTP Method` 또는 `Authorization Header`를 포함 시 `Preflight Request` 발생.
        >>-  **`Simple Request`** :
        。`GET`, `HEAD` , `POST`의 `HTTP Method`만 사용.
          <SPAN>
        。`Content-Type`이 `application/x-www-form-urlencoded`, `multipart/form-data`, `text/plain` 중 하나
<SPAN>
        。`Custom Header` ( `Authorization` , `X-Custom-Header` )가 없는 경우
 <BR>
 >>- **`OPTIONS Request Method`**
          。`Server`의 특정 Resource에서 허용하는 `HTTP Method`를 물어보는 용도의 Request.
          ▶ `Client`에서 해당 `resource URL`에서 사용할 수 있는 `HTTP Method`가 무엇인지 묻는 용도로 활용됨.








          

                    
                    
                    
                    

  

