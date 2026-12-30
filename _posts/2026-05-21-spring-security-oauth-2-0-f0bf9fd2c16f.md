---
title: ' OAuth 2.0 ( 구글 로그인 구현 )'
date: 2026-05-21 18:42:21 +0900
categories:
- Spring OAuth
tags: []
permalink: /posts/spring-security-oauth-2-0-f0bf9fd2c16f/
math: true
render_with_liquid: false
velog_id: 490b5a37-c635-41a1-be1e-35a58896176e
last_modified_at: 2026-11-17 09:14:39 +0900
image:
  path: /assets/images/velog/ddf2a875f31e3ff39d9a30118b6b3330bdbd91e6ecac8de5a05632978ece2f69.png
fa50_velog: true
fa50_links: {"OAuth-2.0-권한부여승인코드-방식": "/posts/oauth-2-0-43d33688a333/", "Spring에서-OAuth-로그인-기능-구현을-위한-설정": "/posts/spring--oauth-641e2639b54b/"}
---



> [OAuth 2.0](https://velog.io/@wjdtn747/OAuth-2.0-%EA%B6%8C%ED%95%9C%EB%B6%80%EC%97%AC%EC%8A%B9%EC%9D%B8%EC%BD%94%EB%93%9C-%EB%B0%A9%EC%8B%9D)


> **`Google Cloud Console`에서 ``OAuth 2.0`을 위한 `프로젝트` 생성 후 `Client-ID`와 `Client Secret Key` 확인**
>- **[Google Cloud Console](https://cloud.google.com/cloud-console?hl=ko) -> `콘솔` -> `새 프로젝트`를 통해 `프로젝트` 생성**
![](../images/ddf2a875f31e3ff39d9a30118b6b3330bdbd91e6ecac8de5a05632978ece2f69.png)
<BR>
>- **`API 및 서비스` -> `OAuth 동의 화면` 에서 `Google 인증 플랫폼` 정의 후 `OAuth 클라이언트` 생성**
![](../images/d1ac700e1eb4503405e2233cfcc1e7829338fea7abc59bf30c9613c13bf45e95.png)
![](../images/31d175033f4b0ee6c9443d102a7a79688d902dbeea43e295b26009e91a28c757.png)
▶ `대상` : `외부` 설정 하여 `OAuth` 정의 후 `OAuth 클라이언트` 생성
<span>
![](../images/6c1c27fa7da5f88b569521c45b5014c76cf043ff167bbdbcb601053f7103d0c6.png)
。`어플리케이션 유형` : `웹 어플리케이션`
▶ `이름`의 경우 `Google 로그인` 시 어디로 로그인하는지 지시
![](../images/dd33473b6163dbfcbba5821cacf40ff073899a3857454165600769569b99c43d.png)
。[`승인된 리디렉션 URI` : `http://localhost:8080/login/oauth2/code/google`](https://velog.io/@wjdtn747/Spring%EC%97%90%EC%84%9C-OAuth-%EB%A1%9C%EA%B7%B8%EC%9D%B8-%EA%B8%B0%EB%8A%A5-%EA%B5%AC%ED%98%84%EC%9D%84-%EC%9C%84%ED%95%9C-%EC%84%A4%EC%A0%95)로 설정
▶ `Spring Application` 사용 시 기본적으로 고정된 `Redirection URI`
![](../images/5cd5239a71f4f86e8a3364b498805537c7282551908c5152bb778d55023cdef3.png)
。이후 `OAuth 클라이언트` 생성 시 `Client ID`와 `Client Secret Key` 를 따로 기입
▶ `Client-id / Client Secret Key`를 통해 `구글` ( `Authorization Server` )에서 `클라이언트` ( `백엔드` )를 식별
![](../images/c1d43f495e6e018c7e0cd9f52d508dc666bd4dee44601d36b31ac7997dd8731b.png)
▶ 생성된 `Google OAuth 2.0 클라이언트`

  
  
  
  
  
  
  
  
> **`Spring Project` 생성**
>- **`Spring Starter` 지정 시 `OAuth2 Client`, `Spring Security` 정의**
。`OAuth2 Client`만 정의가 필요
![](../images/b0d788d6ff9fdac246a1c217f83d4b65790fc8d5bd0895aae8dd562e3cdf3de2.png)
<br>
>- **`application.yml 파일`에 [OAuth 2.0 설정 정보](https://velog.io/@wjdtn747/Spring%EC%97%90%EC%84%9C-OAuth-%EB%A1%9C%EA%B7%B8%EC%9D%B8-%EA%B8%B0%EB%8A%A5-%EA%B5%AC%ED%98%84%EC%9D%84-%EC%9C%84%ED%95%9C-%EC%84%A4%EC%A0%95) 정의**
。`google`은 `Spring OAuth`에서 공식 지원하는 `OAuth Provider`이므로 `application.yml` 설정이 간편
▶ 공식 지원하지 않는 `kakao` 등의 `서비스`에 비해 설정량이 적다.
>```yml
spring:
  application:
    name: demo-oauth2-trash
  datasource:
    driver-class-name: com.mysql.cj.jdbc.Driver
    url: jdbc:mysql://localhost:3306/bblog
    username: ${dbUserId}
    password: ${dbPassword}
  jpa:
    hibernate:
      ddl-auto: create
  security:
    oauth2:
      client:
        registration:
          google:
          	client-name: Google
            client-id: ${clientId}
            client-secret: ${clientSecretKey}
			redirect-uri: "{baseUrl}/{action}/oauth2/code/{registrationId}"
            scope:
              - email
              - profile
>```
>- **`Spring Security`에서 `@Configuration 클래스` 정의**
>```java
@Configuration
public class SecurityConfig {
    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http){
        return http
                .csrf(csrf -> csrf.disable())
                .cors( cors -> cors.disable() )
                .oauth2Login(Customizer.withDefaults())
                .authorizeHttpRequests(
                        auth -> auth
                                .requestMatchers("/login", "/sign-up")
                                .anonymous()
                                .requestMatchers("/user/**")
                                .hasAnyAuthority("USER", "ADMIN")
                                .requestMatchers("/admin/**")
                                .hasAuthority("ADMIN")
                                .anyRequest()
                                .authenticated()
                ).build();
    }
}
>```
> **[`HTTPSecurity객체.oauth2Login(Customizer.withDefaults())`](https://velog.io/@wjdtn747/Spring%EC%97%90%EC%84%9C-OAuth-%EB%A1%9C%EA%B7%B8%EC%9D%B8-%EA%B8%B0%EB%8A%A5-%EA%B5%AC%ED%98%84%EC%9D%84-%EC%9C%84%ED%95%9C-%EC%84%A4%EC%A0%95)** 
    。`Spring Security`에서 `Oauth 2.0 로그인 기능`을 활성화하는 `메서드`
![](../images/82d2770f0690e4bcec9c743c0db5fbb82580f6b5256d8ed66c813c686efeec6d.png)
 ▶  다음 설정을 끝낸 후 `localhost:8080/login` 접속 시 해당 `API`를 `보호`하기위해 `application.yml`에 등록된 `OAuth2 Provider` ( ex. `Google` 등 )에 의해 `로그인 옵션`이 자동으로 표시됨.

    
             
             
             







    
    
    