---
title: 'JPA - 각 Entity Class가 공통으로 가지는 Field 추상화하기 : @MappedSuperclass'
date: 2025-11-11 10:50:05 +0900
categories:
- Spring JPA
tags: []
permalink: /posts/jpa---entity------field---mappedsuperclass-5bbc98c93439/
math: true
render_with_liquid: false
velog_id: aa3b8b9e-4932-4ef7-bee7-db6ba32ef949
last_modified_at: 2026-12-20 13:12:52 +0900
image:
  path: /assets/images/velog/e32d2e47abfff59b86d2cf1b0fda88c1c762616bbe32324d9dee18c02432171e.png
---

> **`@MappedSuperclass`** : `jakarta.persistence.MappedSuperclass`  
> 。`JPA`에서 `Entity`가 아니면서 `자식 Entity Class`에게 `공통`된 `Field`만 물려주는 용도의 `부모 클래스`를 정의 시 선언하는 `어노테이션`  
> ▶ 주로 모든 `Entity Class`가 공통으로 가지는 `Field` ( `ID`, `생성일자`, `추상일자` 등 )를 한곳으로 모아서 `추상화` 시 유용하게 사용
>
> 。주로 `Entity Class`가 공통으로 가지는 `field`를 `추상화`하는 `추상클래스`에 선언하여 활용  
> ▶ 각 `Entity Class`는 해당 `추상클래스`를 상속하여 공통으로 가지는 `field`를 상속
>
> ```java
> @Configuration
> @EnableJpaAuditing
> public class JpaConfig {
>   //
> }
> ```
>
> ▶ `@CreatedDate`, `@LastModifiedDate`를 사용하기 위해 `@EnableJpaAuditing` 지정
>
> ```java
> @MappedSuperclass
> @EntityListeners(AuditingEntityListener.class)
> @Getter
> public abstract class BaseEntity {
>     @CreatedDate
>     @Column(name = "created_at", nullable = false, updatable = false)
>     @JsonProperty(access = JsonProperty.Access.READ_ONLY)
>     private LocalDateTime createdAt;
>   	//
>     @LastModifiedDate
>     @Column(name = "modified_at", nullable = false)
>     @JsonProperty(access = JsonProperty.Access.READ_ONLY)
>     private LocalDateTime modifiedAt;
>   	//
>     @Column(name = "deleted_at")
>     private LocalDateTime deletedAt;
>   	//
>     public void delete() {
>         this.deletedAt = LocalDateTime.now();
>     }
>     public boolean isDeleted() {
>         return this.deletedAt != null;
>     }
>     public void restore() {
>         this.deletedAt = null;
>     }
> }
> ```
>
> ▶ `@EntityListeners(AuditingEntityListener.class)`를 선언 및  `@CreatedDate`, `@LastModifiedDate` `필드`를 선언
>
> 。 모든 `Entity Class`에서 공통으로 공유하는 `ID`, `생성일`, `수정일`을 한곳으로 모아둠  
> ▶ `자식 Entity 클래스`는 `상속`하여 해당 `Field`를 사용
>
> 。`@CreatedDate`, `@LastModifiedDate`를 통해 `생성일`, `수정일`을 자동 설정 시 , 선언된 `Field`에 `@EntityListeners(AuditingEntityListener.class)`를 선언하고, `진입점 클래스`에 `@EnableJpaAuditing`를 추가 선언

> **각 `Entity Class`가 `PK` 등 동일한 `Field`를 가지고 있는 경우 중복해서 구현한는 것 보다 `추상클래스`로 `추상화`해서 `상속`하는것이 용이**  
> 。다음처럼 `VO` 역할과 동시에 `Entity 클래스` 역할을 동시 수행하는 `클래스`가 존재.
>
> ```java
> 	@Id
> 	@GeneratedValue(strategy= GenerationType.IDENTITY)
> 	protected Long id;
> 	@CreatedDate
> 	@Column(name="CREATEDAT", nullable = false, updatable = false)
> 	@JsonProperty(access = JsonProperty.Access.READ_ONLY)
> 	protected Instant createdAt;
> 	@LastModifiedDate
> 	@Column(name="UPDATEDAT" , nullable = false)
> 	@JsonProperty(access = JsonProperty.Access.READ_ONLY)
> 	protected Instant updatedAt;
> ```
>
> ▶ 해당 부분이 공통적으로 겹치는 것을 확인가능

> **`리팩토링` 전**
>
> > **`ProductEntity`**
> >
> > ```java
> > @Getter
> > @Entity
> > @NoArgsConstructor
> > @Table(name= "Product")
> > public class ProductEntity {
> > 	@Id
> > 	@GeneratedValue(strategy= GenerationType.UUID)
> > 	protected UUID id;
> > 	@Column(name="CREATEDAT")
> > 	protected LocalDateTime createdAt;
> > 	@Column(name="UPDATEDAT")
> > 	protected LocalDateTime updatedAt;
> > 	private String name;
> > 	private Long prive;
> > 	private Long stock;
> > 	@Enumerated(EnumType.STRING)
> > 	private ProductStatus status;
> > 	// ...
> > }
> > ```

> > **`MemberEntity`**
> >
> > ```java
> > @Getter
> > @NoArgsConstructor
> > @Entity
> > @Table(name="Member")
> > // 도메인 객체와 DB Entity 역할을 동시에 수행
> > public class MemberEntity {
> > 	@Id
> > 	@GeneratedValue(strategy= GenerationType.UUID)
> > 	protected UUID id;
> > 	@Column(name="CREATEDAT")
> > 	protected LocalDateTime createdAt;
> > 	@Column(name="UPDATEDAT")
> > 	protected LocalDateTime updatedAt;
> > 	@Column(name = "LOGINID")
> > 	private String loginId;
> > 	private String password;
> > 	private String name;
> > 	private String email;
> > 	private String mobile;
> > 	@Enumerated(EnumType.STRING)
> > 	private Gender gender;
> > 	private LocalDate birthday;
> > 	// ...
> > }
> > ```

> **`리팩토링` 후**  
> 。`추상클래스`에 중복되는 코드를 작성한 후 상속받도록 설정  
> ▶ `추상클래스`에 정의된 `field`들은 향후 `상속`한 `자식클래스`에서 `생성자`를 통해 `초기화`
>
> > **`추상클래스`**  
> > 。`추상화` 시 `최상위 클래스`인 경우 `JPA`에서 `부모 클래스`로 인식할 수 있도록 `@MappedSuperclass`를 선언
> >
> > ```java
> > @MappedSuperclass
> > public abstract class BaseEntity {
> > 	@Id
> > 	@GeneratedValue(strategy= GenerationType.UUID)
> > 	protected UUID id;
> > 	@Column(name="CREATEDAT")
> > 	protected LocalDateTime createdAt;
> > 	@Column(name="UPDATEDAT")
> > 	protected LocalDateTime updatedAt;
> > }
> > ```

> > **`MemberEntity`**
> >
> > ```java
> > @Getter
> > @NoArgsConstructor
> > @Entity
> > @Table(name="Member")
> > // 도메인 객체와 DB Entity 역할을 동시에 수행
> > public class MemberEntity extends BaseEntity {
> > 	@Column(name = "LOGINID")
> > 	private String loginId;
> > 	private String password;
> > 	private String name;
> > 	private String email;
> > 	private String mobile;
> > 	@Enumerated(EnumType.STRING)
> > 	private Gender gender;
> > 	private LocalDate birthday;
> > 	//...
> > }
> > ```

> > **`OrderEntity`**
> >
> > ```java
> > @Entity
> > @Getter
> > @Table(name = "Orders")
> > public class OrderEntity extends BaseEntity {
> > 	@Embedded
> > 	private Receiver receiver;
> > 	@Enumerated(EnumType.STRING)
> > 	private OrderStatus orderStatus;
> > 	private LocalDateTime deliveredAt;
> > 	// 자식 Entity 이므로 외래키 Field에 @ManyToOne을 선언
> > 	@ManyToOne(fetch = FetchType.LAZY)
> > 	@JoinColumn(name="memberId") // DB Table의 외래키 field명 설정
> > 	private MemberEntity member;
> > }
> > ```
> >
> > ![](/assets/images/velog/8d5626c899e81e78e8cdec615d9bf788bff0f08deb766301db976224b7e866f7.png)
> >
> > ▶ `추상화` 역할의 `BaseEntity`를 상속한 `OrderEntity`가 `매핑`한 `DB Table`에서 `BaseEntity`의 `PK`를 포함한 `Field`가 생성됨을 확인가능