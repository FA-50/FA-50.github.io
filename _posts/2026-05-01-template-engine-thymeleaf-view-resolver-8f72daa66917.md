---
title: Template Engine - Thymeleaf ( View Resolver )
date: 2026-05-01 11:30:58 +0900
categories:
- Thymeleaf
tags: []
permalink: /posts/template-engine-thymeleaf-view-resolver-8f72daa66917/
math: true
render_with_liquid: false
velog_id: e90472e4-0882-44e5-bac6-f3a9103eb9bf
last_modified_at: 2026-12-15 21:54:44 +0900
fa50_velog: true
---
  
  > **`View`**
  。`JSP` , `Thymeleaf`와 같은 `템플릿 엔진`으로서 화면을 렌더링하는 역할을 수행
  >```java
@Bean
    public SpringTemplateEngine templateEngine(ApplicationContext context, ITemplateResolver iTemplateResolver){
        SpringTemplateEngine engine = new SpringTemplateEngine();
        engine.setTemplateResolver(templateResolver(context));
        return engine;
    }
  >```
 。 아래에서 정의한 `ViewResolver`를 주입받아서 `TemplateEngine`을 생성 및 `Spring Bean`으로 등록



  > **`ViewResolver`**
     。`Controller`에서 반환된 `문자열`을 기준으로 `src/main/resources/META-INF/templates`에서 적절한 `템플릿 파일`을 찾는 `객체`
  ▶ `Controller`에서 `@ResponseBody` 선언 시 작동 X
        <span>
    。`SpringTemplateEngine 객체` 생성 시 활용되어 `Spring Bean`으로서 주입
  ▶ `Spring Boot`에서는 따로 `Bean`으로 지정하지 않아도 된다.
>```java
	@Bean
    public ITemplateResolver templateResolver(ApplicationContext applicationContext){
        SpringResourceTemplateResolver resolver = new SpringResourceTemplateResolver();
        resolver.setApplicationContext(applicationContext);
        //
        resolver.setPrefix("classpath:/templates/");
        resolver.setSuffix(".html");
        resolver.setTemplateMode(TemplateMode.HTML);
        //
        return resolver;
    }
>```
   。`prefix : classpath:/templates/` 및 `suffix : .html` 또는 `.jsp`를 설정하여 해당 `경로`의 `템플릿 파일`을 식별
<br>
>- **`"redirect:/URL"`**
。`Controller`에서 `"redirect:/URL"` 을 반환하는 경우, `ViewResolver`가 `classpath` 내 `html파일`을 찾는게 아닌, 해당 `URL`로 연결이 수행됨
        <br>
 >- **`classpath:`** : 
 。`src/main/resources/META-INF` or `src/main/webapps/WEB-INF` 까지의 `경로`를 의미하는 `예약어`
          <SPAN>
 。`META-INF / WEB-INF`는 `어플리케이션`에서 접근할 수 있는 `디렉토리`를 의미하며, 이외 `패키지 디렉토리`는 `어플리케이션`에서 접근이 불가능
   ▶ `META-INF` : `Java 프로젝트` 용 / `WEB-INF` : `JAVA EE` 등의 `웹 프로젝트` 용 
            <br>
  >- **`Spring Boot`에서 `View Resolver`에 의해 식별될 `템플릿 파일`의 `prefix / suffix` 설정**
    。`Spring Boot`는 `Auto Configuration`에 의해 `application.yml`의 사용자 설정을 기반으로 `자동설정`을 수행
    ▶ `view resolver 경로` 설정용 `prefix / suffix` 설정
  >```yml
spring:
  thymeleaf:
    prefix: classpath:/templates
    suffix: .html
  >```
。 기본값 : `classpath:/templates/`
▶ `classpath` : `src/main/resources` 예약어 
  


> **`템플릿 엔진` : `Template Engine`**
。`템플릿 양식`( `Mark Up 언어` )과 `데이터`가 결합되어 `렌더링`되는 `HTML`(`동적 컨텐츠`)을 생성하는 `소프트웨어`
▶ `Spring`에서는 `JSP / Thymeleaf`가 존재
<span>
。`View Code`( `HTML` )과 `Data Logic Code`( `DB` )로 분리됨
<BR>
**`템플릿 엔진` 종류**
  。`클라이언트 템플릿 엔진`, `서버 템플릿 엔진`
  <br>
  >- **`서버 템플릿 엔진`( Client Side Template Engine )**
  。`서버 어플리케이션`에서 `DB` 등에서 가져온 `데이터`를 미리 정의된 `템플릿`( `index.html` 등 )에 넣어 `HTML 문서`를 동적으로 만들어 `클라이언트`에게 응답하는 역할을 수행
<SPAN>
  。`데이터`를 받아 `DOM 객체`에 동적으로 포함하여 `HTML 문서` 생성 후 해당 `문서`를 한줄 씩 `Buffer`에 포함 및 `Buffer`를 `Http Response Body`에 `flush`
  <br>
  >- **`클라이언트 템플릿 엔진`( Client Side Template Engine )**
  。
  
  
  
  
  
  
> **`Thymeleaf`**
。 `Spring Boot`의 기본 `Template Engine`
  ▶ `JSP`의 대체제로 많이 사용 
  >```java
implementation 'org.springframework.boot:spring-boot-starter-thymeleaf'
  >```
  ▶ `thymeleaf 의존성` 정의 시 `src/main/resource` 내 `templates 디렉토리`와 `static 디렉토리`가 생성됨
  <span>
 。`View Resolver`에 의해 식별된 `HTML 템플릿` 내 `요소`들을 `렌더링`하면서 한줄씩 `버퍼`로 추가 및 `EOF` 도달 시 `flush`하면서 `Http Servlet Response`에 포함
  <span>
。**`Thymeleaf` 관련 속성 ( `th` ) 등 은 `HTML 페이지 렌더링` 시점에서 모두 삭제**
  <span>
  。기본적으로 `View Resolver`에 `prefix : classpath:/templates/` 및 `suffix : .html`를 지정하므로, 해당 `경로` 상의 `html파일`을 자동으로 식별
▶ **`classpath:`** : `src/main/resources` 까지의 `경로`를 의미하는 `예약어`
<SPAN>
  。`이스케이핑 기능`을 내장하므로 `XSS`를 방지할 수 있다.
▶ `th:text / th.utext`와 관련
<br>
>- **`확장자`가 `html`으로 설정되어 있으므로 `HTML 문법`과 크게 차이가 없으며, 안정성이 좋은 특징이 존재**
  。`Thymeleaf` 기능을 실행하지 않더라도, `Thymeleaf 속성`을 제외한 나머지 `HTML 요소`는 정상적으로 `렌더링`
    ▶ 오류가 발생하더라도, `HTML 페이지`는 `렌더링`되어 `브라우저`로 전달됨
  <br>
 >- **`th`**
  。`Thymeleaf`의 `속성`으로서 선언 시 사용하는 `네임스페이스`( = `prefix` )
  ▶ `HTML`과 구분하기 위한 용도로 사용되며 선언 시 `HTML` 입장에서 `커스텀 문법`을 사용하는 것처럼 관측
  <span>
。 `<p th:text="${name}"></p>`의 `th:text 속성`의 경우 `html 속성`이 아닌 `thymeleaf`가 해석하는 `속성`
  <span>
    。`접두사`에 `th`을 선언 시 `Thymeleaf`에 의해 해석

 
    
   
      
    
    
 > **`Thymeleaf` 태그**
    。실제 `HTML 태그`와 별도의 `태그`로서 관리
    <br>
>- **`<th:block>`**
    。실제 `HTML`으로 `렌더링`되지 않는 `Thymeleaf` 전용 `태그`
    ▶ `조건 / 반복` 용도로 주로 사용되어 최종 `렌더링`되는 `HTML`에는 미포함
    <SPAN>
    
   
      