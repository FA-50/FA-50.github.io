---
title: Spring JPA - Entity 정의 및 CRUD 구현
date: 2025-11-09 21:29:14 +0900
categories:
- Spring 실습
tags: []
permalink: /posts/spring-jpa-entity-----crud-c267a1a60a69/
math: true
render_with_liquid: false
velog_id: 00cb8309-0903-40bf-8f4f-705663c8b4aa
last_modified_at: 2026-12-06 09:34:35 +0900
---

> **`DB Entity` 역할의 `Entity Class` 선언**  
> 。`도메인` ( = `비즈니스 모델` ) 역할의 `VO`에 `@Entity`를 선언하여 `DB Entity`로서도 활용  
> ▶ `VO`를 `도메인 객체` 및 `Entity`로서 활용하여 재활용성 증진
>
> 。 따로 `도메인`, `Entity` 목적별로 구분해서 `클래스`를 따로 구분하는 방식도 존재
>
> 。`Entity 역할`의 `클래스`는 `기본 생성자`를 `protected`로서 설정하여 `비정상 Entity`의 생성을 차단.
>
> 。`JPA`는 기본적으로 `@Enumerated(EnumType.ORDINAL)`로 `Enum값`이 아닌 `Enum인덱스`로 `DB`에 값을 넣으므로 **`@Enumerated(EnumType.STRING)`를 따로 선언**해야함
>
> 。`Entity 객체` 생성 시  `Entity Class`의 **`@Id Field`는 `생성자`에서 제외하여 `null`로 할당**되도록 설정  
> ▶ 이후 `Entity객체`의 `영속화 시점`에서 `@GeneratedValue`에 의해 자동으로 `할당`
>
> 。`Entity`간 `공통`된 `field`를 가진 경우 `추상클래스`로 따로 구현하여 `상속`받는 형태로 `추상화`할 수 있다.  
> ▶ `매핑`된 `Table`에 상속한 `클래스`의 `Field`까지 `Column`으로 추가됨  
> ▶ `추상클래스`는 `@MappedSuperclass`를 선언
>
> 。`Entity` 내부에 `POJO`를 포함하고 싶으면 `@Embedded`를 선언  
> ▶ `매핑`된 `Table`에 `POJO`가 가지는 `field`까지 `Column`으로 추가됨
>
> ```java
> @Getter
> @MappedSuperclass
> public abstract class BaseEntity {
> 	@Id
> 	@GeneratedValue(strategy= GenerationType.IDENTITY)
> 	protected Long id;
> 	@Column(name="CREATEDAT")
> 	protected LocalDateTime createdAt;
> 	@Column(name="UPDATEDAT")
> 	protected LocalDateTime updatedAt;
> }
> ```
>
> ```java
> @Entity
> @Getter
> @Table(name = "Orders")
> @NoArgsConstructor
> @AllArgsConstructor
> public class OrderEntity extends BaseEntity {
> 	@Embedded
> 	private Receiver receiver;
> 	@Enumerated(EnumType.STRING)
> 	private OrderStatus orderStatus;
> 	private LocalDateTime deliveredAt;
> 	// Mapping Table 역할의 Entity와 1:N 관계이므로
> 	@OneToMany(mappedBy = "order")
> 	List<OrderProductEntity> orderProductEntities = new ArrayList<>();
> 	// 자식 Entity 이므로 외래키 Field에 @ManyToOne을 선언
> 	@ManyToOne(fetch = FetchType.LAZY)
> 	@JoinColumn(name="memberId") // DB Table의 외래키 field명 설정
> 	private MemberEntity member;
> 	// Order에 OrderProduct 추가
> 	public void mapToOrderProduct(OrderProductEntity orderProduct){
> 		this.orderProductEntities.add(orderProduct);
> 	}
> 	private OrderEntity(Receiver receiver, LocalDateTime deliveredAt, MemberEntity member, OrderStatus orderStatus) {
> 		this.receiver = receiver;
> 		this.deliveredAt = deliveredAt;
> 		this.member = member;
> 		this.orderStatus = orderStatus;
> 	}
> 	 // 정적 팩토리 메서드
> 	public static OrderEntity of(Receiver receiver, MemberEntity member){
> 		var order = new OrderEntity(
> 			receiver,
> 			LocalDateTime.now().plusDays(3),
> 			member,
> 			OrderStatus.PENDING
> 		);
> 		member.mapToOrder(order); // 부모 Entity 객체에 생성된 OrderEntity객체 추가
> 		return order;
> 	}
> }
> ```
>
> ▶ `도메인` 및 `DB Entity` 역할을 동시에 수행하는 `자바 클래스`
>
> > **`DB Entity`를 `클라이언트`에게 반환하면 안되며 `DTO`를 정의하여 필요한 `데이터`를 추출하여 `클라이언트`에게 전달**  
> > 。 `DB Entity`는 `연관관계`를 통해 다른 `DB Entity 객체`도 포함하고 있으므로 불필요한 `정보유출`의 단점이 존재
>
> > **`필드 상태` 변경의 이유로 원본 `setter 메서드`의 사용을 가급적 지양**  
> > 。단순한 `setter` 대신 **`도메인`을 잘 표현하는 의도가 잘 드러나는 `메서드명`으로 지정하여 활용**  
> > ▶ `setShippingAddress()` 대신 `changeShippingAddress()`로 지정

> **`JpaRepository<Entity class, PK field Type>`를 확장하는 `Repository Interface` 생성**  
> 。`인터페이스` 내부에 `default 메서드`를 정의하여 각 `JpaRepository API`를 통해 도출된 `Optional 객체`에 대한 `예외처리`까지 한꺼번에 정의가능
>
> ```java
> public interface ProductRepository extends JpaRepository<ProductEntity, Long> {
> 	default ProductEntity findByIdOrThrowNotFound(Long id) {
> 		return findById(id).orElseThrow(() -> new CustomException(ErrorCode.NOT_FOUND_PRODUCT));
> 	}
> }
> ```

> **`Service Logic`을 정의하는 `Service 인터페이스` 정의**  
> 。`@Service Class`는 각 `Service Logic`을 `추상화`한 `Interface`를 우선적으로 정의한 후 구현하는 방식을 권고
>
> ```java
> public interface ProductService {
> 	void create(String name, Long price, Long quantity);
> 	void update(Long id, String name, Long price, Long quantity);
> 	void soldOut(Long id);
> 	void inActivate(Long id);
> 	void Activate(Long id);
> 	void delete(Long id);
> 	void decreaseStock(Long id, Long quantity);
> 	void increaseStock(Long id, Long quantity);
> }
> ```

> **`Service 인터페이스`를 구현한 `Service Class 구현체`에 `Repository 인터페이스 구현체`를 `Field`로 선언 및 `의존성주입`을 수행**  
> 。자동으로 `Spring Context`에 의해 사전에 `Entity Manager`에 의한 `CRUD`가 구현된 `JpaRepository 구현체`가 `주입`  
> ▶ 해당 `구현체`의 `API`를 통해 `영속성 컨텍스트`에 `Entity객체`를 등록하여 `영속화`하여 `CRUD`를 수행
>
> 。`클래스레벨`에 `@Transactional`을 선언하여 각 `Transaction`을 수행하는 `메서드`에 일괄적으로 적용하여 **`원자성`을 보장**  
> ▶ 일부 `메서드`에만 선언하고 싶은 경우 `메서드 레벨`에 선언
>
> ```java
> @Service
> @Transactional
> @RequiredArgsConstructor
> public class ProductServiceImpl implements ProductService {
> 	private final ProductRepository productRepository;
> }
> ```

> **`CREATE` 기능 구현**  
> 。`Service Class`에 특정 `Entity 객체`를 전달받을때 `Repository 구현체`의 `CREATE`를 수행하는 `API`( `save()` )가 구현된 `메서드` 작성
>
> ```java
> // @Transactional 이미 클래스레벨에서 선언
> public void create(String name, Long price, Long quantity) {
> 		productRepository.save(
> 			new ProductEntity(name, price, quantity)
> 		);
> 	}
> ```

> **`UPDATE` 기능 구현**
>
> > **`Entity Class`에서 수정을 수행할 `field`만 정의하는 `Setter` 역할의 `update()`를 정의**  
> > 。`불변`을 보장하지 못하는 단점이 존재.
> >
> > ```java
> > public void update(String name, Long price, Long stock){
> > 		this.name = name;
> > 		this.price = price;
> > 		this.stock = stock;
> > 	}
> > ```

> > **`Service Class`에서 `Repository 인터페이스`에 구현된 `findById()`으로 해당하는 `Entity`를 찾아서 `Entity객체.update()`를 통해 `DB Entity`의 업데이트를 수행하는 `메서드` 정의**  
> > 。 `Entity객체`가 변경된 경우 **`Dirty Checking`을 수행하여 `flush()` 시점에서 변경내용에 대한 `Update SQL`을 `DB Table`로 전송하여 반영**
> >
> > 。`findByIdOrThrowNotFound(id)`는 `Repository 인터페이스`에서 정의하여 `Optional 객체`에 대한 `예외처리`까지 구현한 `메서드`
> >
> > ```java
> > public void update(Long id, String name, Long price, Long quantity){
> > 		var product = productRepository.findByIdOrThrowNotFound(id);
> > 		product.update(name, price, quantity);
> > 	}
> > ```

> **`DELETE` 기능 구현**
>
> > **`Service Class`에서 해당 `id`를 전달 시 `deleteById()`로 삭제하는 메서드 생성**  
> > 。`delete()`와 달리 `hard delete`를 수행하여 즉시 삭제  
> > ▶ `delete()`의 경우 `영속성컨텍스트` 내에서 `삭제예정`으로 등록
> >
> > ```java
> > //@Transactional
> > public void deleteMember(String id){
> > 		memberRepository.deleteById(id);
> > 	}
> > ```

> **`READ` 기능 구현**
>
> > **`Repository 인터페이스` 설정**  
> > 。`findAll()`은 사전에 이미 `JpaRepository 구현체`에 의해 구현되어있음.
> >
> > ```java
> > public interface MemberRepository extends JpaRepository<MemberEntity, UUID> {
> > 	List<MemberEntity> findAll();
> > 	Optional<MemberEntity> findByLoginId(String loginId);
> > }
> > ```

> > **`Service Class` 작성**  
> > 。`조회 목적`의 `메서드`의 경우 `@Transactional(readOnly=true)`를 선언할 경우 `Dirty Checking`이 차단되어 `Entity`가 `수정`되더라도 `DB Table`에 반영되지않음
> >
> > ```java
> > @Transactional(readOnly=true) // 수정에 대한 Dirty Checking을 금지
> > 	public MemberGetResponse getMember(String loginId){
> > 		MemberEntity memberEntity = memberRepository.findByLoginId(loginId).orElseThrow(()->
> > 			new IllegalArgumentException("존재하지 않는 회원입니다"));
> > 		return new MemberGetResponse(
> > 			memberEntity.getName(),
> > 			memberEntity.getEmail(),
> > 			memberEntity.getMobile(),
> > 			memberEntity.getGender(),
> > 			memberEntity.getBirthday()
> > 		);
> > 	}
> > 	@Transactional(readOnly = true)
> > 	public Page<MemberEntity> searchAll(Pageable pageable, String keyword){
> > 		// Page<Entity클래스> 반환
> > 		return memberRepository.findAllByNameContaining(keyword, pageable);
> > 	}
> > ```