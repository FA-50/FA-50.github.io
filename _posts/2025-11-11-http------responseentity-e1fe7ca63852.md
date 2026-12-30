---
title: 'HTTP 요청에 대한 응답처리  : ResponseEntity'
date: 2025-11-11 16:05:14 +0900
categories:
- Spring Boot
tags: []
permalink: /posts/http------responseentity-e1fe7ca63852/
math: true
render_with_liquid: false
velog_id: 796268f4-f2cb-4e8c-9042-d23ac00bc029
last_modified_at: 2026-12-04 19:36:35 +0900
fa50_velog: true
---



> **`ResponseEntity<Type>`** : 
`Type` : `HTTP Response Body`( = `ResponseEntity.body(input)` )에 포함될 `Data type`
<span>
 。```HttpEntity<T>```를 `확장`한 `클래스`로서  `HTTP Response`를 다룰 때 사용하는 `클래스`
    ▶ `HTTP Status Code` , `Header` , `HTTP Response Body`를 포함하여 임의 설정이 가능.
      <span>
    。`REST API`에서 에러처리, `Status Code` , `Custom Response`를 쉽게 수행.
        ▶ 기존 `HttpEntity<T>`의 `header`와 `body`를 포함하면서 추가적으로 `Http Status Code`를 지정 가능
<br>
>- **`ResponseEntity`로 `래핑`하여 `반환` 시 `@ResponseStatus`를 각 `Controller`에서 설정하지 않아도 된다.**
    。`Controller Method`의 반환값으로 `ResponseEntity 객체`를 설정 시 `Spring`이 자동으로 `Jackson`을 통해 `JSON Conversion`을 수행하여 `HTTP Response`로 반환
      ▶ `@Controller Class`에서 반환하더라도 `@ResponseBody`를 따로 선언할 필요는 없으며, `헤더`에 `application/json`을 따로 설정할 필요가 없음.
 >> **```HttpEntity<T>```** : 
。`Spring Framework`에서 제공하는 `HTTP Request` , `Http Response`를 표현하는 `클래스`
 ▶ `Request`나 `Response`에서 사용 가능한 `Http Message`의 **`Http Header`** , **`Http Body`**를 포함할 수 있음.
▶ 주로 `Http Request Body`를 포함 시 사용.

        
>**`ResponseEntity`의 `Response Status` 별 `Static Method`**  
  。`Java Stream`처럼 `ResponseEntity`를 각 `method`를 활용해 `chain`처럼 설정을 수행 후 마지막에 `build()`를 통해 최종설정된 `ResponseEntity객체`를 `빌드`
     ▶ `빌드` 된 `ResponseEntity객체`는 `Controller`에서 `클라이언트`로 반환
      <br>
>- **`ResponseEntity.status(HttpStatus객체.HTTP메서드)`** : 
      。`ResponseEntity`의 `HTTP Status Code`를 설정.
        <br>
 >- **`ResponseEntity.ok("Response Body내용")`** : 
      。`ResponseEntity`의 `HTTP 200 OK` `Status Code`와 함께 `Response Body내용`의 `"문자열"`을 반환.
<br>
>- **`ResponseEntity.created()`**
。 `응답 데이터`에 `HTTP 201 Created` 설정
<span>
。`성공여부`를 표시하는 것으로, `데이터`를 포함할 수 없음.
▶ `데이터 반환` 시 `ResponseEntity.status(HttpStatus.created).body(데이터)`로 반환
      <br>
>- **`ResponseEntity.noContent()`** : 
        。`HTTP 204 No Content` 설정.
      ▶ `204` : Client의 `HTTP Request`를 처리했으나, `HTTP Response`할 데이터가 존재하지 않음.
        <br>
>- **`ResponseEntity.badRequest()`** : 
        。`HTTP 400 Bad Request` 설정.
       <br>
>- **`ResponseEnity.notFound()`** : 
        。`HTTP 404 Not Found` 설정.
      <br>
>- **`ResponseEntity.internalServerError()`** : 
      。`HTTP 500 Internal Server Error` 설정.
      <BR>
>- **`ResponseEntity.headers(HttpHeaders객체)`** : 
        。`HttpHeaders 객체`를 `Custom`한 후 추가하여 `커스텀 헤더` 추가 가능.
        <br>
>- **`ResponseEntity.body(Response Body내용)`** : 
        。`ResponseEntity`에서 `클라이언트`에게 반환 시 `Response Body`에 들어갈 내용을 정의.
        <br>
>- **`ResponseEntity.build()`** : 
        。`최종설정`된 `ResponseEntity 객체`를 생성.
        ▶ `ResponseEntity.notFound().build()` : `HTTP 404 Not Found` 설정된 `ResponseEntity` 생성.