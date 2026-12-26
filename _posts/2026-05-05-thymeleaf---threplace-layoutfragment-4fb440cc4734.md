---
title: Thymeleaf - 레이아웃 ( th:fragment, th:replace , layout:fragment )
date: 2026-05-05 23:23:16 +0900
categories:
- Thymeleaf
tags: []
permalink: /posts/thymeleaf---threplace-layoutfragment-4fb440cc4734/
math: true
render_with_liquid: false
velog_id: 29d9c2b2-7c62-495f-aa94-97a4de8d6ddc
last_modified_at: 2026-12-15 21:57:24 +0900
---

> **`Thymeleaf`의 `레이아웃` 기능**
>
> 。`Header`, `Footer` 처럼 `페이지` 이동 시 변하지 않는 `공통 HTML 요소`를 `Fragment`로서 지정하여 중복 없이 재사용 하기 위한 기능
>
> 。`Layout`은 `Fragment`를 포함하는 `몰트` ( `틀` )  
> ▶  `고정`되는 용도의 `Fragment`를 사전에 구축 및 `사용자 작용`에 따라서 변화는 `Fragment`는 변동하도록 설정
>
> 。[~{} 표현식](/posts/thymeleaf-3c23c483d743/)를 통해 확인되는 `경로`는 `src/main/resources/templates` 기준으로 확인

> **`레이아웃` 관련 `속성`**  
> 。`layout:fragment`, `th:replace`

> **`layout:fragment="식별명"`**  
> 。`<main>`에서 설정하여 공통적인 `레이아웃` ( = `틀` )을 구축하고, `페이지`마다 변화하는 `Fragment`만 `상속`을 통해 교체하는 기능  
> ▶ 전체 `공통 페이지 레이아웃`( `header + content + footer` )에서 `부모 layout:fragment 영역`에 `자식 layout:fragment`의 내용을 동적으로 삽입
>
> ```yml
> implementation 'nz.net.ultraq.thymeleaf:thymeleaf-layout-dialect:4.0.1'
> ```
>
> ▶ `layout:fragment`를 사용하기 위한 `의존성`
>
> > **`layout.html` ( 부모 페이지 )**  
> > 。전체 `공통 페이지 레이아웃` 정의 용도  
> > ▶ `공통요소 : <header>, <footer>`의 `Fragment`는 `th:replace`를 통해 가져오고, `변동요소 : <main >`
> >
> > ```html
> > <header th:replace="~{fragments/header :: header}"></header>
> > <!---->
> > <main layout:fragment="content"></main>
> > <!---->
> > <footer th:replace="~{fragments/footer :: footer}"></footer>
> > ```
> >
> > ▶ `<main layout:fragment="content"></main> 영역`은 `페이지 교체` 시마다 `자식 layout:fragment 내용`이 동적으로 삽입
>
> > **`home.html` ( 자식 페이지 )**  
> > 。`View Resolver`에 의해 `home.html`이 식별된 경우, `layout.html` ( = `~{layout/layout}` )의 `부모 <main layout:fragment="content">`에 해당 `<div layout:fragment="content">` 내용을 삽입하여 렌더링.
> >
> > ```html
> > <html layout:decorate="~{layout/layout}">
> > <!---->
> > <div layout:fragment="content">
> >     홈 화면
> > </div>
> > <!---->
> > </html>
> > ```

> > **`Java`에서 호출하는 경우**
> >
> > ```java
> > @GetMapping("/home")
> > public String home() {
> >     return "home";
> > }
> > ```
> >
> > ▶ `View Resolver`에 의해 `home.html`이 참조되는 경우 해당 `layout.html`을 기반으로 `home.html`의 `<div layout:fragment="content"> 내용`이 삽입되어 `렌더링`

> **`th:fragment ="조각명"`**  
> 。선언된 `태그`를 `fragment`로 등록하는 `속성`  
> ▶ 주로 `Header` / `Footer` 등의 `조각`을 선언 시 활용
>
> 。다른 `페이지`에서 `<div th:replace="layout/header :: topbar"> 태그`에 의해 재사용

> **`th:replace="~{경로/html파일명 :: Fragment명}"`**  
> 。선언된 `태그`를 다른 `HTML Fragment`로 통째로 교체하는 `속성`
>
> > **`th:fragment="Fragment명"`**  
> > 。선언된 `태그`는 `Fragment` 역할을 수행하며 이후 `th:replace`에 의해 호출되어 교체
>
> > **`header.html`**
> >
> > ```html
> > <header th:fragment="header">
> >     <h1>My Site</h1>
> > </header>
> > ```

> > **`layout.html`**
> >
> > ```html
> > <header th:replace="~{fragments/header :: header}"></header>
> > ```
> >
> > ▶ `header.html`의 `th:fragment="header"`에 해당하는 `fragment`로 교체