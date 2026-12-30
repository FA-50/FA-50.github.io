---
title: TDD, Application Test 개요 ( 단위 / 슬라이스 / 통합 )
date: 2025-11-14 14:09:23 +0900
categories:
- Application Test
tags: []
permalink: /posts/application-test-300f0df2ad7d/
math: true
render_with_liquid: false
velog_id: 976893ed-43d1-4ed0-ba13-18cfc96458e0
last_modified_at: 2026-12-11 16:26:48 +0900
fa50_velog: true
---
> **`TDD` ( Test Driven Development )**
。 `테스트`를 우선적으로 작성하면서 `비즈니스 로직`의 `개발`을 수행하는 방법론
 <span>
。 `src/test`에서 `테스트코드`를 통해 `가설 -> 구현 -> 검증`을 완료한 이후 `src/main`에 `테스트코드`를 기반으로 `기능 작성` 
<span>
。`TDD`를 위한 방법 : `단위테스트` / `슬라이스테스트` / `통합테스트`
▶ `단위테스트 -> 슬라이스테스트 -> 통합테스트` 방향으로 무거워짐.
<br>
 > **`Red-Green-Refactor`**
  。`TDD`의 `핵심 사이클` 
  ▶ 짧은 주기동안 `테스트 작성 -> 기능구현 -> 코드개선`을 반복하면서 개발하는 방식
  <span>
。완벽한 `코드`를 초기에 짜기보다, `테스트`를 이용해 `설계`를 점진적으로 개선하는 개발방식
  <BR>
 >- **`Red`** : 
 。요구사항을 먼저 정의하고자 `실패`하는 `테스트`를 작성하는 단계
 ▶ 아직 기능을 구현하지 않았으므로, `테스트`는 반드시 실패
>```java
@Test
void add() {
    Calculator calculator = new Calculator();
    assertEquals(5, calculator.add(2, 3));
}
>```
 ▶ `Calculator`에 `add()`가 구현되지 않았으므로, 실패
    <BR>
  >- **`Green`**
      。빠르게 `동작`을 확인하고 `요구사항`을 만족하는지 검증을 위해 `최소한`의 코드를 작성하는 단계
   >```java
@Test
void add() {
    Calculator calculator = new Calculator();
//
    assertEquals(5, calculator.add(2, 3));
}
   >```
 >- **`Refactor`**
。`Green`을 통해 `테스트`가 통과된 상태에서 `코드`를 개선하는 단계
 >```java
public int add(int a, int b) {
    return a + b;
}
 >```
      
      
      

> **`테스트` 전 `DB` 설정**
>```yml
spring:
  datasource:
    hikari:
      maximum-pool-size: 5
      minimum-idle: 1
>```
 ▶ 설정 안하면 `DB Connection`이 과도하게 늘어나면서 `초과`하여 오류 발생.
      
      
      
      
      
      
      
> **`Application Test`**
。일반적으로 `Application`을 구축하여 `배포`를 수행하는 경우 아래의 **`Application Test`를 모두 수행**.
▶ `Unit Testing` / `Integrating Testing` / `System Testing` / `Acceptance Testing`
<span>
 。이외에도 추가적으로 `Swagger` ,  `postman`, `linux : curl` , `Intellij : HTTPClient` 등을 활용한 `API 테스트`를 수행할 필요가 존재
  <SPAN>
 。`테스트 케이스` 작성 시 `given / when / then`으로 구별하여 작성
 ▶ `BDD 전략`
    <SPAN>
   。각각의 `테스트 코드`가 다른 `테스트 코드`와 격리되어 영향을 주면 안된다.
  <span>
>- **`테스트`가 중요한 이유?**
 。`어플리케이션`에 장애 발생 시 `클라이언트`( = `FE` )는 `결함`을 `Fix`하는 동안 제대로 업무를 수행하지 못하므로 원활한 `협업`을 위해 `배포` 전 충분한 `테스트`를 통해 `결함`을 제대로 식별해야한다.
  
    
    
> **`테스트코드` 원칙 : `FIRST`**
。다음 원칙을 지켜서 `테스트코드`를 작성하는게 좋다.
>- **`F` : Fast** :
。`테스트`가 빠르게 실행되어야한다.
<BR>
>- **`I` : Isolated** : 
。각각의 `테스트`는 독립적으로 실행되어야한다.
  <SPAN>
 。`테스트 A`의 결과에 따라 `테스트 B`가 영향을 받으면 안된다.
  ▶ `테스트 실행순서`가 무작위이더라도 상관없어야함
<BR>
>- **`R` : Repeatable** :
  。특정 `테스트`를 반복적으로 실행가능해야하며 시간에 상관 없이  `반복 실행` 시에도 항상 동일한 `테스트 결과`를 도출해야한다.
  ▶ `@Transacional`을 선언하여 `테스트` 실행 후 `DB`를 `테스트 실행 전`으로 `Rollback` 
<BR>
>- **`S` : Self-validating** :
  。`테스트`가 `사용자`가 원하는 기능이 제대로 도출되었는지 스스로 `검증`할 수 있어야한다
  ▶ 단순히 `코드실행`만 하는게 아닌 `검증`까지 수행
  <SPAN>
  。`JUnit`에서는 `assert객체`를 통해 `Self validating`을 수행
<BR>
>- **`T` : Timely** :
  。적절한 시점에 `테스트`가 수행되어야한다. 
  

> **`단위 테스트` ( Unit Testing )**
。`소스코드`의 `작은 기능단위`( `Method`, `Class`, `아키텍처 레이어` 등 )를 독립적으로 `테스트`하여 올바른 동작여부의 `검증`을 수행하는 과정
  ▶ **`개별 기능`의 `예상결과`과 `실제결과`를 비교하면서 `Test`**를 진행
  <span>
。`Java Unit Test Framework` : 
    ▶ `JUnit` ,  `Mockito`
  <br>
 >- **각 `기능` 간 `의존성`이 없는 완전히 `독립된` 환경에서 수행하며 `의존성`이 존재 시 `단위테스트`를 수행할 수 없다.**
    。 아무런 `Spring Bean`을 사용하지 않음.
    <SPAN>
    。 주로 `기능` 간 **`의존성`이 없는 `POJO`를 대상으로 수행**
   ▶ `의존성 테스트`는 `통합테스트`에서 수행
    <span>
 。  `@OneToMany` 등으로 `연관관계`가 존재하는 `DB Entity`도 `영속성 컨텍스트`에 `영속화` 되기 전에는 `비영속 상태`의 `POJO`이므로 `단위테스트`를 수행가능
      <span>
 。 `테스트 대상`( `Service` )이 다른 `기능`( `Repository` )에 `의존적`인 경우 **`Mockito`를 활용해 `Repository`를 `Mocking`하여 대신하는 `가짜객체`로 `의존성` 연결 후 `단위테스트`를 수행**할 수 있다.
    ▶ 단 해당 `Mock`도 `개발자`가 직접 구축한 것으로서 `Mock`에 `결함`이 발생한 경우 `결함`을 찾기가 어려운 단점이 존재
    <br>
>- **`결함`의 `조기검출` 및 `수정`이 용이**
    。 `Method 단위`로 `Unit Testing` 중 `bug` 발생 시 어느 `특정 Method`에 `bug`가 발생하는지 명확한 특정이 가능
       <br>
 >- **`CI`를 통해 코드변경 시 자동으로 `Test`를 수행하도록 `Test 자동화`가 가능**
    。 실제 `개발`에서의 `Unit Test`는 `개발자` 중 한명이 실수로 코드 변경 시 코드가 **`지속적통합 : CI`** 방식으로 `오류`를 검출
    ▶ `Github Repository`에 `Commit` 되자마자 자동으로 전체 `소스코드`에 대한 `Unit Test`를 수행하여 통과를 못해 발생한 `Error`을 `조기검출`하여 개발자에게 전달
    
        
        
   > **`슬라이스 테스트` ( Slice Test )**
     。`계층` 간 독립적으로 `테스트`를 수행하는 것
           ex ) `MVC` 중 `Service Layer`만 독립적으로 `테스트`
        <span>
   。`계층`에 관련된 `Spring Bean`만 사용
      ex ) `@DataJpaTest`
        
        
        
    
  > **`통합 테스트` ( Integration Test )** 
      。여러 `기능단위`를 한 `묶음 단위`로 `통합`하여 `테스트`를 수행하는 것으로서, `어플리케이션 계층 전체`를 아우르는 기능을 `테스트`
      ▶  `@SpringBootTest` `어노테이션`을 선언하여 `전체 어플리케이션 Spring Bean`의 `의존성`을 주입받아서 `테스트` 수행
      <SPAN>
   。여러 `기능단위`가 `영속성 컨텍스트` / `Spring Context`에 등록되어 **`의존성`이 존재하는 `DB Entity` / `Spring Bean`이 되어 서로의 `상호작용`에 대한 테스트 수행**
        ▶ `단위테스트`와 달리 **실제 `DB 연결`, `Transaction`을 수행하면서 `테스트` 수행**
        <span>
  。 `@Transactional`의 경우 **`테스트 클래스`의 `클래스 레벨`에 선언하는 경우 `Test`가 끝난경우 자동으로 `DB`를 다시 `Transaction` 수행 이전으로 `Rollback`**
  ▶ 이때 `클래스명` 뒤에 `Test 키워드`가 붙어야한다. ( ex. `UserTest.java` )
        <span>
  ex ) `@Service Layer`를 `통합테스트`하는 경우 `@Repository Class 객체`를 `Spring Context`로부터 `의존성주입` 받아 `테스트` 수행
  <span>
  ex ) `Entity객체`를 `통합테스트`하는 경우 `Repository인터페이스구현체`를 `의존성주입` 후 `구현체.save(Entity객체)`를 통해 `영속성 컨텍스트`에 등록하여 실제 `DB`와 `트랜잭션`되면서 `테스트` 수행
        
        
> **`인수 테스트` ( Acceptance Test )**
        。실제 `운영환경`과 동일한 환경에서 수행하는 시나리오 테스트
    ▶ `QA` 영역에서 수행