---
title: HTTP Status Code
date: 2025-10-23 16:19:29 +0900
categories:
- 컴퓨터네트워크
tags: []
permalink: /posts/http-status-code-e3f1d22fa016/
math: true
render_with_liquid: false
velog_id: 5afd210f-d144-4c53-a1cc-8df71c1f6724
last_modified_at: 2026-12-15 18:13:56 +0900
fa50_velog: true
---
> **`Http Status Code`** : 
。`Spring`에서는 `HttpStatus객체`( `org.springframework.http.HttpStatus` )를 설정하여 `Controller Method`에 `@ResponseStatus`로 설정하여 `클라이언트`에게 return 가능
<SPAN>
  。`클라이언트`에게 `응답` 시 `Status Code` : `Status Phrase`가 함께 제공



> **`1XX` : `Informational` ( 정보제공 )**
。요청 수신 후 처리중에 있음
  ▶ 현재 클라이언트의 요청까지는 처리되었으므로 계속 진행을 지시


> **`2XX` : `Success` ( 성공 )**
。클라이언트의 요청이 서버에서 성공적으로 처리
  <br>
>- **`200`** : `OK` : `요청`이 정상적으로 수행
>- **`201`** : `CREATED` : `POST`로 `요청`이 성공적으로 수행되어 새로운 `Resource`가 생성됨.
>- **`204`** : `No Content` : `클라이언트`의 `요청`을 처리했으나, `응답`할 데이터가 존재하지 않음.


> **`3XX` : `Redirection` ( 리디렉션 )**
。완전한 처리를 위해 추가 동작이 필요한 경우
ex) `요청`한 `URL` 상의 `웹문서`가 이동했으므로 해당 주소로 다시 시도하도록 요청
  <br>
>- **`301`** : `MOVED_PERMANENTLY` :
。 `Request`한 `객체`가 영원히 이동됨
   <span>
     。`객체`의 새로운 `URL`은 `HTTP Response Message`의 `Location 헤더`에 지시됨
 
     
     
     
> **`4XX` : `Client Error` ( 클라이언트 에러 )**
。요청한 내용에 `오류`가 존재하는 경우
     <br>
>- **`400`** : `BAD_REQUEST` : 
。`요청` 자체가 잘못된 경우
。`Client`의 `Request` `구문`이 `문법상 오류` 발생 또는 `Validation Error`이 발생한 경우
      ▶  EX) 요청 메시지 내용이 잘못된 경우
  <BR>
>- **`401`** : `UNAUTHORIZED` : 
。`인증`을 시도했지만  유효한 `자격 증명`이 없기 때문에 `HTTP Request`가 적용되지 않았음
    ▶ `Authetication`에 실패한 경우
<BR>
>- **`403`** : `FORBIDDEN` : 
  。`인증`은 되었으나 `클라이언트`가 `요청`한 `Resource`에 대해 `접근권한`이 없음을 지시 
  ▶ `Authorization`에 실패한 경우
  <BR>
>- **`404`** : `NOT_FOUND` :
  。`HTTP Server`에서 요청한 `Resource`를 발견하지 못한 경우
    <BR>
>- **`405`** : `METHOD NOT ALLOWED`
  。`요청`의 `HTTP 메소드`가 일치하지않음.

      
      
> **`5XX` : `Server Error` ( 서버 에러 ) **
。`요청`에는 문제가 없으나, `서버`에서 문제가 발생한 경우.
ex) `서버 부하` / `DB 처리과정 오류` / `Server에서 Exception`이 발생한 경우.
      <br>
>- **`500`** : `INTERNAL_SERVER_ERROR` : 
。`Server` 내부에서 오류발생 또는 `Exception` 발생
  ▶ `백엔드 개발자`의 실수로 발생하는 부분으로 가장 신경써야하는 `상태코드`
  <BR>
>- **`503`** : `SERVICE_UNAVAILABLE` :
    。`헬스체크`가 되지않아 `서버`가 다운된 상태
    <BR>
>- **`505`** : `HTTP Version Not Supported` : 
      。`HTTP Request`의 `HTTP Protocol Version`을 `HTTP Server`가 지원하지 않는 경우