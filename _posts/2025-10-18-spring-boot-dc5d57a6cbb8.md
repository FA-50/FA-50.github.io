---
title: '진입점 어노테이션 : @SpringBootApplication'
date: 2025-10-18 22:06:33 +0900
categories:
- Spring Boot
tags: []
permalink: /posts/spring-boot-dc5d57a6cbb8/
math: true
render_with_liquid: false
velog_id: 944d119a-0e53-4aa1-a6bc-3e6d38899458
last_modified_at: 2026-11-09 01:00:10 +0900
fa50_velog: true
---
> **`@SpringBootApplication`** : 
。`Spring Boot`로 생성한 `Application`의 `진입점 클래스`에 선언하는 Annotation
▶ 기존 `Spring`에서는 `Application`을 실행하기위해 수많은 설정을 했어야 했으나, `Spring Boot`에서는  해당 `어노테이션`을 통해 `Application`을 손쉽게 실행
<span>
。 실행 시 `Spring Boot`의 `Spring Web Starter`의 `내장 톰캣서버`가 구동되고, `JAR파일`이 `빌드`되어 해당 `톰캣 서버`로 `배포`
    <span>
。`@SpringBootApplication`을 통해 `Spring Boot`의 `Auto-Configuration`이 실행
  <br>
>- **`@SpringBootApplication` 안에 `@ComponentScan`이 포함**
。 `@SpringBootApplication`을 포함하는 `클래스 경로` 기준 동등하거나, 하위 `패키지 범위` 내 모든 `Spring Bean`이 `식별` 및 `전역 Spring Context`에 `등록`됨
    ▶ 모든 `Spring 프로젝트`는 `진입점 클래스`의 동등 또는 `하위클래스`로 지정해야한다.
    <span>
。해당 `Annotation`이 선언된 `Configuration Class`로서 내부에 `@Bean Method`를 선언할 수 있음
>```java
@SpringBootApplication
public class Practice2Application {
    public static void main(String[] args) {
        SpringApplication.run(Practice2Application.class, args);
    }
}
>```
      
  
          
          
          
 