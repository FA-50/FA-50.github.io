---
title: HTTP Method
date: 2025-10-25 18:03:18 +0900
categories:
- 컴퓨터네트워크
tags: []
permalink: /posts/http-method-2cac181f9aec/
math: true
render_with_liquid: false
velog_id: e21d8b2e-0f2f-49de-99b2-4c233bf7a0db
last_modified_at: 2026-12-11 16:30:06 +0900
fa50_velog: true
---
> **`Http Method`**
      。`HTTP Client`가 `HTTP Server`에게 특정작업을 수행할 것을 명령하는 Method.
      。`GET`을 제외한 나머지 `HTTP Method`는 `DB`에 직접적으로 영향을 주므로 `CSRF Protection`에 의한 제한이 존재.
      <SPAN>
。`GET` / `POST` / `PUT` / `DELETE` / `HEAD` / `OPTIONS` / `PATCH` / `CONNECT`가 존재

  
  
  
   > **`멱등성` ( Idempotence )**
  。여러번 수행해도 결과가 동일함을 의미
   ▶ `서버`에 `호출`을 수행하더라도 `데이터`가 변형되지않음을 의미
  <BR>
   > **`멱등성`을 보장하는 `HTTP Method`**
<BR>
  >-  **`GET`** : 
    。 `GET Request`에 따른 `사이드 이펙트`가 없어 `서버 자원`에는 변화가 없으므로. 
  <BR>
  >- **`PUT`** : 
  。해당 `URI`의 `전체 자원`을 동일한 내용으로 `Update`하므로 여러번 실행해도 결과는 동일
    <BR>
   >- **`DELETE`** : 
  。해당 `URI`의 첫 `호출`로 `자원`이 삭제되고, 이후 `호출`은 `삭제된 상태`를 반복하므로 결과 동일
    <BR>
> **`멱등성`을 보장하지않는 `HTTP Method`**
      <br>
      >- **`POST`** : 
  。`서버 자원`을 추가하거나 수정하여 `서버 상태`를 수정하므로 같은 `요청`이 전송 시 항상 동일한 `결과물`의 도출을 보장하지 않음
    <BR>
     >- **`PATCH`** : 
  。해당 `URI`의 `자원`을 부분수정하므로 동일 요청을 여러번 전송 시 `누적변경`이 발생할 수 있음.
  
  
   
   
   
> **주요 `CRUD 메서드`**
   。`POST` , `GET` , `PUT`, `PATCH`, `DELETE`
     <SPAN>
  `HTTP 1.0 : GET , POST`
   `HTTP 1.1 : PUT , PATCH , DELETE`
   <BR>
>- **```POST / PUT / PATCH```** : 
  。`HTTP Message Body`에 `Form data`( `JSON` 등 )을 적재하여 `Server`에 전달
▶ `URI`의 `querystring`을 사용하는 `GET` 보다 정보를 많이, 안전하게 숨겨서 전송이 가능
      <SPAN>
。해당 `HTTP Method`들의 기능이 특정 용도에 제한되어있지 않으므로 `POST`만을 이용해 `read , update , delete`가 모두 수행가능하지만 **해당 `Http Request`의 의도를 쉽게 파악하기 위해 목적에 따라 명시적으로 구분해서 사용.**
 ▶ `서버 자원 삭제` 시 `POST /users/1/delete`가 아닌 `DELETE /users/1`로 표기.
   
   
   
> **```POST``` : Create**
>```
POST /user
body : { 키1 : 값1 , ... }
Content-Type : "application/json"
>```
  。 **`서버`에 `데이터`를 전송하여 새로운 `Resource`를 생성 시 활용하는 `Method`**
  ( ex: 새로운 게시물을 생성 시 )
        <SPAN>
  。`HTTP Request Body`에 `Form Data`( `XML`, `JSON` 등 )을 추가하여  `URI`에 해당하는 `Server API`를 통해 추가
  ▶ `POST`가 성공적으로 수행되어 `자원`이 생성된 경우 `Http Status Code : 201`를 응답
          <SPAN>
   。**`멱등성`을 `보장`하지 않는다.**



     
> **```GET``` : Read**
     <span>
  `GET /user/1/?name=wjdtn`
  ▶ `데이터 조회`가 목적이므로 `Request Body`와 `Content-Type`이 비워져있음
       <span>
  。**`서버`에서 `Resource`를 `조회`** 시 활용하는 `Method`
( ex: 사용자가 게시물의 상세 정보를 얻을 때 )
         <span>
   。**`HTTP Request Body`를 사용할 수 없으나** `URI`의 `query string`을 통해 적은양의 `input`을 `Server`에 전달가능
     ▶ 방대한 양의 `input`을 전송 시 또는 민감정보를 전송 시 `POST`를 통해 `HTTP Message Body`를 이용하여 전송
         <SPAN>
  。`GET`이 성공적으로 수행 시 `HTTP Response Body`에 요청한 `데이터`를 포함한 `JSON`과 함께 `HTTP Status code : 200`을 반환
  ▶ 실패한 경우 `HTTP Status code : 400 , 404`를 반환
   <span>
  。**`멱등성 보장`**
     <span>
。`HTTP`에서 지원하는 `웹 캐시`를 통해 `캐싱`을 지원 
▶ 동일 `데이터`를 다시 `GET Request` 시 `서버`가 아닌 `프록시 서버`에서 `응답`하여 조회속도가 빨라짐
[Web Cache](https://velog.io/@wjdtn747/%EC%BB%B4%ED%93%A8%ED%84%B0-%EB%84%A4%ED%8A%B8%EC%9B%8C%ED%81%AC-HTTP-Web-Cache)
  
       
       
> **```PUT / PATCH``` : Update**
  。`서버`의 `자원`을 `Update`시 활용하는 `Method`
 ▶ 주로 수정시에는 `PUT`을 사용
      ( ex: 사용자, 게시물 수정 시 )
      <span>
>- **`PUT`** : 
>```
PUT /user/1
body : { 키1 : 값1 , ... }
Content-Type : "application/json"
>```
 。`서버 자원`을 일괄적으로 `전체` 수정시 사용하는 `Http Method`
    ▶ `서버자원`에 `수정`을 시도 시 `자원`이 없는 경우 `자원`을 추가
        <SPAN>
  。**`멱등성 보장`**
        <BR>
>- **`PATCH`** : 
         。`서버 자원`의 `일부분`만 부분 수정시 사용하는  `Http Method`
          <SPAN>
     。수정하는 사항이 많아지는 만큼 `URI` 상 수정사항의 `Endpoint`가 많아지므로 `PATCH`보다는 일괄적으로 수정하는 `PUT`을 많이 사용
              <SPAN>
	。**`멱등성`을 `보장`하지 않는다.**

        
> **```Delete``` : Delete**
                <span>
     `DELETE /user/1`
      ▶ `데이터 삭제`가 목적이므로 `Request Body`와 `Content-Type`이 비워져있음
                <span>
      。`서버 자원`을 삭제하도록 명령하는 `Method`
     。**`멱등성 보장`**
 

        
        
 > **`OPTIONS`**
          。`Server`의 특정 `자원`에서 `접근`이 허용되는 `HTTP Method`를 물어보는 용도의 `메서드`
          ▶ 실제 `Http Request` 전 `Preflight Request`에 포함되어 해당 `resource URL`에서 사용할 수 있는 `HTTP Method`가 무엇인지 묻는 용도로 활용
<SPAN>
> **`HEAD`**
  。`서버 자원`의 `헤더`( `메타데이터` )를 획득하는 `메서드`
  <SPAN>
 > **`CONNECT`**
    。`프록시` 동작의 `터널접속`을 변경
    
