---
title: API
date: 2025-10-23 17:48:38 +0900
categories:
- CS/웹 관련 공부
tags: []
permalink: /posts/api-rest-api-b0d6f55ca10d/
math: true
render_with_liquid: false
velog_id: 75101cf0-cc3b-45bd-bfa0-b91bb3815ffe
last_modified_at: 2026-11-14 05:11:27 +0900
fa50_velog: true
---
> **`API` ( Application Programming Interface )** : 
。`어플리케이션`간 원활하게 통신할 수 있도록 만든 `인터페이스`
▶ 모든 접속을 표준화하므로 `클라이언트`의 `플랫폼` ( `OS, HW` )에 관계없이 동일한 `접근방법`을 가진다.
<SPAN>
。`API`를 통해 호출 시 항상 일관성이 있는 응답을 보장
<SPAN>
。`Server` 또는 `DB`에 대한 `출입구` 역할
▶ `API`를 통해 `Client`와 `Server` 간 `Request`와 `Response`를 주고받는 방식으로 동작
  <SPAN>
 。`캡슐화` : `클라이언트`가 `API`의 `세부구현`에 대해 전혀 몰라도, **`API Document`**를 통한 간략한 사용법만 확인하여 활용 가능
▶ **`API Document`**가 없는 경우 사용이 거의 불가능.
    <BR>
    > **`API` 종류**
 >- **`Web API`** : 
        。인터넷을 통해 데이터를 주고받는 `API`
        ex ) `REST API`
 <BR>
 >- **`OS API`** : 
   。OS에서 제공하는 API로서 프로그램이 OS 기능을 활용할 수 있게함.
   ex ) `Windows API` , `Linux API`
   <BR>
>- **`Library API`** : 
     。프로그래밍언어에서 제공하는 API로서 개발자가 프로그래밍언어에서 특정 기능을 쉽게 활용할 수 있도록 보조.
    ex ) `Python`의 `math` Library
     <BR>
   >- **`History API`** : `React의 <BrowserRouter>`
       。브라우저가 제공하는 API로서 사용자가 페이지 새로고침을 하지 않아도 브라우저의 URL을 변경 가능.
       ▶ 뒤로가기/앞으로가기 같은 탐색 기능을 사용가능.
       ▶ 해당 API로 `SPA`에서 페이지 리로드가 발생하지 않는 장점이 존재. 