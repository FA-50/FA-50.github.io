---
title: Spring Security 개요 및 인증방식 ( 세션 / 토큰 / OAuth )
date: 2025-11-13 08:39:25 +0900
categories:
- Spring Security
tags: []
permalink: /posts/spring-security-4885d4acf503/
math: true
render_with_liquid: false
velog_id: ca1c4191-c64d-41a0-8fef-5bc11d34d427
last_modified_at: 2026-11-29 22:38:23 +0900
fa50_velog: true
---


>Spring Security
-
  。`Spring 생태계`의 `REST API`와 `Web Application`의 `보안`(`인증`: Authentication / `인가`: Authorization 등)을 제공하는 `Spring Framework`
▶ 여러 `개발자`들에 의해서 관리되고 있음 
  <span>
。`Spring Security`를 통해 `보안`에 필요한 기능을 제공함으로써 개발자가 `보안 관련 logic`을 따로 작성할 필요는 없음.
 >```java
implementation 'org.springframework.boot:spring-boot-starter-security'
>```
    >- **`Complete Mediation`** : 
  。`Spring Security`의 `의존성`이 적용되는 경우 **`어플리케이션`의 모든 `Resource`가 보호되어 접근하는 모든 `API호출`에 대해 `Security Filter Chain`에 의한 `Authentication`을 수행**. 
    ▶ 기존에 `Controller Method`에 의해 정의된 `API` 외에도 존재하지않는 `API`를 호출하는 경우에도  `자격증명`을 요구.
    <span>
     。**`Spring Security 6.x` 부터는 `체이닝 방식`이 아닌,  `람다기반 설정방식` 권장**  
      <span>
    。`Spring Filter Chain`을 통해 Customize가 가능한 유연한 Security System을 제공하여 사용자에게 적절한 `Authentication`과 `Authorization`이 부여.
 

>**Spring Security 원리**
      。`Spring MVC 패턴`에서 `REST API` 호출을 위한 **`Dispatcher Servlet`으로 전송되는 모든 `HTTP Request`를 `Spring Security`가 `Intercept`하여 `Spring Filter Chain`을 통해 `HTTP Request`의 `Authorization`과 `Authentication`을 `검증` 후 `Dispatcher Servlet`으로 전달**하여 최종적으로 `Contoller`로 전달.
  ![](../images/66e0d772a4f3e5476352970d568bdd90c2a5523ffabd9fbd8fc934af85dfea61.png)
> **`Spring Filter Chain`에 의한 `사용자인증정보`에 대한 `검증` 순서**
    <span>
  1. **`HTTP Request`의 `Authorization Header`에 포함된 `JWT Token`을 `서버`로 전송 시 `검증` 전의 미완성된 `Authentication 구현체` 생성**
     。해당 `Authentication 구현체`는 `Authorization header`에 포함된 `사용자인증정보`를 ``credentials``로 포함하고 나머지 `authorities`, `principal`는 `null`
             <br>
  2. **`Controller`의 매개변수로 사전에 `AuthenticationManager객체.authenticate(Authentication구현체)`로 `검증`을 수행**
     。`AuthenticationManager객체` 내에서 `사용자인증정보`에 적합한 `검증기능`을 지닌 `AuthenticationProvider`를 식별 후 `검증` 수행
     ▶ `JWT`인 경우 `JwtAutheticationProvider`를 사용하여 `검증`
                <span>
。`UserDetailsService`를 호출하여 매개변수로 전달된 `Authentication` instance의 `Credentials` 정보에서 포함된 `username`에 해당하는 사용자정보를 `DB`에서 조회 후 `UserDetails 객체`로 return.
    ▶ **`Authentication` instance의 `Credentials`의 Password와 `UserDetails` instance의 Password를 서로 비교하여 검증을 수행.**
             <br>
   3. **`검증 성공` 시 `HTTP Request`의 `principal`, ``authorities``, `credentials` 를 포함한 `Authentication 구현체` 생성**
      。 `검증 실패` 시 `AuthenticationException` 발생.


    
    
  > **`Spring Security`의 인증방식**     
                  。인증방식 크게 4가지 
  。`세션기반` / `토큰기반` / `OAuth2.0 기반`
                  
                  
  > **`세션기반 인증`**
  。`서버`의 `인증용도 DB`에 사용자정보를 저장
   ▶ `Server-Side`에 `사용자 세션`을 저장하므로 `보안성`이 좋음
                    <SPAN>
    °  한 `서버`에서 `사용자 세션`을 저장 시 다른 `서버`에서는 해당 `사용자정보`를 알 수 없는 단점이 존재
▶ `세션클러스터링`, `스티키세션` : `백엔드 서버`를 다중으로 구성 시 `세션 관리` 용도의 `서버`를 설정하여 `요청` 시 항상 거쳐가도록하여 `사용자세션`을 해당 `서버`에서 저장 및 관리
                      <SPAN>
  。`Session`기반 인증방식은 `클라이언트`에서 `서버`에 특정 `User`에 대한 정보를 요청할때마다 일일이 `세션ID`의 일치여부를 확인.
<BR>
>- **`세션`은 `서버 인메모리 DB`에 저장**
  。 `Spring` 상에 `메모리 공간` 상에 저장하며, `세션 용량`이 과대해지는 경우 `OOM`이 발생할 수 있으므로, 따로 `Redis`를 통해서 통합해서 관리하기도 함    



  > **`토큰기반 인증` ( JWT )**
。`사용자`가 `토큰`을 `서버`에서 발급하여 보유하면서  `서버`에 `인증용도`로 포함하여 `요청`
    ▶ `Client-Side`에서 `JWT 토큰`을 저장


    

    
    