---
title: Intellij - HttpClient의 .http파일을 통해 API 테스트 수행
date: 2026-02-13 16:08:03 +0900
categories:
- Spring 외부 라이브러리
tags: []
permalink: /posts/intellij--http----api-3343a5fa6d60/
math: true
render_with_liquid: false
velog_id: 30d53ee1-10a2-4efb-a7b0-54bd35e5d499
last_modified_at: 2026-12-01 10:38:22 +0900
image:
  path: /assets/images/velog/9de213daab4a43e4ce93a44e28144cff8969a8e97f45999cf934e6ef05fad222.png
---

> **`.http 파일`을 통해 `Controller`의 `API 테스트` 수행**
。`Talend`, `Postman`을 사용할 필요 없이 `인텔리제이`의 `내장 기능`으로 손쉽게 `API 테스트`가 가능.
▶ 단 `인텔리제이 유료버전`에서만 사용가능



 > **`src/test/http`의 `디렉터리 경로` 아래에서 `임의의파일명.http` 작성 후 다음 내용을 작성**
![](/assets/images/velog/9de213daab4a43e4ce93a44e28144cff8969a8e97f45999cf934e6ef05fad222.png)
。`HTTP Method` / `API주소` ( `PathVariable / QueryString`을 포함 ) / `Content-Type`을 다음 양식으로 설정 후 전송
>```java
### 변수 지정
@host = http://localhost:8080
@token = abc123
@name = wjdtn
@id = id1
### GET 작성
GET {{host}}/c01/03?name={{name}}&id={{id}}
Content-Type: application/json
Authorization: Bearer {{token}}
>```
![](/assets/images/velog/a5810b82434c43dd1db05dda1f04888a8dfff912cb5723ca10f68e945d535c3c.png)
▶ 이후 왼쪽 `버튼`을 눌러서 `API 호출` 시  다음처럼 `API 결과`가 도출됨을 확인가능
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  