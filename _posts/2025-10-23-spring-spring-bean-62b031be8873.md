---
title: 'Spring Bean 등록 - @Component , @Bean , @ComponentScan , @Controller , @RestController,
  @Service , @Repository , @Cofiguration '
date: 2025-10-23 14:40:53 +0900
categories:
- Spring
tags: []
permalink: /posts/spring-spring-bean-62b031be8873/
math: true
render_with_liquid: false
velog_id: ffdc79e3-8a5b-4391-81f7-86bd08460bb3
last_modified_at: 2026-11-17 16:49:37 +0900
fa50_velog: true
---
> **`Spring Bean`으로 등록하는 `어노테이션`**
。`@Component` , `@Bean`
<br>
>- **`@Component 클래스` 자동 식별 및 `Spring Context` 등록**
。`@ComponentScan`
<br>
>- **`@Component`이 내부에 선언되어 구체화된 목적을 더해 `Spring Bean`으로 등록하는 `어노테이션`**
。`어노테이션` 내부에 `@Component`를 포함하여 자동으로 `@ComponentScan`에 의해 `Spring Bean`으로서 등록
<span>
。**`@Controller`, `@Service`, `@Repository`, `@Cofiguration`**



        
        
> **`@Component`** : 
。개발자가 직접 작성한 `클래스`를 `Spring Bean`으로 등록 시 선언하는 `어노테이션`
▶ **`Spring Stereotype Annotation`** : 
선언 시 `@SpringBootApplication` 등으로부터 `@ComponentScan`에 의해 자동으로 식별되어 `Spring Context`로 등록
<span>
。 모든 `클래스`에 선언이 가능
 ▶ `@Bean`은 `메소드레벨` , `@Componen`는 `클래스레벨`에서 선언
  <span>
  。`@Controller` , `@Service` , `@Repository`, `@Configuration`의 `어노테이션`은 **내부에 `@Component`가 포함되어 선언 시 `@Component`에 의해 `Spring Bean`으로 등록**
    ▶ `@Component`에서 따로 기능별로 역할구분하여 `Spring`에게 해당 `어노테이션`이 선언된 `클래스`의 목적을 암시적으로 명시하는 목적으로 `구체화`
    <br>
>- **`Component Scan` 수행 시 `Spring Context`에 등록되는 `어노테이션` 순서**
    。**`@Configuration -> @Controller -> @Service -> @Repository -> @Component` **순으로 선언된 `클래스`가 `Spring Bean`으로서 등록
    ▶ `단방향 의존성`에 따라 `고수준 클래스`로서 `Service 클래스 객체`를 포함하는 `Controller 클래스`가 `Service 클래스`보다 먼저 `Spring Bean`으로 등록되어야한다.
    <br>
 >- **`어노테이션`을 선언하여 `Spring Bean` 등록 시 `싱글톤 패턴`으로 관리됨.**
 。`스프링 컨텍스트`로 등록 시 `싱글톤 패턴`으로 등록되어 하나의 `스프링 빈`으로 관리됨
    ▶ **`@Service`, `@Repository`, `@Controller`**
        
        
        
>  **`@ComponentScan(basePackages = "패키지경로")`** : 
  。`Java Reflection 기술`을 활용하여 `@Component`가 선언된 `클래스`를 자동으로 `식별` 후 `Spring Context`에 `Spring Bean`으로서 등록하는 `어노테이션`
    <span>
   。`@ComponentScan`은 `@Component`가 선언된 `클래스`에 함께 선언되어 `식별`되도록 설정.
   ▶ 이후 해당 `어노테이션`이 선언된 `패키지 경로`와 `basePackages = 패키지경로` 기준 동등하거나, 하위에 있는 `Spring Bean`을 자동으로 식별하도록 지시
  <br>
 >- **`Spring Boot`의 `Spring Bean`을 식별 및 등록하는 원리**
  。`진입점 클래스`의 `@SpringBootApplication` 안에 `@ComponentScan`이 포함
▶ `@SpringBootApplication`을 포함하는 `패키지 경로` 기준 동등하거나, 하위 `패키지 경로범위` 내 모든 `@Component`가 선언된  `Spring Bean`이 `전역 Spring Context`에 포함됨
    <span>
      ex ) `@SpringBootApplication`를 포함하는 `진입점 클래스`가 `package com.ktcloud.excercise;`에 위치한 경우 `package com.ktcloud.excercise;` 의 하위 `패키지`의 `Spring Bean`들을 `전역  SpringContext`로 등록
>```java
@ComponentScan(basePackages = "com.ktcloud.excercise.step0")
@SpringBootApplication
public class ApplicationRunner {
	public static void main(String[] args) {
		SpringApplication.run(ApplicationRunner.class, args);
	}
}
>```
 ▶ `@ComponentScan`을 통해 다른 `패키지 경로`를 `진입점 클래스`에 선언하여 다른 `패키지경로`의 `하위경로범위` 상 모든 `Spring Bean`들을 `전역 Spring Context`에 등록
      
      
      

    
    
    
    

> **`컨트롤러 어노테이션` ( `@Controller`, `@RestController` )**
  。`클래스`가 `Spring MVC`의 `Controller`를 포함하는 `Class` 일 경우 선언하여 `Spring Bean`으로 등록하는 `어노테이션`
     ▶ `어노테이션` 내부에 `@Component`를 포함
   <span>
   。`어노테이션` 선언 시 `Dispatcher Servlet`, `ViewResolver`에게 등록되어 조회됨
     <span>
  。`@Controller 클래스`의 `Controller 매개변수`에 `WAS -> Distpatcher Servlet`로부터 전달된 `HttpServletRequest`, `HttpServletResponse`를 받을 수 있다.
    <span>
 。`Spring MVC`의 `레이어드 아키텍처` 상 `고수준 클래스`이므로 `Service Class`를 의존
 ▶ `클래스` 내 `Service 클래스 객체`를 `필드`로 선언 및 `의존성주입` 후 `요청`을 전달 
      <span>
。`컨트롤러 어노테이션`이 선언된 `클래스`는 `HTTP Request`를 처리하기위해 `URL 패턴`을 정의하는 `Controller `들을 포함한다.
▶ 각 `Controller Method`는 `@RequestMapping`, `@GetMapping` , ... 등을 선언
  <br>        
>- **`@Controller`** :
  。`클래스` 내부 `Controller`가 기본적으로 `View Resolver`를 통해 `HTML View`를 반환을 담당 시 선언하는 `어노테이션`
  ▶ `Controller`에서 `View` 이외를 `클라이언트`에게 반환 시 따로 `@ResponseBody`를 선언해야함.
    <br>
 >- **`@RestController`**
  。`클래스` 내부 `Controller`가 `REST API`를 담당하는 경우에 선언하는 `어노테이션`
   ▶ `@Controller + @ResponseBody`    
        <span>
  。기본적으로 `@ResponseBody`를 포함하는 `어노테이션`으로 선언 시 `Controller Method`에 자동적용되어 모든 `반환값`을 `Jackson`을 통해 `JSON`, `XML` 등의 `format`으로 변환하여 반환
    
    
    
 > **`@Service`** : 
 。`Spring MVC`에서 `Business Logic`을 담당하는 `Service Class`를 정의 시 선언하여 `Spring Bean`으로 등록하는 `어노테이션`
 ▶ `어노테이션` 내부에 `@Component`를 포함
  ▶ `Spring`에 `Business Logic`의 처리를 담당하는 `Spring Bean`으로 지시
   <span>
。`Spring MVC`의 `레이어드 아키텍처` 상  `Repository Class`를 의존
 ▶ `클래스` 내 `Repository 클래스 객체`를 `필드`로 선언 및 `의존성주입` 후 `요청`을 전달 
  
  
 > **`@Repository`** :
。`Spring MVC`에서 `DB`와의 상호작용을 담당하는 `Repository Class`의 경우 선언하여 `Spring Bean`으로 등록하는 `어노테이션`
  ▶ `어노테이션` 내부에 `@Component`를 포함
  ▶ `Spring`에  **`DAO`(Data Access Obejct**) 역할을 수행하는 `Spring Bean`으로 지시
     <span>
  。`@Component`를 포함하는 `어노테이션` 중  가장 늦게 `Spring Bean`으로 등록
     <span>
    。`Spring MVC`의 `레이어드 아키텍처` 상  가장 `저수준 클래스`이므로 의존하지 않는다.
   ▶ 단 `Jdbc`나 `JPA` 사용 시 해당 `구현체`( ex. `JdbcTemplate` , ...)를 `필드`로 선언하여 `의존성주입`하여 `DB`와 상호작용하여 사용
      <span>
。`@Repository`가 선언된 경우 `Spring Framework`에서 자동으로 `Exception`을 `DataAccessException`으로 변환   
    
    
    
    
> **`@Configuration`**
。`외부 라이브러리` 또는 `class`를 `Spring Context`에 의해 관리되는 `Spring Bean`으로 등록하는 `어노테이션`
    ▶ `어노테이션` 내부에 `@Component`를 포함
        <span>
     。 `어노테이션` 중 **가장 먼저 `Spring Context`에 등록**
`@Configuration -> @Controller -> @Service -> @Repository -> @Component`
<span>
 。 `설정`을 주로 수행하는 **`Configuration Class`**
▶ `외부 라이브러리` 등을 `Spring Bean`으로 등록 시 활용
▶ 실무에서는 `커스텀`한 `Spring Bean`을 묶어주는 역할을 수행
<span>
。1개 이상의 `@Bean Method`를 제공하는 `Class`는 반드시 `@Configuration`을 선언
▶ 내부에 여러 개의 `@Bean method`를 정의하고 `@Bean Method`를 통해 `Spring Bean`을 생성 및 `Spring Context`에 등록
  <br>
>- **`@Configuration(proxyBeanMethods=true`)**
 。`full mode`로서 내부 `@Bean`에서 `Singleton`의 `Spring Bean`을 반환
 ▶ `proxyBeanMethods=false`인 경우 호출할때마다 새로운 `Spring Bean`을 생성 
  
  
    
 > **`@Bean`** : 
。`Configuration Class` 내부에 **`Method 레벨`에서 `Method`에 선언하여 `메서드 반환값`을 `Spring Bean`을 등록**하는 역할을 수행
▶ `@Bean`이 선언된 Method는 `Spring Context`에 의해 관리되는 `Spring Bean`으로 등록
  <span>
。보통 `외부 라이브러리`를 `Spring Bean 객체`로 만들 때 사용.
<br>
>-  **`@Bean(name = "nm")`** : 
  。`Spring Context` 내 `Spring Bean`의 이름은 `카멜케이스`로 작성됨
     ▶ 정의된 `SpringBean`의 명칭을 사용자 임의로  변경하여 설정.
    <br>
>- **`@Bean`의 `의존성 주입` 방식**
    <span>
。`@Bean` 또는 `@Autowired`가 선언된 `메서드`의 `매개변수`에 정의된 `자바 객체`를 자동으로 `Spring Context` 내 등록된 `Spring Bean`으로 `의존성 주입`
    ▶ `Spring Bean`은 `Singleton 패턴`으로 관리되므로, 항상 `싱글톤 객체`로서 주입
>```java
      // Spring Context로 부터 매개변수에
      // 해당 Type을 가진 Spring Bean을 주입
@Bean
    public FrontDesk frontDesk(Chief chief){
        return new FrontDesk(chief);
    }
>```


