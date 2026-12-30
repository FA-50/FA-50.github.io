---
title: JPA / ORM 개요
date: 2025-10-19 22:39:23 +0900
categories:
- MyBatis / JPA
tags: []
permalink: /posts/spring-module-spring-jpa-d170ba2bd764/
math: true
render_with_liquid: false
velog_id: b07ce4f2-f715-4389-9f99-74064c21e7db
last_modified_at: 2026-12-18 12:28:03 +0900
image:
  path: /assets/images/velog/d334e4b258f0fb775446097c992e18dcc50be37fae106bfe3f1ff8d9038d0535.png
fa50_velog: true
fa50_links: {"JAVA-Connection-Pool-DataSource-HikariCP": "/posts/java-connection-pool-datasource-hikaricp-41935e0a4783/", "JPA-원리": "/posts/jpa-9aae3dc7c633/", "MyBatis": "/posts/mybatis-15bccccd24d7/"}
---
>**`JPA` ( Java Persistence API )**
。`JAVA`에서 `ORM 기술표준`으로 활용되는 `API 라이브러리` 
<span>
。`ORM`에 의해 `어플리케이션`의 `DB Entity`를 `DB Table`과 자동으로 `Mapping`하여 `영속화`된 `DB Entity`가 변화 시 `Dirty Checking`을 통해 변경사항을 감지 후 `Update Query`를 `DB`에 전달하여 `매핑`된 `DB Table`의 데이터도 변경
<SPAN>
  。`JPA`를 구현한 대표적인 `오픈소스 구현체`로 `Hibernate`가 존재.
  <span>
  。`CRUD`를 수행 시 기존 `JDBC`는 개발자가 직접 `SQL`을 작성하는 번거로움이 존재
    ▶ **`JPA`는 `구현체`인 `Hibernate`를 통해 `영속성 컨텍스트`를 포함하는 `EntityManager`의 `API`를 사용하는 경우 `Hibernate`가 자동으로 `SQL`을 생성하여 `CRUD`를 수행하므로 간편** 
  <span>
 。`Spring`에서는 `Spring Data JPA`로 구현되어있으며 `EntityManager`가 아닌 `JpaRepository 인터페이스 구현체`로 `DB Entity`의 `CRUD`를 수행
    <span>
 **`@Entity`가 선언된 `Entity Class` 내부에 `클래스 객체 필드`를 선언하는 경우 `Entity 객체`로 판단하므로, `연관관계 Mapping`을 위한 `어노테이션` ( `@ManyToOne` 등 )을 선언해야함.**
      ▶ 일반 `POJO 객체`를 내부에 선언할 필요가 존재 시 `@Embedded`로 선언해야한다.
<span>
。`JPA`의 `Hibernate`를 사용하기 전에는 무조건 사용할 `데이터베이스`를 사전에 정의해야한다.
  <BR>
>- **`ORM` (Object-Relational Mapping)** :
 。`어플리케이션`의 `DB Entity 객체`를 `RDBMS`의 `DB Table`에 자동으로 `영속화` 하는 것
    ▶ `DB Entity 객체`와 `RDBMS DB Table` 간 지속적으로 자동으로 `Mapping`하여 `DB Entity`가 변화 시 `Update Query`를 `DB`에 전달하여 `매핑`된 `DB Table`의 데이터도 변경
    <SPAN>
。 `SQL`을 직접 사용하지 않고, `DB Entity 객체`를 중심으로 `DB`와 상호작용을 수행
    ▶ `RDBMS` ( `H2-DB`, `mySQL` , `postgreSQL` ) 의 변경에도 적합한 `Dialect`를 자동으로 설정하여 유연한 적용이 가능.
   
    
      
 > **`ORM` 특징**
  >- **`Dirty Checking`**
。`영속성 컨텍스트` 내에서 관리되고있는 `영속 상태`의 `DB Entity`가 `Transaction` 내에서 변화 시 자동으로 감지하여 변경된 내용을 자동으로 감지하여 `flush()` 시점에서 `UPDATE Query`를 생성 및 `DB`로 자동반영하는 `JPA 기능`
 ▶ `DB Entity`를 변경하는 `Transaction`이 `COMMIT`되는 경우 변경된 정보에 대해서만 `UPDATE`를 자동으로 수행
        <br>
>- **`쓰기 지연` ( Transactional Write-Behind )**
    。  `Entity`를 각각 `생성 / 수정` 시점에서 즉시 `DB`에 `쿼리`를 전달하지 않고, `영속성 컨텍스트` 내에서 임시로 저장 후 `COMMIT` 시점에서 일괄적으로 `DB`에 `쿼리`를 전달하여 반영하는 기능
        ▶ `디스크 I/O`를 감소하기 위한 용도
   <span>
     。`트랜잭션`이 `COMMIT`되는 시점에서만 `Lock`이 적용되므로, `Lock` 발생을 최소화 할 수 있음.
      <br>
>- **`Entity 객체` `수정 / 삭제` 시 `조회`를 먼저 수행해야하므로 총 2번의 `Query`가 발생**
  。`수정 / 삭제`를 수행하는 경우 우선 `영속화`된 `Entity객체`를 `영속성 컨텍스트`에서 찾아와야하므로 각각 `조회 쿼리`가 추가적으로 발생
     ▶ `ORM`의 단점
>```java
Order foundedOrder = em.find(Order.class, order.getId());
em.remove(foundedOrder);
>```
     
     
     
     
 > **`JPA` 사용 시 주의사항**
 >- **`지연로딩` ( Lazy Loading )**
。`컴파일` 시점에서 `프록시 객체`로 초기화 및 `런타임 시점`에서 접근 시 `DB`에 `Query`를 전달하여 실제 `Entity 객체`로 초기화
  <span>
。주로 `(fetch = FetchType.LAZY)`의 `연관관계`로 `매핑`된 **`Entity객체`를 `추가 조회`하여 `Query`를 반복적으로 수행하여 `N+1 문제`가 발생할 수 있다**
        <BR>
    >- **`N+1 문제`**
    。특정 `Query`를 실행 시 여러번 `Query`가 실행되는 문제
    ex ) `댓글` 조회 시 `대댓글`까지 조회
<br>
  >- **복잡한 `Query`의 한계**
          。`Query`가 복잡한 경우 `JPA`를 통한 실행이 어렵고, `Native Query` 또는 `MyBatis`를 사용
          <br>
  >- **`DB Entity`의 설계가 중요**
          。`Entity Class`를 잘못 설계하는 경우 성능저하를 유발할 수 있음.
        
          
          
          
          
          
          
          
          
  
        
        
          
> **`JPA 핵심 구성 요소`**
          。`EntityManagerFactory` / `EntityManager` / `영속성 컨텍스트` / `Entity`가 존재
>![](../images/d334e4b258f0fb775446097c992e18dcc50be37fae106bfe3f1ff8d9038d0535.png)
          
> **`EntityManagerFactory`**
 。`EntityManager`을 생성하는 `팩토리 객체`
          <span>
。`EntityManagerFactory`는 내부적으로 [Connection Pool](https://velog.io/@wjdtn747/JAVA-Connection-Pool-DataSource-HikariCP)을 가지고 있으므로, `어플리케이션 생애주기` 내 오직 하나의 `객체`만 생성 및 관리되어야함.
   ▶ 해당 `Connection Pool`의 `DB Connection`을 기반으로 하는 `EntityManager`가 생성됨.
<br>
>- **`EntityManagerFactory` 생성하는 방법**
。[META-INF/persistence.xml](https://velog.io/@wjdtn747/JPA-%EC%9B%90%EB%A6%AC)의 `<persistence-unit> 태그`를 기반으로 생성
>```java
EntityManagerFactory emf = Persistence.createEntityManagerFactory("<persistence-unit>식별자명");
>```
 。`Hibernate`의 기능을 이용해 `메서드 체이닝`을 통해 간단히 `DB 접속정보`를 포함하여 생성
    ▶ `xml 설정파일` 없이 `어플리케이션 코드`에서 간단히 생성가능.
>```java
HibernatePersistenceConfiguration hfg = new HibernatePersistenceConfiguration(
			"hibernate-exp-4");
		hfg
			.jdbcDriver("org.h2.Driver")
			.jdbcUrl("jdbc:h2:mem:test-db")
			.jdbcUsername("sa")
			.jdbcPassword("")
            .managedClass(Comment.class)
            .managedClass(Post.class)
            .property("hibernate.hbm2ddl.auto", "create-drop");
		EntityManagerFactory emf4 = hfg.createEntityManagerFactory()
>```
  ▶ `Entity 클래스`를 직접 등록해야한다.
      
            
            
          
> **`EntityManager`**
  。`DB Entity 객체`의 전반적인 `생명주기`를 관리하는 역할을 수행하는 `클래스`
    ▶ `EntityManager` 내부에 `영속성 컨텍스트`를 포함하므로, `영속성 컨텍스트`에 등록된 `Entity`들을 관리
          <span>
   。[MyBatis - SqlSession](https://velog.io/@wjdtn747/MyBatis)과 같은 `DAO 역할`을 수행하며 `EntityManagerFactory`에 의해 `DB Connection`이 포함된 상태로 생성
            ▶ `JPA`에서 실제 `SQL`을 수행하는 `객체`로서 `Entity`를 `DB`에 저장, 조회, 수정, 삭제하는 역할을 수행
            <span>
   。`EntityManager`은 내부에 `단일 DB Connection`을 통한 `Session`을 포함하므로, 사용한 후에는 반드시 `EntityManager객체.close()`를 선언
        ▶ `EntityManager객체.close()` 시 등록된 `Entity`는 `detached 상태`로 전환
            <span>
   。하나의 `EntityManger`는 `영속성 컨텍스트` (`First Level Cache + Action Queue + Snapshot`)를 포함
            <span>
**`EntityManager em = EntityManagerFactory객체.createEntityManager();`** 
              <br>
>- **`ActionQueue`**
       。`영속성 컨텍스트` 내 존재하는 `자료구조`  
   ▶ `Action Queue` 내에는 `DML Query`들을 저장하고, `flush()`가 발생하는 시점에서 `deque`를 수행하여 일괄적으로 순차적으로 `DB`에 전달
  <SPAN>
  。`DB 격리수준`과 별개로, `영속성 컨텍스트`에서 `Repeatable Read 격리수준`을 제공
              <br>
 > **`EntityManager`의 `메서드`**
    <br>
 >- **`EntityManager객체.getTransaction()`**
  。`JPA`에서 `트랜잭션`을 직접 제어 시 사용하는 `EntityTransaction 객체`를 생성
    ▶ 해당 `EntityManager객체`로 `DAO 기능`을 사용 시 `tx객체.begin()`, `tx객체.commit()`, `tx객체.rollback()` 등의 `TCL`을 지정
    <span>
。`Spring JPA`에서는 `@Transactional 어노테이션`이 해당 과정을 `추상화`하여 자동으로 수행
<br>
 >- **`EntityManager객체.close()`**
  。`EntityManager` 내 `영속성 컨텍스트`를 종료하는 `메서드`
      ▶ 내부에서 관리하는 `Entity 객체`는 `비영속화`
      <br>
 >- **`EntityManager객체.persist(DB Entity 객체)`**
    。해당 `Entity 객체`를 `EntityManager` 내 `영속성 컨텍스트`에 `영속화` 시 사용하는 `메서드`
  ▶ 해당 `Entity 클래스`는 `xml파일` 내 등록되어야함.
      <span>
    。`EntityManager객체.persist(Entity객체)`를 수행하여 `영속화`한 경우, 해당 `Entity 객체`에 `Auto Increment`를 통해 자동으로 `PK값`을 할당됨.
        ▶ `Test` 수행 시 해당 `PK값`이 `NULL`인지 검증
 <br>
>- **`EntityManager객체.find(Entity클래스타입, PK값)`**
      。`매핑`된 `DB Table`에서 해당 `PK값`의 `데이터`를 `Entity 객체`로서 조회하는 경우 사용하는 `메서드`
>```java
Order foundedOrder = em.find(Order.class, order.getId());
>```
  ▶ 조회할 `클래스 객체 Type`을 `클래스 리터럴`로 지정해야한다.
<br>
  >- **`EntityManger객체.remove(Entity객체)`**
 。`영속화`된 `Entity객체`를 삭제하는 `메서드`
  >```java
Order foundedOrder = em.find(Order.class, order.getId());
em.remove(foundedOrder);
  >```
   ▶ `EntityManager.find()`와 함께 사용
    <br>
 >- **`EntityManager객체.merge(Entity 객체)`**
    。`detached 상태`의 `Entity객체`를 `영속화 상태`로 전환한 `영속화 Entity 객체`를 반환
      ▶ 반환된 `Entity 객체`로 작업 수행
      <br>
 >- **`EntityManager객체.createQuery(JPQL문, Entity클래스타입).getResultList()`**
 。`JPQL`의 `SELECT문`을 통해 조회를 수행할 `Query 객체`를 생성 시 활용하는 `메서드`
 <span>
  。`클래스 리터럴`을 통해 `Entity클래스.class`를 선언하여 반환될 `클래스`의 `메타데이터`를 지정
>```java
EntityManager em = emf.createEntityManager();
String jpql = """
                SELECT m 
                    FROM Member m
                """;
TypedQuery<Member> query = em.createQuery(jpql, Member.class);Member.class).getResultList();
>```
>> **`Query 객체`를 통해 조회된 `데이터 반환`**
>>- **`Query객체.setParameter("변수명","값")`** :
   。`JPQL`에 `매개변수 바인딩` 수행하는 `메서드`
   ▶ `JPQL문` 내 `매개변수`에 `변수`를 `바인딩` 시 `:변수명`으로 지정
>>```java
String jpql = """
                SELECT m
                FROM Member m
                WHERE m.email = :email
                """;
TypedQuery<Member> query = em.createQuery(jpql, Member.class);
query.setParameter("email","wjdtn50@naver.com");
>>```
>>- **`Query객체.setFirstResult(Offset).setMaxResults(Limit)`**
。`JPQL문`에 `offset`과 `limit`을 지정하는 `메서드`
   ▶ `페이지네이션` 구현 시 사용
   <span>
 。  `query.setFirstResult(pageNum * pageSize).setMaxResults(pageSize);`
▶ `setFirstResult` : `offset` 지정 : `limit * 페이지번호`
▶ `setMaxResults` :` limit` 지정
>>- **`Query객체.getResultList()`** 
   。`JPQL문`을 통해 `다건조회`된 `Entity클래스 객체`를 `List<클래스> 객체`로 반환
>>```java
List<Member> resultList = em.createQuery(jpql, Member.class).getResultList();
>>````
>>- **`Query객체.getSingleResult()`**
   。`JPQL문`을 통해 `단건조회`된 `Entity클래스 객체`를 반환
>>```java
Member resultList = em.createQuery(jpql, Member.class).getSingleResult();
>>````
   
   
  > **`EntityManager` 사용 시 주의사항**
   >- **`EntityManager`를 통한 작업 수행 시 해당 `EntityManager`의 `Transaction 객체`를 생성하여 `TCL`을 적용**
       。한 `작업 단위`에 `try ~ catch ~ finally`를 적용하여 `BEGIN / COMMIT / ROLLBACK`을 작성
            ▶ 작업이 모두 끝난 경우 `EntityManager 객체`를 종료
  >```java
        // EntityManager의 Transaction 객체 생성saction 객체 생성
        EntityTransaction tx1 = entityManager.getTransaction();
		try{
			// Transaction BEGIN 실행
			tx1.begin();
			Post post = new Post(1, "title", "contents");
			entityManager.persist(post);
			// Transaction Commit
			tx1.commit();
		}catch (Exception e){
			// 트랜잭션 실패 시 rollback.
			tx1.rollback();
		} finally{
			entityManager.close();
			// EntityManager는 기능 하나당 EntityManager 객체를 사용하므로,
			// 기능 수행이 모두 끝난 경우 객체를 종료
		}
  >```
  >- **`JPA`에서는 하나의 `작업` 당 하나의 `EntityManager 객체`를 생성 및 할당하여 활용**
       。해당 `작업`이 모두 종료된 경우 `EntityManager객체`를 종료 및 다음 `작업`에 대한 새로운 `EntityManager객체`를 생성하여 할당
              <br>
   >- **`Thread Safe` 하지 않으므로, 하나의 `스레드`는 하나의 `EntityManager`를 사용하도록 설정**
 。`Hibernate`의 `Session`을 감싸는 `객체`로서 `SqlSession`처럼 `Connection` 하나만 점유해서 사용하므로 `Thread Safe`하지 않음.
              <span>
  。단. `Tomcat`의 경우 `요청` 당 `스레드` 하나씩 생성해서 `요청`을 처리하므로 문제가 되지 않으나, `Webflux`를 사용하는 경우 해당 문제를 고려해야한다.
              
            
> **`영속성 컨텍스트` ( Persistence Context )**
  。`EntityManager 객체` 내부에 존재하는 `DB Entity 객체`를 `영속 상태`로서 저장 및 관리하는 용도의 `저장소`
▶  `메모리` 상에 존재하여 `HDD`의 `DB 반영` 전 `캐싱 역할`을 수행하고, 동시에 `DB Entity`를 `영구적`으로 저장 및 관리하여 `영속성`을 보장
          <span>
  。`EntityManager`에 `DB Entity`를 등록 시 **`쓰기 지연`**을 통해 `영속성 컨텍스트` 내에서 대기 후 `flush()`가 수행되는 경우 `매핑`된 `DB Table`에 반영됨
    <SPAN>
 。**`영속성 컨텍스트`에서 관리되는 `DB Entity 객체`의 변경 시 `Dirty Checking`에 의해 변경을 감지하여 `Mapping`된 `DB Table`에도 변경 `쿼리`를 전달**
          <BR>
   >- **`컨테이너 부트스트래핑`** : 
      `EntityManager객체` 생성 시 `EntityManagerFactory`의 `Connection Pool`에서 `DB Connection 객체`를 꺼내온 후 반영하면서 `영속성 컨텍스트`를 초기화
 >> **`flush()`** :
      。**`commit` 시 호출되어 기존 `Pending 상태`인 모든 `Entity`를 `매핑`된 `DB Table`에 일괄적으로 반영하도록 `DB`에 `DML`을 전송하는 역할을 수행 **
    ▶ `Pending` : `DB Entity` 변경내용이 `DB`에 반영되지않고 `영속성 컨텍스트`에만 반영된 상태
<SPAN>
 。`flush()`이 호출된 시점에서 `EntityManager` 내 `Acition Queue` 상에 존재하는 `SQL DML`을 `Deque`하여 모두 DB에 전달 및 반영
  
            
  > **`DB Entity`**
    。`ORM`에 의해 `DB`의 특정 `Table`를  `1:1 Mapping`한 `@Entity Class`의 `클래스` 
<span>
  。`영속성 컨텍스트`에 등록되어 영속화된 `Entity 객체`는 `Entity Manager`에 의해 `DB`의 특정 `Table`의 `데이터`로서 취급
  <SPAN>
 。`Entity Class`는 `@Entity` 선언하여 정의
   ▶ 추가적으로 필요 시 `@ManyToOne` 등을 선언하여 `FK`를 설정
            <span>
    。`Entity Class`의 `필드`는 `final`이 선언되면 안된다.
      <br>
> **`Entity Class` 정의 시 주의사항**
  <br>
 >- **`@Column(nullable = false)`를 설정하더라도, `Entity 객체` 생성 시 `Null값`에 대한 검사를 하지 않는다.**
。`개발자`는 입력되는 `데이터`에 대해 `Spring Validation`을 통해 `무결성`을 검사하는 로직을 작성해야한다.
       ▶ `nullable = false`는 `Hibernate`에게 `ddl-auto` 생성 시 해당 `필드`에 `제약조건 : not null`로 설정하는 `속성`으로 `Entity`에 입력되는 `데이터` 자체를 검사해주지는 않는다.
    <br>
>- `DB Entity`를 `클라이언트`에게 반환하면 안되며, **`DTO`를 정의하여 필요한 `데이터`만 추출**하여 `클라이언트`에게 반환
      ▶ `DB Entity`는 `연관관계`를 통해 다른 `DB Entity 객체`도 포함하고 있으므로
    <br>
  >- **`Entity 클래스`의 `필드`에 `final`을 선언하지 말아야한다**
              <BR>
  >- `PK 역할`의 `@Id 필드`를 반드시 정의해야하고, `Setter`를 적용하면 안된다.
   。 해당 `@Id 필드`를 기준으로 `영속성 컨텍스트`에서 식별
    <SPAN>
    。자동으로 `@GeneratedValue`를 통해 `값할당`이 수행되므로 `Setter`를 적용하면 안된다.
     <br>
  >- **`필드`의 `자료형`은 `Wrapper Class`로 지정**
     。`Null`이 들어갈 수 있으므로.
      <br>
  >- `기본생성자`는 `protected`를 선언하여 `외부 패키지`에서 `기본생성자`가 호출되지 않도록 설정
        ▶ `DB`에 `Null값`의 `Record`가 생성되지 않도록 보호
   >> **`Entity`와 `DB Table` 차이**
>>- **`Entity`** : 
。`DB`에서 관리해야할 독립적으로 존재하는 대상
<SPAN>
。`데이터 모델링` 시 `설계 대상`이 되는 `DB Table`를 부르는 용어 
▶ `DB Table`과 다른 개념으로, `모델링` 단계에서 `DB Table`을 설계하는 틀 역할을 수행
<br>
>>- **`DB Table`**
。`DB`에 저장되어 구현된 실제 `데이터 구조`

      
      
      
      
      
  > **`DB Entity`의 상태**
 。**`비영속` / `영속` / `준영속` / `삭제`**
![](../images/13ca7f314db52e669f6d20901c6f424ce9d57fa7f73f7d8a6977b9f66897e3d9.png)
   >```java
			// Transient
			Post post = new Post(1, "title", "contents");
			// Managed
			entityManager.persist(post);
			// Removed
			entityManager.remove(post);
    >```
    >- **`비영속` ( Transient )**
    。`@Entity`가 선언되었으나 `영속성 컨텍스트`에 한번도 등록되지않아 관리되고 있지않은 순수 `POJO`
  ▶ `EntityManager.save()`에 등록되기전까지는 `new`를 통해 생성된 직후의 `Entity 객체 상태`가 `비영속`으로 `DB`에 반영되지않음
      <span>
    。`Class` 내 `@OneToMany` 등의 `연관관계 매핑`이 정의되있더라도 `영속화` 되기전까지는 초기화되지않아 `연관관계`가 없는 `Null` 상태
   <BR>
  >- **`영속` ( Managed )**
。`DB Entity`가 `영속성 컨텍스트`에 등록되어 관리되고 있는 상태
 ▶ `JpaRepository객체.save(비영속POJO)`를 수행하는 경우 `Persistence Context`에 저장되어 관리
     <span>
  。해당 시점에서 `@OneToMany` 등으로 정의된 `연관관계`를 정의하기 위해 `DB`에 `Query`를 전달하여 `연관관계 Entity객체`를 초기화
   ▶ `비영속 상태`인 경우 ``@OneToMany field``는 `Null`인 상태.
     <SPAN>
  。`Dirty Checking`에 의해 `DB Entity`의 변화를 자동으로 감지하고 `flush()` 시점에서 실제 `DB Table`에 반영
     <SPAN>
       。**`영속화`** : `DB Entity`를 `영속성 컨텍스트`에 의해 관리되는 상태로 만드는것을 의미.
     <br>
  >- **`준영속`( Detached )**
。`영속성 컨텍스트` 내 존재하는 `영속 상태`였다가 연결이 끊긴 상태의 `DB Entity`
   ▶ 더이상 `영속성 컨텍스트`에 의해 관리되지 않음
       <span>
   。`EntityManager.close()`일 경우 해당 `EntityManager`의 `영속성 컨텍스트` 내 등록된 `Entity`는 `detach`로 전환
        <BR>
    >- **`삭제` ( Removed )**
    。`Persistence Context`에서 완전히 삭제된 상태
  ▶ `EntityManager.remove(entity)` 호출 시 해당 상태로 전환


     
        
> **`JPA` 원리**
    。`Spring Data JPA` 기준
      <BR>
  1. **`Repository`에서 `JpaRepository`를 확장 및 `JpaRepository`에 구현된 `API`( `EntityManager.save(DB Entity)` ) 수행**
   。 **`Repository`** : `Entity`에 접근하기위한 `인터페이스`
  。**`JpaRepository`** : `Entity Manager`에 의한 `CRUD`가 이미 구현된 `인터페이스`
>```java
public interface MemberRepository extends JpaRepository<Member,Long> {
}
>```
  ▶ `Repository`에서 `JpaRepository<>`를 확장해서 해당 `Entity`에 대한 `CRUD`를 수행
<br>
2. **`EntityManager`에 의해 `Persistence Context`에 `DB Entity`를 등록** 
  。등록 시 해당 `Entity`의 `상태` ( `비영속 / 영속 / 준영속 / 삭제` )를 추적
        <br>        
 3. **추후 `Transaction`에서  등록된 `DB Entity`가 변경된 경우 `Dirty Checking`에 의해 `변경내용`을 감지**
   。`트랜잭션`을 통해 변경된 내용은 `pending 상태`로 `영속성 컨텍스트` 내에서만 반영     
      <br>
  4. **`트랜잭션`을 `Commit`할 경우 `flush()`를 호출하여 `Pending 상태`의 `변경내용`만 갱신하는 `UPDATE SQL`을 `매핑`된 `DB Table`에 전송하여 반영**
        
        
        
>**JPA와 Hibernate의 차이점**
        。`JPA`는 `API` / `Hibernate`는 `API`에 대한 `구현체`로서 `JPA`만으로 사용이 불가능하고 실제 `Hibernate`와 같은 `JPA 구현체`가 존재해야 `JPA`를 통한 `CRUD`를 수행가능
        <br>
  - **`JPA`**
  。`API`를 정의 ( 객체를 DB의 table로 Mapping하는 방식 정의 )
  。**`@Entity`** : Interface로서 Entity가 무엇인지 정의
  。**`@Id` , `@Column`** : 변수를 DB Table의 Field로 mapping
 ▶ `EntityManager`에 존재하는 Method를 구현함으로써 `JPA API` 사용.
      <br>
  - **`Hibernate`**
  。 대표적인 오픈소스 `JPA 구현체`
        <SPAN>
  。`Hibernate JAR`을 class path에 추가해서 `Hibernate`를 `JPA 구현체`로 사용.
 ▶ (ex. `@Entity`의 경우. `jakarta.persistence` 대신 `org.hibernate.annotations`사용. )
  。코드에서 직접 `Hibernate annotation`을 사용하지 않는 이유는 다른 JPA 구현체(`Toplink` 등)이 존재하므로, Hibernate로만 한정해서 사용하지 않기 위해!
      <span>
。`인터페이스`처럼 코드는 `JPA`를 사용하여 작성하여 `추상화`하고 `Hibernate`는 코드가 아닌, `구현체`로만 사용하는것이 좋다.
>>- **`Dialect`** : 
  。`JPA` 또는 `Hibernate`에서 사용하는 `특정 DB`에 해당하는 `SQL문법`과 `기능`을 사용하도록 설정
  ▶ 각 `DB`는 통일된 `ANSI SQL`를 사용하나 각각 작은 차이가 존재하므로 보완하기위해 `Dialect`를 설정
▶ ** `Hibernate`는 해당 문법/기능적 차이를 `Dialect`를 통해 자동으로 조정**