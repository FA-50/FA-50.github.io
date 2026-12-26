---
title: Repository Layer에서 2개의 도메인을 Boundary  Context로서 묶기
date: 2026-05-14 08:29:11 +0900
categories:
- Spring JPA
tags: []
permalink: /posts/repository-layer--2-9eb1f6d0f532/
math: true
render_with_liquid: false
velog_id: 97871127-6fc8-4e0b-af9a-6f34b10bc206
last_modified_at: 2026-12-11 16:30:40 +0900
---

> **동일한 `생명주기`를 갖는 `도메인` 2개를 분리하고 작업 시 `Sevice Layer`에서 2개의 `Repository`를 `의존`해야하는 단점이 존재**  
> 。`Order`와 `OrderItem` `도메인`의 경우, 서로 공통된 `생명주기`를 가져 `서비스 계층`에서 서로 참조해야하는 `빈도`가 많다.  
> ▶ 다음처럼 `OrderService`에서 2개의 `Repository`를 `의존`해야하는 상황이 발생.
>
> ```java
> @Service
> @RequiredArgsConstructor
> public class OrderService {
>     private final DataJpaOrdersRepository dataJpaOrdersRepository;
>     private final DataJpaOrderItemRepository dataJpaOrderItemRepository;
>     //
> }
> ```
>
> ▶ 해결방법의 경우 `파사드 패턴` / `Boundary Context`를 구성한 해결방법이 존재하며, 본 글에서는 `Boundary Context`를 통한 해결을 수행

> **`Order Repository`와 `OrderItem Repository`를 `Boundary Context`로서 병합한 단일 `Repository`를 `의존`하도록 설정**  
> 。`Order`과 `OrderItem`을 둘다 `Boundary Context`로 취급하여 `Repository Layer`에서 하나의 `도메인`으로 `병합`
>
> 。`Service Layer`에서는 `Boundary Context`로 구성된 하나의 `도메인`을 `의존`할 수 있는 장점이 존재.  
> ▶ 한 `Service Layer`에서 복수의 `Repository`를 `의존`하지 않아도 된다.
>
> > **`Boundary Context 인터페이스` 생성**  
> > 。해당 `인터페이스` 내에는 `Order 도메인`과 `OrderItem 도메인`의 `Repository Layer` 관련 `기능`을 공통적으로 작성
> >
> > 。각 `Order`와 `OrderItem` `도메인`에서 `JpaRepository<>`를 확장한 기능을 가지므로, `JpaRepository<>`를 확장하지 않아도 된다.
> >
> > ```java
> > @Repository
> > public interface OrderRepository {
> >   	// Order 도메인 관련
> >     Orders saveOrders(Orders order);
> >   	// OrderItem 도메인 관련
> >     OrderItem saveOrderItems(OrderItem orderItem);
> >   // ...
> > }
> > ```

> > **`Boundary Context 인터페이스 구현체` 생성**  
> > 。각각의 `도메인`의 `Repository`를 `의존성 주입`하여 각 `Repository`의 기능을 사용하도록 설정  
> > ▶ `Order`과 `OrderItem`을 하나의 `Boundary Context`로서 병합하여 `통합 관리`
> >
> > 。`BoundaryContext 구현체` 생성 시 해당 `구현체`로 `의존성 주입`
> >
> > ```java
> > @Repository
> > @RequiredArgsConstructor
> > public class DataJpaOrderRepositoryCombine implements OrderRepository {
> >   //
> >     private final DataJpaOrdersRepository dataJpaOrdersRepository;
> >     private final DataJpaOrderItemRepository dataJpaOrderItemRepository;
> >   // Order 도메인 관련
> >     @Override
> >     public Orders saveOrders(Orders order) {
> >         return dataJpaOrdersRepository.save(order);
> >     }
> >   // OrderItem 도메인 관련
> >   	@Override
> >     public OrderItem saveOrderItems(OrderItem orderItem){
> >         return dataJpaOrderItemRepository.save(orderItem);
> >     }
> > }
> > ```

> > **`Service Layer` 작성**  
> > 。오직 하나의 `Boundary Context 역할`의 `Repository`에 `의존`하면서 `Order 도메인`과 `OrderItem 도메인`의 `Repository 기능`을 사용
> >
> > ```java
> > @Service
> > @Transactional(readOnly = true)
> > @RequiredArgsConstructor
> > public class OrderService {
> >     private final OrderRepository orderRepository;
> >     //
> >     @Transactional(readOnly = false)
> >     public Orders saveOrders(Orders orders){
> >         return orderRepository.saveOrders(orders);
> >     }
> >     //
> >     @Transactional(readOnly = false)
> >     public OrderItem saveOrderItems(OrderItem orderitem){
> >         return orderRepository.saveOrderItems(orderitem);
> >     }
> > }
> > ```

> **`QueryDSL` 활용 시 `Repository Layer`의 `도메인 묶기`**  
> 。`Order`과 `OrderItem`을 `병합`한 `Boundary Context`의 `도메인`을 정의한 `Repository`에 추가로 `동적쿼리`를 작성하기 위한 `JPAQueryFactory`를 `의존성 주입`하여 활용
>
> 。`QueryDSL`은 `JPQL`을 생성하는 기능으로서 `읽기 작업`에서만 유용  
> ▶  `쓰기 작업`의 구현을 위해 `EntityManager 객체`를 추가하여 한 `Repository`에 `읽기 / 쓰기 작업`을 모두 구현.
>
> 。이를 통해 `Service Layer`는 해당 `Repository`만 `의존`하면서 `Order` / `OrderItem` 관련 `DAO 로직`과 `QueryDSL`을 사용 가능
>
> > **`인터페이스` 정의**
> >
> > ```java
> > public interface QueryDslOrderRepository{
> >     Orders savedOrder(Orders order);
> >     OrderItem saveOrderItem(OrderItem orderItem);
> >     List<Orders> findAllOrderByQueryDsl();
> > }
> > ```

> > **`구현체` 정의**
> >
> > ```java
> > @Slf4j
> > @Repository
> > @Transactional(readOnly = true)
> > @RequiredArgsConstructor
> > public class QueryDslOrderRepositoryImpl implements QueryDslOrderRepository{
> >     //
> >     private final JPAQueryFactory queryFactory;
> > 	//
> >     private DataJpaOrdersRepository dataJpaOrdersRepository;
> >     private DataJpaOrderItemRepository dataJpaOrderItemRepository;
> > 	//
> >     private final QOrders qOrders = QOrders.orders;
> >     private final QOrderItem qOrderItem = QOrderItem.orderItem;
> > 	//
> >     @Transactional(readOnly = false)
> >     public Orders savedOrder(Orders order){
> >         return dataJpaOrdersRepository.save(order);
> >     }
> >     //
> > 	@Transactional(readOnly = false)
> >     public OrderItem saveOrderItem(OrderItem orderItem){
> >         return dataJpaOrderItemRepository.save(orderItem);
> >     }
> >     public List<Orders> findAllOrderByQueryDsl(){
> >         return queryFactory.selectFrom(qOrders)
> >                 .fetch();
> >     }
> > }
> > ```
> >
> > ▶ `조회 작업`의 경우 `JPQL / QueryDSL`로 구현하고, `쓰기 작업`의 경우 다른 `Repository`에서 `JpaRepository`에서 기본 구현된 `EntityManager`를 활용한 `삽입 / 수정 / 삭제 메서드`를 활용