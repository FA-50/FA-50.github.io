---
title: CSS - margin, border, padding
date: 2026-04-30 19:03:02 +0900
categories:
- HTML / CSS
tags: []
permalink: /posts/css-margin-border-padding-14d14d75cc0c/
math: true
render_with_liquid: false
velog_id: b8e6b9c6-8d7d-4582-9dfd-cd7e22e34ec8
last_modified_at: 2026-12-15 21:58:06 +0900
---

 > **`블록` / `인라인` / `인라인 블록` CSS 적용**
 。`margin, border, padding`
  >
![](/assets/images/velog/e8ce13915bf4818c6b70c24ffb066d7ee91c2881863e303272a04b5f7132dd9e.png)

  > **```margin```** : 바깥쪽 여백
  。**```margin-left```** , **```margin-right```** , **```margin-top```** , **```margin-bottom```**으로 부위별로 `margin`을 지정할 수 있다.
  <span>
 。`인라인 요소`는 `상하 margin`을 적용할 수 없다.
  <br>
  >- **```margin : auto```**  :
  。`너비`가 지정된 `블록요소`의 `가로방향 남은 공간`을 채우는 역할.
  ▶ ```display : flex```에 의해 대체됨.
  
  > **```padding```** : 안쪽 여백
  。```padding: 값```,```padding: top right bottom left```로 값 부여 가능.
  ex) ```padding: 0px 0px 0px 0px```
  <span>
    。**```padding-left```** , **```padding-right```** , **```padding-top```** , **```padding-bottom```** 으로 따로 `부위`를 지정하여 값 부여 가능.
    <br>
  >- **```width```** : 요소 너비
    <br>
  >- **```height```** : 요소 높이
  <br>
  >- **`top` , `left` , `right` , `bottom`** 
  。`position:absolute` 또는 `position:fixed`와 함께 사용.
  `top : 픽셀단위` : 상단 기준 지정한 픽셀지점에 배치
  `left : 픽셀단위` : 좌측 기준 지정한 픽셀지점에 배치
  `right : 픽셀단위` : 우측 기준 지정한 픽셀지점에 배치
  `bottom : 픽셀단위` : 하단 기준 지정한 픽셀지점에 배치
  
  
  
  > **```border```** : 
  。`태그 요소`의 `테두리 디자인`을 설정하는 속성
  ▶ ```background``` 속성과 동일하게 세부 속성을 한번에 사용 가능.
  <span>
  。```border:테두리두께 테두리스타일 색상```으로 디자인을 정의할 수 있음.
  ex) ```border:3px dotted blue;```
  ![](/assets/images/velog/24a8d61b6714273f17f866da9919dfdf0f455e6419a24162c22fe59b11bc6d9d.png)
  。**```border-left```** , **```border-right```** , **```border-top```** , **```border-bottom```**으로 부위별로 border 지정 가능.
  <br>
    >- **```border-radius```** : ```px , %(em)```
  。요소의 테두리를 둥글게 설정
    <br>
  >- **```border-width```** : ```px```단위
  。테두리의 두께
    <br>
  >- **```border-style```** :
  。테두리의 스타일.
    <span>
  。실선(```:solid```), 점선(```:dotted```), 이중선(```double```)등 의 옵션이 존재.
  <br>
      >- **```border-color```** : 
  。테두리의 색상

      

 