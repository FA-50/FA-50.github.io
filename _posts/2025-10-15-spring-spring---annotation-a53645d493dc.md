---
title: DI 관련 - @Autowired, @Primary, @Qualifier
date: 2025-10-15 23:54:02 +0900
categories:
- Spring
tags: []
permalink: /posts/spring-spring---annotation-a53645d493dc/
math: true
render_with_liquid: false
velog_id: 49d3063d-5e12-4705-a0f3-5273b1ca017e
last_modified_at: 2026-11-09 05:39:58 +0900
---

> **`Dependency Injection` 관련 `어노테이션`**  
> 。`@Autowired`, `@Primary`, `@Qualifier`
>
> > **`@Autowired`** :  
> > 。 `의존성 주입`을 수행하는 `어노테이션`  
> > ▶ `Spring Context`에서 해당 `의존객체`의 `Class Type`에 해당하는 `Spring Bean`을 자동으로 선언된 `Field, Setter`의 `주입 방식`에 따라 `의존성 주입`을 수행
> >
> > 。`클래스` 내 `생성자`가 단 하나만 존재해야 `@Autowired`를 생략가능  
> > ▶ `클래스` 내 `생성자`가 많은 경우 `@Autowired`를 명시적으로 선언
> >
> > ```java
> > @Autowired
> > Dependency1 dependency1;
> > ```

> > **`@Primary`** :  
> > 。`Spring Bean`으로 등록되고 동일한 `Class` or `Interface`를 상속받은 `클래스` 중 우선적으로 `의존성 주입`을 수행할 `클래스`에 선언하여 우선권을 부여하는 `어노테이션`  
> > ▶ `Candidate Bean` 중 해당 `Class`의 `Spring Bean`을 우선적으로 `의존성 주입`
>
> > **`@Qualifier("스프링빈Class명")`** :  
> > 。 `Spring Bean` 주입 시 주입할 `Spring Bean Class명`을 선언하여 해당 명칭의 `Spring Bean`을 `주입`하도록하는 `어노테이션`  
> > ▶ `@Qualifier`은 `@Primary`보다 더 높은 우선순위를 지님.
> >
> > 。`의존객체`에 `DI`가 수행되는 `생성자 매개변수`에 `@Qualifier("스프링빈Class명")`을 선언  
> > ▶ **`@Qualifier`를 통해 해당 명칭의 `Class Type`의 `Spring Bean`이 자동으로 `주입`**  
> > ▶ `Spring Bean`을 정의하는 `Class`에도 추가적으로 정의 시 `클래스명`이 아닌 `사용자 정의 명칭`으로도 설정이 가능
> >
> > ```java
> > @Component
> > @Primary
> > class MarioGame implements GamingConsole{
> >     public String up(){
> >         return "Mario goes upside";
> >     }
> > }
> > @Component
> > @Qualifier("wjdtn")
> > class SuperContraGame implements GamingConsole{
> >     public String up(){
> >         return "Character goes upside";
> >     }
> > }
> > @Component
> > class Runner {
> >     private final GamingConsole gc1;
> >     private final GamingConsole gc2;
> >     public Runner(GamingConsole gc1 , @Qualifier("wjdtn") GamingConsole gc2){
> >         this.gc1 = gc1;
> >         this.gc2 = gc2;
> >     }
> >     public void run(){
> >         System.out.println(gc1.up()); // Mario goes upside
> >         System.out.println(gc2.up()); // Character goes upside
> >     }
> > }
> > ```