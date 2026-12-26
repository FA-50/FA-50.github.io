---
title: 'Spring Boot - 설정파일 : application.yml / .env 파일'
date: 2025-10-21 16:31:20 +0900
categories:
- Spring Boot
tags: []
permalink: /posts/spring-boot-application-yml-567b91d94387/
math: true
render_with_liquid: false
velog_id: 0c8d8eb2-9324-47ff-89d2-645c061ebbac
last_modified_at: 2026-11-09 01:49:40 +0900
---

> **`application.yml`**  
> 。`Application`의 `log level`, `DB Connection` , `profile` , `actuator` 등 의 많은 세부설정을 정의하는 `configuration file`  
> ▶ `Spring Boot`의 기능
>
> 。`Spring Boot`는 `application.yml` 내 `설정값`을 기반으로 `객체`로 생성하여 `Spring Bean`으로 등록
>
> 。`Spring Bean`에 대한 설정을 수행할 수 있음.
>
> 。외부에서 `어노테이션` 등으로 인해 값의 참조가 가능하므로 민감한 정보는 `application.yml`에 작성하지 않으며, 동시에 `.gitignore`에서 `업로드 제외`되도록 설정  
> ▶ `property placeholder`를 통해 `${환경변수명}`으로 설정하여 `환경변수`로 입력되도록 설정
>
> > **`Auto Configuration`을 통해 `yml파일` 내 코드를 기반으로 `Spring Bean`이 생성 및 등록**
> >
> > ```yml
> > datasource:
> >     url: jdbc:h2:mem:test-db;MODE=MYSQL;
> >     username: sa
> >     password:
> >     driver-class-name: org.h2.Driver
> > ```
> >
> > ▶ `Spring Boot`의 `application.yml`에서 `spring.datasource`의 설정을 수행하는 경우, 해당 설정값을 기반으로 `DataSource 객체`가 생성되어 `Spring Bean`으로 등록
>
> > **`Spring`이 `configuration file`을 읽는 순서**  
> > `bootstrap.yml -> application.yml -> application-프로필.yml`  
> > ▶ `application-프로필.yml`의 설정이 `application.yml`의 설정을 덮어쓰기
> >
> > 。`bootstrap.yml`은 `MSA`에서 `config server` 연동 시 사용
> >
> > 。`Spring Boot` 는 활성화된 `Profile`(`application-{profile}.yml`)을 다음 위치에서 찾음  
> > ▶ `src/main/resources`, `src/test/resources`
>
> > **`@Value` / `@ConfigurationProperties`를 통해 `application.yml`의 설정값을 읽어올 수 있다.**

> **`property placeholder` : `${상위경로.프로퍼티명}`**  
> 。`Spring`에 설정된 `환경변수`의 값을 가져와서 치환하는 기능을 수행
>
> 。`${}`를 통해 중요한 정보를 숨기는 역할을 수행.  
> ▶ `외부 API Key` 등의 중요한 값은 `${}` 또는 `Github Secret`을 통해 관리
>
> ```yml
> kt:
>   cloud: 11
> name: ${kt.cloud:12} # 11로 설정 및 kt.cloud가 없으면 12
> ```
>
> > **`${프로퍼티명}`** : `프로퍼티`가 없는경우 에러
>
> > **`${프로퍼티명:대체값}`** : `프로퍼티`가 없는경우 `대체값`으로 설정
>
> > **`.env 파일` 또는 `Edit Configuration - Environment Variable`에서 해당 `프로퍼티`에 대한 값을 설정 할 수 있다.**  
> > ex ) `${PASSWORD}`인 경우 `PASSWORD:1234` 설정

> **`.env 파일`**  
> 。`application.yml`의 `${환경변수명}`에 대응하는 `환경변수`를 정의하는 `파일`
>
> 。`key=value`를 통해 `환경변수`를 설정
>
> ![](/assets/images/velog/a4c4af7925c9cfe1d8d14d434cbe8375d91a9ef857d8726eab1630fbbffb5a9f.png)
>
> ▶ `프로젝트 루트 디렉토리`에 설정
>
> > **`환경변수 파일명`은 `.env`로 시작해야한다.**  
> > ex ) `.env.production`  
> > ▶ 보통 `.env.환경명`으로 설정
>
> > **`application.yml`에 `.env 파일` 적용**  
> > 。`spring: config: import:`에서 `optional.file.env.환경명[.properties]` 설정 시 `Spring App` 구동 시 자동으로 해당 `env 파일`의 `환경변수`가 적용됨
> >
> > 。`application.yml`
> >
> > ```yaml
> > spring:
> >   config:
> >   	# Application 구동 시 .env.production 파일이 자동으로 적용
> >     import: optional:file:.env.production[.properties]
> > custom:
> >   jwt:
> >     secrets:
> >       app-key: ${base64UuidKey}
> >       vanilla-key: ${vanillaKey}
> >   validations:
> >     access: ${accessTokenTime}
> >     refresh: ${refreshTokenTime}
> > ```
> >
> > ▶ `Application 구동` 시 `.env.production 파일`이 자동으로 적용
> >
> > 。`.env.환경명 파일`
> >
> > ```
> > base64UuidKey=MDE5ZTZlNjktOWFhMC03NjBiLWI5NWQtZGYwNDRhZGQxODA3LTAxOWU2ZWFkLWRhNjMtN2U4NC05NWM5LTA4ODQ2Y2MzMDQzOQ==
> > vanilaKey=019e6e69-9aa0-760b-b95d-df044add1807-019e6ead-da63-7e84-95c9-08846cc30439
> > accessTokenTime=900000
> > refreshTokenTime=604800000
> > ```

> **`classpath:/자원명`**  
> 。해당 이름의 `자원`을 `프로젝트`의 `Class경로` 상에서 찾도록 하는 `키워드`
>
> ```yml
>   thymeleaf:
>     prefix: classpath:/templates-${active.profiles}/
> ```
>
> 。`active.profiles=dev`로 설정된 경우  
> ▶ `prefix`는 `프로젝트 내 실제경로/template-dev/`로 설정

> **`서버 포트 번호` 설정**  
> 。`server:port:0`으로 설정 시 `Spring`이 임의로 `포트번호`를 할당  
> ▶ `포트번호`의 중복을 방지가능.
>
> ```yml
> server:
>   port: 0
> ```

> **`spring:config:import`**  
> 。추가적인 `환경`이 정의된 `yml 파일`을 `어플리케이션`의 `런타임`에서 읽어와서 현재 `환경`에 `병합`하는 역할을 수행
>
> 。지정한 순서대로 로딩 및 뒷순서에 있는 `파일`이 우선순위가 더 높으므로 동일 `프로퍼티`에 대해 `덮어쓰기`가 수행
>
> ```yml
> spring:
>   config:
>     import:
>       - classpath:common.yml
>       - optional:classpath:special.yml
>       - file:/etc/app/external.yml
> ```