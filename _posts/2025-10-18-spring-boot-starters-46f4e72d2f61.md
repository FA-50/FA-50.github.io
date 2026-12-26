---
title: Spring Boot - Starters , build.gradle
date: 2025-10-18 19:40:59 +0900
categories:
- Spring Boot
tags: []
permalink: /posts/spring-boot-starters-46f4e72d2f61/
math: true
render_with_liquid: false
velog_id: 5e0bd79c-1b03-4a4b-8dc4-9a215e032b2b
last_modified_at: 2026-12-17 17:30:31 +0900
---

> **`Spring Boot Starters`**  
> 。`프로젝트`에 필요한 여러 `라이브러리·프레임워크`를 하나의 그룹(`Starter`)으로 묶어서 `의존성 선언`을 `단순화`해 주는 `Spring Boot`의 편의 기능  
> ▶  `빌드` 시 `Starter` 관련 `라이브러리`들을 일괄적으로 내려받아 `프로젝트`에 포함
>
> 。`bulid.gradle`의 `dependencies {}`에 `Starter`에 대한 `의존성`을 정의하여 `Applitcation`을 Build 시 필요한 `Starter`를 불러올 수 있음  
> ▶ `ctrl + click`으로 해당 starter의 내부 dependency 구현을 확인 가능.

> **`build.gradle`**  
> 。`gradle`을 사용하는 `Java 프로젝트`의 `빌드 스크립트 파일`

> **구성요소**
>
> > **`프로젝트`의 `메타데이터`**  
> > 。 `그룹`, `버전`
> >
> > ```
> > group = 'com.KTCloud'
> > version = '0.0.1-SNAPSHOT'
> > description = 'Excercise'
> > ```

> > **`plugins` : 플러그인**  
> > 。`빌드`에 필요한 `플러그인`을 정의
> >
> > ```gradle
> > plugins {
> >     id 'java'
> >     id 'org.springframework.boot' version '3.5.6'
> >     id 'io.spring.dependency-management' version '1.1.7'
> > }
> > ```

> > **`repositories` : 원격저장소**  
> > 。`의존성 라이브러리`를 가져올 `원격저장소` 지정 ( `Maven Central` 등 )
> >
> > ```
> > repositories {
> >     mavenCentral()
> > }
> > ```

> > **`dependencies` : 외부 라이브러리 의존성**  
> > 。`프로젝트`에서 사용할 `스타터`, `라이브러리`에 대한 `의존성`을 정의
> >
> > 。  [MVNRepository](https://mvnrepository.com/)  
> > ▶ 필요한 `Starter` 또는 `라이브러리`에 대한 `의존성` 정보를 가져올 수 있음
> >
> > 。`dependency` 정의 시 `버전`을 제외하고 정의하는 경우 `plugins`에 정의된 `버전`을 기반으로 통일하여 `버저닝`  
> > ex ) `id 'io.spring.dependency-management' version '1.1.7'`
>
> > **`의존성 라이브러리` 선언 키워드**
> >
> > ```
> > dependencies {
> >     implementation 'org.springframework.boot:spring-boot-starter-web'
> >     compileOnly 'org.projectlombok:lombok'
> >     annotationProcessor 'org.projectlombok:lombok'
> >     testImplementation 'org.springframework.boot:spring-boot-starter-test'
> >     testRuntimeOnly 'org.junit.platform:junit-platform-launcher'
> > }
> > ```
> >
> > > **`implementation`**  
> > > 。`src/main/java`의 `소스코드`에 `의존성 라이브러리`가 `컴파일`에서 활용 및 `런타임`에도 활용하여 `빌드파일` ( `JAR` )에도 포함
> >
> > > **`compileOnly`** : `컴파일`만 수행  
> > > 。`의존성 라이브러리`가 `컴파일`에서만 활용하고 `런타임`에는 포함 X  
> > > ▶ `빌드파일`에는 미포함
> >
> > > **`runtimeOnly`** : `런타임`만 수행  
> > > 。`의존성 라이브러리`가 `컴파일`시에는 사용되지않고, `런타임`에서만 사용  
> > > ▶ `빌드파일`에 `패키징`되어 포함
> >
> > > **`testImplementation`**  
> > > 。`src/test/java`의 `테스트코드`에서 `의존성 라이브러리`를 `컴파일` 및 `런타임` 시 활용  
> > > ▶ `JUnit`, `Mockito` 등의 `테스트` 전용 `라이브러리`에서 활용
> > >
> > > 。 해당 `의존성 라이브러리`는 `메인 소스코드`의 `런타임`, `컴파일`에서 영향을 주지않음
>
> > **`dependencyManagement` : 의존성 버전관리**  
> > 。`라이브러리 의존성`의 `버전`을 통일해서 관리
> >
> > ```
> > dependencyManagement {
> >     imports {
> >         mavenBom 'org.springframework.cloud:spring-cloud-dependencies:2024.0.0'
> >     }
> > }
> > ```
> >
> > ▶ `Spring Cloud`의 `의존성`의 `버전`을 `2024.0.0`으로 통일해서 관리
>
> > **`task`**  
> > 。기본 제공 `task` ( `compileJava`, `test`, `bootRun` 등 )의 동작을 `재정의`하거나 새 `테스크`를 정의
> >
> > ```
> > tasks.named('test') {
> >     useJUnitPlatform()
> > }
> > ```

> **`Spring Boot Starter`**  
> 。한 `책임`을 위한 여러 `라이브러리`들의 `의존성`들을 하나의 단위로 통합하여 묶어놓은 `Artifact`  
> ▶ `프로젝트 빌드` 시 `Starter` 관련 `라이브러리`들을 일괄적으로 내려받아 `프로젝트`에 자동으로 포함
>
> ex ) `spring-boot-starter-web`에 대한 `의존성`을 추가 시  
> ▶ `Spring`, `Spring MVC`, `Jackson`, `Tomcat` 등의 **`Transitive Dependency`**들이 일괄적으로 포함









 Starter 종류
-

> **`Spring Boot` 스타터 관련**  
> `id 'io.spring.dependency-management' version '1.1.7`를 `plugin`에 정의하는 경우 `Spring Boot Starter`의 `의존성`이 자동으로 관리

> **`Spring Web` :  `spring-boot-starter-web`** :  
> 。`Web Application 개발`에 필요한 `실행환경`을 제공하는 `Starter`  
> ▶ `Spring MVC 구조`를 기반으로한 `RESTful Application`의 `빌드` 용도로 사용
>
> 。`REST API`를 구축하기위해 필요한 `Starter`
>
> 。`Spring MVC`, `Jackson`, `Tomcat`에 대한 `Transitive Dependency`들을 포함  
> ▶ 기본 `내장서버`로 `Apache Tomcat` 사용  
> ▶ `Error Page` / `Dispatcher Servlet` / `Spring Bean -> JSON Conversion` / `Tomcat Server`등이 자동으로 `Auto Configuration`
>
> ```groovy
> implementation "org.springframework.boot:spring-boot-starter-web"
> ```
>
> > `Spring Web MVC` :  
> > 。`Spring Web Starter`에 포함되어 `Servlet API`를 기반으로 `클라이언트`의 `요청`을 처리하는 `모듈`  
> > ▶  `Spring MVC 디자인 패턴`을 사용하기위한 여러 `구현체`들을 포함

> **`spring-boot-starter-validation`**  
> 。`@Valid` 등 `Validation`에 필요한 기능 사용 시 정의하는 starter

> **`spring-boot-starter-test`**  
> 。`Unit Test`를 실행 시 정의하는 starter

> **`spring-boot-starter-hateoas`**  :  
> 。`REST API` 정의 시 필요한 `HATEOAS` 사용 시 정의하는 `starter`

> **`spring-boot-starter-data-jpa`** :  
> 。`JPA`를 활용한 `DB Access` 시 정의하는 `Starter`

> **`spring-boot-starter-jdbc`** :  
> 。`JDBC`를 이용한 `DB Access` 시 정의하는 `Starter`

> **`spring-boot-starter-security`** :  
> 。`Web Application` 또는 `REST API`의 `보안설정` 시 정의하는 `Starter`

> **`spring-boot-starter-actuator`** :  
> 。`Endpoint`를 통해 `Production 단계`의 `Application`을 `모니터링`하고 `관리` 시 정의하는 `Starter`

> **`spring-boot-starter-validation`**  
> 。`Client`로부터 `POST Request`로 전송된 `<form>` 객체 또는 `DTO`의 데이터에 대한 `유효성 검증`을 수행.

> **`spring-boot-devtools`**  
> 。`Spring Boot`의 `DevTools 모듈`의 기능 제공  
> ▶  반영 시 `java파일`에서 코드 수정 시 자동으로 `서버 재실행`

> **`Spring Cloud` 관련 `스타터`**  
> 。`의존성` 전체에 대한 `버전`을 명시하기위해 따로 `dependencyManagement`를 설정
>
> ```
> dependencyManagement {
>     imports {
>         mavenBom 'org.springframework.cloud:spring-cloud-dependencies:2024.0.0'
>     }
> }
> ```
>
> ▶ `spring cloud`의 `의존성 버전`을 `2024.0.0`으로 설정
>
> > **`spring-cloud-starter-gateway`**
> >
> > ```
> >   implementation 'org.springframework.cloud:spring-cloud-starter-gateway'
> > ```
> >
> > 。`API Gateway 서버` 역할의 `스프링 프로젝트`에 `의존성` 정의
>
> > **`spring-cloud-starter-netflix-eureka-server`**
> >
> > ```
> > implementation 'org.springframework.cloud:spring-cloud-starter-netflix-eureka-server'
> > ```
> >
> > 。`Eureka 서버` 역할의 `스프링 프로젝트`에 `의존성` 정의
>
> > **`spring-cloud-starter-netflix-eureka-client`**
> >
> > ```
> > implementation 'org.springframework.cloud:spring-cloud-starter-netflix-eureka-client'
> > ```
> >
> > 。`Eureka 서버`에 `마이크로서비스`의 `위치정보`를 요구할 `스프링 프로젝트`( ex. `API Gateway`, `마이크로서비스모듈`, ... )에 `의존성` 정의