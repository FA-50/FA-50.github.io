---
title: Spring Cloud - Eureka 구축 실습
date: 2025-10-22 12:39:35 +0900
categories:
- Spring Cloud
tags: []
permalink: /posts/spring-cloud-eureka-d9bb6b9c0513/
math: true
render_with_liquid: false
velog_id: d77c52a9-8a64-4d6e-9023-11952e4f1a25
last_modified_at: 2026-10-04 15:05:20 +0900
image:
  path: /assets/images/velog/9958c74df25cb1027b30204785ec2b18f067b884fc07858ae8db41e0de3599bc.png
---

> `의존성 정의`
>
> > `spring-cloud-starter-netflix-eureka-server`
> >
> > ```
> > dependencies {
> >     implementation 'org.springframework.cloud:spring-cloud-starter-netflix-eureka-server'
> > }
> > dependencyManagement {
> >     imports {
> >         mavenBom 'org.springframework.cloud:spring-cloud-dependencies:2024.0.0'
> >     }
> > }
> > ```

> `application.yml 파일` 정의  
> 。`서버포트 : 8761` 설정 ( `Eureka 서버`의 기본 `포트번호` )  
> ▶ 이후 `마이크로서비스` 및 `Api Gateway`쪽에서 `eureka:client:serviceUrl:defaultZone:http://localhost:8761/eureka/`를 통해 참조됨
>
> 。`eureka server`가 자기 자신은 `Eureka Server`에 등록하지 않도록 설정
>
> ```yml
> spring:
>   application:
>     name: eureka-server
> server:
>   port: 8761
> eureka:
>   client:
>     # eureka server가 서버 자신은 eureka로 등록하지 않도록 설정
>     register-with-eureka: false
>     fetch-registry: false
> ```
>
> > **`eureka:client:register-with-eureka`** :  
> > 。`Eureka cluster`에 자신에 해당하는 `마이크로서비스`(= `Eureka Server`)의 등록여부를 설정
>
> > **`eureka:client:fetch-registry`**  
> > 。다른 `Eureka Server`에서 `마이크로 서비스`의 위치정보를 가져올지에 대한 여부를 설정

> **`@SpringBootApplication`가 선언된 `진입점 클래스`에 `@EnalbeEurekaServer` `어노테이션` 선언**
>
> ```java
> @SpringBootApplication
> @EnableEurekaServer
> public class EurekaApplication {
> 	public static void main(String[] args) {
> 		SpringApplication.run(EurekaApplication.class, args);
> 	}
> }
> ```
>
> 。이후 `Eureka Server`를 먼저 구동한 이후 `Api Gateway Server`를 구동
>
> ![](/assets/images/velog/9958c74df25cb1027b30204785ec2b18f067b884fc07858ae8db41e0de3599bc.png)
>
> ▶ `Eureka Server`에 해당 `Api Gateway`가 등록되었음을 확인가능