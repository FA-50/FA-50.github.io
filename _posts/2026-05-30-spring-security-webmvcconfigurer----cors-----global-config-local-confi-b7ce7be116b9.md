---
title: Spring Security - CORS 정책 지정 ( Global Config [ WebMvcConfigurer ] / Local Config
  [ @CrossOrigin ] )
date: 2026-05-30 16:34:43 +0900
categories:
- Spring Security
tags: []
permalink: /posts/spring-security-webmvcconfigurer----cors-----global-config-local-confi-b7ce7be116b9/
math: true
render_with_liquid: false
velog_id: 2da1f8bc-b386-4f02-8eda-b712542af176
last_modified_at: 2026-12-16 03:42:39 +0900
fa50_velog: true
fa50_links: {"JAVA-8-함수형-인터페이스": "/posts/java-8-f12d14f350e1/", "Spring-Security-CORS-Preflight-Request-OPTIONS": "/posts/spring-security-cors-preflight-request-options-222812359572/", "Spring-Security-JWT를-통한-로그인-기능-구현": "/posts/spring-security-jwt-8adffb927856/", "Spring-Security-SecurityFilterChain": "/posts/spring-security-securityfilterchain-597b65ec641f/"}
---
> **`CORS` 관련 `Spring Security` 흐름**
>```
브라우저
  ↓
Spring Security Filter Chain
  ↓
DispatcherServlet
  ↓
WebMvcConfigurer(CorsConfig)
  ↓
Controller
>```
>- **`필터 레벨 CORS 설정`** : `WAS`에서 `요청` 수신 시 `필터체인`에 의해 `CORS 처리 활성화` 및 검증 수행
<br>
>- **`Spring MVC 레벨 CORS 설정`** : `Dispatcher Servlet` 이후 `WebMvcConfigurer`에서 `CORS 정책` 설정
▶ `WebMvcConfigurer`에서 설정된 `CORS 정책`을 기반으로 `필터 레벨`에서 `요청`을 검증



>**`필터 레벨`에서 [FilterChain](https://velog.io/@wjdtn747/Spring-Security-SecurityFilterChain)의 `CORS` 관련 설정**
。`SecurityFilterChain` 관련 `@Configuration 클래스`에서 설정을 수행
<SPAN>
。`Spring Security`에서는 기본적으로 다른 `Origin`으로부터의 `Cross-Origin Request`를 차단
▶ `필터 레벨`에서 `CORS 관련 설정`을 수행하지 않는 경우, `Spring Security Filter`에 의해 다른 `출처`의 `브라우저` 로부터의 `요청`을 차단
>```java
httpSecurity.authorizeHttpRequests(
      auth -> auth
      .requestMatchers(CorsUtils::isPreFlightRequest).permitAll()
      //
 )
>```
。`요청` 시 `인가검사`를 수행하는 경우 [`Preflight Request`](https://velog.io/@wjdtn747/Spring-Security-CORS-Preflight-Request-OPTIONS)에 대해 모두 허용하도록 설정.
<BR>
**`httpsecurity객체.cors(콜백함수)`**
。`HttpRequest`에 대한 `CORS 정책`을 지정하는 `메서드`
▶ `WebMvcConfigurer`를 통한  `CORS 정책`을 지정하도록 설정이 가능
>```java
	@Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity httpSecurity){
        return httpSecurity
                .cors(Customizer.withDefaults())
  				// ...
	}
>```
>-  **`httpSecurity객체.cors(cors-> cors.disable())`**
。`필터레벨`에서의 `CORS 활성화`를 차단하여 모든 `출처`로 부터의 `요청`을 허용
  ▶ `운영환경`에서는 반드시 지양해야하며 오직 `개발 환경`에서만 수행
  <BR>
>- **`httpSecurity객체.cors(Customizer.withDefaults())`**
。 `CORS`에 관련된 `Spring 기본 설정`으로 설정하면서 `CORS 활성화`
▶ `withDefaults()`는 `Customizer Class`의 `정적메서드`
    <SPAN>
。해당 기능 설정 시 `Spring MVC 레벨`에서의 `WebMvcConfigurer`에서 설정한 `CORS 정책`을 `Spring Security`가 참고 후 `필터`에서 `검증`을 통해 `Cross-Origin Request`의 `요청 허용`
▶  `CORS 정책`에서 설정된 `Origin, Method, Header` 등을 기반으로 `요청`을 `검증` 후 `허용`



> **`CORS Configuration` 종류**
          。`Spring MVC` 활용 시 `Cross-Origin Request` 허용하는 기법
<span>
  。`전역`으로 설정하는 `Global Configuration`과 `Local Configuration`이 존재.
  
  
  
  > **`Global Configuration`** : 
          。`어플리케이션` 내 모든 `Controller` , `REST Controller`에 설정된 `CORS 정책`을 일괄적으로 적용하도록 설정
<BR>
>- **`WebMvcConfigurer`를 통해 `CORS 정책`을 정의 후 `Spring Bean`로서 등록**
。`CORS 정책`을 정의한 `WebMvcConfigurer 구현체`를 `Spring Bean`으로 등록 시 `Spring Security`가 참고 후 `필터`에서 `요청`을 검증
▶ `addCorsMappings() 구현메서드`를 [익명클래스](https://velog.io/@wjdtn747/JAVA-8-%ED%95%A8%EC%88%98%ED%98%95-%EC%9D%B8%ED%84%B0%ED%8E%98%EC%9D%B4%EC%8A%A4) 방식으로 구현한 `구현체` 생성 후 `Spring Bean`으로 등록
<span>
。 **`CORS Configuration`된 `WebMvcConfigurer`의 instance를 Spring Bean으로 반환하는 `@Bean Method` 구현. **
>```java
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;
@Configuration
public class BasicAuthSecurityConfig {
    @Bean
    public WebMvcConfigurer corsConfigurer() {
        return new WebMvcConfigurer() {
            // addCorsMappings()를 Override하여 작성하며
            // 매개변수로 전달된 CorsRegistry instance를 통해 Cross-Origin Request의 CORS Configuration 수행.
            public void addCorsMappings(CorsRegistry registry) {
                registry.addMapping("/**") // 모든 URL Pattern에 대하여 CORS 허용.
                        .allowedMethods("*") // 모든 HTTP Method에 대하여 CORS 허용
                        .allowedOrigins("http://localhost:3000") // React의 Origin에 대해서만 CORS 허용.
						.allowedHeaders("*")
            			.allowCredentials(true)
                        .exposedHeaders("Authorization")
                        .maxAge(3600);
            }
        };
    }
 }
>```
。`익명클래스` 방식을 통해 `addCorsMappings()`를 **`오버라이딩`**하여   `WebMvcConfigurer 인터페이스 구현체`를 생성 및 `Spring Bean`으로 등록

  
  
> **`WebMvcConfigurer`** 
      。`Spring MVC`의 세부적인 `Configuration`을 `사용자 정의`하는 `구현 메서드`를 제공하는 `인터페이스`
<span>
  。 `Spring Boot`은 기본적으로 `Auto Configuration`을 제공하지만, 세부설정이 필요할 경우 `WebMvcConfigurer`을 통해 정의.
▶  `인터페이스 구현체`를 `Spring Bean`으로 등록하면서 **`CORS Configuration` , `Interceptor 추가` , `Static Resource Mapping` , `View Controller Configuration`**를 수행
<span>
。`Security 설정`을 수행한 `WebMvcConfigurer 구현체`를 `Spring Bean`으로 등록 시 `Spring Security`가 참고 후 `필터`에서 `요청`을 검증
        <BR>
> **`WebMvcConfigurer 구현 메소드` 종류**
          <br>
>- **`addCorsMappings(CorsRegistry registry)`**
        。`Spring`에서 `CORS` 정책을 설정하는 `WebMvcConfigurer 구현 메서드` 
        ▶ 특정 `Origin`의 `Cross-Origin Request`를 `어플리케이션` 내 `컨트롤러`에서 `전역적`으로 허용하도록 설정 가능
        <span>
          。`CorsRegistry 객체`를 매개변수로 가져오므로, 해당 `CorsRegistry객체`를 이용해 `CorsRegistry`의 Method를 활용하여 `CORS`정책을 설정.









> **`CorsRegistry`** : 
        。`WebMvcConfigurer`의 `addCorsMappings() 구현메서드`에 의해 `Spring MVC`에서 `CORS 정책`을 설정 시 사용하는 `클래스`
 ▶ `WebMvcConfigurer Interface`의 `addCorsMappings(CorsRegistry registry) 메서드`를 통해 `CORS 정책`을 지정
<BR>
> **`CorsRegistry` Method**
  。해당 `메서드`를 통해 `CORS 정책`을 지정
            <br>
>- **`CorsRegistry객체.allowedOrigins("Origin1", "Origin2" , ...)`**
            。`Spring Boot`에서 `CORS`를 허용할 `Origin`을 지정하는 Method.
            <span>
              `CorsRegistry객체.allowedOrigins("http://localhost:3000")`
              。특정 `Origin`에 대해서만 `CORS` 허용.
<span>
              `CorsRegistry객체.allowedOrigins("*")`
              。모든 `Origin`에 대해서 `CORS` 허용.
▶ **`Origin`은` 화이트리스트` 방식을 통해 지정해야하므로, 반드시 지양**
<BR>
>- **`CorsRegistry객체.addMapping("/URLpattern")`**
          。`Origin`을 기반으로 `Cross-Origin Request`의 `CORS`를 허용할 `URL 패턴`을 지정.
          <span>
       ex )   `CorsRegistry객체.addMapping("/api/**")` : 
        。`Origin/api/` 로 시작하는 모든 `Cross-Origin Request`에 대하여 `CORS` 허용
              <BR>
>- **`CorsRegistry객체.allowedMethods("GET", "POST" , ...)`**
            。`Cross-Origin Request`에서 `CORS`를 허용할 `HTTP Method` 지정.
            ▶ `"GET"` , `"POST"` , `"PUT"` , `"DELETE"` , `"PATCH"`
                <BR>
>- **`CorsRegistry객체.allowedHeaders("Content-Type" , "Authorization" , ...)`**
                  。`Cross-Origin Request`에서 `CORS`를 허용할 `Header`를 지정하는 Method.
                  `CorsRegistry객체.allowedHeaders("*")` : 모든 `header`에 대해서 `CORS` 허용.
                  <BR>
>- **`CorsRegistry객체.allowCredentials(Boolean)`**
。`Cookie`, `세션` 등의 `인증정보`를 포함한 `Cross-Origin Request`에 대하여 `CORS` 허용여부 설정.
▶ `쿠키 / 세션`을 사용하지 않는 경우 설정하지 않아도 된다.
   ex ) `인증 헤더`를 사용하는 `JWT 토큰`
<span>
。[`Refresh Token`을 `HttpOnly 쿠키`](https://velog.io/@wjdtn747/Spring-Security-JWT%EB%A5%BC-%ED%86%B5%ED%95%9C-%EB%A1%9C%EA%B7%B8%EC%9D%B8-%EA%B8%B0%EB%8A%A5-%EA%B5%AC%ED%98%84)로 전달 및 요청하는 경우 반드시 `활성화`
<SPAN>
                    。`CorsRegistry객체.allowCredentials(true)` 설정 시 `CorsRegistry객체.allowedOrigins("*")`를 사용할 수 없으며, 반드시 **`특정 Origin`만 지정하여 설정해야한다.**
                <br>
>- **`CorsRegistry객체.exposedHeaders("Authorization")`**
。`브라우저`의 `Javascript`가 `Authorization Header`에 포함된 `데이터`를 읽을 수 있도록 설정.
▶ `브라우저`는 `CORS`에 의해 기본적으로 `HTTP Response`의 `헤더`를 `JS`에 의해 읽을 수 없도록 설정하므로, 허용하도록 설정해야한다.
<SPAN>
。주로 `JWT 토큰`을 `HTTP Response`의 `Authorization Header`로 응답 시 사용
<br>
>- **`CorsRegistry객체.maxAge(초)`**
  。`CORS`의 `Preflight 요청 결과`를 `브라우저`가 얼마나 `캐싱`할지 설정.
▶ `캐싱`한 `결과`를 기준으로  `동일한 Origin`에서 `동일한 요청 메서드`를 사용해 `요청` 시 `Preflight Request`를 생략함으로써 성능 향상









  > **`Local Configuration`** : 
          。특정 `Controller` , `REST Controller`에 `@CrossOrigin`을 선언하여 `Cross Origin Request`를 허용설정.
          ▶ `Global Configuration`와 달리 특정 `Controller`에만 국한.
<BR>    
>- **`@CrossOrigin`**
          。`Spring Framework`에서 `CORS`를 허용하는 용도의 `어노테이션`으로 `origins`를 통해 정의된 도메인으로부터의 `Cross-Origin Request`의 허용여부를 결정.
          ▶ `@Controller` , `@RestController`가 선언된 Class 앞에 정의하여 **`origins` 속성에 의해 허용된 도메인으로부터 해당 `Controller`의 `API호출` 시 `CORS`를 허용**.
          <span>
           。 `origins="URL"` 속성을 통해서 `Cross-Origin Request`를 허용할 특정 도메인을 지정.
           ▶ `origins` 속성을 지정하지 않는 경우 모든 도메인으로부터의 `Cross-Origin Request`를 허용.
 >```java
import org.springframework.web.bind.annotation.*;
import java.util.List;
@RestController
            // Controller Class에 Cross Origin 선언.
@CrossOrigin(origins="http://localhost:3000")
public class Security_Filter_Chain {
    @GetMapping(path="/todos")
    public List<Todo> returnTodos(){
        return TODOS;
    }
}
 >```   