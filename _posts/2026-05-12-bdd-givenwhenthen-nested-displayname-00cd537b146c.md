---
title: 행동 주도 개발 ( BDD ), given~when~then , @Nested, @DisplayName
date: 2026-05-12 18:56:10 +0900
categories:
- Application Test
tags: []
permalink: /posts/bdd-givenwhenthen-nested-displayname-00cd537b146c/
math: true
render_with_liquid: false
velog_id: 37c0a121-706c-4a01-bdff-efab13388455
last_modified_at: 2026-12-11 16:26:44 +0900
---

> **`행동 주도 개발`( `BDD` : Behavior-Driven Development )**  
> 。`사용자 관점`의 `행동`( Behavior )을 기준으로 `요구사항`을 정의 후 시나리오 기반으로 `테스트`하는 `개발 방법론`  
> ▶ `테스트 주도 개발`( `TDD` )에서 파생
>
> 。기존 `TDD`는 `개발자 중심`으로서 무엇을 검증하는지 `의도`의 확인이 어려운 특징이 존재.  
> ▶ `개발자 / 기획자 / QA` 모두 이해가 가능한 형태로 `테스트 코드`의 `요구사항`을 표현하고자 도출
>
> > **기존 `테스트코드`의 문제점**
> >
> > ```java
> > @Test
> > void test1(){}
> > ```
> >
> > ▶ 다음처럼 `의미`가 불분명한 경우가 존재.
> >
> > ```java
> > @DisplayName("OrderRepository의")
> > public class OrderTests {
> >     @Nested
> >     @DisplayName("save 메서드는")
> >     class Describe_with_save {
> >         @Nested
> >         @DisplayName("올바른 정보가 주어지면")
> >         class Context_with_available_data {
> >             @Test
> >             @DisplayName("성공적으로 Order를 저장")
> >             void it() {
> >                 //
> >             }
> >         }
> >     }
> > }
> > ```
> >
> > ▶ `BDD`는 `테스트` 자체가 `문서`처럼 읽히도록 구성하는 것을 목표로 한다.

> **`Describe - Context - It 패턴`**  
> 。`BDD 테스트`를 수행 시 `테스트 시나리오`를 `계층적`으로 구조화하여 `테스트 의도`를 `자연어` 처럼 읽히도록 구성하는 `테스트 구성 방식`
>
> > **`Describe`** : `테스트 대상`  
> > 。무엇을 `테스트`하는지 설명하는 `영역`  
> > ▶ `클래스` 또는 `메서드` 등의 `기능 단위`를 표현
> >
> > ex ) `Describe: OrderRepository의 save 메서드는`

> > **`Context`** : `특정 상황` / `조건`  
> > 。어떤 `상황`인지 설명하는 `영역`  
> > ▶ `조건` / `상태` / `매개변수` 등을 설명
> >
> > ex ) `Context: 재고가 충분한 상품이 주어졌을 때`  
> > `Context: 존재하지 않는 회원인 경우`

> > **`It`** : `기대 결과`  
> > 。무슨 `결과`가 도출되어야하는지 설명하는 `영역`  
> > ▶ `기대 동작` / `결과` / `예외` 등을 설명
> >
> > ex ) `It: 주문 생성에 성공한다`  
> > `It: 예외가 발생한다`  
> > ▶ `it_will_return_result`로 지정

```java
@DisplayName("OrderRepository의")
public class OrderTests {
    @Nested
    @DisplayName("save 메서드는")
    class Describe_with_save {
        @Nested
        @DisplayName("올바른 정보가 주어지면")
        class Context_with_available_data {
            @Test
            @DisplayName("성공적으로 Order를 저장")
            void It_save_order_successfully() {
                //
            }
        }
    }
}
```

> **`Gherkin 문법`**  
> 。`테스트`를 어떻게 수행할지에 대한 `관점`을 표현하고자 `Given ~ When ~ Then 구조`를 따르면서 `시나리오`를 작성 시 자주 사용하는 `문법`
>
> > **`Given` ( 주어진 상황 )**  
> > 。초기 상태 / 전제 조건을 기술  
> > ▶ `@BeforeEach`를 통해 `테스트` 전 필요한 `객체`를 초기화
>
> > **`When` ( 행동 )**  
> > 。수행될 `동작` 또는 `이벤트`를 기술  
> > ▶ `객체`가 존재하는지 `검색` 수행
>
> > **`Then` ( 결과 )**  
> > 。예상되는 `결과`나 `상태`를 기술  
> > ▶ 검색한 `객체`가 존재하면 `true`, 없으면 `false`
> >
> > ```java
> > 		// given
> >         Item item = Item.builder()
> >                 .name("이정수")
> >                 .code("코드")
> >                 .price(9999)
> >                 .build();
> >         // when
> >         Item founded = repository.save(item);
> >         // then
> >         Assertions.assertThat(founded.getId()).isNotNull();
> > ```

> **`BDD 테스트` 수행 시 분류와 `네이밍` 설정을 위해 필요한 `어노테이션`**  
> 。`@Nested`, `@DisplayName` `어노테이션`을 통해 `Describe - Context - It`을 표현
>
> > **`@Nested`**  
> > 。`JUnit 5`에서 제공하는 `테스트 구조화` 용 `JUnit 어노테이션`  
> > ▶ `테스트 코드`를 `@Nested 클래스`를 통해 `그룹핑`하여 `계층`적으로 묶는 역할을 수행
> >
> > 。`테스트`가 많아지는 경우, 하나의 `테스트 클래스`에 다수의 `테스트 메서드`가 섞여 관리가 어려운 단점이 존재.  
> > ▶ `@Nested`를 통해 분리하여 `모듈화` 가능
> >
> > 。`@Nested 클래스` 내부에 `중첩클래스`로서 `@Nested 클래스`를 선언가능하여 더욱 세부적으로 분할 가능.
> >
> > 。`@Nested 클래스` 내 `@BeforeEach / @AfterEach`는 오직 `@Nested 클래스` 내 `@Test 메서드`에 적용
>
> > **`@DisplayName("실행결과에대한 설명")`**  
> > 。`Test Report`에 `@Test 메서드명`이 아닌 도출될 지정한 `문자열`을 보여주는 역할을 수행하는 `어노테이션`  
> > ▶ `@Test`, `@Nested` 등이 선언된 `메서드 / 클래스 레벨`에 선언
> >
> > ```java
> > @DisplayName("OrderRepository의")
> > public class OrderTests {
> >     @Nested
> >     @DisplayName("Describe: save 메서드는")
> >     class Describe_with_save {
> >         @Nested
> >         @DisplayName("Context: 올바른 데이터가 주어지면")
> >         class Context_with_available_data {
> >             @BeforeEach
> >             void setUp(){
> >                 //
> >             }
> >             @AfterEach
> >             void tearDrop(){
> >                 //
> >             }
> >             @Test
> >             @DisplayName("It: Order 저장 성공")
> >             void It_Order_저장__성공() {
> >                 //
> >             }
> >         }
> >         @Nested
> >         @DisplayName("Context: 올바르지 않은 데이터가 주어지면")
> >         class Context_with_incorrect_data {
> >             @BeforeEach
> >             void setUp(){
> >                 //
> >             }
> >             @AfterEach
> >             void tearDrop(){
> >                 //
> >             }
> >             @Test
> >             @DisplayName("It: Order 저장 실패")
> >             void It_Order_저장__성공() {
> >                 //
> >             }
> >         }
> >     }
> > }
> > ```