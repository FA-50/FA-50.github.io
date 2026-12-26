---
title: CSS 선택자 ( 전체, Tag, Class, ID, Group )
date: 2026-04-30 14:59:19 +0900
categories:
- HTML / CSS
tags: []
permalink: /posts/css-----tag-class-id-group-f8d2581e8e5f/
math: true
render_with_liquid: false
velog_id: b6028b65-1d23-4d5b-ad63-504b1039d447
last_modified_at: 2026-11-10 01:20:09 +0900
---

> **`CSS 선택자`( CSS Selector )** :  
> 。`스타일`을 적용할 `HTML 요소`를 선택하는 요소  
> ▶ 특정요소를 선택하여 `스타일`을 적용 가능.
>
> 。동일 `선택자`의 경우 뒤에 오는 내용이 `우선순위`로 적용됨.

> **`선택자 우선순위`** : **`ID 선택자` > `Class 선택자` > `Tag 선택자` > `전체(*)선택자`**

> **`전체 선택자`** : **```* {CSS코드}``` **  
> 。`HTML 문서` 내 모든 `태그 요소`들을 선택해서 `스타일` 설정.
>
> ```
> <head>
>   <style>
>     * {
>       font-weight:bold;
>       color:darkorange;
>     }
>   </style>
>   <title>모든 요소 선택</title>
> </head>
> ```

> **`태그 선택자`** : ```특정태그 {CSS코드}```  
> 。정의한 `태그` 전체에 `CSS`가 반영됨.
>
> ```
> <head>
>   <style>
>     p{
>       color:aqua;
>     }
>   </style>
>   <title>태그선택자</title>
> </head>
> <body>
>   <p>
>     <b>p 태그 선택</b>
>   </p>
> </body>
> ```
>
> 。주어진 이름의 태그를 선택하는 선택자.

> **`Class 선택자` : ```.Class선택자명{css코드명}```**  
> 。`CSS 코드` 정의 시 **```.```**를 붙여 `Class`임을 구분지어줌.  
> ▶  여러개가 존재 가능함!
>
> 。`페이지` 상 여러 `태그 요소`가 동일한 `class`를 지닐수 있다.  
> ▶ 이와 달리, `id 선택자`는 `문서` 내 사용하는 `태그요소`는 `유일`해야한다.
>
> 。`태그 선택자`보다 `우선순위`가 높다.
>
> ```
> <head>
>   <style>
>     .aquaColor{
>       color:aqua;
>     }
>   </style>
>   <title>Class 선택자</title>
> </head>
> <body>
>   <p>
>     <b class="aquaColor">p 태그 관련 선택</b>
>   </p>
> </body>
> ```
>
> 。다른 `선택자`(`태그`, `Class` 등)에 이어서 붙여서 사용이 가능.  
> ▶  `Class 선택자`는 구체적이면 `우선순위`가 높다.
>
> > ex.1 ) **`태그 선택자`에 `class 선택자`**를 붙인 경우
> >
> > ```
> >   <head>
> >   <style>
> >     b{
> >       color: lightblue;
> >     }
> >     b.blue{
> >       color: blue;
> >     }
> >   </style>
> >   <title>Class 선택자</title>
> > </head>
> > <body>
> >   <p>
> >     <b class="blue">태그 + class</b>
> >   </p>
> > </body>
> > ```
> >
> > ▶  ```b.blue{css}``` 선택자를 ```<b class="blue">``` `태그`로 반영
>
> > ex.2 ) **`class선택자`에 `class선택자`**를 붙인 경우  
> > 。요소 태그에서는 **```class = "선택자명 선택자명"```**으로 반영.
> >
> > ```
> > <head>
> >   <style>
> >     .blue{
> >       color:red;
> >     }
> >     .blue.dark{
> >       color:mediumblue;
> >     }
> >   </style>
> >   <title>Class 선택자</title>
> > </head>
> > <body>
> >   <p>
> >     <b class="blue dark">class + class</b>
> >   </p>
> > </body>
> > ```
> >
> > ▶ ```.blue.dark{css코드}```선택자를 ```class="blue dark" 속성```을 가진 `태그`로 반영.
> >
> > ex.3 ) **`태그선택자`에 `class선택자`를 중복**으로 적용
> >
> > ```
> >     b.blue.dark{
> >       color:black;
> >     }
> >   <p>
> >     <b class="blue dark">ID 속성 선택</b>
> >   </p>
> > ```

> **`id 선택자`**  
> 。**```#id명{css코드}```**로 정의.  
> ▶ ```<body>``` 내 ```id="id명"``` 속성으로 정의된 `태그`에 대해 적용됨.
>
> 。`class 선택자`보다 `우선순위`가 높다.
>
> 。`class 선택자`의 경우 `페이지`에서 여러 요소가 동일한 `class`를 가질 수 있지만, `id 선택자`의 경우 각 페이지의 해당 `태그요소`를 `유일`하게 `식별` 시 사용.  
> ▶ `동일 HTML문서`에서 `중복` 금지.
>
> ```
> <head>
>   <style>
>     #blue{
>       color:blue;
>     }
>   </style>
>   <title>ID 선택자</title>
> </head>
> <body>
>   <p>
>     <b id="blue">ID 속성 선택</b>
>   </p>
> </body>
> ```

> **`그룹선택자`**  
> 。여러 `태그요소`들의 `선택자`( `Tag 선택자`, `Class 선택자`, `Id 선택자`)를 반영할 때 사용.
>
> 。선택자를 **`,`**로 구분.
>
> ```
> <head>
>   <style>
>     div , .Class-1 , #ID-1{
>       color:red;
>     }
>   </style>
>   <title>그룹 선택자</title>
> </head>
> <body>
>   <div>
>     <b>그룹선택자 => 태그선택자</b>
>   </div><br>
>   <p>
>     <b class="Class-1">
>       그룹선택자 => Class선택자
>     </b>
>   </p>
>   <p>
>     <b id="ID-1">
>       그룹선택자 => ID선택자
>     </b>
>   </p>
> </body>
> ```