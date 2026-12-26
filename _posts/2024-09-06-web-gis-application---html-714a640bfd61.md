---
title: HTML 개요
date: 2024-09-06 13:53:51 +0900
categories:
- HTML / CSS
tags:
- WebGIS
- 공간정보종합설계
permalink: /posts/web-gis-application---html-714a640bfd61/
math: true
render_with_liquid: false
velog_id: 58dbab8e-a5b6-497f-9289-caf1fa22d7a8
last_modified_at: 2026-07-30 11:20:32 +0900
image:
  path: /assets/images/velog/16276734be132c07a35d509937ba568e1827f95a79ec572eacb761cb50f38bd8.png
---

> ![](/assets/images/velog/c2e3d72437904675c42d127ed033d38a56b9077107c8bed85b1f580915f1076a.png)
>
> 。```HTML``` 문서는 `태그`로 구성된 구조화된 문서  
> ▶ `동적표현`이 불가능하므로, 다양한 폰트, 텍스처, 동적 이미지재현을 표현하기 위한 ```CSS```와 ```JavaScript```를 함께 사용.

> **`HTML` ( Hyper Text Markup Language )**  
> 확장자 포맷 : ```.htm```  ```.html```  
> 。`하이퍼텍스트`를 이용해 `웹페이지` 구성요소를 `구조화`하여 명시하는 언어
>
> 。태그( `<>` )내에 태그를 포함하는 `계층적 구조`  
> ▶ `트리구조`와 유사
>
> 。`HTML 문서`는 `태그`로 구성된 단순한 `text 문서`에 불과하며, `웹브라우저`에서 해당 `문서`의 내용 및 구조를 해석한 후 `View`로서 `화면`에 렌더링.  
> ▶ `content type : text/html` 인 경우 `브라우저`에서 `렌더링`을 시도
>
> > `hyper text`  
> > 。단순한 글자가 아닌, 그 이상의 의미를 가진 `text`라는 의미  
> > ▶ 주로 `링크, 참조`의 역할을 하는 기술

> **```index.html```** :  
> 。`Web Server`가 가장 먼저 참조하는 main `HTML파일`  
> ▶ `웹사이트`의 `default page 역할`을 수행.

> **`semantic 태그`** : `구조`와 `의미`를 이해하기 쉽게하는 용도의 `태그`  
> ▶ 청각장애인에게 특정 `태그`를 강조해서 언급하는 의미
>
> 。`<main>`, `<section>`, `<strong>`, `<nav>` 등이 존재

> **```<head>```** :  
> 。컴퓨터가 식별할 수 있는 문서의 정보( `메타데이터` )를 담는 태그.  
> ▶ 사람이 식별하는 정보가 아님.
>
> 。`<title>`, `<script>`, `<link rel="stylesheet">` 정보 등을 포함.
>
> > **```<title>```** :  
> > 。웹페이지의 제목을 지시하는 태그  
> > 。브라우저의 탭에서 확인 가능.
>
> > **`<meta>`** :  
> > 。문서의 `메타데이터`를 저장.  
> > `charset="문자집합"` : 인코딩 정보를 저장.
> >
> > ex) `<meta charset="UTF-8">`





> **```<body>```** :  
> 。HTML 문서의 Page 요소를 포함.  
> 。HTML문서에는 각각 한개의 ```<body>```만 존재한다.
>
> > **`<header>`** :  
> > 。`HTML`에서 웹페이지의 Header 부분을 정의 시 사용하는 `semantic` 태그.
> >
> > 。`<header>`가 포함하는 내용
> >
> > 로고, 제목, `navigation bar` , 소개문 등

> > **`<footer>`** :  
> > 。`HTML`에서 Webpage의 footer 부분을 정의 시 사용하는 `semantic` 태그.  
> > 。 `<footer>`가 포함하는 내용  
> > 연락처정보, 저작권안내, 관련페이지 link , 소셜미디어 link, 작성자 정보 등
>
> > **```<h1> ~ <h6>```** : heading  
> > 。page, section , 주요 요소의 제목에 사용되는 태그  
> > 。숫자가 높을 수록 낮은 단계의 제목

  <h1>h1</h1> <h6>h6</h6>

> > **```<p>```** :  
> > 。**문단** 역할을 하는 태그.  
> > 。```<p>```태그끼리는 자동으로 줄바꿈이 적용.
>
> > **```<br>```** : <br>
> > 。**줄바꿈** 역할을 하는 태그.  
> > 。원하는 횟수로 줄바꿈 적용 시 ```<br><br><br>...```으로 연속으로 적용.  
> > => 줄바꿈은 CSS에서도 처리가 가능하므로 남용은 자제.  
> > 。닫는 태그가 필요없는 특징이 존재.
>
> > **```<hr>```** : `a horizontal rule`  
> > 。`Web Page`에 `가로`로 선을 긋는 `태그`
> >
> > 。다른 `Contents`를 구분하는 역할.
>
> > **```&nbsp;```** :  
> > ex ```안&nbsp;&nbsp;녕?``` : 안&nbsp;&nbsp;녕?  
> > 。글자사이에 공백을 주는 역할.

> **`인용문` 관련 태그**
>
> > **```<blockquote>```**  
> > 。내용 `텍스트`가 긴 `인용문`일 경우 사용하는 태그.  
> > 。텍스트가 들여쓰기가 적용된 것으로 표현됨.  
> > 。```cite``` 속성으로 출처 표기.
> >
> > **```cite = "URL" ```**  
> > 。인용문의 출처 URL을 표현.
>
> > **```<q>```**  
> > 。내용 텍스트가 짧은 인용문일 경우 사용하는 태그.
> >
> > **```cite = "URL" ```**  
> > 。인용문의 출처 URL을 표현.
>
> > **```<cite>```**  
> > 。저작물의 출처 표기용으로 사용되며 제목을 반드시 포함해야함.
>
> > **```<mark>```** :  
> > 。인용문 중 하이라이트 부분 or 사용자 행동과 연관된 곳을 표시하는 태그
> >
> > ```
> >   <mark>인용문</mark>
> > ```
> >
> > => <mark>인용문</mark>
>
> > **```<abbr>```**  
> > 。준말 / 머릿글자 표시  
> > ```title = ""```  
> > 。내부요소텍스트에 커서를 댈 경우 나오는 문장
> >
> > ```
> >   <abbr title="Hypertext Markup Language">HTML</abbr>
> > ```
> >
> > =>  <abbr title="Hypertext Markup Language">HTML</abbr>

> **`목록`을 표현하는 태그**
>
> > **```<ul>```** : `unordered list`  
> > 。`순서`가 없는 `HTML list`를 정의 시 사용.
> >
> > 。해당 요소에 속하는 각 항목은 ```<li>```요소를 통해 표현
>
> > **```<ol>```** : ordered list  
> > 。순서가 존재하는 `HTML list` 정의 시 사용.
> >
> > 。속성을 통해 시작되는 `숫자`, `대/소 로마문자` , `알파벳 대/소문자` 순서 설정이 가능
> >
> > **`reversed`**  
> > 。역순으로 표현
> >
> > **```type = "A"```**  
> > 。순서로 배정할 문자 or 숫자를 설정.  
> > 。```type```에 들어올 수 있는 값 : ```1  , I , i , A , a```
> >
> > **```start = "1"```**  
> > 。설정된 문자 or 숫자의 몇번째부터 시작할건지 설정.

> ex. ```<ol type="A" start="3">``` :  
> 。알파벳 대문자 3번째부터 시작으로 설정.  
> 。태그 내부에 ```<li>```가 4개가 정의 된 경우.

  <ol type="A" start="3">
      <li>1</li>
      <li>2</li>
      <li>3</li>
      <li>4</li>
  </ol>

> > **```<li>```** : `list item`  
> > 。상위 목록 태그(```<ol>, <ul>, <menu>```)의 `자손 태그`로서 목록의 `item`으로 표현됨.

> `용어 정의 태그`
>
> > **```<dl>```** : `Description-List`  
> > 。반드시 하나 이상의 ```<dt>``` or ```<dd>```를 포함.
> >
> > 。````<div>,<dt>,<dd>````가 아닌 요소를 포함하면 안됨.
>
> > **```<dt>```** : Description-Term  
> > 。**용어**를 작성
> >
> > 。```<dl>``` 밖에서 독립적으로 사용이 불가능.
>
> > **```<dd>```** : Description-Description  
> > 。**용어의 정의**를 작성.
> >
> > 。```<dl>``` 밖에서 독립적으로 사용이 불가능.

> 사용 례
>
> ```
>   <dl>
>     <dt>용어</dt>
>     <dd>정의</dd>
>   </dl>
> ```

  <dl>
    <dt>용어</dt>
    <dd>정의</dd>
  </dl>



> **table 태그**  
> [활용](/posts/spring-boot-3-spring-framework-6-section-7-ba0bb45c846c/)
>
> > **```<table>```** :  
> > 。html에서 표를 구현 시 기본적으로 table 태그 안에 tr, td, th를 넣어 행, 열, 제목을 지정하여 표를 구축.  
> > 。반드시 레이아웃이 아닌, 표 용도로만 사용.

> **```<table>``` 자손태그**
>
> > **```<caption>```** : 표 설명 혹은 제목
>
> > **```<tr>```** table row : 행  
> > 。 `<table>`의 `<tr>`요소의 자식으로 `<button>`등의 요소를 직접 설정할 수 없으며, `<tr><td><button/></td></tr>` 으로, 계보의 중간에 `<td>`를 경유하여 설정.
>
> > **```<td>```** table data column :  
> > 。행의 내용  
> > ▶ ```<td colspan="2" rowspan="2">``` :  중복적용 가능.
> >
> > **```colspan="값"```** : 열병합  
> > 。```<td colspan="2">``` : 열을 맞추기 위해 열 2개 삭제.
> >
> > **```rowspan="값"```** : 행병합  
> > 。```<td rowspan="3">``` : 행을 맞추기 위해 3개의 ```<tr>```의 해당 ```<td>``` 한개씩 삭제.
>
> > **```<th>```** table header :  
> > 。row, col의 헤더  
> > 。`bootstrap` 설정 시 `<td>`보다 강조되어 표현됨.
> >
> > **`scope = "row or col"`**  
> > 。각 ```<th>``` 부분이 ```<td>``` 등의 데이터 요소의 header로 지정.
> >
> > 。```<th scope="col">``` 적용 시 화면상 변화는 없으나, screen reader로 읽는 사용자에게 지시됨.
>
> > **```<thead>```** : 머리글  
> > 。테이블의 헤더 부분
>
> > **```<tbody>```** : 본문  
> > 。테이블 본문
>
> > **```<tfoot>```** : 꼬리말  
> > 。테이블의 푸터 부분

> 예시
>
> ```html
>   <head>
>   <link rel="stylesheet" href="https://showcases.yalco.kr/html-css/01-06/table.css">
>   <title>Document</title>
> </head>
> <body>
>   <table class="table">
>     <caption>안녕하세요</caption>
>     <thead>
>       <tr>
>         <th scope="col">b</th>
>         <th scope="col">c</th>
>         <th scope="col">c</th>
>         <th scope="col">c</th>
>       </tr>
>     </thead>
>       <tbody>
>         <tr>
>           <th scope="row">r</th>
>           <td colspan="2" rowspan="3">1</td>
>           <td>3</td>
>         </tr>
>         <tr>
>           <th scope="row">r</th>
>           <td>6</td>
>         </tr>
>         <tr>
>           <th scope="row">r</th>
>           <td>9</td>
>         </tr>
>       </tbody>
>       <tfoot>
>         <tr>
>           <th scope="row">r</th>
>           <td>10</td>
>           <td>11</td>
>           <td>12</td>
>         </tr>
>       </tfoot>
>   </table>
> </body>
> ```
>
> ![](/assets/images/velog/4833c2b8e0a45c6438498a31c07142336a036803d7874868cb0480a55ed6ecd1.png)

> 기본 태그
>
> > **```<b>```** <b>ex</b> , **```<strong>```** <strong>ex</strong> :  
> > 。내용의 글씨를 굵게 설정하는 태그로서 ```<strong>```의 경우 `semantic 태그`로서 내용이 중요하다는 의미를 추가적으로 내포.  
> > ▶ ```<b>``` 대신 **```<strong>```** 사용
>
> > **```<i>```** <i>```ex```</i> , **```<em>```** <em>ex</em> :  
> > 。내용의 글씨를 기울이도록 설정하는 태그로서 ```<em>```의 경우 추가적으로 내용의 중요성을 강조.  
> > ▶ ```<i>``` 대신 ```<em>``` 사용
>
> > **```<dfn>```** : <dfn>dfn태그</dfn>  
> > 。특정 맥락에서 정의, 설명하는 용어를 표현할 때 사용.
> >
> > 。```<em>``` 태그와 유사.
>
> > **```<kbd>```** : <kbd>ctrl</kbd> + <kbd>c</kbd>  
> > 。키보드 입력을 나타낼 때 사용.
>
> > **```<small>```** : 보다<small>작게</small>  
> > 。텍스트를 작게 표현할 때 사용.
> >
> > 。`CSS`에서 사용이 원활.
>
> > **```<sup>```** A<sup>ex</sup> :  
> > 。`윗첨자` ( `지수, 서수` 인 경우 적용. )
>
> > **```<sub>```** A<sub>ex</sub> :  
> > 。`아래첨자` ( `각주, 변수, 화학식`인 경우 적용 )
>
> > **```<u>```** <u>ex</u> :  
> > 。`CSS`와 함께 적용하여 `철자 오류`를 강조하는 태그 역할.
>
> > **```<s>```** <s>ex</s> :  
> > 。더 이상 유효하지않은 정보를 표시할 경우 내용을 `취소선`과 함께 나타내는 `태그`
>
> > **```<pre>```** :  
> > 。미리 `정의된 서식`의 `텍스트`를 정의할 때 사용하는 `태그`
> >
> > 。```<pre>```태그 내에서는 텍스트 작성 시 space, tab, enter 등이 반영된다.  
> > ▶ 공백, 탭, 줄바꿈 등이 그대로 보존되어 텍스트가 원본형태로 지시되도록 표현.  
> > ▶ 주로 코드블록, 고정폭 텍스트 표현 시 사용.
> >
> > 。단. `screen reader`는 ```<pre>```태그 내용을 읽지 않음.

<pre>
    ,d888a                          ,d88888888888ba.  ,88"I)   d
    a88']8i                         a88".8"8)   `"8888:88  " _a8'
  .d8P' PP                        .d8P'.8  d)      "8:88:baad8P'
  ,d8P' ,ama,   .aa,  .ama.g ,mmm  d8P' 8  .8'        88):888P'
  ,d88' d8[ "8..a8"88 ,8I"88[ I88' d88   ]IaI"        d8[        
  a88' dP "bm8mP8'(8'.8I  8[      d88'    `"         .88          
  ,88I ]8'  .d'.8     88' ,8' I[  ,88P ,ama    ,ama,  d8[  .ama.g
  [88' I8, .d' ]8,  ,88B ,d8 aI   (88',88"8)  d8[ "8. 88 ,8I"88[
  ]88  `888P'  `8888" "88P"8m"    I88 88[ 8[ dP "bm8m88[.8I  8[
  ]88,          _,,aaaaaa,_       I88 8"  8 ]P'  .d' 88 88' ,8' I[
  `888a,.  ,aadd88888888888bma.   )88,  ,]I I8, .d' )88a8B ,d8 aI
  "888888PP"'        `8""""""8   "888PP'  `888P'  `88P"88P"8m"
  </pre>

> > **```<span>```** : **inline**  
> > 。`HTML 문서` 내 `가로줄`의 `태그 너비`만 차지하는 `태그`
>
> > **```<div>```** : **division : block**  
> > 。`HTML 문서` 내 한 `가로줄 전체`를 차지하는 `태그`
> >
> > 。```<div>```, ```<span>```은 모든 유형의 `HTML 태그`들을 포함 할 수 있다.
> >
> > **```id = " "```** : `전체 Page`에서 특정 `id` 당 오직 한개의 `tag`에만 적용 가능.  
> > ▶  `태그`에 `유일한 이름`을 선언할 때 사용.
> >
> > **```class = " "```** : `전체 Page`에서 특정 `class`를 여러 `태그`에 적용이 가능.  
> > ▶  같은 유형의 태그들을 `클래스`별로 분류 시 사용.
>
> > **`<aside>`** :  
> > 。`웹페이지`의 주요 `Contents`와 간접적으로 관련된 `보조 Contents`를 표현 시 사용.  
> > ▶ 일반적으로 `사이드바, 광고, 관련링크, 저자정보, 추천콘텐츠` 등을 배치 시 활용.
>
> > **`<main>`** :  
> > 。`웹페이지`에서 가장 중요한 `주요 Contents`를 포함하는 `HTML Semantic tag`  
> > ▶ 한 `페이지`에 하나만 사용하는게 원칙이며, `<Header>`, `<nav>` , `<footer>`와는 별개

> **```<nav>```** :  
> 。`HTML 문서`에서 `navigation bar`을 정의하기위해 사용하는 `태그`  
> ▶ ``주요 탐색블록``으로 구성된 영역으로서 다른 `웹페이지`로 연결 혹은 현재 웹페이지의 `Contents 내부`로 연결되는 `link`가 존재하는 영역.
>
> **bootstrap의 ```class=""```** 관련  
> 。해당 class들의 경우, bootstrap에서 사전에 정의된 JS , CSS class
>
> ```html
> <nav class="navbar navbar-expand-md navbar-light bg-light mb-3 p-1">
>     <a class="navbar-brand m-1" href="https://velog.io/@wjdtn747/posts">wjdtn747</a>
>     <div class="collapse navbar-collapse">
>         <ul class="navbar-nav">
>             <li class="nav-item"><a class="nav-link" href="/login">Home</a></li>
>             <li class="nav-item"><a class="nav-link" href="/list-todo">Todos</a></li>
>         </ul>
>     </div>
>     <ul class="navbar-nav">
>         <li class="nav-item"><a class="nav-link" href="/logout">Logout</a></li>
>     </ul>
> </nav>
> ```
>
> > **```navbar-color```** : navbar 내부 글자색 설정 ( light, dark, ... etc )
>
> > **```bg-color```** : navbar 배경 색상 설정 ( light, dark, ... etc )
> >
> > 。```bg-color``` , ```navbar-color```를 임의 색상으로 지정한 후 ```<nav>```태그 내에 ```style``` 속성으로 CSS코드를 지정하여 다음처럼 ```style="bckground-color:해쉬태그 !important;"```를 정의하여 색상을 지정.
> >
> > 。```!important``` : 다른 `css class`의 속성을 `overwrite`할때 선언하여 사용.

ex) 

```html
<nav class="navbar navbar-light" style="background-color: #e3f2fd !important;">
```

  ▶ 설정을 영구적으로 적용해야할 경우, `css파일`의 `css코드` 자체를 수정.

> > **```mb-3```** : 하단의 `여백`의 정도를 설정 (1, 2, 3, 4)
>
> > **```navbar-brand```** :  
> > 。`회사명, 로고` 등을 배치하는 역할  
> > ▶ `이미지 삽입` 가능.
>
> > **```navbar-expand-lg```** :  
> > 。`네비게이션바`가 특정 크기에서 줄어들고 커지는지의 기준을 정의. ( **`small, medium , large`** )  
> > ▶ 해당 기능 사용 시 `lg` 기준으로 화면이 `lg 크기 이상`일 경우 `네비게이션바`가 `수평정렬`하고, 그보다 작은 화면에서는 `네비게이션바`가 `수직정렬`.
>
> > **```collapse```** :  
> > 。`bootstrap`의 일부로 특정 요소들을 숨기거나 드러내게 하는 class  
> > ▶  `반응형 Web`이 일정 크기 이하로 줄어들 경우 다수의 `navigation item`을 하나의 `아이콘` 내부로 숨기게함.
> >
> > 。`collapse 되는 부분`일 경우 ```div```에서 ```class="collapse navbar-collapse"```로 적용하며 이를 통해 `navbar`가 `collapse` 되는 부분으로 `navbar-expand` 기준으로 화면이 최소화 될 경우 인식하여 숨겨준다.
>
> > **```fixed-bottom```**  
> > 。`네비게이션바`를 하단으로 고정시키는 역할을 수행
> >
> > ![](/assets/images/velog/6963755778fd7e252f9a70a27beccf19dc7d26c11f8c13d3dc0401a256cc25b1.png)

> **```<img>```** :  
> 。이미지 삽입 태그
>
> > **`src = "이미지파일경로"`**  
> > 。`이미지 파일 경로`  
> > ▶ `절대경로 / 상대경로` 사용.
>
> > **`alt = "대체 텍스트"`**  
> > 。`원본파일 무효` 시 `대체용 텍스트`로 사용됨.
> >
> > ![](/assets/images/velog/f04d84f5439d65ad80181377466c44e202bb5cadd4c4006723fc002dd9c9f0e0.png)
>
> > **`title = "툴팁 텍스트"`**  
> > 。`툴팁텍스트` : `이미지`에 `커서`를 놓을때 나오는 설명.  
> > ▶ ```alt```와 같은 내용을 작성하는건 지양.
>
> > **`width = "픽셀단위정수"`**  
> > 。`이미지 너비`
>
> > **`height = "픽셀단위정수"`**  
> > 。`이미지 높이`
> >
> > ```
> >   <img src="https://velog.velcdn.com/images/wjdtn747/post/9c5cae95-d4a4-44a4-aefd-0bda07e3ff9f/image.png" alt = "이미지 설명" title="이미지" width=300 height=300>
> > ```

  <img src="https://velog.velcdn.com/images/wjdtn747/post/9c5cae95-d4a4-44a4-aefd-0bda07e3ff9f/image.png" alt = "이미지 설명" title="이미지" width=300 height=300>

> > 다른 곳으로 이동하는 링크

> **```<a>```**  
> 。```<a>```는 `다른 페이지` or `페이지 내 다른 요소`로 이동 용도로 `하이퍼링크`를 사용하는 `태그`
>
> > **```href = "연결할 주소"```** : `href 속성`은 `링크된 페이지`의 `목적지 URL`을 명시
>
> > **```class= "btn"```** :  
> > 。`class 속성`을 통해 `버튼`을 정의 가능.
>
> > **```target="옵션"```**
>
> > **`download`** :  
> > 。`<a href="./파일" download>` 설정 시 해당 `파일`을 다운로드
> >
> > **```target="_self"```** : **default값**  
> > 。현재 창에서 페이지 연결.
> >
> > **```target="_blank"```** :  
> > 。새 창으로 페이지 연결  
> > ▶ `새창으로 연결`을 사전에 `text` or ```<img>```의 `alt 속성` 등으로 설정하여 명시
> >
> > **```target="_parent"```** :  
> > 。```<iframe>```사용 시 `부모 프레임`으로 연결
> >
> > **```target="_top"```** :  
> > 。```<iframe>```사용 시 `최상위 프레임`으로 연결
>
> > **하나의 페이지에서 다른 페이지로 연결하는 경우.**
> >
> > ```
> >   <body>
> >   <!-- a[href target] + tab -->
> >   <a href="https://www.naver.com/" target="_self">
> >     네이버로 이동
> >   </a>
> >   <a href="https://www.naver.com/" target="_blank">
> >     <!-- _blank 에 의해 새탭으로 연결되는것 표시.-->
> >     <img src="https://mml.pstatic.net/www/mobile/edit/20240320_1095/upload_17109012439022q3Q5.gif" alt="네이버(새탭)">
> >   </a>
> > </body>
> > ```

  <body>
  <!-- a[href target] + tab -->
  <a href="https://www.naver.com/" target="_self">
    네이버로 이동
  </a>
  <a href="https://www.naver.com/" target="_blank">
    <!-- _blank 에 의해 새탭으로 연결되는것 표시.-->
 <img src="https://mml.pstatic.net/www/mobile/edit/20240320_1095/upload_17109012439022q3Q5.gif" alt="네이버(새탭)">
  </a>
</body>

> > **동일 페이지에서 다른 ID가 부여된 태그로 이동하는 경우**  
> > 。**```<a> 속성```**에 **`href = "#ID값"`** 정의  
> > ▶ `태그 요소 ID`는 반드시 고유
> >
> > ```
> >   <body>
> >   <a href="#ID_5">
> >     <em>기울임&요소로 이동.</em>
> >   </a>
> >   <p id="ID_1">id : 1</p>
> >   <p id="ID_2">id : 2</p>
> >   <p id="ID_3">id : 3</p>
> >   <p id="ID_4">id : 4</p>
> >   <p id="ID_5">id : 5</p>
> >   <p id="ID_6">id : 6</p>
> >   <p id="ID_7">id : 7</p>
> >   <p id="ID_8">id : 8</p>
> >   <p id="ID_9">id : 9</p>
> >   <p id="ID_10">id : 10</p>
> > </body>
> > ```

  <body>
  <a href="#ID_5">
    <em>기울임&요소로 이동.</em>
  </a>
  <p id="ID_1">id : 1</p>
  <p id="ID_2">id : 2</p>
  <p id="ID_3">id : 3</p>
  <p id="ID_4">id : 4</p>
  <p id="ID_5">id : 5</p>
  <p id="ID_6">id : 6</p>
  <p id="ID_7">id : 7</p>
  <p id="ID_8">id : 8</p>
  <p id="ID_9">id : 9</p>
  <p id="ID_10">id : 10</p>
</body>




> **`<iframe>`** : `inline frame`  
> 。`HTML`에서 다른 `웹페이지`나 `문서`를 `현재 페이지` 내에 `삽입`할 때 사용하는 `태그`  
> ▶ `외부 웹사이트, 동영상, 지도, 문서`등을 포함 가능.
>
> 。`보안상위험 / 사용성저하 / 검색최적화제한 / 브라우저 과부하` 때문에 잘 사용하지않음
>
> ```html
> <iframe src="https://www.google.com/maps/embed?pb=..." width="600" height="450" style="border:0;" allowfullscreen="" loading="lazy"></iframe>
> ```
>
> ▶ 구글 지도 포함 시 사용하는 경우.
>
> > **`src="호출할 웹사이트 주소"`**
>
> > **`width="픽셀단위"`** : ```<iframe>``` 테두리 너비
>
> > **`height="픽셀단위"`** : ```<iframe>``` 테두리 높이
> >
> > ```
> >  <iframe src="https://www.naver.com/" frameborder="0" width="560" height="315"
> >     allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
> >     allowfullscreen></iframe>
> > ```

> **`<video>`**
>
> ![](/assets/images/velog/2f8c0cdd365698625888988119d77c66baee9760107e2fb2a03fd5236445a40f.png)
>
> 。`사용자`가 `로컬`에 저장하고 있는 `비디오파일`을 재생하는 `태그`  
> ▶ `외부 미디어` (ex `유튜브`)를 가져올 경우 `<iframe>`을 사용
>
> > **`src="내부 디렉토리 경로"`**  
> > 。내부 `디렉토리`에서 저장중인 `동영상`을 불러옴
>
> > **`controls`**  
> > 。`컨트롤 버튼`을 생성

> **`<audio>`**
>
> ![](/assets/images/velog/d762c475b42a9f0347be2a34f245a0c9ee3ff0ee4e1e98020771c97610aa8d41.png)
>
> 。`사용자`가 `로컬`에 저장하고 있는 `오디오파일`을 재생하는 `태그`
>
> > **`src="내부 디렉토리 경로"`**  
> > 。내부 `디렉토리`에서 저장중인 `음악파일`을 불러옴
>
> > **`controls`**  
> > 。`컨트롤 버튼`을 생성

> **주소 및 연락처 정보를 포함하는 태그**

> **```<address>```**  
> 。내부에 `주소` 및 `연락처 정보`를 담은 ```<a> 태그```를 포함하는 `태그`
>
> **```href="tel:전화번호"```, ```href="mailto:이메일주소"```** :  
> 。`a태그`의 **`href`** 속성에 ```tel:전화번호```, ```mailto:이메일주소```를 입력하여 `링크` 정의.
>
> ```
> <body>
>   <h1>Contacts</h1>
>   <address>
>     웹사이트 주소 : <a href="https://velog.io/@wjdtn747">https://velog.io/@wjdtn747</a>
>     학교 : 서울시립대학교
>     전화 : <a href="tel:010-7615-0619">010-7615-0619</a><br>
>     이메일 : <a href="mailto:wjdtn747@naver.com">wjdtn747@naver.com</a>
>   </address>
> </body>
> ```

  <body>
  <h1>Contacts</h1>
  <address>
    웹사이트 주소 : <a href="https://velog.io/@wjdtn747">https://velog.io/@wjdtn747</a>
    학교 : 서울시립대학교
    전화 : <a href="tel:010-7615-0619">010-7615-0619</a><br>
    이메일 : <a href="mailto:wjdtn747@naver.com">wjdtn747@naver.com</a>
  </address>
</body>




> 사용자로부터 입력 받는 태그  
> 。[간단한 로그인 양식 제작](/posts/spring-boot-3-spring-framework-6-section-7-ba0bb45c846c/)

> **```<fieldset>```** :  
> 。`공통 path`를 가진 ```<form>``` 내부입력요소와 ```<label>```을 한개의 ```<fieldset>```으로 그룹화.
>
> ![](/assets/images/velog/24899e1cb5f63174585dcafdfbcbb9645e236fbfef305d5c3c54fdec34736277.png)
>
> 。다음처럼 ```<input>```태그들을 포함하는 ```<form>``` 태그들을 그룹화.
>
> 。**`class="mb-1"`** : ```mb-1 , mb-2 , mb-3 , mb-4```  
> `태그요소` 하단에 여백 생성
>
> 。 `disabled` : 명시된 `태그요소`의 기능을 비활성화.
>
> ```
>   <fieldset class="mb-3"> <!--class 속성의 mb-3은 fieldset간 여백 생성.-->
>                     <form:label path="description">Description</form:label>
>                     <form:input type="text" path="description" required="required"/>
>                     <form:errors path="description" cssClass="text-warning"/>
>                 </fieldset>
> ```
>
> > **```<legend>```**  
> > 。```<fieldset>```요소의 제목 or 설명.

> **```<form>```** :  
> 。`페이지` 내에서 `입력 양식 전체`를 의미하는 태그.
>
> 。`<form>`을 통해 `HTTP 요청`을 수행 시 `GET`, `POST`만 전송 가능  
> ▶ **`POST` 방식으로 전송 시 `GET`의 `Query Parameter` 부분을 그대로 `Form Data`로 전송**
>
> 。 ```<form>```에 속하는 모든 `입력요소`의 `데이터`를 한번에 서버로 전송  
> ▶ `웹서버`가 처리 후의 결과에 따른 또 다른 `웹페이지`를 지시
>
> ex) ```<form>```에 두 ```<input>``` 태그요소가 존재하고 이들을 각각 입력 후 ```<button type="submit">```을 누를 경우, 다음처럼 url에 ```Query parameter```형식으로 `HTTP 요청`으로서 전달됨.  
> ▶ ```<input>``` 요소가 각각 ```type="date"``` , ```type="checkbox"```(복수 체크)일때,

```
http://127.0.0.1:5500/WebGIS.html?date=2024-09-04&checkboxseries=check1&checkboxseries=check2
```

> > **```action="URL"```**  
> > 。`form data`를 전송할 `URL`을 설정  
> > ▶ `상대경로, 절대경로` 사용 가능
>
> > **```autocomplete = "on"```** :  
> > 。이전 입력이 기록된 내용의 `자동완성여부`  
> > ▶ **```on``` / ```off```**
>
> > **```method = "post"```**  
> > 。`Http Resquest Method`를 임의 설정.  
> > ▶ `기본값`은 `GET`
> >
> > 。**`<form method="get">`**로 내부의 `<input>`된 정보를 submit 할 경우 URL의 `QueryString`으로서 전달됨.  
> > 。**`<form method="post">`**로 내부의 `<input>`된 정보를 submit 할 경우 `Http Request Body`에 포함되어 전송

> **`<form> 태그` 내에서 사용하는 `자손태그`**  
> 。`<label>`, `<input>`, `<button>`
>
> > **```<label>```** : 라벨  
> > 。```<input>```태그 마다 지정하는 `label`
> >
> > **`for = "<input>의 ID"`**  
> > 。```<input>```과 `<label>`을 `바인딩` 및 클릭 영역 확장.
> >
> > ```
> >   <form autocomplete="on">
> >     <label for="ID1">text</label>
> >     <input type="text" id="ID1" placeholder="5자 이하" maxlength="5">
> >   </form>
> > ```

<form autocomplete="on">
    <label for="ID1">text</label>
    <input type="text" id="ID1" placeholder="5자 이하" maxlength="5">
</form>

> **```<button>```** : `버튼`
>
> **```type = "button"```**  
> 。버튼의 동작을 설정.  
> 。**```button```** : 기본 동작 없음.  
> 。**```submit```** : 제출  
> 。**```reset```** : 초기화
>
> ```
>   <button type="submit">submit</button>
>   <button type="reset">reset</button>
> ```

  <button type="submit">submit</button>
  <button type="reset">reset</button>

> ![](/assets/images/velog/e1b7e8a714e39f467b2c5c3d3c34fcec087c208af6509751dee43662107df5c5.png)
>
> 。```text```에 ```name="password"``` 지정 후 값 3을 입력하여 <button type="submit">제출</button> 버튼을 누를 경우, URL에 ```path parameter```로 전달됨.
>
> **```onclick = "callback 함수"```**  
> 。특정 `버튼`을 클릭했을 때 발생하는 `이벤트`  
> ▶ 해당 이벤트를 실행하는 `JS함수`는 ```<body>``` 태그 마지막 하단에 ```<script>``` 태그 내에서 js코드로 `함수`를 정의하거나 `src="js파일주소"`를 통해 `JS파일`로 정의.
>
> 。해당 `callback함수`는 기본적으로 `onClick event`를 매개변수로 받는 함수.  
> ▶ `(evt객체)=>{evt객체.target 등 구현내용}`으로 사용 가능.  
> ▶ `event객체.target`를 통해 이벤트를 수행한 `HTML 태그요소`를 `JS 객체`로서 가져올 수 있다.
>
> ex) 클릭하면 console에 메세지를 출력하는 버튼 생성하는 경우
>
> ```html
>   <button onclick="click1()">클릭</button>
>   <script>
>     function click1(){
>       console.log("you clicked me.")
>     }
>   </script>
> ```
>
> 。생성된 버튼을 클릭하면 `브라우저 콘솔`에서 정의된 `메세지`가 `출력`

> **```<input>```** :  
> 。```<form>```의 `자손태그`로서 사용자로부터 입력을 받을 수 있는 `입력요소`를 정의하는 `태그`

> **```<input>``` 관련 속성**
>
> > **```id = "ID 값"```** :  
> > 。```<label>```과 짝지어 연결하는 역할
>
> > **```list = ""```** :  
> > 。```<datalist>```의 ID를 입력하여 ```<input>```과 ```<datalist>```를 서로  연결하는 역할.
>
> > **```placeholder = "안내문"```** :  
> > 。빈칸에 보이는 안내문 역할

  <input type="text" placeholder="안내문">
  .

> > **`onchange="callback함수(this)"`**  
> > 。입력값이 변경 및 변경사항이 commit되었을때 callback함수가 triggered.  
> > ▶ `<input>` element에서 다른 element로 focus를 이동하거나 enter 키를 누를 때 실행.  
> > ▶ `<button>`의 `onclick="callback함수()"`와 유사하게 작동
> >
> > 。해당 `callback함수`는 기본적으로 `onChange event`를 매개변수로 받는 함수.  
> > ▶ `(evt)=>{evt.target.value 등 구현내용}`으로 사용 가능.  
> > ▶ callback함수 매개변수에 `this`를 정의할 경우, 해당 `<input>`에 입력되는 value를 `this`를 통해 입력값이 `js`의 `callback함수`로 전달.  
> > `event객체.target` : `onChange`를 수행한 HTML 요소의 객체를 지시.
>
> > **```maxlength = "숫자"```** :  
> > 。최대길이 설정
>
> > **```minlength = "숫자"```** :  
> > 。최소길이 설정  
> > 。위반 시 submit이 거부됨.
>
> > **```autofocus```** :  
> > 。페이지 진입 시 제일 처음으로 선택될 text를 설정.  
> > 。**value** 속성에서 설정이 가능.
>
> > **```readonly```** :  
> > 。읽기만 가능 & 전송 가능
>
> > **```disabled```** :  
> > 。입력이 불가능 & 전송 불가능
>
> > **```name = ""```**  
> > 。서버에서 입력받는 데이터 이름  
> > 。HTML 상에서는 의미가 없으며, 입력된 정보를 서버로 전달 시 서버에서 받을 때 어떤 값인지 구분하는 이름
>
> > **```value = ""```**  
> > 。입력받는 데이터의 서버로 실제 전송되는 기본값
>
> > **```required = "required"```**  
> > 。`form data`가 서버로 제출 전 **반드시 채워져 있어야하는 `입력필드`**를 명시.  
> > ▶ `boolean 속성`으로서 `default`는 `false`
> >
> > 。해당 `required 속성`이 동작하는 `type 속성` :  
> > **`checkbox, date, email, file, number, password, pickers, radio, search, tel, text, url`**
>
> > **```type = "text"```** :  
> > 。`<input> 태그`에서 입력받는 `데이터 종류` 지정  
> > ▶ `type`을 달리함으로써 여러 모양으로 표현이 가능.
> >
> > 。```"text"```가 default.
>
> > **type 종류**
> >
> > > **텍스트 입력 :**
>
> > <label for="ID2">text</label>  
> > 한줄의 일반 텍스트 입력.

  <input id="ID2" type="text">

```html
  <input id="ID2" type="text">
```

> > <label for="ID3">textarea</label>  
> > 여러 줄의 일반 텍스트 입력  
> > ```cols = "글자수 단위 너비"``` : default 20  
> > ```rows = "표시되는 줄 수"```

  <textarea id="ID3" cols="40" rows="10"></textarea>

```html
  <textarea id="ID3" cols="40" rows="10"></textarea>
```

> > <label for="ID4">search</label>  
> > 기존 ```text```에서 입력 시 `오른쪽 삭제버튼` 추가.

  <input id="ID4" type="search">

```html
  <input id="ID4" type="search">
```

> > <label for="ID6">tel</label>  
> > PC에서는 text와 동일하나, 휴대폰에서 전화번호 입력시의 숫자패드 소환.

  <input type="tel" id="ID6">

```html
<input type="tel" id="ID6">
```

> > <label for="ID5">password</label>  
> > 비밀번호 입력  
> > textbox안의 입력된 데이터가 *로 표시됨.

  <input type="password" id="ID5" placeholder="4자이상" minlength="4">

```html
<input type="password" id="ID5" placeholder="4자이상" minlength="4">
```

> > <label for="ID16">email</label>  
> > 이메일 형식이 아니면 submit이 거부됨.

  <input type="email" id="ID16">

```html
 <input type="email" id="ID16">
```

> > > **숫자 관련 입력** :  
> > > 。```min=""``` / ```max=""``` 속성 : **`number , range , date`**의 `최대, 최소 설정`.

  <label for="ID8">number</label>
  。```text```에 숫자조절버튼을 추가.
  <input id="ID8" type="number" min="1" max="8">

```
  <label for="ID8">number</label>
  <input id="ID8" type="number" min="1" max="8">
```

  <label for="ID7">range</label>
  <input type="range" id="ID7" min="1" max="8">
  。`step`을 통해 `단계`를 값 1씩 조절.

```
  <label for="ID7">range</label>
  <input type="range" id="ID7" min="1" max="8">
```

  <label for="ID21">date</label>
  。```min``` , ```max``` 설정 시 ```"yyyy-mm-dd"``` 양식으로 설정.
  <input type="date" id="ID21" min="1998-03-04" max="2024-09-12">

```
  <label for="ID21">date</label>
  <input type="date" id="ID21" min="1998-03-04" max="2024-09-12">
```

  ▶ ```name="date"```로 설정하여 제출버튼을 생성 후 누를 경우 `url` 상 `path parameter`의 경우 ```date=2024-09-10```로 전달됨.

> > > **`체크 관련 입력`** : ```radio```, ```checkbox```  
> > > 。**```name = ""```** : ```radio```, ```checkbox```는  ```name```속성에서 동일한 name값으로 묶어서 복수의 선택지를 생성 가능.  
> > > 。**```checked```** : 페이지 진입 시 ```radio```, ```checkbox```의 default로 check될 요소 설정.  
> > > 。**```value = ""```** : ```radio```, ```checkbox```의 각 요소에 설정하여 실제로 전달될 값을 설정.  
> > > 해당 default값은 ```<input type="value" value="기본값">```에 의해 정의됨

  <input type="radio" id="ID9" name = "radio1" checked>
  <label for="ID9">radio1</label>
  <input type="radio" id="ID10" name = "radio1">
  <label for="ID10">radio2</label>
  。여러 라디오버튼에서 하나만 선택가능

```html
  <input type="radio" id="ID9" name = "radio1" checked>
  <label for="ID9">radio1</label>
  <input type="radio" id="ID10" name = "radio1">
  <label for="ID10">radio2</label>
```

.
  <input type="checkbox" id="ID11" name = "check1" checked>
  <label for="ID11">check1</label>
  <input type="checkbox" id="ID12" name = "check1">
  <label for="ID12">check2</label>
  。여러 `체크박스`에서 `복수`를 선택가능

```html
  <input type="checkbox" id="ID11" name = "check1" checked>
  <label for="ID11">check1</label>
  <input type="checkbox" id="ID12" name = "check1">
  <label for="ID12">check2</label>
```

 。checkbox 2개를 ```name="checkboxseries"```로 지정 후 각각 ```value="check1"``` , ```value="check2"``` 설정 후 ```submit``` 버튼을 누를경우 `URL`에 `path parameter`로 다음처럼 전달
▶ `?checkboxseries=check1&checkboxseries=check2`

> > > **기타 입력**
>
> > **```file```** : **파일 첨부**  
> > 。```accept = "파일형식"``` :  
> > `사용자지정파일`로서 해당 `파일 형식`만 선택가능하게함.
> >
> > png파일 : ```accept = "image/png"```  
> > jpeg파일 : ```accept = "image/jpeg"```  
> > 모든 파일 : ```accept = "image/*"```
> >
> > 。```multiple``` : 복수의 파일을 동시에 첨부 가능하게함.

  <label for="ID13">file</label>
   <input type="file" id="ID13" accept="image/png, image/jpeg" multiple>

```
  <label for="ID13">file</label>
    <input type="file" id="ID13" accept="image/png, image/jpeg" multiple>
```

> > **```hidden```**  
> > 。`클라이언트`에게 노출되면 안되는 정보를 숨기는 역할

<label for="ID14">hidden</label>
<input type="hidden" id="ID14">

```
    <label for="ID14">hidden</label>
    <input type="hidden" id="ID14" >
```

> > > **```value```**  
> > > 。**수정이 가능한 `default 값`을 `텍스트` 내부에 지시**
> > >
> > > 。서버에 값 전달 시 수정이 안된 경우 ```value="기본값지정"``` 속성의 값을 기본값으로 전달.
> > >
> > > 。```autofocus``` 속성을 통해 페이지 진입 시 제일 처음으로 선택될 text를 설정.

  <label for="ID15">value</label>
  <input type="value" value="기본값지정" id="ID15"  required>

```
  <label for="ID15">value</label>
  <input type="value" value="기본값지정" id="ID15" autofocus required>
```

> > **```<select>```** :  
> > 。`옵션 메뉴`를 제공하는 `드롭다운 리스트 or 콤보박스`를 정의 시 사용.
> >
> > 。`드롭다운리스트스트`의 옵션은 ```<option>, <optgroup>```로 구현.
> >
> > **```multiple```** : `다중선택가능`으로 설정되며 `드롭다운` 대신 `콤보박스`로 표시.
>
> > **```<optgroup>```**  
> > 。드롭다운 list에서 사용되는 ```<option>```의 목록이 길 경우 연관된 ```<option>```끼리 묶어서 그룹 정의.
> >
> > **```label = ""```** : `옵션`에 표현될 `그룹 이름` 지정.
>
> > **```<option>```** :  
> > 。```<select>```를 통해 `드롭다운 리스트` 생성 시 활용되는 하나의 `옵션`을 정의 시 사용.
> >
> > **```value= ""```**  : 서버에 실제 전달할 값  
> > **```selected```** : `드롭다운리스트`에서 default로 선택되는 `옵션`를 지정  
> > 。활용 례
> >
> > ```
> > <label for="shopping">select</label>
> >     <select id="shopping" multiple>
> >       <optgroup label="1~3">
> >         <option value="1" selected>1</option>
> >         <option value="2">2</option>
> >         <option value="3">3</option>
> >       </optgroup>
> >       <optgroup label="4~6">
> >         <option value="4">4</option>
> >         <option value="5">5</option>
> >         <option value="6">6</option>
> >       </optgroup>
> >       <optgroup label="7~9">
> >         <option value="7">7</option>
> >         <option value="8">8</option>
> >         <option value="9">9</option>
> >       </optgroup>
> >   </select>
> > ```
> >
> > 。Drop down list
> >
> > ![](/assets/images/velog/d27a5d9f5672ad0531102cffd578ff01bd853f35333487ea09cd2efe4619ffed.png)
> >
> > 。Combo Box
> >
> > ![](/assets/images/velog/6bae22a2888a0d606425ab1f2d87d60a12240ab0b525698b53e48a936e1f0ceb.png)

> **```<link>```** :  
> 。현재 `html 문서`와 `외부 resource` 간 관계 명시.  
> ex ) `html`에서 `css` 활용 시 ```<head>```에 ```<link>```를 사용해 연결.
>
> ```
>   <link href="webjars/bootstrap/5.1.3/css/bootstrap.min.css" rel="stylesheet">
> ```
>
> > **```rel = "참조파일역할"```** : relation  
> > 。특정 파일 연결 시 현재 파일과 참조할 파일 간 관계 정의.  
> > ex) ```rel = "stylesheet"```는 bootstrap.min.css가 css 역할을 수행함을 의미.
>
> > **```href = ""```** : hyper reference (하이퍼참조)  
> > 。참조할 파일의 경로를 설정하여 불러오는 역할.

> **```<script>```** :  
> 。`웹 브라우저`의 `동작 제어, 데이터, 실행 가능한 코드`를 `HTML 문서`에 포함할 경우 사용.  
> ▶  HTML에 ```Client-Side-Script```를 추가할 경우 사용.
>
> 。`HTML 문서`내 ```js```를 활용 시 ```<body>``` 태그 최하단 위치.
>
> 。```js```파일을 ```html```에 활용 시 ```js```파일에 `특정 library`가 필요한 경우, `html`의 ```<head>```부분에 ```<script>```을 이용하여 import.
>
> ```html
>    <script src="webjars/jquery/3.6.0/jquery.min.js"></script>
> ```
>
> > **```src = "script파일명포함경로"```** : source  
> > 。`외부 Script 파일`을 불러오는 역할.
>
> > **```type = "text/javascript"```** :  
> > 。`JS`로 작성한 `script`를 불러오는 역할.
