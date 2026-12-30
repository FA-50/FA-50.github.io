---
title: '@Transactional'
date: 2026-05-13 15:33:01 +0900
categories:
- Spring Boot
tags: []
permalink: /posts/transactional-fd1443be1392/
math: true
render_with_liquid: false
velog_id: 16869532-d5f4-4298-b8c2-62370190f817
last_modified_at: 2026-11-03 16:26:38 +0900
fa50_velog: true
fa50_links: {"Spring-Module-Spring-JPA": "/posts/spring-module-spring-jpa-d170ba2bd764/"}
---
  > **`@Transactional`** : `org.springframework.transaction.annotation`
        。**`DB`에 `트랜잭션`을 수행할때 `원자성`을 보장하기 위해 `경계`를 설정하여 `commit / rollback`을 자동으로 관리하는 기능이 `추상화`된 `어노테이션`**
  ▶ `호출`이 정상종료 시 `commit`, `예외` 발생 시 `rollback`하여 **`원자성`을 보장**
      <span>
 。 `Spring Bean`인 `Service Class`내에서 사용되므로 `jakarta`가 아닌 `Spring`의 `@Transactional`을 사용
      <SPAN>
  。**`AOP`를 기반으로 구현된 `어노테이션`**으로서 `EntityManager`의 [EntityTransaction 객체](https://velog.io/@wjdtn747/Spring-Module-Spring-JPA)를 `추상화`하여 구현됨
 ▶ `tx객체.begin()`, `tx객체.commit()`, `tx객체.rollback()` 등의 `TCL`을 자동으로 수행
        <span>
  。`Production Code`가 아닌 `Test Code`에서 **`테스트 클래스`의 `클래스 레벨`에 선언하는 경우 `Test`가 끝난경우 자동으로 `DB`를 다시 `Transaction` 수행 이전으로 `Rollback`하므로 자원을 해제할 필요가 없다**
  ▶ 이때 `클래스명` 뒤에 `Test 키워드`가 붙어야한다. ( ex. `UserTest.java` )
      <span>
  。`Service Class`에서 `JpaRepository`에 의해 `Entity`를 통한 `CRUD`가 구현된 `메서드 레벨`에서 선언
         ▶ `클래스 레벨`에서 선언하여 `Service Class`내 모든 `메서드`에 `@Transactional`을 일괄적으로 적용 가능
<br>
  >- **`어플리케이션 트랜잭션`과 `DB 트랜잭션`을 별도 개념**
。**`어플리케이션`의 `트랜잭션`은 실제 `비즈니스 서비스 작업단위`로서 `서비스 계층` `@Transactional`이 적용된 `메서드`에 해당**
  ex ) `Post 수정`의 경우 `Post`를 찾고, 수정하는 2개의 작업을 하나의 `서비스 작업단위`로 지정
    <span>
  。**`DB 트랜잭션`은 `DB`와 `상호작용`하는 행위를 수행하는 개별 `작업단위`로서 `Repository계층` 내 `@Transactional 메서드`에 해당**
  ex ) `Post 수정`에서 각각 `Post를 찾는 작업` / `Post를 수정하는 작업`은 각각 별개의 `작업단위`
        <br>
  >- **`@Transactional(readOnly = true)`** `기본 : false` : `org.springframework.transaction.annotation.Transactional`의 기능
   。`트랜잭션` 내 `쓰기 작업` 발생 시 절대 반영하지않고, 오직 `읽기 작업`만 수행하도록 설정하여 `읽기 작업 전용 메서드`로 전환하는 `어노테이션`
        ▶ **`@Transactional(readOnly=true)`를 선언할 경우 `Dirty Checking`의 작동이 차단**되어 `Entity`가 `수정`되더라도 `DB Table`에 반영되지않음
      <span>
。실무에서는 `서비스 계층`의 `클래스 레벨`에 `@Transactional(readOnly = true)`를 선언하고, 내부 `쓰기작업`을 수행하는 `메서드`에 대해서는 `@Transactional(readOnly = false)`를 선언
>```java
 @Service
@Transactional(readOnly = true)
@RequiredArgsConstructor
public class OrderService {
    private final OrderRepository orderRepository;
    //
    @Transactional(readOnly = false)
    public Orders saveOrders(Orders orders){
        return orderRepository.saveOrders(orders);
    }
    //
    @Transactional(readOnly = false)
    public OrderItem saveOrderItems(OrderItem orderitem){
        return orderRepository.saveOrderItems(orderitem);
    }
}
>```
        >- **`@Transactional(propagation = Propagation.REQUIRES_NEW)`**
     。복수의 `트랜잭션` 간 `호출관계`에 따라서 기존 `트랜잭션`을 그대로 이어서 할건지, 새로 `트랜잭션`을 생성할지를 결정
          <span>
  。`REQUIRES_NEW` : 항상 새 `트랜잭션`을 생성하며 기존 `트랜잭션`이 존재하는 경우 `일시중단`
     ▶ `트랜잭션`의 `독립`을 보장
  >> **`@Transactional` 원리**
>>```java
private final PlatformTransactionManager transactionManager;
	public void createMember(MemberCreateRequest request){
		var transaction = transactionManager.getTransaction(new DefaultTransactionAttribute());
		try{
			var member = new MemberEntity(
				//
			);
			memberRepository.save(member);
		}catch(Exception e){
			// 실패 시 롤백
			transactionManager.rollback(transaction);
		}
		// 커밋
		transactionManager.commit(transaction);
	}
        >>```
 。`DB`에 `Transaction`을 수행 시 `원자성`을 보장하기위해 `transactionManager`를 통한 `commit`과 `rollback`을 수행하는 `코드`를 일일히 지정
  >>```java
@Transactional // 트랜잭션의 원자성 보장
	public void createMember(MemberCreateRequest request){
		var member = new MemberEntity(
			//
		);
		memberRepository.save(member);
	}
 >>```
▶ 해당 과정을 단순하게 `메서드 레벨`에서 `@Transactional`을 선언하여 `원자성`을 보장가능
 
 
 
 
 
 
 
 
 
 >**`테스트 코드`에서의 `@Transactional`**
  。`Production 코드`에서는 `DB Transaction` 실패 시 `DB Entity 상태`를 `트랜잭션` 전으로 `Rollback`하는 용도의 `어노테이션`
 ▶ `@Transactional`에 의해 `DB Rollback`을 보장하므로 `자원해제`를 수행하는 `@AfterEach 메서드`는 선언하지 않아도 된다.
  <span>
  。 `테스트 코드`에서 `테스트 클래스`의 `클래스 레벨`에 선언하는 경우 `Test`가 끝난경우 자동으로 `DB`를 다시 `Transaction 수행 전`으로 `Rollback`
▶ 이때 `클래스명` 뒤에 `Test 키워드`가 붙어야한다. ( ex. `UserTest.java` )
    <span>
。 `@DataJpaTest`는 `Transaction` 후 `초기화`가 자동으로 되므로 `@SpringBootTest`에 선언
      <span>
 。단. `비동기 테스트`에서는 `@Transactional` 이 충돌되므로 `@AfterEach method`를 통해 `자원해제`를 수행.