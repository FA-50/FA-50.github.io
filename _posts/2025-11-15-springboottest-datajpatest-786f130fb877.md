---
title: 통합테스트 어노테이션 - @SpringBootTest , @DataJpaTest ( @Import )
date: 2025-11-15 15:48:19 +0900
categories:
- Application Test
tags: []
permalink: /posts/springboottest-datajpatest-786f130fb877/
math: true
render_with_liquid: false
velog_id: 4cf4b1ca-5b21-4164-98ef-68bffe786744
last_modified_at: 2026-12-07 13:39:49 +0900
fa50_velog: true
fa50_links: {"Application-Test-개요": "/posts/application-test-300f0df2ad7d/"}
---
>**외부 `의존성`이 필요한 `메서드`의 `통합 테스트` 시 사용하는 `어노테이션`**
。`Repository Layer`에서 `Repository 인터페이스`를 통해 구현된 `메서드`는 실제 `JPA`D의 `EntityManager`를 통한 `DB`와의 `Transaction`을 수행하는 `메서드`
▶ `Spring Boot`에서 지원하는 `테스트 전용 의존성 어노테이션`을 통해 `JPA`에 대한 `JPA`에 대한 `의존성`을 설정 후 `통합 테스트`를 수행


> **`@SpringBootTest`**
。`Test Class`에 `어플리케이션` 내 모든 `Spring Bean`을 포함하는 `Spring Context`를 생성 및 `의존성 주입`을 지원하여 `통합테스트`를 수행하도록 `클래스레벨`에서 선언하는 `어노테이션`
<span>
。 `단위테스트`와 달리 필요한 `Spring Bean` ( ex. `@Controller`, `@Service`,  `@Repository` )를 `Spring Context`로부터 `주입` 받아서 활용가능
<span>
 。매번 `Test`마다 `Spring`의 모든 환경 ( `Spring Security` , `JpaRepository` 등 ) 등을  `Spring Context`에서 가져오므로 `부하`가 상당히 크다
  ▶ `테스트`에 `JPA`만 필요한 경우 `@DataJpaTest`를 선언하는 등 `@SpringBootTest`로부터 각 `테스트`에 필요한 `의존성`만 포함하는 `테스트 어노테이션`을 사용
  <BR>
 >- **`@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT)`**
。현재 `Host`에서 할당되지 않은 `Port`를 임의로 찾아서 사용하여 `Spring`을 통한 `테스트`를 수행
    ▶ `Port:8080`의 중복을 방지
  
  

> **`@DataJpaTest`**
。**`JPA` 및 `DB`에 관련된 `Spring Bean`만 `Spring Context`에 등록하여 `의존성주입`이 가능하도록 하는 역할을 수행**하여 `통합테스트`를 수행하도록 `클래스레벨`에서 선언하는 `어노테이션`
  ▶ `DataSource, EntityManager, Hibernate, JpaRepository` 등에 대한 `Spring Bean`을 `의존성주입` 시 선언
    <SPAN>
   。`Repository 계층`에 대한 [슬라이스 테스트](https://velog.io/@wjdtn747/Application-Test-%EA%B0%9C%EC%9A%94)를 수행 시 주로 사용하는 `어노테이션`
  <span>
  。`DB Entity`를 `영속성 컨텍스트`에 `영속화`하여 `JPA` 관련 `CRUD`를 `테스트` 시 필요한 `JPA` 관련 `Spring Bean`( `JpaRepository 구현체` 등 )을 `주입` 받기위해 선언
  <span>
  。**내부에 `@Transactional`을 포함**하여 기본적으로 `테스트` 실행 후  `Transaction`을 `Rollback`하여 `DB 상태`를 `테스트` 전으로 초기화
    ▶ `Test` 간 `DB 격리`를 보장
  <SPAN>
。`@SpringBootTest`와 달리 모든 `Spring Bean`을 주입하지 않으므로 `부하`가 상대적으로 적어 실행속도가 빠르다.
    <span>
 。이때 `QueryDSL`의 `JPAQueryFactory`는 `@DataJpaTest`에 의해 `Spring Bean`으로 `의존성주입`이 되지않으므로 필요한 경우 `@SpringBootTest` 선언 
<span>
  。`TestDB`를 사용하도록 기본적으로 설정되어있으므로 외부 `DB` 사용 시 `@AutoConfigureTestDatabase(replace = AutoConfigureTestDatabase.Replace.NONE)` 선언
<br>
>- **`JPA 관련 의존성` 외 다른 `외부 Spring Bean`에 대한 `의존성`이 필요한 경우 `@Import 어노테이션`을 사용**
>```java
@Import({
        QueryDslConfiguration.class, PasswordConfiguration.class , ....
})
>```
▶ `@Import(@Configuration 클래스)`를 정의하여 해당 `클래스` 내 `Spring Bean`들을 `Import`
  
  
  
  

  
      
      
      
 > **`@AutoConfigureTestDatabase(replace = AutoConfigureTestDatabase.Replace.NONE)`**
 。`JPA`는 `테스트` 시 `인메모리 DB`를 사용하도록 기본설정되어있으므로 일반 `DB`를 사용하는 경우 해당 `어노테이션`을 선언