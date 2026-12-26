---
title: MyBatis - Spring 설정
date: 2026-05-14 08:49:16 +0900
categories:
- MyBatis / JPA
tags: []
permalink: /posts/mybatis-spring-788db17bfe5e/
math: true
render_with_liquid: false
velog_id: 9b83b94f-1edf-4292-8fac-17743e5eb60b
last_modified_at: 2026-11-05 11:50:38 +0900
---

> **`Spring Boot MyBatis`**  
> 。`MyBatis`와 `JPA`를 혼용해서 사용  
> `MyBatis Spring Boot Starter » 4.0.1`
>
> ```yml
> implementation 'org.mybatis.spring.boot:mybatis-spring-boot-starter:3.0.5'
> ```
>
> ▶  `MyBatis`는 `N+1`이 발생 X는 장점이 존재.
>
> ```yml
> mybatis:
> #  addMapper 과 같은 역할을 수행하여 도메인 정보를 등록
>   type-aliases-package:
>   configuration:
>     map-underscore-to-camel-case: true
>   mapper-locations: classpath:mappers/*.xml
> ```