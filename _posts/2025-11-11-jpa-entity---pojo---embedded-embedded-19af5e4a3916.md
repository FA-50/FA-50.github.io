---
title: JPA - Entity 내 POJO 선언 - @Embedded , @Embeddable
date: 2025-11-11 10:47:03 +0900
categories:
- Spring JPA
tags: []
permalink: /posts/jpa-entity---pojo---embedded-embedded-19af5e4a3916/
math: true
render_with_liquid: false
velog_id: 66f0e009-c758-4f3f-9c3c-0743bb227ce9
last_modified_at: 2026-12-20 10:13:22 +0900
image:
  path: /assets/images/velog/5d356c70d32397a5ece997eaf2cc589b9e8b5120e64b47ff9952fc8f52dc13ce.png
---

> **`@Entity`가 선언된 `Entity Class`는 내부에 `POJO Field`를 선언하는 경우 해당 `Field`에 `@Embedded`를 선언해야한다**  
> 。`Entity Class` 내 `객체 Field`를 선언 시 `JPA`는 `Entity 객체`로 판단하여 `연관관계 Mapping`을 위한 `어노테이션` ( `@ManyToOne` 등 )를 요구.
>
> 。일반 `POJO 객체`를 `Entity Class` 내부에 선언할 필요가 존재하는 경우 **해당 `Field`에 `@Embedded`로 선언하고 해당 `POJO`는 `클래스 레벨`에서 `@Embeddable`이 선언**되어야한다.  
> ▶ 이후 `DB Entity`가 `Mapping`한 `DB Table`에서 해당 `POJO` 내부의 `Field`까지 포함하여 `Column`으로 생성
>
> > **`DB Entity`**  
> > 。해당 `POJO Field`에 `@Embedded` 선언
> >
> > ```java
> > @Entity
> > @Getter
> > @Table(name = "Orders")
> > public class OrderEntity extends BaseEntity {
> > 	@Embedded // POJO를 Entity 내부에 선언
> > 	private Receiver receiver;
> > }
> > ```

> > **`POJO`**  
> > 。`클래스레벨`에서 `@Embeddable` 선언  
> > ▶ `@Column`을 통해 각각 `DB Table`에서 표현될 `Column명`을 지정가능
> >
> > ```java
> > @Getter
> > @Embeddable
> > public class Receiver {
> > 	// order 테이블의 각 field로 매핑
> > 	@Column(name = "receiver_name")
> > 	private String name;
> > 	@Column(name = "receiver_address")
> > 	private String address;
> > 	@Column(name = "receiver_mobile")
> > 	private String mobile;
> > }
> > ```
> >
> > ![](/assets/images/velog/e7d6f7679fab0c75f6b68dbcd5fd24ed5f7e5958d7cafd17a6126ffb0be6c947.png)
> >
> > ▶ `OrderEntity`가 `Mapping`한 `Orders 테이블`에 `POJO`에서 정의된 `field`가 `Column`으로 정의됨을 확인가능
