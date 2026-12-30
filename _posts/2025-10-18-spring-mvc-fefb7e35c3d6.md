---
title: ' Spring MVC'
date: 2025-10-18 15:56:30 +0900
categories:
- Spring Boot
tags: []
permalink: /posts/spring-mvc-fefb7e35c3d6/
math: true
render_with_liquid: false
velog_id: 09018bbd-902c-4bf5-9a8c-99b03cd5b645
last_modified_at: 2026-11-17 16:56:05 +0900
fa50_velog: true
fa50_links: {"Spring-MVC-Model-1-Model-2-Architecture": "/posts/spring-mvc-model-1-model-2-architecture-4deec5a5ca53/", "레이어드-아키텍처-관점의-Controller-Service-Repository": "/posts/controller-service-repository-f0c8bae628ea/"}
---
>[MVC 디자인패턴](https://velog.io/@wjdtn747/Spring-MVC-Model-1-Model-2-Architecture)


>**`Spring MVC`**
![](../images/47a8dba3e395f05661604ef971e8f0ef59d510a1a87e897081c7740bb670c412.png)
![](../images/7bf476247c1d3972f8765124978d4394510a6b6cbaa03fcd5f0c270b7919f800.png)
。`스프링 어플리케이션`을 `Model`, `View`, `Controller`로 구분하여 각 `역할`에 맞게 코드를 작성하는 방식
▶ `MVC 디자인 패턴`을 `스프링 어플리케이션`으로 구현
▶ `MVC 디자인 패턴` 중 `Model2 Architecture + Front Controller 패턴`을 기반
<span>
  。`View` : `JSP` or `Thymeleaf`
  。`Model` : `Service` , `Repository` `클래스`
  。`Controller` : `@Controller`
  <span>
  。 현재는 `View`와 `Model`의 경우 잘 사용하지않음
    ▶ `View`는 `프론트엔드` , `Model`의 `비즈니스 로직`은 `Service` , `Repository` 역할의 `클래스`에서 수행
  <BR>
  > **`Spring MVC` 특징**
    >- **`Dispatcher Sevlet`, `메타어노테이션`을 통한 `요청`, `응답`과정 단순화**
    。`Spring MVC`의 `Dispatcher Sevlet`을 통해 받은 모든 `요청`을 `@Controller`를 선언한 `Controller Class`의 `@GetMapping` 등의 `어노테이션`으로 `라우팅`하여 손쉽게 `Http Request`와 `Http Response`를 수행하므로 `HttpServlet`를 사용하지 않는다.
    ▶ `Spring`이 `HttpServlet`을 `추상화`한 `계층`을 제공
    <br>
>- **과거 `Spring`은 `Spring MVC`를 통해 `ModelMap`과 `JSP`를 통해 `프론트엔드` 영역까지 담당**
。현재는 `백엔드`와 분리되어 `View`, `Model`을 사용하지는 않음.
    ▶ `View`는 `CSR` 방식을 통한 `프론트엔드` ( = `React` , ... )으로 대체
    ▶ `Model`의 `비즈니스 로직`은 `Service` , `Repository` 역할의 `클래스`에서 작성
    <span>
。`Spring`은 주로 **`API`를 구축하여 `클라이언트`( = `프론트엔드 어플리케이션` ) 에 대해 `데이터 요청`을 할 경우 `DB`에서 꺼내서  `JSON`으로 `서빙`하는 역할을 수행 **
    
    
    
>**`Spring MVC` 구성요소**
![](../images/5031067cdaefe1be7d45beaeec6c6a3aa9720b1d901f997464ed0e821b14712c.png)
>- **`Dispatcher Servlet`** ( = `Front Controller` ) : 
。`Application`의 가장 앞단에서 `Client`로부터의 `요청`을 수신하여 `중계`하는 `Controller`
      ▶  `요청`부터 `응답`까지의 전반적인 처리과정을 관리
 ▶ `Model2 구조`의 `Front Controller`
      <SPAN>
 。`서블릿`의 특징을 지니므로, `WAS`로부터 `HttpServletRequest` / `HttpServletReponse`를 전달받아서 `HTTP 요청 / 응답`을 수행
<span>
  。**`url pattern`[`"/*"`]**을 `Mapping` 하므로, `Client`가 `WAS`에 `요청`을 전송하는  `url`에 관계없이 모든 `HTTP Request`가 가장 먼저 수신
  <span>
  。**`@RequestMapping`, `@GetMapping` , ... ( `HandlerMapping` & `HandlerAdapter` )를 통해 수신한 `요청`의 `URL`에 적합한 `Controller`를 식별 및 `요청`을 전달**
    ▶ `Client`로부터의 모든 `요청`을 수신 후 `요청`의 처리를 적합한 `개별 Controller`로 `라우팅`
![](../images/e0293fb5d6d88beec1c6f91baaf41b7a8e9fbb61959a4a31dbf56e5dcb5cac44.png)
。`Spring Boot`에 의해 `Auto-Configuration`이 수행 시 `Dispatcher Servlet`이 자동으로 `Spring Bean`으로 등록
    ▶ `Dispatcher Servlet`도 `Spring Bean`
 >>- **`HandlerMapping`**
 。`Dispatcher Servlet`에서 수신한 `요청`의 `URL`을 기반으로 어떤 `Controller`가 처리할지 결정
  ▶ `@RequestMapping`에 포함되어 `Dispatcher Servlet`에 의해 식별
    <br>
  >>- **`HandlerAdapter`**
  。`HandlerMapping`을 통해 `요청`을 처리할 `Controller`를 식별 시 `요청`을 전달
  ▶ `@RequestMapping`에 포함
>-  <br>
  <br>
  >- **`Controller`( = `Handler`  )**
  。`Dispatcher Servlet`에서 `HandlerAdapter`를 통해 전달된 `클라이언트`의 실질적인 `요청`을 처리하는 `@RequestMapping`, `@GetMapping`, ... 이 선언된 `method`
    ▶ `@Controller 클래스` 내 포함
    <span>
   。Method 내 정의된 `로직`으로 `요청`을 처리 후 반환
    ▶ **`레이어드 아키텍처`를 통한 `Controller -> Service -> Repository` 순서로 `단방향 의존`하여 `Business logic`을 처리** 
      [Controller , Service , Repository](https://velog.io/@wjdtn747/%EB%A0%88%EC%9D%B4%EC%96%B4%EB%93%9C-%EC%95%84%ED%82%A4%ED%85%8D%EC%B2%98-%EA%B4%80%EC%A0%90%EC%9D%98-Controller-Service-Repository)
      <span>
。 처리결과를 다시 `DispatcherServlet`으로 반환
  ▶ `View Resolver`를 사용하지않는 `REST API`의 경우 `@ResponseBody`를 선언하여 `문자열` 또는 `JSON` 형태로 반환
   ▶ `Model`과 `View`를 사용하는 경우 `Controller`에서 반환된 `문자열`을 기반으로 `View Resolver`를 통해 조회된 `템플릿`으로 동적으로 생성된 `HTML 페이지`를 반환

  
  
  > **`Spring MVC` 원리**
![](../images/9becc253a4bcbe0d29f940cf73fc695d1ea785d6d17995df29b15b42e94859aa.png)
。 `보라색` : `개발자`가 작성하는 `logic` 
。 `파란색` : `스프링`이 처리하는 `logic`
  ▶ `개발자`는 `Controller` , `Service` , `Repository` 역할의 `Class`를 집중해서 개발
        <br>
>1. **`클라이언트`가 `WAS`의 `URL`에 `HTTP Request`를 전송**
  <br>
>2. **`Dispatcher Servlet`에서 `Client`로 부터의 `Http Request`를 수신**
              <br>
>3. **`Dispatcher Servlet`에서  `HttpRequest`의 `URL`을 기반으로 `HandlerMapping`을 통해 적절한 `Controller`를 식별**
。 `localhost:8080/login` 일 경우, `@RequestMapping("Login")`이 선언된 `Controller Method`를 식별.
<br>
>4. **`HandlerAdapter`를 통해 해당 `Controller`로 `요청`을 전달**
 <br>
>5. **`Controller`에서 `요청`에 대한 작업을 처리**
        。`레이어드 아키텍처`에 따라 `Controller -> Service -> Repository`로 `고수준 클래스`에서 `저수준 클래스`로 `단방향 의존`하면서 `요청` `DB`의 데이터를 `요청` 및 `Business Logic`을 처리
        ▶ `Repository`가 `Service`를 의존할 수 없다.
    [Controller, Service, Repository](https://velog.io/@wjdtn747/%EB%A0%88%EC%9D%B4%EC%96%B4%EB%93%9C-%EC%95%84%ED%82%A4%ED%85%8D%EC%B2%98-%EA%B4%80%EC%A0%90%EC%9D%98-Controller-Service-Repository)
        
> **`View Resolver`를 활용하여 `Model`과 `View`를 통해 `브라우저`에서 `렌더링`할 `HTML 페이지`를 생성하여 `클라이언트`에게 반환하는 경우**
        <br>
>1.  **해당 `Controller`에서 `ModelMap`을 생성 및 `View`의 이름을 return**
。`Controller Method`의 매개변수에 `ModelMap model`을 생성하여 `model.put("name",name);`을 통해 `ModelMap`에 name라는 변수를 생성하여 전달값을 넣고, `"Login"` 문자열을 return.
              <br>
>2. **`return`된 `문자열`을 기반으로 `Rendering` 할 적절한 `Template 파일`을 `ViewResolver`로 식별 후 `템플릿 엔진`을 통해 동적으로 `렌더링`할 `View`를 생성**
。`application.yml`에서 `prefix`, `suffix`를 설정하고, `src/main/resources/META-INF/templates`에서 해당 `Login`으로 시작하는 `jsp파일`을 식별 후 `템플릿 엔진`에 전달
              <br>
>3. **생성된 `View`를 `Controller -> Dispatcher Servlet`을 거쳐 `Http Response`를 통해 `클라이언트`의 `브라우저`로 응답하여 `렌더링`**
  。`HTML 페이지`를 생성한 후 `HttpServletResponse`에 포함 후 `Dispatcher Servlet -> 브라우저`로 응답
 
        
        
        

        
        
        
 > **`REST API`로서 `데이터`만 `클라이언트`에게 반환하는 경우**
   。`객체`의 경우 `DTO`로서 일반 `POJO`를 사용
        <BR>
 >- **`Controller`에 `@ResponseBody` 선언 및 반환할 `데이터`를 설정**
        。`@ResponseBody`을 선언하는 경우 `View Resolver`가 작동하지 않게됨.
    ▶ `클라이언트`에게 반환값으로 온전한 `문자열`을 반환
   ▶ `객체`를 반환하는 경우 `Jackson 라이브러리`를 통해 `JSON`으로 변환되어 반환
          <span>
      。또는 `@RestController`를 선언하는 경우 `@ResponseBody`이 자동으로 적용
        <BR>
  >- **`Controller`에서 반환된 `데이터`를 `Controller -> Dispatcher Servlet`를 거쳐서 `클라이언트`에게 반환**