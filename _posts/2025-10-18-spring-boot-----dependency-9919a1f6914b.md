---
title: Spring Boot - 주로 사용되는 Dependency
date: 2025-10-18 22:17:34 +0900
categories:
- Spring Boot
tags: []
permalink: /posts/spring-boot-----dependency-9919a1f6914b/
math: true
render_with_liquid: false
velog_id: a3e3fdbe-3ce2-469f-9275-919ce56b3890
last_modified_at: 2026-12-01 14:22:02 +0900
---

> [Spring reference document](https://docs.spring.io/spring-framework/reference/index.html)  
> 。처음 사용하는 `라이브러리`가 있을때 참고

> **`Starter` , `라이브러리` 등에 대한 `의존성`을 `build.gradle`에 정의**  
> ▶ 추후 `어플리케이션 빌드` 시 정의된 `의존성`에 대한 `라이브러리`들을 `빌드파일`에 포함
>
> > **`Spring Reactice Web`**  
> > 。`Spring Web`에서 비동기에 특화  
> > ▶ `Webflux` 시 사용
>
> > **`R2DBC`**
>
> > **`MyBatis`**  
> > 。`JPA`와 유사한 역할을 수행하며 `SQL` 기반으로 데이터조회 가능
>
> > **`Flyway Migration`**  
> > 。`DB`의 `쿼리문`에 대해 `Github`처럼 버전관리
>
> > **`JOOQ Access Layer`**  
> > 。`DB Query` 작성 시 `컴파일러`에 의해 도움받을 수 있게 하는것
>
> > **kafka,  rabbitmq**  
> > 。메세지 서비스 시 사용
>
> > **`Spring Data Redis`**
>
> > **`Web Socket`**  
> > 。양방향 통신으로 채팅서비스 구현시 사용
>
> > **`Spring Batch`**  
> > 자동화프로그램 구축 시 사용
>
> > **`Spring Cache`**
>
> > **`Spring Actuator`**
>
> > **Sentry**
>
> > **Spring REST Docs**  
> > 。`API 문서` 작성 시 사용

> **`Testcontainers`**  
> 。`도커 컨테이너` 상에서 `어플리케이션`을 실행하여 테스트