---
title: Spring Security - SecurityFilterChain ( HttpSecurity )
date: 2025-11-18 22:34:23 +0900
categories:
- Spring Security
tags: []
permalink: /posts/spring-security-securityfilterchain-597b65ec641f/
math: true
render_with_liquid: false
velog_id: afb98d43-40e5-4c4b-8509-24e2392b909a
last_modified_at: 2026-12-18 21:51:37 +0900
fa50_velog: true
fa50_links: {"Spring-Security-CORS-Preflight-Request-OPTIONS": "/posts/spring-security-cors-preflight-request-options-222812359572/", "Spring-Security-CSRF": "/posts/spring-security-csrf-5fb7e547dc89/", "Spring-Security-Filter": "/posts/spring-security-filter-81356c605710/", "Spring-Security-JWT를-검증하는-필터-구현": "/posts/spring-security-jwt-a41682471a7c/"}
---
> **`SecurityFilterChain`** :
  `import org.springframework.security.web.SecurityFilterChain;`
  <span>
  。**```Spring Security```에서 제공하는 보안 filter 모음 역할의 `Interface`**.
  ( `Authentication Filter` , `Authorization Filter` , `CORS Filter` , `CSRF Filter` , `ExceptionTranslation Filter` 등)
▶ `@Configuration`을 통해 `Spring Bean`으로 등록하여 `필터`를 설정
  ![](../images/d2a60b99bf520fa97c60f201467646bdaab6bdb63478657904968c601e2126af.png)
  。`Web Security Configuration`를 정의하는 `@Configuration Class`를 통해 `Spring Bean`으로 등록 시 `Delegating Filter Proxy`를 통해 `Servlet Filter Chain` 사이에서 `Filter`로서 `의존성 주입`되어 기능
    <span>
。 `Spring Security`의 핵심이 되는 기능을 제공하여 사용자에게 적절한 `Authentication`과 `Authorization`이 부여
        <span>
。**`SecurityFilterChain`의 `구현체`로서 `HttpSecurity`가 존재**
      ▶ `FilterChain`을 통해 설정 후 `HttpSecurity객체.build()`로 생성된 `HttpSecurity instance`를 반환하여 `SecurityFilterChain`으로서 `Spring Bean`으로 등록
     ▶ 이후 **`@EnableWebSecurity`에 의해 해당 `Spring Bean`이 활성화**
      <span>
 。 **`Filter Chain`의 경우 `Filter`에 따른 `검증`이 순차적으로 적용**.
   1. `CORS`  , `CSRF` 등의 Filter : 
        。기본필터
        <SPAN>
   2. `Authentication Filter` : 
     。적절한 `자격증명` 보유 여부 Filtering 
          <SPAN>
   3. `Authorization Filter` : 
          。접근하려는 `자원`에 적절한 `접근권한`이 있는지 Filtering
            <BR>
>- **`Security Filter Chain` 핵심적인 기능**
。기본적으로 `Controller`에 `Mapping`된 모든 `URL`을 대상으로 `보호`를 수행
   ▶ 해당 `URL`에 대해 `요청` 시 사용자에게 `인증정보`를 요구
              <SPAN>
 。 승인되지 않은 `요청`에 대해서는 `비허용`
  ▶ `URL`로 `Http Request`가 전송되었을때, ```SecurityFilterChain```의 `필터`를 통해 사용자가 `인증`( Authenticate )되지 않은 경우, 만약 `form-based login`이 활성화 되었을때 `Login Form`을 표시
                
                
              




> **[CSRF 관련 설정](https://velog.io/@wjdtn747/Spring-Security-CSRF), [CORS 관련 설정](https://velog.io/@wjdtn747/Spring-Security-CORS-qh3u37i0)**  
  
                
                
> **`HttpSecurity`**
  。**특정 `HTTP Request`에 대한 `웹보안`의 `Configuration`을 설정하는 역할의 `SecurityFilterChain 인터페이스 구현체`**
  ▶ `Default`로서 모든 `Http Request`에 대해 적용
<SPAN>
。`@Bean 메서드`의 `매개변수`로 `의존성주입`되며, 해당 `메서드`에서 `필터 설정`을 수행한 이후 `SpringFilterChain`으로 반환함으로써  `Spring Bean`으로 등록
▶ 이후 해당 `설정`을 기반으로 `요청 / 응답` 시 `인증 / 인가`를 수행
        <span>
  。**Resource(`URL`)의 `접근 권한`을 설정**
  ▶ 특정 `Resource`의 `접근 권한` 또는 `특정 권한`을 가진 `사용자`의 `접근 권한`을 설정
          <span>
  。**`Spring Security`의 각종 `Configuration`을 수행.**
    ▶ `@Configuration Class`의 `@Bean Method`에서 `HttpSecurity객체`에서 `Filter Chain`을 구현 후 `HttpSecurity객체.build()`로 `HttpSecurity객체`를 생성 및 `SecurityFilterChain객체`로서 return하여 `Spring Bean`으로 등록함으로써 `Spring Security`의 설정을 반영. 
            <span>
    。**`Spring Security 6.x` 부터는 `메서드 체이닝`이 아닌, `람다식`기반 설정방식 권장**
              





> **`httpsecurity객체.authorizeHttpRequest(람다식)`** : 
            。`Spring Framework`에 전달되는 `HttpRequest`에 대한 `접근권한`을 설정하는 Method.
            ▶ `HttpRequest`을 특정 패턴에 따라서 `filtering`하고 `접근권한`을 부여
            <span>
。`HttpSecurity객체`에 대하여 input된 인증이 된 모든 `HttpRequest`에 대하여 승인처리 설정.
            ▶ **구현하지 않는 경우, 모든 `HTTP Request`에 대해서 거절**
           <span>
          。`콜백함수`의 `매개변수`로 `auth`를 전달하며, 해당 변수를 통해 `어플리케이션`의 `API 호출`에 따른 모든 `HttpRequest`에 대한 `접근권한` 설정이 가능.
<br>
>- **`접근권한` 설정 시 먼저 설정한 `엔드포인트`에 대한 `접근권한`이 우선적으로 적용된다.**
>```java
.requestMatchers(HttpMethod.POST, "/api/v1/npcs/read").permitAll()
.requestMatchers(HttpMethod.POST, "/api/v1/npcs/**").authenticated()
>```
▶ 다음처럼 설정 시 `/api/v1/npcs/read 엔드포인트`에 대해 `모든 사용자`가 접근 가능하고, 이하 나머지 `엔드포인트`는 `인증된 사용자`만 접근가능하도록 설정됨
             <br>
> **`HTTP Request`의 `접근권한` 설정 Method** ( `Global Security` )
             。`HttpSecurity.authorizeHttpRequests(람다식)`에서 `람다식`이 전달하는 `인자`( = `auth`)를 통해 설정.
▶ 구현하지 않는 경우, 모든 `HTTP Request`에 대해서 거절
<BR>
**`인가`를 `검증`할 대상 `URL 패턴` 지정**
。`requestMatchers()`, `anyRequest()`
               <br>
>- **`auth.requestMatchers( HTTPMethod.메소드명 , "/URL Pattern1" , "/URL Pattern2", ...)`**
             。`HTTP Request`의 특정 `URL pattern`과 `HTTP Method`에 대해서 `접근 권한`을 설정 시 사용하는 `메서드`
             ▶ 나머지 `HTTP Request`에 대해서는 `auth.anyRequest()`에서 정의
  <span>
    。`URL Pattern`을 정의한 `String[] 인자`도 받을 수 있다.
<SPAN>
。기존 `antMatchers()`처럼 `URL 전체`를 모두 `일치`해야 허용하는 방식에서 `URL Pattern`만 `일치`해야 허용하는 방식으로 개선
             <span>
           ex) `auth.requestMatchers(HttpMethod.OPTIONS, "/login/**").permitAll()` : 
             ▶ `/login` 이후의 `URL Pattern`의 `OPTIONS HTTP Method`방식의 `HTTP Request`는 모두 허용.
<br>
> **`auth.requestMatchers(CorsUtils::isPreFlightRequest).permitAll()`**
。`CORS 관련 설정`으로서, [`Preflight Request`](https://velog.io/@wjdtn747/Spring-Security-CORS-Preflight-Request-OPTIONS)이 전달되어 `인가 검증`을 수행하는 경우 모두 허용하도록 설정
              <BR>
>- **`auth.anyRequest()`** : 
               。따로 접근권한을 설정한 특정 `HTTP Request` 이외의 모든 `HTTP Request`에 대한 접근권한을 정의하는  `메서드`
▶ `.anyRequest()`는 `.requestMatchers("/**")`처럼 동작  
>```java
http.authorizeHttpRequests(
                auth->auth.requestMatchers(HttpMethod.OPTIONS, "/**").permitAll()
                        .anyRequest().authenticated()
        )
>```
▶ `auth.requestMatchers`에서 정의한 `HTTP Request` 이외의 모든 `HTTP Request`에 대해 인증된 사용자만 접근가능하도록 설정.
              <br>
**`인가 검증 메서드`**
。`requestMatchers(), anyRequest()`를 통해 설정된 대상을 `검증` 수행
                 <BR>
>- **`auth.anonymous()`**
             。`인증`이 되지 않은 `익명 사용자`만 접속할 수 있도록 설정하는 `인가 검사 메서드`
▶ `인증`된 사람은 차단
<span>
。보통 `로그인 페이지`에서 작성 ( 로그인 한 사람이 또 로그인 하면 안되므로 )
>```java
http.authorizeHttpRequests(auth -> auth
            .requestMatchers("/login/**").anonymous()
       )
>```
▶ `/login/**`의 `URL Pattern`을 가진 `요청` 중 `인증되지 않은 사용자`만 접근 가능.
               <br>
>- **`auth.hasRole("역할명")`**
  。해당 `URL 패턴`에 특정 `Role`을 가진 사용자만 접근할 수 있도록 제한하는 `인가 검사 메서드`
▶ `역할명`만 입력 시 `GrantedAuthority` 내부의 `ROLE_역할명`과 자동으로 `매칭`
>```java
http.authorizeHttpRequests(auth -> auth
            .requestMatchers("/admin/**").hasRole("ADMIN")
               )
>```
▶ `/admin/**`의 `URL Pattern`을 가진 `요청` 중 `"ROLE_ADMIN"`을 가진 `사용자`만 접근 가능.
<BR>
>- **`auth.hasAnyRole("역할명1", "역할명2", ... )`**
。해당 `URL 패턴`에 정의된 여러 개의 `Role` 중 해당하는 `역할`을 가진 `사용자`만 접근 할 수 있도록 제한하는 `인가 검사 메서드`
<BR>
>- **`auth.hasAuthority("ROLE_역할명")`**
  。해당 `URL 패턴`에 특정 `Role`을 가진 사용자만 접근할 수 있도록 제한하는 `hasRole()`과 동일 역할의 `인가 검사 메서드`
▶ `hasRole()`과 달리 `"ROLE_역할명"`을 모두 입력하여 `GrantedAuthority` 내부의 `ROLE_역할명`과 `매칭`
<BR>
>- **`auth.hasAnyAuthority("ROLE_역할명1", "ROLE_역할명2", ...)`**
。해당 `URL 패턴`에 정의된 여러 개의 `Role` 중 해당하는 `역할`을 가진 `사용자`만 접근 할 수 있도록 제한하는 `hasAnyRole()`과 동일한 역할의 `인가 검사 메서드`
▶ `"ROLE_역할명"`을 모두 입력
<BR>
>- **`auth.authenticated()`**
               。해당 `URL 패턴`에 대해 `Authenticated` 된 `Client`만 접근가능하도록 설정하는  `인가 검사 메서드`
  ▶ `auth.anonymous()` 와 반대
               <br>
>- **`auth.permitAll()`**
   。해당 `URL 패턴`에 대해 `인증`되거나, 되지 않거나 상관없이 모든 `HTTP Request`에 대해 허용.
               ▶ 따로 `접근권한`을 설정한 특정 `HTTP Request`가 없는 경우 `보안` 없이 개방하는것과 같음.
               <br>
>- **`auth.denyAll()`**
    。해당 `URL 패턴`에 대해 모든 `HTTP Request`에 대해 차단하는 `인가검사 메서드`
<span>
。주로 `인가검증 메서드 설정`에서 `마지막`에 설정하여, **위에서 정의한 `접근 가능한 URL`외 모든 `URL`에 접근 시 `차단`하여 내부 `자원`을 보호**
>```java
auth
  .requestMatchers("/sign-up")
  .permitAll()
  .requestMatchers("/login-page")
  .anonymous()
  .requestMatchers("/user/**")
  .hasAuthority("USER")
  .anyRequest()
  .denyAll();
>```
▶ `/sign-up`, ``/login-page``, `/user/**`외 `URL`로 접근하는 모든 `요청`을 차단
               


> **`HttpSecurity객체.httpBasic(Customizer.withDefaults())`**
       。Spring Security에서 `HTTP Basic Authentication`을 활성화하는 Method.
       ▶ Clent의 ID와 PW를 `HTTP Request`의 `Authorization Header`에 포함하여 인증하는 방식.
              <span>
      。`Authorization Header` 요구 시 `Basic Authentication` 도출.
      **`Basic Authentication`** : 웹브라우저의 인증 팝업으로 `Authorization Header`의 `ID/PW` 입력 기능 제공.
       <span>
         。`HTTP Basic` : `Header`에 ID와 PW를 포함 및 `Base64`로 인코딩하여 `HTTP Authorization Header`에 포함하여 Server로 전송.




                
> **`HttpSecurity객체.headers(콜백함수)`**
              。`HttpRequest`에 대한 `Http Response Header`를 설정하는 method.
              ▶ `Spring Security`는 보안 관련 `HTTP Header`를 자동으로 추가하지만,
필요에 따라 추가하거나 비활성화 설정 가능.
                <span>
。`람다식`의 매개변수로서 `Http header객체`가 전달
>```java
http.headers(header -> header.frameOptions(frameOptions->frameOptions.disable()));
>```
>-  **`header객체.frameOptions(람다식)`** : 
                  。`HTTP Header`을 통해 `Web Application`의 `iframe` 보안정책을 설정하는 기능.
                  ▶ 주로 `Clickjacking` 공격을 방지하는 역할을 수행.
                  <span>
                  。`frameOption객체`가 `람다식 인자`로 전달됨
                              <span>
                `<iframe>` : `inline frame`
                  。HTML에서 다른 웹페이지나 문서를 현재 페이지 내에 삽입할 때 사용하는 태그.
                                ▶ 외부 웹사이트, 동영상, 지도, 문서등을 포함 가능
>>- **`frameoption객체.disable()`** : 
                  。`Http Header`의 `FrameOption`을 비활성화.
                    ▶ 모든 `iframe`을 허용하여 `iframe` 기반 UI ( ex. `h2-console` )을 사용 시 필요하지만 보안위험이 존재하므로, 신뢰할 수 있는 경우에만 사용.
<br>
>>- **`frameoption객체.sameOrigin()`** : 
   。`iframe`을 같은 도메인에서 오는 ``HTTP Request`에 대해서만 허용.
                    ▶ 동일한 도메인에서만 `iframe`을 사용가능하고, 다른 도메인에서는 차단.

                    
>  **```HttpSecurity객체.build()```** :
。`Configuration`이 수행된 `HttpSecurity객체`를 생성.
  ▶ 주로 `SecurityFilterChain Interface`로 `UpCasting`하여 `Spring Bean`으로 등록

                                
>  **```HttpSecurity객체.sessionManagement(콜백함수)```** :
   。`Spring Security`에서 `세션 관리 전략`을 설정하는 Method.
                                <span>
   。**`Session`을 사용하지 않는 `Stateless` 방식의 `JWT 기반 인증`과 `REST API 규약`을 위해 `Session Policy`에서 `STATELESS` 설정 시 활용**
▶  `Spring Security`는 기본적으로 `Session`을 사용하므로 `Session`이 생성되지 않도록 설정
<span>
  。 `Session`이 없는 경우 추가로 `CSRF Protection`을 비활성화 가능
       <span>
   。`Form Based Login`등 `Session`을 사용하는 `인증방식`의 경우 사용하도록 설정해야한다.
         <span>
  。매개변수로 `session`이 전달되며, 람다식으로 `session.sessionCreationPolicy(Session Policy 설정 옵션)`를 통해 `Spring Security`가 설정한 `Session Policy`에 따라 `Session`의 처분을 결정.
>```java
httpsecurity객체.sessionManagement(
    session->session.sessionCreationPolicy(SessionCreationPolicy.STATELESS)
 )
>```
▶ `Spring Security`가 `Session`을 사용하지 않도록 `Session Policy` 설정.
>>**`Session Policy` 설정 옵션**
    `import org.springframework.security.config.http.SessionCreationPolicy;`
>>- **``SessionCreationPolicy.ALWAYS``** :
           。항상 새로운 `Session`을 생성하도록 `Session Policy` 설정.
           <br>
>>- **``SessionCreationPolicy.NEVER``** : 
           。`Spring Security`가 `Session`을 생성하지 않지만, 기존 `Session`을 사용가능하도록 `Session Policy` 설정.
           <br>
>>- **``SessionCreationPolicy.IF_REQUIRED``** : 
           。기본값으로서, 필요한 경우에만 `Session`을 생성하도록 `Session Policy` 설정.
           <br>
>>- **``SessionCreationPolicy.STATELESS``** : 
           。`Session`을 사용하지 않도록 `Session Policy` 설정.
▶ `JSESSIONID 쿠키`는 생성되지만, `세션` 자체가 생성 되지 않고 `인메모리 DB`에 저장되지도 않음.
<span>
           。**주로 `JWT Token`을 활용하는 `REST API` Authentication 구현 시 사용.**

           


           
           
           
> **`HTTPSecurity객체.oauth2Login(Customizer.withDefaults())`** 
    。`Spring Security`에서 `Oauth 2.0 로그인 기능`을 활성화하는 `메서드`
      ▶  다음 설정을 끝낸 후 `localhost:8080/login` 접속 시 해당 `API`를 `보호`하기위해 `application.yml`에 등록된 `OAuth2 Provider` ( ex. `Google` 등 )에 의해 로그인옵션이 자동으로 표시됨.
           <span>
      。`localhost:8080/logout` 접속 시 로그아웃을 수행.
 ![](../images/3752c6bff9a58dd0abb4db7e36af97730dce6bbbe50be691f206c922de7e9b87.png)
![](../images/9d8b7cfde0232b940703bb67515c985b7325ccb3d54c5796f8d5ca8e7f722651.png)
<br>
>- **`oauth2.successHandler(AuthenticationSuccessHandler)`**           
。`Spring Security`에서 `OAuth2 로그인` 성공 이후 `실행 동작`을 직접 정의하여 등록하는 `Handler`
▶ 주로 `로그인 성공` 이후 `OAuth`를 통한 [JWT 발급](https://velog.io/@wjdtn747/Spring-Security-SimpleUrlAuthenticationSuccessHandler)을 수행하는 `이벤트 핸들러`를 정의 후 등록.
>```java
.oauth2Login(oauth2->{
                    oauth2.successHandler(oauth2SuccessHandler);
                })
>```  


                

              
> **`Security Filter Chain` 구성**
![](../images/afafa7520acc6d562dbadde250540b3d9aed7a69fbc588e665787e9d52a9de5a.png)
▶ `Filter`를 넣어야하는 위치는 다음 `도식`을 통해 결정
<span>
。`JWT 기반 로그인 검증`을 수행하는 경우 `Security Filter Chain`의 `UsernamePasswordAuthenticationFilter` 직전에 `JWT 토큰검사 필터`를 삽입
  <span>
▶ `로그인` 이후 `SecurityContextHolder`의 `Authentication 구현체`에 등록 시 `UsernamePasswordAuthenticationFilter`와 `DefaultLoginPageFeneratingFilter`는 `Skip`하도록 설정
<span>
 ▶ `Authentication 구현체`가 등록되지 않은 경우 `UsernamePasswordAuthenticationFilter`와 `DefaultLoginPageFeneratingFilter`가 동작하여 `로그인 페이지` 도출
<br>
>- **`UsernamePasswordAuthenticationFilter`**
。`사용자`가 `ID / PW 로그인 요청`을 전송 시 `인증`을 수행하는 `필터`
<br>
>- **`DefaultLoginPageFeneratingFilter`**
。`기본 로그인 페이지`를 자동생성하는 `필터`
▶ `form Based Login` 시 `Spring Login 페이지`를 자동 생성


> **`Filter Chain` 내 `사용자 정의 필터 구현체` 등록하기**
。 [OncePerRequestFilter 상속 클래스](https://velog.io/@wjdtn747/Spring-Security-Filter)를 `Security Filter Chain`의 `Filter`로서 등록하기
<span>
。주로 `로그인` 시 [JWT 검증 필터](https://velog.io/@wjdtn747/Spring-Security-JWT%EB%A5%BC-%EA%B2%80%EC%A6%9D%ED%95%98%EB%8A%94-%ED%95%84%ED%84%B0-%EA%B5%AC%ED%98%84), [OAuth에서 JWT 검증 필터](https://velog.io/@wjdtn747/Spring-Security-JWT%EB%A5%BC-%EA%B2%80%EC%A6%9D%ED%95%98%EB%8A%94-%ED%95%84%ED%84%B0-%EA%B5%AC%ED%98%84) 등을 추가할 때 활용
<br>
>- **`httpSecurity객체.addFilter(필터객체)`**
。`Security Filter Chain` 내 마지막에 `필터` 등록
<br>
>- **`httpSecurity객체.addFilterAt(필터객체)`**
。`Security Filter Chain` 내 마지막에 `필터` 등록
<br>
>- **`httpSecurity객체.addFilterBefore(필터객체, 필터체인 내 특정필터.class)`**
。`Security Filter Chain` 내 `특정 필터` 기준 직전에 `필터`를 등록
ex ) `.addFilterBefore(jwtAuthenticationFilter, UsernamePasswordAuthenticationFilter.class)`
<span>
。주로  `UsernamePasswordAuthenticationFilter` `직전`에 `JWT 검증 필터` 등록하여 `로그인 성공` 시 해당 `필터`를 `Skip`하도록 설정.
▶ `로그인 실패` 시 `UsernamePasswordAuthenticationFilter`가 작동
<br>
>- **`httpSecurity객체.addFilterAfter(필터객체, 필터체인 내 특정필터.class)`**
。`Security Filter Chain` 내 `특정 필터` 기준 직후에 `필터`를 등록
ex ) `.addFilterBefore(jwtAuthenticationFilter, UsernamePasswordAuthenticationFilter.class)`