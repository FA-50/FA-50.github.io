---
title: Spring Data JPA / JpaRepository
date: 2025-11-07 09:01:22 +0900
categories:
- Spring JPA
tags: []
permalink: /posts/spring-data-jpa-c38e1a755d6b/
math: true
render_with_liquid: false
velog_id: 35bfa86f-439a-4b84-b472-c99eaaae7df8
last_modified_at: 2026-12-15 22:40:28 +0900
image:
  path: /assets/images/velog/b3dc3499a1459bc497c5c2a00b42dfd62b92e1d5deca0eb6217ea1282143ecb7.png
---

> **`Spring Data JPA`**
>
> ```
> implementation 'org.springframework.boot:spring-boot-starter-data-jpa'
> ```
>
> 。`JAVA`의 `ORM 기술`인 `JPA`를 더 간단하게 사용할 수 있도록 사용하는 `Spring JPA 라이브러리`  
> ▶ `JPA`의 `EntityManager`를 직접 사용하는 대신 간단하게 `JpaRepository<Entity Type,Key Type>`를 확장하여 활용
>
> 。`Spring Data JPA` 내부에 `Hibernate`를 포함한다.
>
> 。`Spring Data JPA`의 각 작업은 `트랜잭션`을 사용하지 않는 경우 `DAO 작업` 자체를 차단.  
> ▶ ``@Transactional``을 선언하여 `트랜잭션`을 제어.
>
> 。`JPA`의 `Hibernate`를 사용하기 전에는 무조건 사용할 `데이터베이스`를 사전에 정의해야한다.
>
> 。`ORM 환경`에서는 `PK`의 `매직넘버`로 찾으면 안된다.  
> ▶ 찾은 `Entity 객체`가 포함하는 `PK`를 활용해서 찾아야함.
>
> 。`Spring JPA`는 `동적쿼리`를 작성하지 못하는 단점이 존재  
> ▶ `QueryDSL`을 통해 개선

> **따로 `Repository Class`를 정의할 필요없이 `CRUD`를 수행할 `DB Entity`를  `JpaRepository<Entity Type,Key Type>`로 설정하여 `확장`하는 `Repository 인터페이스`를 선언 및 `Service Class`에 `필드`로 선언하여 `CRUD` 수행**
>
> ```java
> public interface MemberRepository extends JpaRepository<MemberEntity, UUID> {
> }
> ```
>
> ```java
> @RequiredArgsConstructor
> @Service
> public class MemberService {
>     // 생성자 의존성 주입
> 	private final MemberRepository memberRepository
> }
> ```
>
> ▶ `Service Class`의 `필드`에 해당 `인터페이스 구현체`를 선언 시 `Spring Context`에서 자동으로 `JpaRepository 구현체`를 `의존성주입`하여 `JpaRepository API`( `save()` 등 )를 호출 시 `Course Entity`에 대한 `CRUD`를 `Entity Manager`에 의해 수행

> **`Spring Data JPA` 원리**  
> 。`Spring Data JPA`는 기본적으로 `EntityManger`를 활용한 `CRUD 메서드`를 `일반화`를 통해 기본 구현하여 제공  
> ▶ `개발자`가 `CRUD 메서드`를 구현할 필요 없이 `Generics`에 `타입 지정` 후 해당 `메서드`를 사용
>
> > **`Spring Data JPA`는 기본적으로 어떤 `Entity 도메인`에 대해서 공통적으로 `일반화`된 `CRUD 메서드`를 `기본 구현`하여 제공**  
> > 。`JpaRepositry<Entity클래스,ID타입>`을 지정 시 상위 `인터페이스`인 `SimpleJpaRepository -> CrudRepository ...` 순으로 `Entity 클래스`에 대해 `Generics`가 설정
> >
> > ![](/assets/images/velog/c7e349c6a1e492eb6a2780545cbbecd02c95d743605e5498d96ced378c84ca5c.png)
> >
> > ▶ `Spring JPA` 내 기본 구현된 `CRUD 메서드`들은 `Generics`에 지정된 `Entity Class`를 기반으로 `작업`을 수행
> >
> > ```java
> > @Override
> > 	@Transactional
> > 	public <S extends T> S save(S entity) {
> > 		Assert.notNull(entity, ENTITY_MUST_NOT_BE_NULL);
> > 		if (entityInformation.isNew(entity)) {
> > 			entityManager.persist(entity);
> > 			return entity;
> > 		} else {
> > 			return entityManager.merge(entity);
> > 		}
> > 	}
> > ```
> >
> > ▶ `SimpleJpaRepository` 내 구현된 `save() 메서드`로서 `JpaRepository<Entity클래스,ID타입>`를 지정 시 해당 `Entity클래스`로 `Generic`이 지정.
>
> > **`JpaRepository<Entity클래스,ID타입>`을 `확장`한 `Repository 인터페이스`를 `의존성 주입` 시 `Entity 클래스`로 `Generics`가 지정된 `SimpleJpaRepository 구현체`가 주입**
> >
> > ![](/assets/images/velog/ea5a7db78b5cf73d157b242382f24301282388b6bf33f9b7aa7ca8dc9a15ac0e.png)
> >
> > 。따로 `Repository 인터페이스 구현체`를 설계하지 않아도, 자동으로 해당 `Entity 클래스`로 `Generics`가 지정된 `SimpleJpaRepository 구현체`가 `Repository 인터페이스`의 `Spring Bean`으로 등록  
> > ▶ 해당 `Spring Bean`을 `의존성 주입` 받은 후 `Spring Data JPA`에서 기본 구현된 `Crud 메서드`를 사용

> **`Spring Data JPA` 관련 `환경설정`**
>
> ```yaml
> spring:
>   jpa:
>     hibernate:
>       ddl-auto: update
>     properties:
>       hibernate:
>         format_sql: true
>         dialect: org.hibernate.dialect.MySQLDialect
>         jdbc:
>           time_zone: Asia/Seoul
>     show_sql: true
> ```
>
> 。`application.yml`의 `spring: jpa`에서 설정하는 내용
>
> 。`Spring Boot`의 `application.yml`에서 `spring.datasource`의 설정을 수행하는 경우, 해당 설정값을 기반으로 `DataSource 객체`가 생성되어 `Spring Bean`으로 등록  
> ▶ `DataSource 구현체`의 경우 `Hikari Connection Pool`을 기반으로 생성됨.
>
> ```java
>    datasource:
>     url: jdbc:h2:mem:test-db;MODE=MYSQL;
>     username: sa
>     password:
>     driver-class-name: org.h2.Driver
> ```
>
> ![](/assets/images/velog/ec0cc860c1c25126789191cfe0af028c9f2f1c1964833b4064f186118a49375a.png)
>
> ▶ `application.yml`의 `DataSource 설정`을 기반으로 `HikariCP`가 생성되어 `Spring Bean`으로 등록
>
> > **`spring: jpa: hibernate: ddl-auto`**  
> > 。**`Spring Boot` 기동 시점**에서 `JPA`에 의한 `DB Schema`에 대한 처리방법을 결정하는 옵션
> >
> > ![](/assets/images/velog/b3dc3499a1459bc497c5c2a00b42dfd62b92e1d5deca0eb6217ea1282143ecb7.png)
> >
> > ▶ `ddl-auto` 설정 시 `hibernate`에 의해 `DB Entity`를 기준으로 `DB`에 `매핑`된 `Table`이 생성
> >
> > 。`실무`에서는 `보수적`으로 `ddl-auto`를 설정  
> > ▶ `운영서버`에서는 `ddl-auto: none / validate`를 사용  
> > ▶ `개발서버`는 `ddl-auto: none / validate / update`, `로컬서버`는 상관없이 사용
> >
> > 。**`ddl-auto: create`** : 기존 `DB Table`을 전부 `DROP` 후 `DB Entity` 기반으로 새롭게 생성  
> > ▶ `개발 / 테스트 환경`에서 `초기화` 시 유용
> >
> > 。**`ddl-auto: create-drop`** : `create`와 동일하나 `어플리케이션 종료 시점`에서 모든 `DB Table`을 `Drop`  
> > ▶ 모든 데이터가 삭제되는 위험성이 존재하므로 `테스트 환경`에서만 사용
> >
> > 。**`ddl-auto: update`** : `DB Table Scheme`와 `DB Entity 구조`간 차이가 존재하는지 검사 후 `DB Table`에 `업데이트`  
> > ▶ 단 `Entity`가 삭제되더라도 `DB Table` 또는 `Column`의 `Drop`은 수행하지 않는다.  
> > ▶ 주로 `개발 / 로컬환경`에서 사용
> >
> > 。**`ddl-auto: validate`** : `DB Table Scheme`과 `Entity 클래스 구조` 간 서로 일치하는지 검사만 수행  
> > ▶ 불일치하는 경우 `예외`를 발생하여 `어플리케이션`이 구동되지 않도록 설정
> >
> > 。**`ddl-auto: none`** : `hibernate`를 적용하지 않도록 설정하여, 아무런 작업도 수행하지 않는다.  
> > ▶ 주로 `운영환경`에서 `validate`와 함께 사용
>
> > **`spring: jpa: properties: hibernate: format_sql: true`**  
> > 。 `Hibernate`가 생성 및 실행하는 `SQL Query`를 `콘솔`에 출력 시 가독성이 좋도록 `들여쓰기 / 줄바꿈`하여 포맷팅.
>
> > **`spring: jpa: properties: hibernate: dialect: org.hibernate.dialect.MySQLDialect`**  
> > 。`JPA` 또는 `Hibernate`에서 사용하는 `특정 DB`에 해당하는 `SQL문법`과 `기능`을 사용하도록 설정
> >
> > 。 각 `DB`는 통일된 `ANSI SQL`를 사용하나 각각 작은 차이가 존재하므로 보완할 필요가 존재  
> > ▶ ** `Hibernate`는 해당 문법/기능적 차이를 `Dialect`를 통해 자동으로 조정**
>
> > **`spring: jpa: properties: hibernate: jdbc: time_zone`**  
> > 。`DB Entity`의 `저장` 시 시간을 통일하기위해 지역을 설정  
> > `time_zone: Asia/Seoul`
>
> > **`spring: jpa: show_sql: true`**  
> > 。`jpa`가 생성 및 실행하는 `SQL Query`를 `콘솔`에 출력

> **`JpaRepository<Entity class, PK field Type>`** :  
> 。`Spring Data JPA`에서 제공하는 설정된 `Entity`에 대한 `CRUD` 기능을 제공하는 `인터페이스`  
> ▶ `영속성 컨텍스트`에 등록된 `DB Entity`에 대해 `Entity Manager`에 의해 자동으로 `Query`를 수행하는 `API` ( `save()` 등 )를 제공.
>
> 。`Repository 인터페이스 구현체`는 `Entity 클래스`가 `Generics`로 지정된 `JpaRepository<> 인터페이스`의 `SimpleJpaRepository 구현체`가 `Spring Bean`으로 등록되어 `의존성 주입`  
> ▶ `Entity 클래스`가 `Generics`로 지정된 해당 `SimpleJpaRepository`에 기본 구현된 `CRUD API`를 사용가능
>
> 。 기존 `Spring JDBC`의 `JdbcTemplate 객체`의 경우 직접 `SQL`을 작성하여 `CRUD`하는 방식에 비해 매우 간편하게 사용가능

> **`Spring Data CRUD API` 메서드**  
> 。`Spring Data JPA`는 기본적으로 `EntityManger`를 활용한 `CRUD 메서드`를 `일반화`를 통해 기본 구현하여 제공  
> ▶ `개발자`가 `CRUD 메서드`를 구현할 필요 없이 `JpaRepository<>`의 `Generics`에 `Entity Class`의 `타입 지정` 후 `SimpleJpaRepository`를 `의존성 주입` 받아 해당 `메서드`를 사용
>
> 。`Paging 기능`을 기본으로 제공
>
> 。각 `API`는 용도에 맞는 `SQL`들이 내장되어 호출만해도 동적으로 요소가 자동으로 변경되어 적용
>
> > **`구현체.flush()`** :  
> > 。**`commit` 시 호출되어 `영속성 컨텍스트` 내 기존 `Pending 상태`인 모든 `Entity`를 `매핑`된 `DB Table`에 일괄적으로 반영하도록 `DB`에 `SQL`을 전송하는 역할을 수행 **  
> > ▶ `Pending` : `DB Entity` 변경내용이 `DB`에 반영되지않고 `영속성 컨텍스트`에만 반영된 상태
>
> > **`구현체.saveAndFlush(DBEntity객체)`**  
> > 。**`Pending 상태`의 특정 `Entity`만 선택하여 `매핑`된 `DB Table`에 반영**하는 `Update SQL`을 전송  
> > ▶ `EntityManager.persist()`를 수행 후 `flush()`를 수행하는 `로직`을 포함
> >
> > ```java
> > @Override
> > 	@Transactional
> > 	public <S extends T> S saveAndFlush(S entity) {
> > 		S result = save(entity);
> > 		flush();
> > 		return result;
> > 	}
> > ```

> > **`구현체.save(DBEntity객체)`** :  
> > 。`영속성 컨텍스트`에 `EntityManager객체.persist()`에 의해 `DB Entity 객체`를 `INSERT`하는 역할을 수행하는 `API`  
> > ▶ 이후 `flush()`를 통해 `DB Table`에 반영
> >
> > 。동일한 `식별자`를 가진 `DB Entity`를 `save()`하는 경우 `UPDATE`로 수행  
> > ▶ 기존 `DB Entity`는 `UPDATE` , 새로운 `DB Entity`는 `INSERT`
>
> > **`구현체.delete(DBEntity객체)`**  
> > 。`영속성 컨텍스트`의 해당 `DB Entity`를 `Soft Delete` 수행  
> > ▶ `영속성 컨텍스트` 내에서 해당 `DB Entity`가 `삭제 예정`으로 등록
>
> > **`구현체.existsById(id)`**  
> > 。`영속성컨텍스트`의 해당 `DB Entity`의 존재 여부를 확인 후 `boolean` 반환  
> > ▶ `@Id 필드값`을 기준으로 확인
>
> > **`구현체.deleteById(Id)`**  
> > 。`영속성 컨텍스트`의 해당 `DB Entity`를 `Hard Delete` 수행  
> > ▶ `@Id 필드값`을 기준으로 확인
>
> > **`구현체.findById(Id)`**  
> > 。`SELECT` 역할 수행  
> > ▶ `@Id 필드값`을 기준으로 확인
> >
> > 。`JpaRepository`의 `findById()` 사용 시 `NPE`를 방지하기위해 `영속성 컨텍스트`에서 조회한 `Entity`를 `Optional<Entity타입>`으로 반환  
> > ▶ `default 메서드`를 통해 `Repository Layer`에서 `Optional 객체`에 대한 처리로직까지 작성 가능.
> >
> > ```java
> > Optional<Member> findByEmail(String email);
> >     default Member findByEmailOrThrow(String email){
> >         return findByEmail(email).orElseThrow(
> >                 () -> new RuntimeException("적합하지 않은 이메일입니다.")
> >         );
> >     }
> > ```

> > **`구현체.count()`** :  
> > 。특정 `DB Table`의 `DB Entity`의 갯수 확인
>
> > **`구현체.findAll()`** :  
> > 。`@Entity`를 통해 특정 `DB Entity Class`와 `Mapping`된 `DB Table`의 모든 `DB Entity`를 `List<Entity객체>`으로 return
> >
> > ```java
> > @GetMapping(path="/jpa/users")
> >     public List<User> ListAllUsers(){
> >         List<User> users = userRepository.findAll();
> >         return users;
> >     }
> > ```

> > **`구현체.getReferenceById()`** :  
> > 。`DB Table`에서 `ID`에 해당하는 `Spring Bean`을 return.  
> > ▶ `@Id 필드값`을 기준으로 확인