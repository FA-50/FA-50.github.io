---
title: 'JPA - @Entity, @Table, @Id, @GeneratedValue, @Column ,

  @Enumerated,  @EnableAsync , @Async , @MapsId'
date: 2025-11-07 09:03:58 +0900
categories:
- Spring JPA
tags: []
permalink: /posts/jpa-entity-table-id-generatedvalue-column-transactional-enumerated-ena-4c5c6cade1a5/
math: true
render_with_liquid: false
velog_id: 891963e0-62ee-4ede-b8d2-41d00d7bb545
last_modified_at: 2026-12-11 16:30:40 +0900
fa50_velog: true
fa50_links: {"AOP-프록시-JDK-동적프록시-CGLIB": "/posts/aop---jdk---cglib-eca90384a5c5/"}
---

>**`JPA` ( `jakarta.persistence` )에 속한 `어노테이션`**
。`@Entity`, `@Table`, `@Id`, `@GeneratedValue`, `@Column`, `@Enumerated`, `@MappedSuperclass`
▶ `Spring`과 관련이 없으므로 `@Entity`를 선언하더라도 `Spring Bean`으로 등록되지 않는다.
<br>
> **`Spring`에 속한 `어노테이션`**
。`@Transactional` , `@Query` 
▶ `Spring Bean`인 `@Service Class` 내에서 활용되므로 다음 `어노테이션`을 사용


> **`@Entity`** : `jakarta.persistence`
。`JPA`에서 `자바 클래스`( = `VO` )를 `DB Entity`로 등록 시 선언하는 `어노테이션`
   ▶ `VO`를 `DB Table`와 Mapping하는 `DB Entity` 선언
     <SPAN>
 。**`@Entity`는 `Spring`의 `@Component`를 포함하지않으므로 선언된 `클래스`는 `Spring Bean`이 될 수 없음**
   <span>
 。`new`를 통해 생성 직후의 `DB Entity 객체`는 `비영속`이므로 `DB Table`과 `Mapping`되지 않은 상태.
     ▶ `EntityManager.save(Entity)`를 통해 `영속성 컨텍스트`에 등록해야 `DB Table`에 `Mapping`되어 `DB Entity`를 통한 `CRUD`를 수행
  ▶ 생성된 `DB Entity`에 Data를 삽입 및 수정하여 `영속성 컨텍스트`에 등록 시 `매핑`된 `DB Table`에 자동으로 반영
  <SPAN>
  。```@Entity```를 선언한 `클래스`는 반드시 **`기본 생성자`**와 **`@Id`를 선언한 `PK`**를 포함
    <span>
。**`ddl-auto: update`를 설정한 경우** `Auto Configuration`에 의해 `@Entity`가 선언된 `POJO`를 식별시 **`DB`에 `Entity`의 속성을 `구현 및 매핑`한 `DB Table`을 자동생성**
      <span>
            。`Hibernate`의 경우 내부적으로 `Lazy Loading`을 통한 `프록시 객체`를 사용하므로, `@Entity 클래스` 선언 시 `final`이 선언이 불가능
   ▶ `final 키워드`로 인해 [CGLIB](https://velog.io/@wjdtn747/AOP-%ED%94%84%EB%A1%9D%EC%8B%9C-JDK-%EB%8F%99%EC%A0%81%ED%94%84%EB%A1%9D%EC%8B%9C-CGLIB)의 `동적프록시 객체` 생성이 봉쇄되므로.
 <br>
  >- **`@Entity(name="별칭명")`**
   。`JPA`에 의해 인식하는 `Entity명`을 `자바클래스명`이 아닌 다른 `별칭`으로 명시적으로 설정 시 사용하는 속성
      <span>
。 `JPA`에게 인식되는 `명칭`을 설정하므로 `Entity Class`와 `Mapping`할 `DB Table`을 명시적으로 설정하는것과 유사하나 이 목적으로 사용 시  **실제 `DB Table명`과 `매핑`하는 `@Table(name="테이블명")`**을 선언하는것을 권고.
        
        
        
     
 > **`@Table(name="DBtable이름")`**
。 `@Entity Class`에 선언하여 `DB Entity`가 `Mapping`할 실제 `DB Table명`을 명시적으로 설정
▶ `DB Table` 명칭이 `JavaClass명`과 다른 경우 주로 사용
<br>
>- **`uniqueConstraints = @UniqueConstraint(columnNames = { "테이블필드1", "테이블필드2", ... })`**
  。여러 `컬럼 조합`이 중복되지 않도록 정의된 복수의 `컬럼`에 대해서 중복되지 않도록 `UNIQUE`를 지정
        ▶ 한개의 `컬럼`에 `UNIQUE`가 아닌, 여러 `컬럼`에 대해 `UNIQUE`가 설정됨
>```java
@Table(
    name = "post_likes",
    uniqueConstraints = @UniqueConstraint(
        columnNames = {"user_id", "post_id"}
    )
)
>```  
。`user_id`와 `post_id` 조합으로 `데이터`가 유일하게 `식별`되도록 보장.
▶ `복합키` 같은 느낌.

     
> **`@Id`** : ``jakarta.persistence``
。`DB Entity Class`에서 `DB Table`에서의 `PK`로 정의할 `Field`에 선언
   ▶ **주로 `@GeneratedValue`와 함께 `Entity Class`의 `Field`에 선언**
        <span>
  。`@Id 필드`의 경우 반드시 `참조형 변수`로 선언
          ▶ `NPE` 방지
<SPAN>
 。`Auto Configuration`에 의한 `DB Table` 자동 생성 시 해당 `Field`가 `PK`의 `Column`으로 자동설정
  
  
       
> **`@GeneratedValue(strategy = GenerationType.정책, generator = "인덱스생성자명ㅈ")`** : `jakarta.persistence`
。주로 `@Id`가 선언된 `PK` 역할의 `Field`에 함께 선언하여 `DB`의 `AUTO INCREMENT` 기능을 사용하도록 설정하는 `어노테이션`
    <span>
 。 `@Id`가 선언된 `Field`는 **`Entity 객체` 생성 시 `필드`에 `null`로 설정하여 생성되며, ** `@GeneratedValue`에 의해 `Entity 영속화 시점`에서 `DB`에서 할당된 `식별자값`을 가져와서 `PK값`이 `Entity`에 `자동 할당`
  <br>
  > **`Strategy` 종류**
    。`@Id Field`에 대해 다음 전략들을 설정
    <span>
  >- **`GenerationType.IDENTITY`** :  
      。`DB`의 `AUTO-INCREMENT` 기능 사용
  ▶ 데이터 `INSERT` 시점에서 `PK값`이 생성
      <br>
 >- **`GenerationType.SEQUENCE`**
    。`Entity`의 `INSERT` 이전에 `DB`에서 `PK값`을 가져온 후 할당
      ▶ `PostgreSQL` , `Oracle`에서 지원
      <span>
     。`@SequenceGenerator 어노테이션`을 활용하여 `SEQUENCE`를 지원하지 않는 `DBMS` ( = `MySQL` )에도 적용 가능
        ▶ `initialValue 속성`과 `allocationSize 속성`을 통해 `인덱스`의 증가량을 정의
  >```java
@Entity
@SequenceGenerator(
	name = "SAMPLE_SEQ_GENERATOR",
	initialValue = 1,
	allocationSize = 1
) 
public class SequenceMapping {
	@Id
	@GeneratedValue(
		strategy = GenerationType.SEQUENCE,
		generator = "SAMPLE_SEQ_GENERATOR" // SEQUENCE 사용 시 @SequenceGenerator을 적용하여 사용해야한다.
	)
	private Long id;
}
  >```
 >- **`GenerationType.TABLE`**
        。별도의 `PK 관리 용도`의 `테이블`을 생성하여 `PK`를 관리
        <span>
        。`DBMS`에 독립적으로 작용하므로, 어느 `DBMS`에서든 사용 가능
          ▶ 단, 성능이 매우 안좋은 단점이 존재
        ![](../images/7f13b6f57aaa062db02741dda0e4f149caaee02090c2f34d3f48c1fdf76b2589.png)
>```java
@Entity
@TableGenerator(
	name = "SAMPLE_SEQ_TABLE_GENERATOR",
	table = "SAMPLE_SEQUENCE_CHECK",	// 해당 Generator의 Table이 DB에서 생성
	pkColumnName = "SAMPLE_ACCOUNT_SEQ", // 생성될 테이블의 PK명 지정
	allocationSize = 1
)
public class TableGenerationMapping {
	@Id
	@GeneratedValue(
		strategy = GenerationType.TABLE,
		generator = "SAMPLE_SEQ_TABLE_GENERATOR"
	)
>```
>- **`GenerationType.AUTO`** : 
      。`DB Dialect`에 따라 적절한 `Strategy` ( `IDENTITY`, `SEQUENCE` 등 )을 선택
      ▶ `@GeneratedValue`의 기본값은 `AUTO`
  <br>
 >- **`GenerationType.UUID`** :  
      。`UUID Type 식별자`를 자동으로 생성 및 설정
  ▶ `@Id Field`의 `Data type`은 `java.util.UUID`로 설정되어야 한다.
          <SPAN>
       。`PK 길이`가 매우 길고, `인덱스 성능`이 매우 안좋은 단점이 존재
            ▶ `분산 시스템`에서 주로 활용
>```java
@Id
@GeneratedValue(strategy= GenerationType.UUID)
private UUID id;
>```
  
> **`@Column("DBtableColumn명")`** :
。`@Entity Class`의 `Field`에 선언하여 `DB Table`의 특정 `Column`과 `Mapping`
 ▶ 만약 `Class`의 `Field명`과 `mapping`할 `DB Table`의 `Coulmn명`이 동일한 경우, 따로 선언하지않아도된다.
    <span>
。`ddl-auto`에 의한 `Hibernate`에 의해 `DB Table` 자동 생성 시 `@Column("설정될Coulumn이름")`이 선언된 경우 해당 `Column명`으로 `DB Table`을 생성
<br>
   >- **`@Column(nullable = false)`**
      。해당 `필드`에 해당하는 `컬럼`에 `NOT NULL 제약조건`을 추가
       ▶ `nullable = false`는 `Hibernate`에게 `ddl-auto` 생성 시 해당 `필드`에 `제약조건 : not null`로 설정하는 `속성`으로 `Entity`에 입력되는 `데이터` 자체를 검사해주지는 않는다.
      <br>
>- **`@Column(length = 1~255)`**
      。해당 `필드`에 해당하는 `문자열 컬럼`( `CHAR / VARCHAR` )에 `길이 제약조건` 지정
      ▶ `비밀번호 필드`는 `평문`으로 설정하면 안되므로 매우 길게 설정.
      <BR>
 >- **`@Column(columnDefinition = "자료형 DEFAULT 숫자")`**
      。해당 `필드`에 해당하는 `컬럼`에 `NULL값`이 입력된 경우 `기본값`을 지정하도록 `제약조건` 설정
      ex ) `INT DEFAULT 0` , `TEXT`
    <br>
 >- **`@Column(unique = true)`**
      。해당 `필드`에 `unique 제약조건`을 설정
        
        
 
     
        
 

          
          
          
 > **``@Enumerated(EnumType.STRING)``** : `jakarta.persistence.Enumerated`     
  。`@Entity Class` 내 `Enum type`의 `필드`에 선언하여 `Enum`을 `DB`에 저장하기위해 선언하는 `어노테이션`
     ▶ `Enum`의 값을 `String`으로서 `DB`에 저장
          <span>
    。`JPA`는 기본적으로 `@Enumerated(EnumType.ORDINAL)`로 `Enum값`이 아닌 `Enum인덱스`로 `DB`에 값을 넣으므로 **`@Enumerated(EnumType.STRING)`를 따로 선언**해야함
>```java
@Enumerated(EnumType.STRING)
	private Gender gender; 
>```
>- ** `@Enumerated(EnumType.ORDINAL)`**
   。`ordinal` : `enum`의 `인덱스`를 `DB`에 저장하는 방식으로 `기본설정`되어있으나 **사용하지 않는다.**     
  ▶ `Enum Class` 수정 시 `데이터 순서`가 임의로 변경될 수 있으므로 사용하지 않는 것을 권고

        

        
        
   >**`@Async`** : 
。선언한 `메서드`를 별도의 `ThreadPool`의 `스레드`에서 `비동기`로 실행하는 `어노테이션`
<span>
。`@EnableAsync`를 `진입점 클래스`에 선언해야 `비동기` 사용 가능.
  ▶ 선언하지 않으면 `동기`로 작동
  <span>
 。선언된 `메서드`와 동일한 `클래스` 내에서 호출 시 기능하지 않는다.
    ▶ `Spring Proxy`를 이용하지 않으므로
 >```java
@Async
public void asyncMethod() {
    System.out.println("비동기 실행");
}
 >```
  ▶ 해당 `메서드` 호출 시 다른 `스레드`에서 해당 `메서드`를 처리
            
            
> **`@EnableAsync`** : 
。`@Async`가 선언된 `메서드`를 `비동기`로 실행할 수 있도록 선언하는 `어노테이션`
    ▶ 보통 `@SpringBootApplication`이 선언된 `진입점 클래스`에 선언
            
            
            
            
            
            
            
            
    
 > **`@MapsId("부모Entity PK명")`**
。`부모 Entity`의 `PK`를 `연관관계`를 통해 `자식 Entity`에서 `외래키`로 참조 시 해당 `외래키 필드`에 선언하여 `자식 Entity`의 `PK`로 `매핑`하는 `어노테이션`
         ▶ `외래키`를 `PK`로 사용되도록 `매핑`을 수행
            <BR>
   >- **`@MapsId`를 활용해 `부모 테이블`을 참조하는 `외래키`를 `기본키`로 하는 `식별관계`의 `테이블` 정의**
   。생성되는 `accountId 컬럼`은 `PK` 이자 `FK`로서 생성
>```java
@Entity
@Table(name = "accountnetwork")
public class AccountNetwork{
	@Id
	@Column(name = "account_id")
	private UUID accountId;
	@MapsId("id")
	@OneToOne(fetch = FetchType.EAGER)
	@JoinColumn(name = "account_id")
	private Account account;
}
>```
>```sql
create table accountnetwork (
	account_id UUID not null,
	primary key(account_id),
	foreign key(account_id) references account(id)
);
>```
  ▶ 다음처럼 `PK속성`과 동시에 `FK속성`을 지닌 `DB Table`이 생성 
<span>
。해당 `Entity`를 생성하는 경우 `account 필드`에 `Account 객체`를 넣고 생성 시 `PK`가 자동 생성
  ▶ 생성 시 반드시 `accountId PK 필드`에 값을 넣으면 안된다.
  >> **`@MapsId`를 사용하지 않는 경우**
  >>```java
@Entity
class UserProfile {
    @Id
    private Long id;
    @OneToOne
    @JoinColumn(name = "user_id")
    private User user;
}
  >>```
  ▶ 2개의 `컬럼`이 동기화가 되지않고 서로 다른 `컬럼`으로서 생성됨