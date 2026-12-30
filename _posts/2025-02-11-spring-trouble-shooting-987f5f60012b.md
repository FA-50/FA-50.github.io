---
title: Spring Trouble Shooting
date: 2025-02-11 14:00:00 +0900
categories:
- Udemy학습-Spring & React
tags: []
permalink: /posts/spring-trouble-shooting-987f5f60012b/
math: true
render_with_liquid: false
velog_id: 54970290-b22d-4250-a70b-bc16931fe910
last_modified_at: 2026-12-03 08:13:18 +0900
fa50_velog: true
fa50_links: {"Spring-Boot-3-Spring-Framework-6-Section-16-풀스택-Application-실습-2-Backend-API랑-연결": "/posts/spring-boot-3-spring-framework-6-section-16---application---2-backend-f43ee0cb2779/", "Spring-Boot-3-Spring-Framework-6-Section-9": "/posts/spring-boot-3-spring-framework-6-section-9-c311cbdcb52b/"}
---


 >- React문제 : ** `axios`를 통해 `HTTP Request`의 `Response`로 배열객체를 가져와서 `State변경함수`를 통해 `State값`으로 설정 후 `State배열.map()` `JSX코드`로 표현 시 `TypeError: State배열.map is not a function`으로 에러가 발생하는 경우** [사용례](https://velog.io/@wjdtn747/Spring-Boot-3-Spring-Framework-6-Section-16-%ED%92%80%EC%8A%A4%ED%83%9D-Application-%EC%8B%A4%EC%8A%B5-2-Backend-API%EB%9E%91-%EC%97%B0%EA%B2%B0)
     。원인 : 초기 `State`를 설정한 `React Component`를 렌더링 시 `State`값의 초기값이 `null`로 설정되어있으므로,`JSX코드` 내부에 구현된 `State배열.map()`이 해당값을 인식하지 못한다.
   ▶ `JSX코드`에서 `{ State배열 && State배열.map() }`을 정의하여 `State배열`에 값이 들어왔을때 `map`함수가 작동되도록 설정.

        
>- **`Preflight Request`의 `OPTIONS HTTP Method`에 의해 발생하는 `Response to preflight request doesn't pass access control check: No 'Access-Control-Allow-Origin' header is present on the requested resource` 오류 해결**
![](../images/cd737e468b2df5552fcda8880735380fcfb950f8de0fe68989e36c91cbdc7108.png)
![](../images/77e81801c62ef70cf1b5ef3f2e3a7aed728605c56544cd469464b9718f8bd984.png)
![](../images/484e5b61f716058fda720c90513949d8ebce575494e1abebe7d874dcc743bb5b.png)
。`API`호출 시 `검사` - `Network` 에서 `OPTIONS Request Method`의 `Preflight Request`가 우선적으로 전송되는것을 확인 할 수 있으며, 이후 실제 `HTTP Request`가 전송되는것을 확인 가능. 
▶ 해당 `Preflight Request`의 `OPTIONS HTTP Method`가 `access control check`를 통과하지 못해 오류가 발생.
 <br>
>- **`Spring Application`에서 `SecurityFilterChain`을 구현하는 `@Bean Method`의 `HttpSecurity` instance 에서 모든 Client에게 `OPTIONS HTTP Request`에 대한 Access를 허용하도록 설정**
 >```java
http.authorizeHttpRequests(
                auth->auth.requestMatchers(HttpMethod.OPTIONS, "/**").permitAll()
                        .anyRequest().authenticated()
        )
 >```
  。 모든 `URL Pattern`의 `OPTIONS HTTP Method` 방식의 `HTTP Request`는 모두 허용.
        ▶  구현 시 `Preflight Request`의 `OPTIONS HTTP Method`가 접근허용 설정되어 오류가 발생하지 않는다.
>>- **`Preflight Request`** : 
     。브라우저가 `CORS Policy`에 따라 Server에 실제 `HTTP Request`를 전달하기 전 사전에 확인용도로 `OPTIONS Request Method`를 사용하여 전달하는 Request. [ CORS ](https://velog.io/@wjdtn747/Spring-Boot-3-Spring-Framework-6-Section-9)
    。`Preflight Request`는 `CORS Policy`가 적용될때, 특정 조건을 만족 시 자동으로 발생.
    >>> **`Preflight Request` 발생 조건**
        。다음 조건을 만족하는 경우 `Preflight Request` 발생.
        >>>- **`Cross-Origin`** : 
        。다른 URL의 출처( `Origin` )으로 요청 시 발생.
        <br>
        >>>- **`Simple Request`에 해당하지 않는 경우.**
        。`PUT` , `DELETE` 등의 `HTTP Method` 또는 `Authorization Header`를 포함 시 `Preflight Request` 발생.
        <span>
        **`Simple Request`** :
        。`GET`, `HEAD` , `POST`의 `HTTP Method`만 사용.
        。`Content-Type`이 `application/x-www-form-urlencoded`, `multipart/form-data`, `text/plain` 중 하나
        。Custom Header ( `Authorization` , `X-Custom-Header` )가 없는 경우
 >>- <br>
  <br>
 >>- **`OPTIONS Request Method`**
          。`Server`의 특정 Resource에서 허용하는 `HTTP Method`를 물어보는 용도의 Request.
          ▶ `Client`에서 해당 `resource URL`에서 사용할 수 있는 `HTTP Method`가 무엇인지 묻는 용도로 활용됨.
<br>
>>- **`Access Control Check`** : 
          。Client가 Application의 특정 `Resource`에 접근할 수 있는지를 확인하는 보안절차.
          ▶ 보안정책을 준수하고 권한이 없는 Client로부터의 Access를 차단하는 중요한 역할을 수행.



>- **`JSP`에 `JS / CSS` 적용이 안되는 문제**
。`Spring Boot`상에서 JS와 CSS등의 static 자료의 기본경로는 `src/main/resources`로 설정됨.
▶ JSP 파일의 절대경로를 기준으로 경로를 설정하는게 아닌, `src/main/resource` 디렉토리를 기준으로 내부에 `JS / CSS`파일을 저장하여 경로를 설정.
<span>
ex) CSS 파일이 `src/main/resource/css/stylegis.css`에 저장이 된 경우, JSP파일에는 `<link rel="stylesheet" href="/css/stylegis.css">`로 경로를 지정하여 CSS파일을 등록.
  <BR>
>- **Spring JPA의 `@Entity`를 통해 DB Table 생성 및 `data.sql`을 통해 초기값 데이터 구성 후 Application 실행 시 발생하는 오류**
。**`application.properties`에 다음 구문을 추가하기**
```spring.jpa.defer-datasource-initialization=true```
    <span>
。기본적으로 Spring에서는 `@Entity`가 선언된 Class를 처리되기 이전(or `hibernate` 초기화 이전)에 `DataSource`( `sql`등 )를 우선 실행하며, 이는 `Spring Auto Configuration`에 의해 `DB Table`이 생성되기 이전 `data.sql`이 먼저 실행하게되어 오류가 발생하게 된다.
▶ 해당 구문을 선언할 경우, `DataSource`의 초기화를 지연하면서 DB table이 생성된 이후( `hibernate` 초기화 이후 )에 `data.sql`이 실행되도록 변경함.
      
      
      
     