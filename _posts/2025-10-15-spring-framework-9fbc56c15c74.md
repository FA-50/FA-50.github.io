---
title: Spring Framework 개요
date: 2025-10-15 20:55:55 +0900
categories:
- Spring
tags: []
permalink: /posts/spring-framework-9fbc56c15c74/
math: true
render_with_liquid: false
velog_id: e8419943-1aa9-49a7-b333-415576820249
last_modified_at: 2026-11-09 05:47:34 +0900
fa50_velog: true
fa50_links: {"Spring-IoC-Spring-Context": "/posts/spring-ioc-spring-context-bcb7c46c36f3/"}
---
>**`라이브러리`와 `프레임워크`의 차이**
>-  **`라이브러리` ( Library )**
。**`제어권`이 `개발자`에게 있음**
▶ `재료`만 존재하며 `개발자`가 알아서 설계 및 개발해야함.
<span>
。단순 활용 가능한 `도구`의 집합
<span>
。사전에 `개발자`에 의해 미리 작성된 `소스코드`로서 필요 시 다른 `개발자`에 의해 사용될 수 있도록 기능
  <br>
>- **`프레임워크` ( Framework )**
  。**[IoC](https://velog.io/@wjdtn747/Spring-IoC-Spring-Context)의 특징으로 `제어권`이 `프레임워크`에게 있음**
  ex ) `MyBatis` / `Spring` / ... 이 존재
  <span>
。`개발자`가 `SW`를 개발 시 `개발`의 베이스가 되는 `틀`을 제공하는 역할을 수행
  ▶ `개발` 시 `프레임워크`가 제공하는 `틀`을 재사용하면서 개발생산성 증진 및 일정 수준의 `퀄리티`를 보장
  
  



  
  
> **`Spring` 사용 전 기존 `EJB`의 문제점**
  。이전까지는 `Java`를 통해 `JVM`을 활용하여 `객체`를 생성 시 `결합` 및 `관리`하는 코드를 `개발자`가 직접 작성
  <span>
。`EJB 환경`에서는 다음 코드와 같이 개발됨
>```java
MemberDB memberDB = new MemberDB();
MemberService memberService = new MemberService(memberDB);
memberService.join(1L, "정수");
>```
。개발자가 `객체`를 직접 생성 및 간 `강한결합`이 발생하여 `SOLID - DIP 원칙`을 위배하는 문제가 존재.
    <span>
▶ `Spring`의 `IoC`는 `객체`를 `Spring Context`에 의해 자동으로 관리되도록 설정 및 `의존성주입`을 통한 `객체` 간 `Loose Coupling`을 제공하므로 객체간 `결합도`를 줄이고 유연한 구조 제공
>> **`EJB`( Jarkata Enterprise Beans )**
  。`서버측 어플리케이션`의 `생산성` 향상과 `이동성`을 실현하기 위해 제작한 규격.
▶ 기업환경의 시스템을 구현하기 위한 `Server측`의 `Component 모델`


>**Spring Framework**
-
。`Spring`을 이용하여 `Application`을 개발 시 기반이 되는 `Framework`
  ▶ 다양한 **`Spring Module`** 로 구성. ( ex : `MVC` , `Core` , `WebFlux` ..etc)
        <span>
。**`IoC` / `AOP` / `PSA`**의 3가지 핵심기능을 제공
          <span>
 。`Spring`은 모든 `POJO`를 지원
   ▶ 모든 `POJO`를 `Spring Bean`으로 생성가능
  <br>
>- **`Spring Framework` 특징**
  。`프레임워크`이므로 일정 수준의 개발 퀄리티를 보장
    <span>
。`프레임워크`가 제공하는 보증된 `틀`을 재사용하여 개발 생산성을 증진
      ▶ 제공된 `틀`에서 `비즈니스 로직`을 작성하여 `서비스`를 생성  
      <span>
 。기존 `자바 프로젝트`보다 `프로젝트` 설정을 간소화하였으나 여전히 복잡하고 `xml` 기반의 설정만 가능하며 자동화된 `설정`( `Auto Configuration` 등 )이 지원되지않음
    ▶ `Spring Boot` 를 통해 이러한 단점을 보완

    
    
> **`Spring Framework`가 여러 `모듈`로 분할된 이유?**
▶  **`Architectural Flexibility`**
     <span>
 。`요구사항`에 따라 필요한 `모듈`을 유연하게 선택하여 사용
  ▶  `Application` 구축 시 **`Spring Framework`의 모든 `Module` 중 구현에 필요한 `Module`만 선택적으로 사용하도록 `Module`이 `분할`**
       <span>
ex) `DB`와 통신하는 `Spring Application`을 구축 시 `Spring Module` 중 `Spring MVC` , `Core` , `JDBC` , `JPA`에 해당하는 `모듈`만 선택하여 사용하고 나머지 `모듈`은 사용 x
    
    
    
    
    
    
> **`Spring Module`** 
    <br>
  >**`Spring Module` 종류**
![](../images/1a1ec3ce3b6a2c1f2f7a394609f73d54037de46dad4edd1bd7744ce756e0e9ca.png)
>- **`Spring Web`** 
。일반적인 `Web application` 개발에 필요한 기본기능을 제공하는 모듈
         `REST API`의 `빌드과정`을 간소화.
         <span>
。`@Controller` , `@RestController` , `@RequestMapping("/courses")`의 어노테이션을 지원          
           <span>
。내부에 `내장 WAS 서버`를 포함  
    <br>
>- **`Web Reactive`**
   。**`Spring WebFlux`**
<br>
>- **`Data Access` / `Integration`** : 
    。**`Spring JDBC` , `Spring JPA`** 
    <br>
>- **`Integration`** : 
    。**Spring JMS** ( 다른 app`과 통합 시 사용하는 기능 )
    <br>
>- **`Unit Test`** : 
    。**`Spring MVC Test`**

      
      
      

        
        