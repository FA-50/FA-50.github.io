---
title: 리터럴 / 캐스팅 / Java Data Type ( struct , enum , var )
date: 2025-10-21 14:15:01 +0900
categories:
- 자바 ( JAVA )
tags: []
permalink: /posts/java-data-type-struct-enum-var-40038b954ce9/
math: true
render_with_liquid: false
velog_id: 9918eded-fea8-490e-9c7b-8b416b70b853
last_modified_at: 2026-06-23 13:54:45 +0900
---

> **`자바`에서 `변수`가 선언되는 3단계**

  1. `선언` : `int a` 
  2. `초기화` : `int`는 `jave`에서 `a = 0`으로 초기화됨
  3. `할당`  :`int a = 특정값`으로 할당
  ▶ 위 3단계를 `int a = 특정값`으로 단축


> **`리터럴` (Literal)**  
> 。`소스코드`에서 `프로그래머`에 의해 직접 입력된 값

> **`지역변수` ( Local Variable )**  
> 。`지역변수`는 선언은 할 수 있으나, `컴파일 시점`에는 반드시 초기화되어야함.

> **`캐스팅` ( Casting )**
>
> > **`명시적 형변환`**  
> > 。`작은 Type`에 `큰 Type 값`을 할당하는 경우 `개발자`가 강제로 `형변환`  
> > ▶ `char c = (char)100`
> >
> > 。`데이터 손실`의 위험이 존재
>
> > **`암시적 형변환`**  
> > 。`큰 Type`에 `작은 Type 값`을 할당하는 경우 `컴파일러`가 자동으로 `형변환`  
> > ▶ `long a = 100` -> `long a = (long)100`

> **`변수`의 `Data Type` 종류**
>
> > **`원시` : `Primitive Type`**:  
> > 。값을 저장하는 `변수`
> >
> > 。`Primitive`는 `Stack 영역`에 저장
> >
> > 。`JAVA`는 기본적으로 8개의 원시타입을 가진다.  
> > `정수` : `byte`, `short` , **`int`( `4 byte` )**, `long`( `8 byte` )  
> > `실수` : `float`( `4 byte` : `7자리 소수` ), **`double` ( `8 byte` : `15자리 소수` )**  
> > ▶ `실수 기본 Type : double`이므로 `float f = 3.14`는 큰값을 작은 type에 할당 시 오류발생  
> > **`boolean`**  
> > `문자열` : **`char` ( `2 byte` )**  
> > ▶ `byte`는 `I/O 단위`로 많이 사용  
> > ▶ `char`은 `문자`를 저장하더라도 내부로는 `정수`를 저장
> >
> > 。`String` : `클래스`이지만, `primitive type`처럼 활용  
> > ▶ `new String("문자") == "문자"`
> >
> > ```java
> > int num1 = 10000000000; // 정수 리터럴 값이 100억이므로 int 범위를 초과하여 오류 발생
> > long num2 = 100L;
> > long num3 = 100; // 컴파일러가 long -> int로 암시적형변환 (long)100;
> >         //
> > char ch2 = 'A';
> > int chint = ch2; // 암시적 형변환으로 (int)가 붙여짐
> > ```

> > **`참조` : `Reference Type`**  
> > 。`메모리 상 주소값`을 저장하는 `변수`  
> > ▶ `new`를 통해 생성
> >
> > 。`NULL값`은 `참조형 변수`에서만 존재  
> > ▶ `원시값`과 다르게 `메모리` 상에 저장되므로 `Null값`으로 저장
> >
> > 。`Referece Data Type`은 `Heap 영역`에 저장
> >
> > 。`Reference Data Type`은 `Null`을 포함가능  
> > ▶ `primitive datatype`은 `Null`을 포함하지 못한다.

> ex ) **`int`와 `Integer` 차이**  
> 。`Java`에서 둘다 정수를 다루지만, 기본 자료형(`primitive type`)과 `wrapper class`라는 차이가 존재.
>
> > **`int`**  
> > 。기본자료형 ( `primitive type` )  
> > 。`null`값을 가질 수 없다.
>
> > **`Integer`**  
> > 。`java.lang.Integer` Class 객체  
> > ▶`int`를 객체로 감싼 `Wrapper Class` 객체  
> > ▶ `new` 키워드로 선언하여 객체 생성.
> >
> > 。`null`값을 저장 가능.  
> > ▶ `DB Entity`의 `primary key`로 활용된다.  
> > ▶ `DB`에서 `pk`가 없거나 아직 할당되지 않은 상태를 지시하기 위해 `NULL`을 사용할 수 있게 설정.
>
> > **사용자 정의형( `User-defined` ) Data Type**  
> > 。`struct` , `enum`

> **구조체 : `struct`** : `접근제한자 struct struct명 { 변수 }`  
> 。여러가지 다른 `데이터 타입`의 `변수`를 하나로 묶은 `변수`  
> ▶ 서로 다른 `형식`의 `변수`를 묶어서 하나의 `형식`으로 제작 시 유용하게 활용됨.
>
> 。`Stack` 영역에서 내장형 Data Type과 유사한 변수를 생성 가능.  
> ▶ `Class`에서 변수 생성시 `heap`영역 메모리를 사용하나 `struct`에서 변수 생성 시 **`Stack`영역 메모리**를 사용.
>
> ```java
> struct Employee {
> 	public string firstName;
> 	public int age;
> }
> ```

> **열거형 : `enum` ( Enumeration )** : `접근제한자 enum enum명 { 변수 }`  
> 。고정된 `상수 집합`을 정의 시 사용하는 Data Type.  
> ▶ `public static final`의 특징을 지니며 `생성자`를 통해 `객체`를 직접 생성할 수 없다.
>
> 。`RBAC`의 `ROLE`, `요일`, `Status Code`  등 `불변변수`를 표현시 사용
>
> 。요소는 `enum` type이므로, **casting하여  활용**.  
> ▶ `Day.MONDAY.name()` 시 `"MONDAY"`로 변환
>
> 。`Enum`으로 `Casting` 시 `Day.valueOf(문자열)`로 `캐스팅`을 수행  
> ▶ `객체.valueOf()` : `String`을 받아서 해당하는 `객체`의 `데이터타입`으로 변환
>
> 。`enum`은 `String`으로 변환 시 `enum객체.name()`으로 변환
>
> ```java
> enum Day {
>     SUNDAY, MONDAY, TUESDAY, WEDNESDAY, THURSDAY, FRIDAY, SATURDAY;
> }
> public class EnumExample {
>     public static void main(String[] args) {
>         Day today = Day.WEDNESDAY;
>     }
> }
> ```
>
> > **`Enum`의 `상수`에 `변수 필드`를 포함할 수 있음**  
> > 。`Enum`에 `상수` : `AMERICANO`, `LATTE`가 존재  
> > ▶ `상수( 매개변수1 , ... )`으로 `고유값`을 `생성자`로 전달  
> > ▶ `상수` 고유의 값을 저장할 `Field`를 `Enum`에 선언 및 `생성자`를 통해 해당 값을 초기화
> >
> > 。`쇼핑몰`의 `할인률` 등 을 구현 시 해당 `변수 필드`를 이용해서 적용 가능.
> >
> > 。해당 `값`은 보통 `Enum`을 부연설명하는 용도로 사용됨

         ex ) `SPRING("봄")`

```java
// enum 매핑 클래스
enum Season {
    SPRING("봄"),
    SUMMER("여름"),
    FALL("가을"),
    WINTER("겨울");
    // 문자열을 저장할 필드
    private final String season;
	// 생성자 (싱글톤)
    private Season(String season) {
        this.season = season;
    }
	// Getter
    public String getSeason() {
        return season;
    }
}
```

> > **`Lombok` 사용 시 다음처럼 `축약`이 가능**
> >
> > ```java
> > // enum 매핑 클래스
> > @Getter
> > @RequiredArgsContructor
> > enum Season {
> >     SPRING("봄"), SUMMER("여름"), FALL("가을"), WINTER("겨울");
> >     // 문자열을 저장할 필드
> >     private final String season;
> > 	// 생성자 (싱글톤)
> > }
> > ```

> > **활용 예**
> >
> > ```java
> > public enum Menu {
> > 	AMERICANO(4500, 5000, Map.of("en", "Americano", "kr", "아메리카노")), // 상수
> > 	LATTE(5500, 6000, Map.of("en", "Latte", "kr", "라떼")); // 상수
> > 	private final int smallPrice; // 상수의 고유의 값을 저장할 field
> > 	private final int largePrice;
> > 	private final Map<String, String> name;
> > 	Menu(int smallPrice, int largePrice, Map<String, String> name) { // 생성자
> > 		this.smallPrice = smallPrice;
> > 		this.largePrice = largePrice;
> > 		this.name = name;
> > 	}
> > 	public int price(Size size) {
> > 		return switch (size) {
> > 			case SMALL -> smallPrice;
> > 			case LARGE -> largePrice;
> > 		};
> > 	}
> > 	public String getMenuName(String lang) {
> > 		return name.getOrDefault(lang, name.get("en"));
> > 	}
> > }
> > ```

> **`var` : `type 추론`**  
> 。`지역변수`의 `타입추론`을 위한 `키워드`로서 `변수 선언` 시 `타입 생략`을 가능하게한다.  
> ▶ 일반적으로 `JAVA`는 `변수`와 `값`의 `타입`이 일치하는게 원칙이지만, `var`를 통해 `변수`의 `타입추론`이 가능
>
> `var 변수명 = new 클래스()`  
> `var 변수명 = "??";`
>
> 。`Generic`이 존재하는 `객체`에 `var` 사용 시 `Generic`에 `Type`을 반드시 기재.  
> ▶ `개발자`가 의도한 `Type`대로 추론하지 않을 수 있으므로.
>
> 。`lombok`의 `val`을 사용 시 `타입추론`과 `재할당`을 금지하여 `불변성`을 보장