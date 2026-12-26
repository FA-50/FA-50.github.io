---
title: Spring Cloud - 마이크로서비스 구축 실습
date: 2025-10-22 12:46:02 +0900
categories:
- Spring Cloud
tags: []
permalink: /posts/spring-cloud-11f67a51f2cd/
math: true
render_with_liquid: false
velog_id: 225de800-1aec-4abb-9054-7208aaf5d98b
last_modified_at: 2026-11-28 07:38:42 +0900
image:
  path: /assets/images/velog/47134286ab46d0845dc2687fcce0ab2bcfe724f2a2a3a194b2570da3b3e213c8.png
---

> **`마이크로서비스` : `Member-service`**
>
> > `의존성 정의`

> `spring-cloud-starter-netflix-eureka-client`
>
> ```yml
> dependencies {
>     implementation 'org.springframework.boot:spring-boot-starter-data-jpa'
>     implementation 'org.springframework.boot:spring-boot-starter-data-redis'
>     implementation 'org.springframework.boot:spring-boot-starter-validation'
>     implementation 'org.springframework.boot:spring-boot-starter-web'
>     implementation 'org.springframework.cloud:spring-cloud-starter-netflix-eureka-client'
>     compileOnly 'org.projectlombok:lombok'
>     runtimeOnly 'com.mysql:mysql-connector-j'
>     annotationProcessor 'org.projectlombok:lombok'
>     testImplementation 'org.springframework.boot:spring-boot-starter-test'
>     testImplementation 'org.springframework.security:spring-security-test'
>     testRuntimeOnly 'org.junit.platform:junit-platform-launcher'
> //	jwt토큰 관련 라이브러리 추가
>     implementation 'io.jsonwebtoken:jjwt-api:0.11.5'
>     runtimeOnly 'io.jsonwebtoken:jjwt-impl:0.11.5'
>     runtimeOnly 'io.jsonwebtoken:jjwt-jackson:0.11.5'  // JSON 처리에 필요
> }
> dependencyManagement {
>     imports {
>         mavenBom 'org.springframework.cloud:spring-cloud-dependencies:2024.0.0'
>     }
> }
> ```
>
> ▶ `jwt token`을 관리하므로 `JWT` 관련 의존성도 정의
>
> > `application.yml 파일` 정의  
> > 。`Eureka 서버`에 등록할 `마이크로서비스명칭`과 `Eureka 서버`의 `위치정보`를 지정해야함
> >
> > 。`redis`와 `mysql`이 지정됨
> >
> > ```yml
> > eureka:
> >   client:
> >     serviceUrl:
> >       defaultZone: http://localhost:8761/eureka/ # Eureka Server 위치정보 설정
> > spring:
> >   application:
> >     name: member-service # Eureka Server에 등록될 서비스명 지정
> >   data:
> >     redis:
> >       host: localhost
> >       port: 6379
> >   datasource:
> >     driver-class-name: com.mysql.cj.jdbc.Driver
> >     url: jdbc:mysql://localhost:3306/ordermsa?useSSL=false&allowPublicKeyRetrieval=true
> >     username: root
> >     password: 1234
> >   jpa:
> >     database: mysql
> >     #    InnoDB??
> >     database-platform: org.hibernate.dialect.MySQL8Dialect
> >     generate-ddl: true
> >     hibernate:
> >       ddl-auto: create
> >     show_sql: true
> > server:
> >   port: 0
> > jwt:
> >   expiration: 1000
> >   #  인코딩된 문자 32자 이상 필요.(특수문자안됨)
> >   #  beyondaccesstokensecretkeybeyondaccesstokensecretkeybeyondaccesstokensecretkey
> >   secretKey: YmV5b25kYWNjZXNzdG9rZW5zZWNyZXRrZXliZXlvbmRhY2Nlc3N0b2tlbnNlY3JldGtleWJleW9uZGFjY2Vzc3Rva2Vuc2VjcmV0a2V5
> >   expirationRt: 288000
> >   #  beyondrefreshtokensecretkeybeyondrefreshtokensecretkeybeyondrefreshtokensecretkey
> >   secretKeyRt: YmV5b25kcmVmcmVzaHRva2Vuc2VjcmV0a2V5YmV5b25kcmVmcmVzaHRva2Vuc2VjcmV0a2V5YmV5b25kcmVmcmVzaHRva2Vuc2VjcmV0a2V5
> > ```
> >
> > 。`서버`의 `포트번호` 중복을 방지하기 위해 `server:port:0`으로 지정하여 `Spring`에 의해 임의로 설정되도록 설정  
> > ▶ `마이크로서비스`의 `서버포트`가 임의로 지정되더라도 `Eureka Server`에 해당 `서버포트`가 자동으로 등록되므로 `개발자`가 관리할 필요는 없다.
>
> > `자바 클래스`에서는 `security`와 관련된 부분을 전부 삭제  
> > 。이미 `ApiGateway`에서 `앞단`에서 유입되는 `요청`들의 `인증정보`를 모두 처리하므로
> >
> > 。`파일`의 전처리가 모두 끝난 후 `마이크로서비스` 구동 시 다음처럼 `Eureka Server`에 등록되었음을 `Console`에 지시
> >
> > ![](/assets/images/velog/47134286ab46d0845dc2687fcce0ab2bcfe724f2a2a3a194b2570da3b3e213c8.png)
> >
> > ![](/assets/images/velog/3c7e33e29c2631f487c1442d1ca86e2abeb21cc31d38e68ea2de3541d2ec07b7.png)
> >
> > 。 이후 `Postman`으로 `http://localhost:8080/member-service/member/doLogin`으로 `Post`로 전송 시 `마이크로서비스`에서 `Token`을 생성하여 반환  
> > ▶ `URL`을 `API-Gateway`에서 `/member-service/**`의 `url 패턴`을 파악 후 `Eureka 서버`를 통해 전송할 `마이크로 서비스` 파악  
> > ▶ `CORS`의 `필터`를 통해 `접두사`를 제거하여 `/member/doLogin`를 `member-service` `마이크로 서비스`로 전달