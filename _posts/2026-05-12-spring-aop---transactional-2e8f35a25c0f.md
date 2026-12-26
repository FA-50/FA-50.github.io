---
title: Spring AOP 실습 - @Transactional 구현해보기
date: 2026-05-12 19:20:00 +0900
categories:
- AOP
tags: []
permalink: /posts/spring-aop---transactional-2e8f35a25c0f/
math: true
render_with_liquid: false
velog_id: bcd72d4b-fd41-4718-8a02-4008b1efc0f7
last_modified_at: 2026-10-24 19:46:19 +0900
image:
  path: /assets/images/velog/fc6f9b587f16621d3cf3073147291c2039b26172306b9dd69a6c2781b0bd1d3c.png
---

> **`커스텀 어노테이션` 구축**  
> 。해당 `어노테이션`을 선언한 `메서드`를 호출 시 `Aspect`에 의해 `인터셉트`되어 `Weaving`이 수행
>
> ```java
> @Target(ElementType.METHOD)
> @Retention(RetentionPolicy.RUNTIME)
> public @interface SubTransactional {
> }
> ```

> **`어노테이션`을 `인터셉트`하여 `트랜잭션`을 수행하는 `Aspect` 작성**  
> 。`Pointcut`을 통해 `커스텀 어노테이션`을 지정
>
> 。`PlatformTransactionAspectManager`를 통해 `트랜잭션`을 제어  
> ▶ 호출된 `메서드`를 `인터셉트` 후 `트랜잭션` 수행
>
> 。`DB 트랜잭션`과 다른 개념의 `어플리케이션 트랜잭션`임을 이해  
> ▶ `어플리케이션`의 `트랜잭션`은 실제 `비즈니스 서비스 작업단위`  
> ex ) `Post 수정`의 경우 `Post`를 찾고, 수정하는 2개의 작업을 하나의 `작업단위`로 지정
>
> ```java
> @Aspect
> @Component
> @Slf4j
> @RequiredArgsConstructor
> public class SupportTransactionAspect {
>     private final PlatformTransactionManager ptm;
>     //
>     @Around("@annotation(org.wjdtn747.datademo.domain.util.SubTransactional)")
>     public Object getTransaction(ProceedingJoinPoint proceedingJoinPoint) throws Throwable {
>     //
>         TransactionStatus txStatus = ptm.getTransaction(
>                 new DefaultTransactionDefinition()
>         );
>     //
>         try{
>             log.info("트랜잭션 시작");
>             Object proceed = proceedingJoinPoint.proceed();
>             log.info("트랜잭션 종료");
>             ptm.commit(txStatus);
>             return proceed;
>         } catch( Exception e ){
>             ptm.rollback(txStatus);
>             throw new RuntimeException("트랜잭션 도중 예외 발생",e);
>         }
>     }
> }
> ```

> **`메서드`에 `어노테이션`을 선언하여 `트랜잭션`이 적용되도록 설정하기.**
>
> ```java
> @Repository
> @RequiredArgsConstructor
> public class OrderRepository {
>     private final EntityManager em;
>     @SubTransactional
>     public Orders findOrderById(Long id){
>         String JPQL = """
>                 SELECT o
>                 FROM Orders o
>                 WHERE id = :id
>                 """;
>         return em.createQuery(JPQL,Orders.class)
>                 .setParameter("id", id)
>                 .getSingleResult();
>     }
>   	@SubTransactional
>     public Orders saveOrder(Orders orders){
>         em.persist(orders);
>         return orders;
>     }
> }
> ```
>
> ```java
> 		@Test
>         void 주문_조회(){
>             // given
>             Orders o = new Orders.OrdersBuilder()
>                 .code("예제 코드")
>                 .orderItems(new ArrayList<>())
>                 .build();
>             orderRepository.saveOrder(o);
>             // when
>             Orders founded = orderRepository.findOrderById(o.getId());
>             // then
>             Assertions.assertThat(founded.getId()).isEqualTo(o.getId());
>         }
> ```
>
> ![](/assets/images/velog/fc6f9b587f16621d3cf3073147291c2039b26172306b9dd69a6c2781b0bd1d3c.png)
>
> 。 `커스텀 어노테이션`이 선언된 `메서드 호출`에 대해 `인터셉트` 후 `CGLIB 방식`을 통해 `프록시 객체`가 생성 후 `@Aspect 클래스`에서 정의된 `Advice 메서드`의 `트랜잭션 로직`대로 처리  
> ▶ 각각 `findOrderById()`, `saveOrder()` 의 `메서드`에 `인터셉트` 후 `트랜잭션`을 수행
>
> 。`Spring Data JPA`의 각 작업은 `@Transactional` 등을 적용하여 `트랜잭션`을 사용하지 않는 경우 `DAO 작업` 자체를 차단.  
> ▶ 이번 `실습`에서는 `커스텀 @SubTransactional`을 통해 해결했으며, 이처럼 반드시 `트랜잭션 로직`을 작성해야함.