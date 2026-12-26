---
title: Spring Cloud - API Gateway 구축 실습
date: 2025-10-22 12:29:27 +0900
categories:
- Spring Cloud
tags: []
permalink: /posts/spring-cloud-api-gateway-c914b3dcd673/
math: true
render_with_liquid: false
velog_id: 025b52e7-40d4-4bf6-9667-64069e7c4c6a
last_modified_at: 2025-10-26 22:53:18 +0900
---

> **`API Gateway` 전체 흐름**
**`CORS처리 -> Token 검증 및 요청 헤더 재가공 -> 라우팅처리`**
。다음 흐름을 일련의 `Filter Chain`을 통해 처리
<br>
>- **`CORS` 처리 ( `CorsWebFilter` )**  
> 。`application.yml`에서 정의  
> ▶ ``spring.cloud.gateway.globalcors``
<br>
>- **`Token 검증` 및 `요청 헤더` 재가공 ( `GlobalFilter` )**  
> 。`JWT 토큰검증`과 `요청 헤더`의 재가공은 `자바 클래스`에서 수행  
> ▶ `요청 헤더`는 각 `마이크로서비스`가 필요로하는 `사용자정보`를 포함
<br>
>- **`라우팅` 처리 ( `GatewayFilter` )**  
> 。재가공된 `요청`을 `마이크로서비스`로 전달


> **`의존성 정의`**  
> 。`build.gradle`에 다음 `의존성`을 추가한다.  
> 。`API Gateway`에서 `요청`에 관한 `인증` 처리 ( `JWT 토큰` ) 관련 의존성도 추가정의
<br>
>- `spring-cloud-starter-gateway`  
> 。`API Gateway` 관련 `의존성`
<br>
>- `spring-cloud-starter-netflix-eureka-client`  
> 。`Eureka`에서 `마이크로 서비스`의 `위치정보`를 조회해야하므로 `eureka-client`에 대한 `의존성`을 정의
<br>
>- **`jwt 토큰` 관련 의존성**
> >
> > ```gradle
> > dependencies {
> >     implementation 'org.springframework.cloud:spring-cloud-starter-gateway'
> >     implementation 'org.springframework.cloud:spring-cloud-starter-netflix-eureka-client'
> >     //	jwt토큰 관련 라이브러리 추가
> >     implementation 'io.jsonwebtoken:jjwt-api:0.11.5'
> >     runtimeOnly 'io.jsonwebtoken:jjwt-impl:0.11.5'
> >     runtimeOnly 'io.jsonwebtoken:jjwt-jackson:0.11.5'  // JSON 처리에 필요
> > }
> > dependencyManagement {
> >     imports {
> >         mavenBom 'org.springframework.cloud:spring-cloud-dependencies:2024.0.0'
> >     }
> > }
> > ```
▶ `spring cloud 의존성`의 `버전관리`를 위해 `dependencyManagement` 정의



> **`application.yml` 파일 정의**  
> 。`URL Pattern` 별 `라우팅`할 대상과 `경로`를 지정  
> 。`라우팅` 시 참고할 `eureka 서버`의 `엔드포인트` 정보 ( `IP:포트번호` ) 지정  
> 。`CORS` 설정 지정 
> ```yml
> eureka:
>   client:
>     serviceUrl:
>       defaultZone: http://localhost:8761/eureka/ # Eureka 서버 지정
> spring:
>   application:
>     name: api-gateway
>   cloud:
>     gateway:
>          # CORS 처리. 서비스모듈에서는 웹브라우저와 직접 통신하지 않으므로, cors처리 불필요.
>       globalcors:
>         cors-configurations:
>           '[/**]':
>             allowedOrigins:
>               - 'http://localhost:3000'
>           #   - 'https://www.example.com'
>             allowedMethods: '*'
>             allowedHeaders: '*'
>             allow-credentials: true
>       routes:
>       	  # 라우팅 관련 정보 서술
>         - id: member-service
>           predicates:
>             - Path=/member-service/**
>           filters:
>             # StripPrefix : 첫번째 접두어를 제거후에 member-service로 http요청 전달
>             - StripPrefix=1
>           uri: lb://member-service
>         - id: ordering-service
>           predicates:
>             - Path=/ordering-service/**
>           filters:
>             - StripPrefix=1
>           uri: lb://ordering-service
>         - id: product-service
>           predicates:
>             - Path=/product-service/**
>           filters:
>             - StripPrefix=1
>           uri: lb://product-service
> jwt:
>   secretKey: YmV5b25kYWNjZXNzdG9rZW5zZWNyZXRrZXliZXlvbmRhY2Nlc3N0b2tlbnNlY3JldGtleWJleW9uZGFjY2Vzc3Rva2Vuc2VjcmV0a2V5
> ```
>
>- `eureka.client.serviceUrl.defaultZone: http://localhost:8761/eureka/`  
> 。 `eureka 서버`의 위치정보 지정  
> ▶ `마이크로서비스`의 `위치정보`가 필요한 `서버`는 다음 코드가 공통적으로 필요
<br>
>- `spring.application.name: api-gateway`  
> 。`Eureka 서버`에서 등록할 `서비스명` 지정
<br>
>- **`spring.cloud.gateway.globalcors`**  
> 。`API Gateway`에서 ``CorsWebFilter``으로서 `CORS 처리`를 수행하는 코드  
> ▶ `웹브라우저`와 직접통신하는 `API Gateway`에만 정의
<span>
  `cors-configurations.'[/**]':` 
  ▶ 모든 `경로`에 대해 다음 설정을 적용
>>- **`allowedOrigins`**  
>> 。`Cross-Origin Request`를 허용할 `Origin`을 지정  
>> EX ) `React`로부터의 `CORS` 허용 시 `'http://localhost:3000'`
<BR>
  >>- **`allowedMethods`**  
  >> 。허용할 `Http Method`를 지정  
  >> ▶ `allowedMethods: '*'`인 경우 모두 허용
  <br>
  >>- **`allowedHeaders`**  
  >> 。허용할 `Http header`를 지정  
  >> ▶ `allowedHeaders: '*'`인 경우 모두 허용
  <br>
  >>- **`allow-credentials`**  
  >> 。`인증정보` 사용여부 설정  
  >> ▶ `allowedCredentials: true`인 경우 사용을 허용
>- <br>
<BR>
>- **`spring.cloud.gateway.routes`**  
> 。`Api Gateway`에서 특정 `URL패턴`의 `요청`을 특정 `마이크로서비스`로 `라우팅`할 지를 등록
  >>- **`id: `**  
  >> 。`Route`의 `고유식별자`
  <br>
>>- **`predicates: - Path=URL패턴`**  
>> 。`라우팅`을 수행할 대상 `URL패턴`의 `요청`을 결정하는 `조건`의 모음
  <span>
  ex ) `predicates: - Path=/member-service/**`인 경우 
    ▶ `localhost:8080/member-service/모든패턴`으로 요청되는 모든 `HTTP Request`를 대상으로 `라우팅`
  <br>
  >>- **`filters: `**  
  >> 。`요청`이 `마이크로서비스`와 `라우팅`이 된 후 전달 시 해당 `요청`을 가공하는 단계
    >>>- **`- StripPrefix=숫자`**
    。`요청`의 `URL 패턴 접두어`의 `Path parameter`를 제거
    <span>
    ex ) `/member-service/req`일 때 `- StripPrefix=1`이면 `/req`으로 `마이크로서비스`에 전달 
    >>- <br>
    <br>
  >>- **`uri: `**  
  >> 。`predicates`에 해당하는 `요청`을 전송할 `마이크로서비스`를 지정
    <span>
      。**`lb://`의 `접두사`를 사용 시 `Eureka 서버`와 연동**하여 `Eureka`에 등록된 `마이크로서비스`의 위치로 `요청`을 전달
      <span>
    ex ) `uri: lb://member-service`
    ▶ 해당 `마이크로서비스명`(= `member-service`)은 `마이크로서비스`의 `application.yml`에서 `spring.application.name: member-service`로 설정되어 `Eureka 서버`로 등록됨
    
        
> **`GlobalFilter`를 구현할 `자바 클래스` 정의**  
> 。`application.yml`에서 `CorsWebFilter` 처리가 끝난 후 `요청`에 포함된 `토큰`을 꺼내 `토큰 검증` , `요청 헤더` 재가공 수행 후  `라우팅` 용도의 `GatewayFilter` 로 복귀
        <SPAN>
  。`GlobalFilter`를 사용하여 `인증처리`( `org.springframework.cloud.gateway.filter.GlobalFilter;` )
    ▶ `APIGateway`는 `Netty`를 사용하므로 `비동기`에 최적화된 `Global Filter` 사용
> ```java
> import java.util.List;
> import org.springframework.beans.factory.annotation.Value;
> import org.springframework.cloud.gateway.filter.GatewayFilterChain;
> import org.springframework.cloud.gateway.filter.GlobalFilter;
> import org.springframework.http.HttpHeaders;
> import org.springframework.http.HttpStatus;
> import org.springframework.stereotype.Component;
> import org.springframework.web.server.ServerWebExchange;
> import io.jsonwebtoken.Claims;
> import io.jsonwebtoken.ExpiredJwtException;
> import io.jsonwebtoken.Jwts;
> import io.jsonwebtoken.MalformedJwtException;
> import io.jsonwebtoken.SignatureException;
> import io.jsonwebtoken.UnsupportedJwtException;
> import reactor.core.publisher.Mono;
> // GlobalFilter를 Import하여 사용
> @Component
> public class JwtAuthFilter implements GlobalFilter {
> 	// application.yml 에서 JWTToken 가져오기
> 	@Value("${jwt.secretKey}")
> 	private String secretKey;
> 	// 지정된 URL 패턴이 아니면 토큰검증 수행
> 	private static final List<String> ALLOWED_PATHS = List.of(
> 		"/member/create",
> 		"/member/doLogin",
> 		"/member/refresh-token",
> 		"/product/list"
> 	);
> 	@Override
> 	public Mono<Void> filter(ServerWebExchange exchange, GatewayFilterChain chain) {
> 		// token 검증
> 		System.out.println("token 검증 시작");
> 		// 요청의 authorization 헤더에 포함된 토큰 꺼내기
> 		String bearerToken = exchange.getRequest().getHeaders().getFirst(HttpHeaders.AUTHORIZATION);
> 		// URL 패턴 가져오기 - application.yml에서 spring.cloud.gateway.routes.filters에 의해 가공된 URL 패턴이 path로 설정
> 		String path = exchange.getRequest().getURI().getRawPath();
> 		System.out.println(path);
> 		// 인증이 필요 없는 경로의 요청은 필터를 통과하여 라우팅 즉시 수행
> 		if (ALLOWED_PATHS.contains(path)) {
>           // 라우팅 용도의 GatewayFilter 로 복귀
> 			return chain.filter(exchange);
> 		}
> 		try {
> 			// 토큰이 없거나 토큰이 Bearer 키워드로 시작하지 않는 경우
> 			if (bearerToken == null || !bearerToken.startsWith("Bearer ")) {
> 				throw new IllegalArgumentException("token 관련 예외 발생");
> 			}
> 			String token = bearerToken.substring(7);
> 			// 필터체인을 통해 token 검증 및 claims 추출
> 			Claims claims = Jwts.parserBuilder()
> 				.setSigningKey(secretKey)
> 				.build()
> 				.parseClaimsJws(token)
> 				.getBody();
> 			// 토큰에서 마이크로서비스에 전달할 사용자인증정보 추출
> 			String userId = claims.getSubject();
> 			String role = claims.get("role", String.class);
> 			// 사용자인증정보를 마이크로 서비스로 전달할 요청의 Http 헤더에 추가
> 			// 헤더에 X-User-Id변수로 id값 추가 및 ROLE 추가
> 			// -> X를 붙이는 것은 custom header라는 것을 의미하는 널리 쓰이는 관례
> 			ServerWebExchange modifiedExchange = exchange.mutate()
> 				.request(builder -> builder
> 					.header("X-User-Id", userId)
> 					.header("X-User-Role", "ROLE_" + role) // 역할 추가
> 				)
> 				.build();
> 			// Spring Cloud Gateway는 여러 필터를 GatewayFilterChain이라는 구조로 관리
> 			// 다시 filter chain으로 되돌아 가는 로직.
> 			// 토큰이 제거되고 헤더에 사용자정보가 포함된 HTTP 요청을 각 마이크로서비스로 전달
>           	// 라우팅 용도의 GatewayFilter 로 복귀
> 			return chain.filter(modifiedExchange);
> 		} catch (IllegalArgumentException | MalformedJwtException | ExpiredJwtException | SignatureException |
> 						 UnsupportedJwtException e) {
> 			e.printStackTrace();
> 			exchange.getResponse().setStatusCode(HttpStatus.UNAUTHORIZED);
> 			return exchange.getResponse().setComplete();
> 		}
> 	}
> }
> ```
。`토큰` 검증 후 `마이크로서비스`로 `라우팅`할 `요청`에 `사용자인증정보`를 `토큰`에서 추출 후 `커스텀 헤더`에 포함하여 추가하여 가공
     ▶ `커스텀헤더`는 `X`를 붙이는것이 관례
          <SPAN>
     ex : `X-User-Id : userId`로 재전달할 `요청`에 추가