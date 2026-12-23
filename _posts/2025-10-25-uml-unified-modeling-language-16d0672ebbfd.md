---
title: UML ( Unified Modeling Language )
date: 2025-10-25 20:55:00 +0900
categories:
- UML
tags: []
permalink: /posts/uml-unified-modeling-language-16d0672ebbfd/
math: true
render_with_liquid: false
velog_id: 366042b0-cdf3-4c3c-bd13-b732fb97a159
last_modified_at: 2026-04-15 19:14:13 +0900
image:
  path: /assets/images/velog/6559a81f78b421431a85973e10bc48e908c85a34a616dae7e6cb4452cccdf97f.png
---

> **우선적으로 공부할거 : `순서 다이어그램 / 상태 다이어그램 / 클래스 다이어그램 / 유스케이스 다이어그램`**


> **`UML` ( Unified Modeling Language )**
  。`객체지향프로그래밍` ( `OOP` )을 통한 `프로그램 구조`를 설계하기 위한 `표준 모델링 언어`
  ▶ `SW` 개발과정에서 `설계, 분석, 문서화`를 위해 사용되어 상대방에게 효과적으로 설명하기 위한 용도로 사용
  <SPAN>
  。`시스템`, `클래스 구조` 및 동작을 시각적으로 표현.
  ▶ `클래스`의 `필드`와 `메서드`, `의존` 등의 `관계`를 표현할 수 있으므로 `클래스 구조도`를 도식화할때 주로 사용.
  <SPAN>
    。`SW` 개발자, 기획자 등이 협업 시 유용하게 사용하는 방식.
  >- **`UML` 특징**
  。프로그램의 구조 ( `Class`, `Object` 등 )의 관계표현 시 사용.
  。`Business Logic` , `Process flow` 모델링

  
 > **`UML 다이어그램`** :
    ![](/assets/images/velog/6559a81f78b421431a85973e10bc48e908c85a34a616dae7e6cb4452cccdf97f.png)
。`UML`을 활용하여 프로그램을 시각적으로 표현한 다이어그램
    ▶ `대분류`로 `구조적 다이어그램 / 행위적 다이어그램`로 구분

    
 > **`구조 다이어그램` ( Structural Diagrams )**
    。프로그램의 정적인 구조를 표현. ( `Class`, `Object` 간 관계 등 )
    ▶ 시스템의 개념, 관계 등의 측면에서 요소들을 표현하는 다이어그램.
    <BR>
    >- **`Class Diagram`** : 
    。클래스 및 객체 간 관계 표현
    <br>
    >- **`Object Diagram`** : 
    。특정 시점의 인스턴스 상태 표현
    <br>
    >- **`Component Diagram`**
    。프로그램의 구성 요소(모듈) 표현
    <br>
    >- **`Deployment Diagram`** : 
    。하드웨어 및 소프트웨어 배포 구조 표현
 
    
  > **`행위 다이어그램` ( Behavioral Diagrams )**
    。프로그램의 `동작`과 `프로세스`를 표현 ( `Object` 간 상호작용, `Process flow` 등 ) 
    ▶ `시스템 요소`의 `동적`인 면을 보기 위한 다이어그램.
      <BR>
>- **`Use Case Diagram`** : 
    。사용자(`Actor`)의 관점에서 **시스템의 기능, 상호작용과 그들 간의 관계**를 표현
    <br>
    >- **`Sequence Diagram`** : 
    。`Object` 간 메시지 흐름 표현
    <br>
    >- **`Activity Diagram`** :
    。알고리즘이나 `Work flow` 표현
    <br>
    >- **`State Diagram`** : 
    。`Object`의 상태변화 표현

> **`UML Notation`**
 。`UML Diagram`에서 사용되는 기호 및 요소
   ![](/assets/images/velog/5676d16744d967479aa860585eebccf271c1674a3a1ab12966d188d9cdfbfad1.png)
。`Instance명 :: 클래스명`
    。** 접근제한자 ** : `+` : public , `#` : protected , `-` : private
      。**멤버변수** : `접근제한자(변수명):(변수type)=초기값`
    。**`Method`** : `접근제한자(함수명)(매개변수):(반환type)`

    
    
    
    
    
    
