---
title: JSP Model1 , Model2 , MVC
date: 2025-10-17 23:27:11 +0900
categories:
- 객체지향 / 디자인 패턴 / 웹아키텍처
tags: []
permalink: /posts/spring-mvc-model-1-model-2-architecture-4deec5a5ca53/
math: true
render_with_liquid: false
velog_id: 6ea51d66-ba0b-4993-a732-3062245e35fa
last_modified_at: 2026-05-04 09:04:54 +0900
image:
  path: /assets/images/velog/8f877b29c8e8349907228c0f3988fed197cacda399a069a4a764c702a7f99f6b.png
---

> **`JSP Model1 Architecture`** :
。`Controller` 없이 `JSP`만 사용하는 Architecture.
   ▶ `Client`의 `요청`에 대한 `View`, `Controller`를 담당하는 모든 코드를 `JSP`에서 모두 구현하는 구조를 가짐. 
![](/assets/images/velog/714b33a3fffa73094132e72b1f227ed7e2fccc2ecb3a1841a28bc696abe9acf7.png)
>> **`Model 1` 장단점**
>>- **장점** :
。구조가 단순하여 직관적
<br>
>>- **단점** :
。`view 코드`와 `logic 처리`를 위한 `Java 코드`가 섞여 `JSP 코드` 자체가 복잡하고 유지보수가 어려움.


> **`JSP Model2 Architecture`** :
。`Web Application` 개발에 `MVC 패턴`을 도입한 구조.
![](/assets/images/velog/736cf79bf87f80fe8a541cd285849a7c8877ce5bf8fc822dc1e8477c2c0fdec8.png)
。`DB Query` : `Model`
。`view logic` : `View` 
。`business logic` : `Servlet`
      <span>
▶ `Model1`과 달리 **`logic`의 처리가 `View`, `Controller`, `Model`**로 독립적으로 분리되어 `유지보수성` 증진
>> **`MVC 디자인패턴`**
。`Web Application` 개발 시 개발영역을 `MVC`로 독립적으로 구분하여 각 `역할`에 맞게 코드를 작성하는 `디자인패턴`
  ▶ 해당 `디자인패턴`을 사용한 사례 :  `Spring MVC`
        <span>
。**`UI`와 `Business logic`을 분리하여 각각의 `logic`을 서로 독립된 `계층`으로 구분**
          ▶ `View`에서 `코드 수정` 시 `Model`의 `코드 수정`이 필요없으므로 `유지보수 용이`
        ▶ `Business Logic` : `프로그램`에서 `Request`에 대한 처리나 특정 기능 수행을 위한 데이터를 처리하는 `실질적인 Logic`
>>![](/assets/images/velog/2164514dd0d777a7ec25ed11e8ed07a0e4fafcfa4efb172e97170e7d272a7af0.png)
>>- **`Model`** : ( `ModelMap` )
。`Controller`에서 `클라이언트`로부터 `요청`을 수신 시 `요청사항`을 처리하는 역할을 수행
  ▶ 처리한 작업 결과를 `Model`( `ModelMap` 등 )을 통해 `JSP`에 표시하여 `클라이언트`에게 `응답`
        <br>
>>- **`View`** : ( `JSP` , `Thymeleaf` )
。`View`는 `UI`를 의미
。`Client`의 `Request`에 대한 처리결과를 `View` 를 이용하여 `User`에게 화면을 통해 지시
          <SPAN>
 。`Spring`은 `SSR 방식`을 이용하여 서버에서 `템플릿 엔진`을 통해 `HTML`을 렌더링하는 `풀스택 프레임워크`지만, 현재는 `CSR` 방식을 활용하여 `프론트엔드 어플리케이션` ( `리액트` )을 통해 `클라이언트`에게 `화면`을 제공하는 방식으로 대체
      <br>
>>- **`Controller`** : ( `Servlet` 혹은 `@Controller`)
   。`클라이언트`의 `요청`을 직접 전달받아 적합한 `Model`로 전달하는 `엔드포인트`
            <span>
。 `Model`에서 동적으로 생성한 `데이터`가 구축 된 경우 `View`로 전달하는 역할을 수행


          
> **`Model2 Architecture` - `Front Controller Pattern`**
   ![](/assets/images/velog/b85ef99b341758170e08333383d02be6347f5f0553c08b1b311356a13d7ecd1c.png)
。기존 `Model 2` 구조에서 모든 `Servlet`의 `공통기능`을 따로 수행하는 **`Front Controller`** 를 추가.
▶ `Spring MVC`가 사용하는 패턴과 구조상으로 동일. ( `Dispatcher Servlet` )
          <span>
**`Front Controller`** : 
。`Client`로부터 `Server`로 전송되는 모든 `Http Request`를 적합한 `Controller` 또는 `View`로 중계하는 하나의 **`Main Controller`**.
▶ 수신한 모든 `HttpRequest`를 적절한 `Contoller`, `View`로 전달하여 처리
            <span>
。모든 `Servlet`( = `Controller` )의 `공통기능`은 `Front Controller`에서 구현되어있음.
              

  

 
              
              