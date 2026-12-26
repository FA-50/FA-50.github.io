---
title: Java - JUnit 어노테이션
date: 2026-05-12 16:13:10 +0900
categories:
- Application Test
tags: []
permalink: /posts/spring-junit-3c2f8ed775d4/
math: true
render_with_liquid: false
velog_id: f3d6d6e3-4d0a-4ad0-9f78-ec16006fd7c8
last_modified_at: 2026-12-11 16:26:52 +0900
---

> 。`src/main`의 `소스코드` : `Production Code`  
> 。`src/test`의 `소스코드` : `Test Code`

> **`Spring`에서 `Test`를 수행하는 방법**
>
> 。`src/test`에서 `Test Code` 작성 후 `Test`를 수행  
> ▶ `Test Code`를 통한 `Test`가 수행후에도 `Controller`에 구현된 `API`가 정상적으로 확인하기위해 `Swagger`를 통해 `Test` 수행
>
> 。`src/main`의 `Production Code`의 `Class`에서 **`ctrl + shift + T`**의 단축키를 입력 시 해당 `Class` 대응하는 `Test Class`로 진입 가능  
> ▶ `Test Class명`은 `메인Class명Test`로 지정
>
> 。`입력값 범위`에 대한 `테스트`를 수행하는 경우 `테스트값`은 범위의 `경계값` 근처로 설정  
> ▶ `입력값 범위 테스트`는 보통 `@ValueSource`를 통해 `경계값`의 근접한 `근사치`를 설정하여 테스트 수행
>
> > **`Spring`에서 `테스트코드` 작성 시 주의사항**  
> > 。`테스트코드` 작성은 `성공`과 `실패`에 대한 코드를 작성
> >
> > 。`메서드명`은 한글로 작성가능
> >
> > 。성공사례 : `void 하고자하는것_성공()`  
> > 。실패사례 : `void 하고자하는것__실패_사유()`

> **`JUnit`** :  
> 。`Java`에서 `Unit Testing`을 수행하는 용도의 `Test Framework`
>
> ```yml
> testRuntimeOnly 'org.junit.platform:junit-platform-launcher'
> ```
>
> ▶ 기본적으로 `Java Project`에 포함
>
> 。`클래스 단위`로 `테스트` 수행 시 내부 `@Test Method`는 순서에 상관없이 무작위로 실행
>
> 。`어노테이션` ( `@Test` 등 )을 선언 및 `Test code`를 작성하여 `Unit Testing` 을 수행
>
> 。``@BeforeEach`` , `@AfterEach`를 통해 `Before Hook` / `After Hook`을 지정 가능  
> ▶ `테스트` 전 `초기화` 등으로 우선적으로 실행되거나 `자원 해제`등의 이유로 모든 `Unit Test`가 끝난 후 마지막에 실행될 용도의 `method`에 `JUnit 어노테이션`을 선언

> **`JUit 5`** :  
> 。`JUnit Platform` + `JUnit Jupiter` + `JUnit Vintage`의 `모듈`이 합쳐진 Framework.  
> ▶ 단일 `Library`가 아닌, `Platform` + `Engine` 구조로 동작.
>
> > **`JUnit Platform`** :  
> > 。`JUnit 5`에서 `JUnit Jupiter`와 `JUnit Vintage`를 실행할 수 있도록 하는 `Test Platform`  
> > ▶ 여러개의 `Test Engine`을 동시에 실행이 가능.
>
> > **`JUnit Jupiter`** :  
> > 。`Test`를 실행하는 `JUnit 5`의 `Test Engine`
>
> > **`JUnit Vintage`** :  
> > 。`Test`를 실행하는 `JUnit 3 & 4`의 `Test Engine`  
> > 。 `JUnit 5`로 전환 전에 작성된 `JUnit Test code`를 `JUnit 5` 환경에서도 실행할 수 있도록 지원.  
> > ▶ 기존 `Test code`는 계속 활용하면서 새로운 `JUnit 5`의 `Test code`는 `JUnit Jupiter`를 통해서 작성하도록 설계.

> **`JUnit` `어노테이션`**  
> 。`import org.junit.jupiter.api.*;`를 통해 해당 `패키지` 내 모든 `어노테이션`을 `import`해서 사용
>
> > **`@ExtendWith(특정Extension.class)`**  
> > 。`JUnit 5`에서 `Unit Test` 실행 시 특정 `Extension`을 추가할때 `Test Class` `클래스 레벨`에서 선언하는 `어노테이션`
> >
> > ex ) `@ExtendWith(MockitoExtension.class)`

> > **`@Test`** :  
> > 。`Test Class` 내 `메서드 레벨`에서 `Unit Test` 용도의 `Method`에 선언하는 `어노테이션`  
> > ▶ `@Test` 선언 시 `JUnit`에서 `Test Method`로 인식하여 `테스트`를 수행가능
> >
> > 。`@Test`가 선언된 `메서드` 는 `main()` 없이도, 각각 독립적으로 실행 가능한 특징이 존재.  
> > ▶ 단. `접근제어자` : `private`면 안되며, 기본적으로 `default`
> >
> > 。`@Test Method`는 반환값이 `void`이며 , `매개변수`를 가지지 않는다.  
> > ▶ `매개변수`가 없어 단일 `테스트 케이스`를 수행
> >
> > 。`매개변수`를 정의하여 다양한 `입력값`를 받아 동일한 `Logic`을 여러 조합의 `테스트 케이스`로서 `테스트`를 수행하는 경우 `@ParameterizedTest`를 사용
>
> > **`@ParameterizedTest`**  
> > 。 `method`의 `매개변수`를 정의하여 이를 통해 여러 `입력값`을 input되도록 하여 다양한 `테스트 케이스`를 반복 수행하는 `Test method`에 선언하는 `어노테이션`
> >
> > 。`매개변수`가 선언된 `Test method`에 선언하여 `매개변수`에 사전에 설정되어 다양한 설정된 `입력값`을 받아 동일한 `Logic`을 여러 조합의 `테스트 케이스`로서 각각 `테스트`하여 검증
>
> > **`@ParameterizedTest`와 함께 사용되는 `어노테이션`**  
> > 。각 `테스트케이스`마다 `매개변수`에 전달될 값을 정의
> >
> > > **`@NullAndEmptySource`**  
> > > 。`@ParameterizedTest 메서드`의 `매개변수`에 각각 `Null` 또는 `공백값`이 전달되어 각각 총 2번의 `테스트`가 수행  
> > > ▶ `null`이 올 수 있으므로 `매개변수`는 `Reference Type`으로 선언해야한다.
> > >
> > > ```java
> > > 	@ParameterizedTest
> > > 	@NullAndEmptySource
> > > 	void 상품_생성_실패__상품명_null_이거나_공백(String name) {
> > > 		assertThrowsExactly(IllegalArgumentException.class, 
> > >   		() -> new Product(
> > > 			name,
> > > 			100_000L,
> > > 			10L
> > > 		));
> > > 	}
> > > ```

> > > **`@ValueSource( primitive타입 = { 값1, 값2 } )`**  
> > > 。`@ParameterizedTest 메서드`의 `매개변수`에 설정된 `primitive type`의 `배열` 내 데이터를 각각 `테스트 케이스`로서 전달하여 `테스트`를 수행  
> > > ▶ `int : ints`, `string : strings`, `long : longs` , ... 로 `type`을 지정
> > >
> > > 。보통 `입력값범위 테스트`를 수행하는 경우 사용
> > >
> > > ```java
> > > @ParameterizedTest
> > > 	@ValueSource(longs = { -1L })
> > > 	void 객체생성_실패__price_음수값입력(Long price){
> > > 		assertThrowsExactly(
> > > 			CustomException.class,
> > > 			() -> ProductEntity.of(
> > > 				"테스트케이스",
> > > 				price,
> > > 				3L
> > > 			)
> > > 		);
> > > 	}
> > > ```

> > > **`@EnumSource`**  
> > > 。`Enum`을 기반으로 `@ValueSource`와 동일한 역할을 수행하는 `어노테이션`
> > >
> > > 。`value` : `Enum.class`로 `클래스리터럴`로 지정  
> > > 。`names` : 해당 `Enum값`을 `String`으로 설정  
> > > 。`modes` :  
> > > ▶ `EnumSource.Mode.EXCLUDE`의 경우 `names`에 지정된 `enum` 이외에 `enum`들에 대해 순회하면서 `테스트`  
> > > ▶ `EnumSource.Mode.INCLUDE`의 경우 `names`에 지정된 `enum`들에 대해 순회하면서 `테스트`
> > >
> > > ```java
> > > 	@ParameterizedTest
> > > 	@EnumSource(
> > > 		value = OrderStatus.class,
> > > 		names = { "PURCHASE_CONFIRMED" },
> > > 		mode = EnumSource.Mode.EXCLUDE
> > > 	)
> > > 	void 리뷰생성_실패__주문_구매확정_아님(OrderStatus orderStatus) {
> > > 		testOrderProduct.getOrder().changeStatus(orderStatus);
> > > 		Assertions.assertThrowsExactly(
> > > 			CustomException.class,
> > > 			() -> reviewService.create(testOrderProduct.getId(), "테스트리뷰내용")
> > > 		);
> > > 	}
> > > ```

> > **`@BeforeAll`** :  
> > 。특정 `Test Class`를 구성하는 모든 `Test Method`를 실행하기 전 단 한번만 실행되며 **`Static Method`에 선언하는 `어노테이션`**
> >
> > 。주로 `부하`가 많은 `Resource`의 `초기화` ( `DB Connection` , `File load` 등 )를 수행하는 `Static Method`에 선언
> >
> > 。`@TestInstance(TestInstance.Lifecycle.PER_CLASS)` 선언 시 `static 메서드`가 아닌 `메서드`에도 `@BeforeAll`을 적용 가능
>
> > **`@BeforeEach`** :  
> > 。특정 `Test Class`의 각각의 `Test Method`가 수행하기 전 필요한 `객체` 등의 가벼운 `자원`을 `초기화 용도`의 `Method`에 선언.  
> > ▶ 각 `Test Method` 구동 시 사전에 필요한 `객체` 등의 `초기화`가 필요한 경우에 사용.
>
> > **`@AfterAll`**  
> > 。`Test Class`를 구성하는 모든 `Test Method`를 실행한 후 단 한번만 실행되며 **`Static Method`에 선언.**
> >
> > 。`Test Class`의 전체 `Test`가 끝난 후 `Resource 해제` ( `DB Connection` 해제 , `log 정리` 등 ) 시 사용.
>
> > **`@AfterEach`** :  
> > 。`Test Class`를 구성하는 각각의 `Test Method`를 실행한 직후에 실행할 `Method`에 선언.  
> > ▶ 각각의 `Test Method` 실행 후 다음 `Test`를 위한 `정리작업` ( 해당 `Test Method`로 변화된 `DB Rollback` 등 ) 수행 시 사용.
> >
> > 。`테스트` 간 `격리`를 위해 `DB`에서 `테스트`에 사용된 `데이터`를 삭제하는 `로직`을 작성
> >
> > ```java
> > import org.junit.jupiter.api.*;
> > class MyMathTest {
> >     @Test
> >     void test1() {
> >         System.out.println("test 1");
> >     }
> >     @Test
> >     void test2() {
> >         System.out.println("test 2");
> >     }
> >     @AfterEach
> >     void test3(){
> >         System.out.println("@AfterEach : 각각의 @Test Method 실행 후 작동");
> >     }
> >     @BeforeEach
> >     void test4() {
> >         System.out.println("@BeforeEach : 각각의 @Test Method 실행 전 작동");
> >     }
> >     // BeforeAll과 AfterAll이 선언된 TestMethod는 static을 선언해야한다.
> >     @BeforeAll
> >     static void test5(){
> >         System.out.println("@BeforeAll : 처음 @Test Method를 실행 전 작동.");
> >     }
> >     @AfterAll
> >     static void test6(){
> >         System.out.println("@AfterAll : 마지막 @Test Method를 실행 후 작동.");
> >     }
> > }
> > ```
> >
> > ▶ `@BeforeAll`과 `@AfterAll`이 선언된 Method는 `static`을 선언해야한다.
> >
> > ![](/assets/images/velog/c7eeb5cb40afaea07fb26411cc4ae31fed45f66b379d18b7f205c5935897ad98.png)
