---
title: Spring Boot - CommandLineRunner
date: 2025-10-18 22:15:38 +0900
categories:
- Spring Boot
tags: []
permalink: /posts/spring-boot-commandlinerunner-f7b1c5f5080e/
math: true
render_with_liquid: false
velog_id: 56572b95-a272-46b6-8e95-9b769ce4773e
last_modified_at: 2026-12-02 20:08:49 +0900
---

> **`CommandLineRunner`** :  
> 。`@SpringBootApplication`을 통한 **`Spring Application`의 구동 직후 실행해야하는 `Spring Bean`을 설정**하기위해 사용하는 Interface  
> ▶ 주로 Application 실행 즉시  **초기화** 하는 코드의 실행용도로 사용
>
> > **`run()`**  
> > 。`CommandLineRunner`는 `구현메소드`로 **`run() Method`**를 제공  
> > ▶ 해당 `메소드` 내부에 `Application` 구동 시 실행해야하는 `코드`를 정의
> >
> > 。`String` type의 가변 매개변수를 받는다.
> >
> > ```java
> > import org.springframework.beans.factory.annotation.Autowired;
> > import org.springframework.boot.CommandLineRunner;
> > import org.springframework.stereotype.Component;
> > @Component
> > public class CourseJdbcCommandRunner implements CommandLineRunner {
> >     @Autowired
> >     private CourseJdbcRepository cjcr;
> >     @Override
> >     public void run(String... args) throws Exception {
> >         cjcr.insert();
> >     }
> > }
> > ```
> >
> > ▶ `Spirng Application`의 구동 즉시 해당 `CourseJdbcCommandRunner`이 `Spring Bean`으로 등록되면서 `run()`을 통해 `cjcr.insert()`가 수행