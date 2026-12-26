---
title: Spring 어플리케이션 빌드 시 초기화 데이터 구축용 SQL 실행
date: 2025-12-26 12:51:59 +0900
categories:
- Spring Boot
tags: []
permalink: /posts/spring-------------sql-0f8deaa7610f/
math: true
render_with_liquid: false
velog_id: 80a920d7-f06a-4ac1-a7ca-6f395ed41713
last_modified_at: 2026-11-09 01:47:59 +0900
---

> **`application.yml` 설정**
>
> ```yml
> spring:
>   sql:
>     init:
>       mode: always
>   jpa:
>     defer-datasource-initialization: true
> ```
>
> 。`spring:sql:init:mode: always` : `스프링 어플리케이션` 구동 시 `/src/main/resources`에 정의된 `schema.sql`과 `data.sql`이 자동으로 실행하도록 설정
>
> 。`spring: jpa: defer-datasource-initialization: true` :  
> `hibernate`에 의해 `Entity`로 정의된 `테이블`들을 초기화한 후 `schema.sql`, `data.sql`를 실행하도록 설정

> **`/src/main/resources`에서 `sql파일` 작성**  
> 。실행 순서 : `schema.sql` -> `data.sql`
>
> > **`schema.sql`** :  
> > Application 초기화 시 초기 정의될 DB Schema를 정의하는 파일.  
> > `Schema` : DB 구조로서 `Table, View, Index`등의 객체를 정의.
>
> > **`data.sql`** :  
> > Application 초기화 시 정의된 DB Table에 삽입할 초기 데이터를 정의하는 파일
> >
> > ```sql
> >      # schema.sql
> > drop table if exists member;
> > create table MEMBER(
> >    loginId varchar(255) not null primary key ,
> >    password varchar(255) not null ,
> >    name varchar(255) not null ,
> >    birthday date not null
> > );
> > ```
> >
> > ```sql
> > insert into MEMBER(loginId, password, name, birthday) values ('1','wjd1','일정수',CURRENT_DATE),
> > ('2','wjd2','이정수', CURRENT_DATE),
> > ('3','wjd3','삼정수', CURRENT_DATE);
> > ```