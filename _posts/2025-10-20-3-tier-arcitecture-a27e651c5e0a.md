---
title: 3-Tier Architecture / 계층 간 CPU, 메모리 점유
date: 2025-10-20 15:17:02 +0900
categories:
- 객체지향 / 디자인 패턴 / 웹아키텍처
tags: []
permalink: /posts/3-tier-arcitecture-a27e651c5e0a/
math: true
render_with_liquid: false
velog_id: 2bf7634f-ee80-4d52-9790-f1570d0432f9
last_modified_at: 2026-11-14 06:27:29 +0900
fa50_velog: true
---
> **`3계층 구조` ( `3-Tier Architecture` )**
  。`Application`을 3개의 독립적인 계층( `Web` , `Business` , `Data` )으로 분할하여 관리하여 유지보수와 확장성을 증진
  <span>
。**`레이어드 아키텍처` 중 하나로서 `Presentation Layer -> Business Layer -> Data Layer` 순으로 `단방향 의존성`을 가져야한다.**
  ▶ `Data Layer`( `DB` )가 `Business Layer`( `Spring` )를 의존하면 안된다.
![](../images/9454908914901aa44bee8ee2136f050b39a824c6e2cebe6f6890e5cb3a5dc599.png)
  
  
> **`Presentation Layer`( = `Web Layer` )**  : `Front-End`
  。`Client`가 `Application`과 상호작용하는 계층.
 。사용자의 `HTTP Request`를 받아 `Business Layer`로 전달 및 `Business Layer`로 부터의 `HTTP Response`를 받아 사용자에게 적절한 Type( `JSON`, `XML` 등 )으로 출력. 
 。웹사이트의 `UI/UX`와 인증 및 보안기능 처리를 수행
  <span>
 ex) `HTML , React` 등의 `Front-end`의 `View Logic` , `REST API`를 위한 `JSON Conversion` 기능을 포함
  ▶ `Front-End`에서 Client가 버튼을 눌러서 `Axios API` `HTTP Request`를 전송 ( `GET /URL` )
    <BR>
   >- **`Presentation Layer`는 `CPU 자원`을 많이 소모**
    。`프론트엔드`는 작업 중 `CPU`와 `메모리` 중에서 `CPU 자원`의 점유 비중이 많다.
      ▶ 단 `SPA`처럼 `클라이언트`에서 `데이터`를 많이 사용하거나 `WebGL`을 사용 시 `메모리 점유`가 증가
    <SPAN>
    >**`CPU 점유` 작업**
    。`브라우저`에서 `JS / CSS / DOM 렌더링` 등 대부분의 작업이 `CPU`를 소비
      ▶ 복잡한 `애니메이션` 등의 연산이 많을 경우 `CPU 부담` 증가
    <SPAN>
    >**`메모리 점유` 작업**
      。`DOM요소 / 캐시데이터 / 렌더링 데이터` 등으로 `메모리 점유` 
      ▶ `WebGL`등의 `그래픽 작업`을 통해 `메모리`의 사용량이 클 경우 `브라우저 성능` 저하 발생

      
  > **`Business Layer`( = `Service Layer` )** :  `Back-End`
  。`Application`의 핵심 `Business Logic`을 처리하는 계층
  ▶ `Web Layer`와 `Data Layer`를 중개하는 역할을 수행.
  <span>
  。`Web Layer`에서 전달된 Client의 `HttpRequest`를 검증 및 데이터 처리, `Transaction` 관리 등의 기능을 수행.
  。`Security` , `logging` , `Exception` 등의 기능도 수행.
    <span>
    ex) `Spring Boot`의 `@Component`의 `@Service` , `@Controller` , `@Repository` 패턴
      ▶ `Web Layer`에서의 `API`요청을 받아 `Business Logic`을 수행하여 데이터검증, 보안검증 후 `Data Layer`에 Data를 요청 및 `DB`에서 가져온 데이터를 가공 후 `Web Layer`로 `HTTP Response`로서 전달.
<BR>
  >- **`Business Layer`는 `CPU 자원`과 `메모리`를 모두 많이 사용**
  。`캐싱`이 많은 경우 `메모리 의존도`가 높아지고, `CPU 집약`적인 작업(ex. `AI 모델` 추론)이 있으면 `CPU 부담`이 증가
    <SPAN>
    >**`CPU 점유` 작업**
    。`클라이언트 요청 처리`, `비즈니스 로직 실행`, `암호화/복호화`, `데이터 변환`, `직렬화` 등.
    <SPAN>
    >**`메모리 점유` 작업**
      。`캐시` (ex: `Redis`), `세션 데이터`, `API 응답` 생성 시 사용.
      ▶ 해당 데이터들의 비중이 늘어날수록, 그만큼의 `주기억장치`를 점유하므로
      
      
      
      
      
      
  > **`Data Layer`( = `Persistence Layer` )** : `DB`
    。데이터의 저장 및 관리역할을 수행하는 `Persistence Logic`을 처리하는 계층
    <span>
    。`DB`와 상호작용하여 데이터의 `CRUD`를 수행.
      <span>
    。`Business Layer`에서 요청한 데이터를 효율적으로 제공.
      ex ) `ORM` ( `JPA` , `Hibernate` 등 )
    ▶ `Business Layer`에서 요청한 데이터를 `DB`에서 조회하여 다시 `Business Layer`로 반환. 
      <br>
    >- **`Data Layer`는 `메모리 자원`을 많이 소모**
    。`프론트엔드`는 작업 중 `CPU`와 `메모리` 중에서 `메모리`의 점유 비중이 많다.
     ▶ `메모리 부족 상태`에서는 `CPU`와 `디스크 I/O 부담`이 증가
    <SPAN>
    >**`메모리 점유` 작업**
      。`디스크 I/O`를 줄이기 위한 `인덱스 캐싱`, `쿼리 결과 캐싱`, `버퍼 풀` 등을 사용하여  `메모리`를 많이 점유
    <SPAN>
    >**`CPU 점유` 작업**
    。`쿼리 실행`, `인덱스 검색`, `데이터 처리`(예: `JOIN, GROUP BY` 등) 시 CPU도 사용.