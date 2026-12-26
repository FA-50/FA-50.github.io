---
title: 'Spring Boot 3 & Spring Framework 6 - Section 13 : REST API를 DB에 연결, 게시물 기능
  추가'
date: 2024-08-26 14:08:28 +0900
categories:
- Udemy학습-Spring & React
tags:
- Spring boot
permalink: /posts/spring-boot-3-spring-framework-6-section-13-rest-api--db-14432c6a499b/
math: true
render_with_liquid: false
velog_id: 593076e8-b0c3-4b36-b1bb-071251ce3313
last_modified_at: 2026-12-11 16:26:28 +0900
image:
  path: /assets/images/velog/128476d328dd6e72bf759299e0473c22312a7efaf9748330d4d6e862d492786a.png
---

> **학습할 내용**
>
> > REST API 핵심 기능
> >
> > > URI의 Resource에 대해 알아보기  
> > > (ex : `/users`, `/users/{id}/posts`.. etc )
> >
> > > 상호작용하는 `Http Request Method`에 대해 알아보기  
> > > (ex : `GET, POST, PUT, DELETE`.. etc)
> >
> > > `JSON` format의 `Request`와 `Response`의 구조 정의 학습하기  
> > > 。`Http Body`와 `Http Header` 구조 학습
> >
> > > Request 시 알맞은 `Http Status Code`을 설정하여 Client에 Status Code 반환하기  
> > > (ex : 200, 404, 500 ... etc)
> >
> > > **`Security , Validation, Exception Handling`** 학습하기.
>
> > REST API 고급 기능
> >
> > > **`Internationalization`** :  
> > > 。`Accept-Language Header`를 통한 Message의 국제화( `i18n`, internationalization ) 기능을 제공하면서 다국어 처리하는 방법을 정의.
> >
> > > **`HATEOAS` ( Hypermedia as the Engine of Application State )**  
> > > 。API의 Response에서 Resource에 관한 link를 포함하여 Client가 동적으로 API를 탐색할 수 있도록 하는 개념.  
> > > ▶ REST API를 이용하는 Client가 Server와 동적 상호작용이 가능하도록 하는것.
> >
> > > **`Versioning`** :  
> > > 。API가 ```breaking change```하더라도 Client의 사용성을 유지하도록 기존 `Version`을 사용하거나 새로운 유형의 API가 추가될 경우 Client가 원할 때 새 버전의 API로 변경할 수 있는 유연성을 확보.
> >
> > > **`Documentation`** :  
> > > 。`REST API`를 문서화하여 개발자가 쉽게 이해하고 테스트할 수 있도록함. ( `swagger` , `OAS` )
> >
> > > **`Content Negotiation`** :  
> > > 。Client와 Server 간 `HTTP Transaction`에서 Client가 `header`를 설정하여 원하는 **Language 또는 Data format**( `JSON`, `XML` , `HTML` 등 )을 협상하여 Server가 적절한 `Response`를 제공하는 과정.
> >
> > > **`Static Filtering`**  
> > > `Filtering` : Spring Bean의 Field 중 `Http Response Body`에서 선택된 Field만 반환하도록 Customizing
> > >
> > > 。동일한 Spring Bean에 대해 각각의 다른 REST API 에 대해서도 동일한 filtering을 적용.
> >
> > > **`Dynamic Filtering`**  
> > > 。특정 REST API의 Spring Bean에 대해서 Filtering을 Customizing.
> >
> > > **`Monitoring`**  
> > > 。```Spring Boot Actuator```을 활용하여 API를 Monitoring.
>
> > REST API를 DB에 연결하는 방법
> >
> > > **`JPA`와 `Hibernate`를 활용하여 H2 , MySQL DB 연결하기**
>
> > 번외
> >
> > > **`Spring Security`로 `Authentication` 구현**

> **JPA와 Hibernate를 활용하여 DB에 연결하기.**  
> 。```H2 DB```(In-Memory DB)로 선행적으로 CRUD를 수행 후 DB로 전환하기.  
> [DB관련 학습내용](/posts/spring-boot-3-spring-framework-6-section-9-5ihrz0nl-a2ca3e5d83f6/) , [H2-DB 초기설정](/posts/spring-boot-3-spring-framework-6-section-6-218cc9e03b87/)  
> 。dependency의 경우 Spring Project를 생성 시 이미 정의했으나 필요한 경우 ```h2```, ```jpa```를 정의하기.  
> ▶ `JPA`와 `Hibernate`를 생성할 경우 필요.
>
> ```xml
> <dependency>
>             <groupId>org.springframework.boot</groupId>
>             <artifactId>spring-boot-starter-data-jpa</artifactId>
> </dependency>
> <dependency>
>             <groupId>com.h2database</groupId>
>             <artifactId>h2</artifactId>
>   <!--jar파일의 일부에 h2 db가 포함되지 않도록 scope를 설정.-->
>             <scope>runtime</scope>
> </dependency>
> ```
>
> 。이후 ```h2-console```을 사용 설정 및 동적 JDBC URL을 정적 JDBC URL로 변경
>
> ```
> spring.h2.console.enabled=true
> spring.datasource.url=jdbc:h2:mem:testdb
> ```
>
> > > **JPA를 통해 Bean을 DB Table에 Mapping**  
> > > **```@Entity(name="DBTable명")```** : [JPA 관련 학습내용](/posts/spring-boot-3-spring-framework-6-section-9-5ihrz0nl-a2ca3e5d83f6/)  
> > > 。`Spring JPA`에 의해 해당 Annotation이 선언된 Spring Bean을 특정 `DB Table`과 Mapping  
> > > 。Spring Boot `Auto Configuration`에 의해 `@Entity`가 발견 될 경우, 자동으로 H2 DB에 Table을 생성.  
> > > 。JPA의 ```@Entity```는 반드시 **기본 생성자(no-arg constructor)**를 지녀야한다.
> > >
> > > ```java
> > > @Entity(name="user_details")
> > > public class User {
> > >     @Id
> > >     // Pk값을 자동 할당.
> > >     @GeneratedValue 
> > >     private int id;
> > >     // JPA 정의를 위해 생성한 기본 생성자
> > >     public User(){}
> > >     @Size(min=2, message = "Name should have at least 2 characters.")
> > >     @JsonProperty("user_name")
> > >     private String name;
> > >     @Past(message = "Birth Date should be in the past.")
> > >     @JsonProperty("birth_date")
> > >     private LocalDate  birthDate;
> > >     public User(int id, String name, LocalDate birthDate) {
> > >         this.id = id;
> > >         this.name = name;
> > >         this.birthDate = birthDate;
> > >     }
> > > ```
> > >
> > > ![](/assets/images/velog/223a2ee5540eb677de7de740d98db6c331fa736b709cc7e81c97b8f01bacf920.png)
> >
> > > ```user_details``` 이름의 table이 ```H2 DB```상에서 생성됨.
> > >
> > > > **`@JsonProperty("JSON속성이름")`** :  
> > > > 。`Jackson` 라이브러리에서 제공하는 Annotation으로서 `JSON`과 Java 객체( `field` ) 간 Mapping을 Control.  
> > > > ▶ `Entity` Class의 field에 선언 시 **`JSON Format`으로 직렬화( `Serialization` )하거나, `JSON Format`을 field로 역직렬화( `Deserialization` )**를 수행할 때 `@JsonProperty("JSON속성이름")`을 통해 field의 `JSON` 속성명( `key` )을 임의로 설정.
> > > >
> > > > 。Spring Bean에 정의된 ```@JsonProperty```에 의해 Field명이 변경될 경우 변경된 Field명으로 `Http Request Body`로 전송.
> > >
> > > > **`@JsonIgnore`**  
> > > > 。`Jackson` 라이브러리에서 제공하는 Annotation으로서 `JSON`의 **직렬화/ 역직렬화** 시 특정 field를 제외하는 Annotation.  
> > > > ▶  Response할 `JSON data`에서 선언한 데이터를 `HTTP Response`에서 제외.
> >
> > > **```src/main/resources```에 초기화 데이터가 작성된 ```data.sql```을 작성.**  
> > > 。**```data.sql```** :  
> > > DB Table에 삽입할 초기 데이터를 정의하는 파일  
> > > 。**```schema.sql```** :  
> > > DB Schema를 정의하는 파일.
> > >
> > > ```sql
> > > insert into user_details(id,name,birth_date)
> > > values(1,'wjdtn1',CURRENT_DATE()),
> > >          (2,'wjdtn2',CURRENT_DATE()),
> > >          (3,'wjdtn3',CURRENT_DATE()),
> > >          (4,'wjdtn4',CURRENT_DATE());
> > > ```
> > >
> > > 。`User` Class의 `birthDate` field는 DB상에서 대,소문자 구분을 위해 임의로 `birth_date`로 명명되어 Table에 정의됨.  
> > > 。이때 `DataSource`의 초기화를 지연하면서 JPA의 `Auto-Configuration`을 통해 Table이 생성된 이후( `hibernate` 초기화 이후 ) `data.sql`이 실행되도록 변경하기위해 다음 구문을 선언
> > >
> > > ```
> > > spring.jpa.defer-datasource-initialization=true
> > > ```
> > >
> > > ![](/assets/images/velog/7f10e7113c8b0643cabe19bdc83c1330705e6a83bb1ba32efa1e80b43df784b8.png)
> > >
> > > 。```h2-console```에서 ```@Entity```을 선언함으로써 JPA의 `Auto-Configuration`에 의해 DB상에서 자동 생성된 Table에 ```data.sql```에서 정의한 데이터가 반영됨을 확인 가능.
> >
> > > **`JpaRepository`를 상속하는```UserRepository``` 생성.** [Spring JPA](/posts/spring-boot-3-spring-framework-6-section-6-218cc9e03b87/)  
> > > 。`JpaRepository<DBEntity class, id data Type>`를 상속하는 Interface를 생성.
> > >
> > > ```java
> > > import org.springframework.data.jpa.repository.JpaRepository;
> > > public interface UserRepository extends JpaRepository<User,Integer> {}
> > > ```
> > >
> > > [Integer vs int](https://velog.io/@wjdtn747/Java-%EC%A0%95%EB%A6%AC)
> >
> > > **기존의 Static Todo List가 아닌 `Spring JPA`에 의해 `DB Table`과 Mapping된 Controller Class 구축하기.**  
> > > 。`Controller Class`의 기존의 Static List가 정의된 Class( = ```UserDaoService```) 객체를 ```UserRepository``` 객체로 대체한 후 코드 수정.  
> > > 。 ```findById()``` method 사용 시 `JpaRepository<>` interface의 객체로 변경함에 따라 해당 data type을 ```Optional<User>```로 설정해야한다.  
> > > ▶ 또는 ```findById().get()```으로 `User` Class의 instance로 가져올 수 있다.
> > >
> > > `JpaRepository`의 `findById()` 사용 시 `Optional<T>`로 return하는 이유?  
> > > ▶ 조회한 `DB Entity`가 존재하지 않을 수 있으므로 ( `null` 방지용 )
> > >
> > > ```java
> > > import jakarta.validation.Valid;
> > > import org.springframework.http.ResponseEntity;
> > > import org.springframework.web.bind.annotation.*;
> > > import org.springframework.web.servlet.support.ServletUriComponentsBuilder;
> > > import java.net.URI;
> > > import java.util.List;
> > > import java.util.Optional;
> > > @RestController
> > > public class UserResource {
> > >     UserRepository userRepository;
> > >     // @Autowired  Spring Context가 생성자 기반 Denpendency Injection을 수행.
> > >     public UserResource(UserRepository userRepository) {
> > >     this.userRepository = userRepository;
> > >     }
> > >     // GET Method 구현
> > >     // GET /users : 모든 사용자 조회
> > >     @GetMapping(path="/jpa/users")
> > >     public List<User> ListAllUsers(){
> > >         List<User> users = userRepository.findAll();
> > >         return users;
> > >     }
> > >     // GET /users/{id} : 특정 사용자 조회
> > >     @GetMapping(path="/jpa/users/{id}")
> > >     public EntityModel<User> GetUserById(@PathVariable int id){
> > >         // JpaRepository객체.findById() method 사용 시
> > >         // return 되는 data type을 Optional<Bean>로 설정.
> > >         Optional<User> user = userRepository.findById(id);
> > >         // User user = userRepoistory.findById(id).get();
> > >         if(user.isEmpty()){ // 해당 id가 존재하지 않는 경우 발생.
> > >             throw new UserNotFoundException("id :" + id);
> > >         }
> > >         // HATEOAS
> > >         EntityModel<User> entityModel = EntityModel.of(user.get());
> > >         WebMvcLinkBuilder link = linkTo(methodOn(this.getClass()).ListAllUsers());
> > >         entityModel.add(link.withRel("all-users"));
> > >         return entityModel;
> > >     }
> > >     // POST Method 구현
> > >     // POST /users : 새로운 사용자 생성
> > >     @PostMapping(path="/jpa/users")
> > >     public ResponseEntity<User> createUser(@Valid @RequestBody User user) {
> > >         // @RequestBody : HttpRequest의 Body(=JSON Format)를 Bean으로 변환하여 저장.
> > >         User savedUser = userRepository.save(user);
> > >         //REST API에서 알맞은 Response Status를 Client에게 반환하는 코드
> > >         URI locationHeader = ServletUriComponentsBuilder.fromCurrentRequest()
> > >                 .path("/{id}").buildAndExpand(savedUser.getId()).toUri();
> > >         // 201 : created status에 해당하는 ResponseEntity<User> 객체를 생성하여 반환.
> > >         return ResponseEntity.created(locationHeader).build();
> > >     }
> > >     @DeleteMapping(path="/jpa/users/{id}")
> > >     public void DeleteUserById(@PathVariable int id){
> > >         userRepository.deleteById(id);
> > >     }
> > > }
> > > ```
> > >
> > > `REST API`의 Test는 `API Tester`를 이용.  
> > > 。`GET` Request의 경우 브라우저를 통해 Mapping된 URL에 접속이 가능하지만 `GET` 이외의 경우 `API Tester`를 이용.
> > >
> > > > **`JpaRepository<>` interface가 제공하는 Method** : [Spring JPA](/posts/spring-boot-3-spring-framework-6-section-6-218cc9e03b87/)
> > >
> > > > **`Optional<T>`** :  
> > > > 。`null`값을 직접 다루는 대신 값이 존재할 수 있고 없을 수 있는 상황을 명확히 표현하는데 사용하는 Class  
> > > > 。**`Repository객체.findById(id)`를 통해 `Optional<해당Bean>` 생성이 가능.  
> > > > ▶ `Optional객체.get()`을 통해 해당 Spring Bean을 획득 가능. **
> > > >
> > > > > **`optional객체.isEmpty()`** :  
> > > > > 。해당 `optional객체`가 `null`인지 여부를 알려주는 역할을 수행하는 method.
> > > > >
> > > > > ```java
> > > > > Optional<User> user = userRepository.findById(id);
> > > > >         if (user.isEmpty()){
> > > > >             throw new UserNotFoundException("id :" + id);
> > > > >         }else{
> > > > >             return user.get().getPosts();
> > > > > }
> > > > > ```
> > > > >
> > > > > ▶ 보통 해당 method를 활용하기위해 `Repository객체.findById(id).get()`으로 Spring Bean을 직접 가져오기보다는 `Repository객체.findById(id)`를 통해 `Optional<T>` type으로 가져오는걸 선호.
> >
> > > **`POST` Method로 `Http Request Body`를 전송하여 Spring Bean instance를 `JpaRepository<>`를 통해 Spring Bean과 Mapping된 DB Table에 추가**  
> > > 。```Content Negotiation```을 통해 Client이 요구하는 `XML` type으로 Data를 전달 시 `XML dataformat`을 Application에서 정의하기 위해 ```jackson-dataformat-xml``` dependency를 추가  
> > > 。Client가 필요한 데이터를 Request하기 위해 `Http Request Body`를 ```@RequestBody```에 의해 `Controller Method`의 매개변수로 Spring Bean instance로서 `JSON Format`으로 전송해야하므로, ```Content-Type Header```를 ```application/json```로 설정하여 Request URL로 전송.  
> > > 。Spring Bean에 정의된 ```@JsonProperty```에 의해 Field명이 변경될 경우 변경된 Field명으로 `Http Request Body`로 전송.
> > >
> > > ```json
> > > {
> > >   "user_name" : "fa50",
> > >   "birth_date" : "1998-03-04"
> > > }
> > > ```
> > >
> > > ![](/assets/images/velog/c315a2964b8074eb312fc30dd8966033372112f2e6155f7fea01383d06985cc0.png)
> > >
> > > 。`"id"` field 는 Spring Bean Class field에 선언된 ```@GeneratedValue```를 통해 첫번째 URL로 Request를 보낼 경우 `id=1`로서 자동 생성되며, 만약 `id=1`로서 기존 Spring Bean과 겹치는 경우 ```Http status code:500```(웹 애플리케이션 코드의 버그:Spring JPA의 SQL오류)이 반환되며 한번 더 API 전송 시 다음 숫자인 `id=2`로 인가되어 전달.  
> > > ▶ URL을 통해 Request를 전달 시 이미 Table 상에 존재하는 `id=[1,4]`에 대해서는 `500`을 반환하고 그 이후는 `201`을 반환.
> > >
> > > ![](/assets/images/velog/7b9429ad59bd49309c0c255fab45def390d87546bfb5584b4c0ed9dffeb4264b.png)
> > >
> > > 。```H2-console```로 조회 시 성공적으로 값이 들어가있음을 확인 가능.  
> > > **Header ```Accept```과 ```Content-Type```의 차이점** [Content-Negotiation](/posts/spring-boot-3-spring-framework-6-section-12-rest-api-786652b2c3ea/)  
> > > 。둘 다 데이터타입(`MIME`)을 다루는 헤더.
> > >
> > > > ```Accept``` :  
> > > > 。Client가 서버에게 ```Accept``` Header로 특정 data type을 설정하여 전송 시 Client가 보낸 Header의 특정 data type으로만 response 해야하는 규약 설정.
> > >
> > > > ```Content-Type``` :  
> > > > 。현재 전송하는 data가 어떤 type인지만 설명.

> > > > REST API 게시물  
> > > > -
>
> > 전 단계의 REST API 기능 :  
> > 。DB에서 모든 / 단일 `User` 조회  
> > 。`User` 생성 / 삭제
>
> > 현 단계의 목표 :  
> > `REST API`를 구축하여 특정 사용자의 모든 게시물을  
> > 검색 ( `GET` ```/users/{id}/posts``` ) ,  
> > 생성 ( `POST` ```/users/{id}/posts``` ),  
> > 삭제 ( `DELETE`  ```/users/{id}/posts``` )

> **연관관계 Mapping** :  
> 。`JPA`에서 ```DB Entity``` 간의 연관관계를 설정.  
> 。연관관계의 자식은 `FK`( 외래키 )가 있는쪽으로 설정해야한다.
>
> > **연관관계 방향** :  
> > 객체지향 모델링에서는 구현하고자 하는 서비스에 따라서 단방향 / 양방향 관계인지 설정해야한다.  
> > 。**단방향 관계** : 한 쪽의 `DB Entity`만 참조  
> > ex: Member에서 Team의 정보를 가져올 수 있지만, 반대는 불가능.
> >
> > 。**양방향 관계** : 양 쪽의 `DB Entity`가 서로 참조  
> > ex: Member와 Team 각 table에서 상대 table의 정보를 가져올 수 있음.  
> > 。데이터베이스(`RDBMS`)는 관계만 설정하면 자동으로 양방향 관계가 되므로 어느 Table이든 Join을 수행하면 원하는 Data를 가져오지만, **`JPA`는 양방향 관계를 맺어야 가져올 수 있음!**
>
> > **`JPA`의 `DB Entity`간 연관관계 Mapping의 Annotation 종류** :  
> > 。`@Entity`를 선언하여 `DB Entity`를 정의한 Spring Bean에서 사용.  
> > 。`DB Entity`간 연관관계를 Mapping시 부모 Entity를 기준으로 Mapping을 수행.  
> > 。연관관계의 자식 Entity는 FK가 있는쪽으로 설정해야한다.
> >
> > > **```@JoinColumn(name = "Mapping 할 Entity의 외래키 Field명")```** :  
> > > 。`JPA`에서 `Entity`간 연관관계 Mapping 시 자식 Entity의 `FK`를 지정하는 Annotation.  
> > > 。`1:N` 양방향 관계 설정 시 부모 Entity에서 선언.
> >
> > > **`@JoinColumn` 예시**
> > >
> > > ```java
> > > @Entity
> > > public class Order {
> > >     @Id
> > >     @GeneratedValue
> > >     private Long id;
> > >     @ManyToOne
> > >     @JoinColumn(name = "user_id")  // 외래 키 이름 지정
> > >     private User user;
> > >     // Getter, Setter 생략
> > > }
> > > ```
> > >
> > > 。다음의 경우 `Order` Entity의 `user` field와 `User` Entity의 `user_id` field가 `N:1` 연관관계를 가진다.  
> > > ▶ `User` Entity의 `user_id`가 `FK`로 활용됨.
> >
> > > **```@OneToMany```**  
> > > 。 `DB Entity`간 양방향 관계 설정 시 **부모 Entity에서 `1:N` 관계를 Mapping할 때 자식 Entiy에 의해 `pk`로서 참조되는 `fk` field에서 선언하는 `JPA` Annotation**  
> > > **```@OneToMany(mappedBy="자식 Entity의 Mapping된 FK Field명")```** :  
> > > 。연관관계의 주인을 지정하여 외래키를 어느 Entity에서 관리할지 결정.  
> > > ▶ 기본적으로 자식테이블에 외래키 Column이 생성되므로, `mappedBy` 속성은 부모 Entity에서 `@OneToMany`의 속성으로서 선언됨.
> > >
> > > 。양방향 Mapping 시 양쪽 Entity에서 FK Column을 중복생성하지 않도록 방지하는 역할 수행.
> >
> > > **```@ManyToOne```**  
> > > 。`DB Entity`간 양방향 관계 설정 시 **자식 Entity에서 `1:N` 관계를 Mapping할 때 부모 Entity의 외래키를 참조하는 field에 선언하는 `JPA` Annotation**  
> > > **```@ManyToOne(fetch = FetchType.LAZY)```** :  
> > > 。연관관계의 ```lazily loaded```(지연로딩), ```eagerly fetched```(즉시로딩 , `1:N`에서 Default)의 여부를 결정.
> > >
> > > > ```FetchType.EAGER```로 설정 시 동일한 query에서 특정 Entity를 참조하면 Mapping된 Entity도 같이 참조하는 기능 수행.
> > >
> > > > ```FetchType.LAZY```의 경우 동일 query에서 특정 Entity만 참조가능하고 Mapping된 다른 `DBEntity`를 참조하지 못함.
> >
> > > **```@OneToOne```** `1:1`
> >
> > > **```@ManyToMany```** `N:M` :  
> > > 。실무에서는 사용하지 않는다.  
> > > ▶ `1:N` or `N:1`을 통해 중간에 `Mapping Table`을 구현하여 처리.
>
> > **게시물 역할의 Entity 생성**  
> > 。연관관계의 자식은 FK가 있는쪽으로 설정해야한다.
> >
> > > **DB의 Table과 Mapping 하도록 ```@Entity```를 정의한 게시물 Entity 생성.**  
> > > 。```User```와 ```Post``` Entity 간에 연관관계 Mapping을 부여하며 서로 `1:N` 관계설정.  
> > > ▶ 자식 Entity ( `Post` ) instance에 ```@ManyToOne(fetch=FetchType.LAZY)```를 정의하여 `User` Entity를 참조 시 Mapping된 자식 `Post`의 Detail을 가져오지 않도록 설정.
> > >
> > > 。`JPA`의 `Auto-Configuration`을 통해 **자식 (```Post```) Entity를 DB Table로 자동 생성 시 부모 (```User```) Entity의 `PK`( ```Id``` )를 참조하는 `FK`( ```user_id```) column이 자동 생성**
> > >
> > > ```java
> > > import com.fasterxml.jackson.annotation.JsonIgnore;
> > > import jakarta.persistence.*;
> > >               // 자식 DB Entity
> > > @Entity
> > > public class Post {
> > >     @Id
> > >     @GeneratedValue
> > >     private int id;
> > >     private String description;
> > >     @ManyToOne(fetch= FetchType.LAZY)
> > >     @JsonIgnore // Response할 `JSON data`에서 선언한 데이터를 `HTTP Response`에서 제외
> > >     private User user;
> > >     public int getId() {return id;}
> > >     public void setId(int id) {this.id = id;}
> > >     public String getDescription() {return description;}
> > >     public void setDescription(String description) {this.description = description;}
> > > }
> > > ```

> > > **```User``` Entity에는 `Post` instance들을 저장하는 `List`를 정의.**  
> > > 。 ```User``` Entity 기준 자식 Entity `Post`와  ```1:N``` 관계이므로 ```@OneToMany(mappedBy="자식 Entity에서 FK로서 mapping되는 Field명")```을 field에 선언.  
> > > ▶ 이를 Mapping하는 자식 Entity( `Post` )의 `user` field에는 이와 반대인 ```@ManyToOne```을 선언.
> > >
> > > 。```User```의 Spring Bean에서 `post`를 가져오기위해 ```User``` Class의 ```posts field```에 대해서 getter와 setter를 정의!
> > >
> > > 。각 `DB Entity`는 각각 서로 `REST API`의 `HTTP Response`의 일부로 사용.  
> > > ▶ ```User``` Class에서 해당 API를 `GET Request`를 할 경우 `post` field가 `HTTP JSON Response`에 포함하면 안되며 마찬가지로 ```Post``` Class의 `User` instance를 `HTTP JSON Response`에 포함하면 안되므로 ```@JsonIgnore```를 선언.
> > >
> > > ```@JsonIgnore``` :  Response할 `JSON data`에서 선언한 데이터를 `HTTP Response`에서 제외.
> > >
> > > ```java
> > > 	@OneToMany(mappedBy="user")
> > >     @JsonIgnore
> > >     private List<Post> posts;
> > >     public List<Post> getPosts() {return posts;}
> > >     public void setPosts(List<Post> posts) {this.posts = posts;}
> > > }
> > > ```
> > >
> > > 。이때 다음 구문을 ```application.properties```에 입력 시 JPA의 Background 상 SQL query를 콘솔에서 확인 가능.  
> > > [JpaRepository method(save, findById 등) 사용 시, Background에서 어떤 query가 생성되는지 확인](/posts/spring-boot-3-spring-framework-6-section-9-5ihrz0nl-a2ca3e5d83f6/)
> > >
> > > ```
> > > spring.jpa.show-sql=true
> > > ```
> > >
> > > ![](/assets/images/velog/44b45022fa20f1a756a60d76c6a93477744884d365ea87de84a9441ce787f92f.png)
> > >
> > > ![](/assets/images/velog/690c5ccda84b95e9dc4556c387ad6ea3eb22245d44f06dd0ec1f69ac85df2494.png)
> > >
> > > 。다음처럼 JPA를 통해 2개의 table이 생성된 sql query를 확인 가능.  
> > > 。```post``` table에서는 ```User``` Entity의 PK인 ```Id```를 참조하는 FK ```user_id``` column이 자동생성되있음.  
> > > => 해당 ```user_id```는 게시물과 특정 사용자를 연결 시 활용됨.
> >
> > > **```data.sql```을 통해 ```Post``` DB Table에 초기값 data 정의.**
> > >
> > > ```sql
> > > insert into post(id,user_id,description)
> > > values(20001,1,'I want to learn AWS'),
> > >       (20002,2,'I want to learn DevOps'),
> > >       (20003,3,'I want to learn Certificate'),
> > >       (20004,4,'I want to learn MultiCloud');
> > > ```
> > >
> > > 。`user_id`는 `User`의 `id`를 참조하기위해 `JPA`에 의해 자동생성된 외래키이므로 해당 id의 domain의 값 범위에 있어야한다.
> > >
> > > ![](/assets/images/velog/d7a8d396b7e9c871c3bd4be157800d75f2c017344edc0b4fb9c0e7828399a8eb.png)
> > >
> > > ![](/assets/images/velog/cbc50458e307097be3181d3c833ab1d38ab310a91e60b2a14f5c33b7c25a451b.png)
> > >
> > > 。초기 Data가 성공적으로 들어가있으며 외래키로서도 정의되어 사용이 가능.

> **특정 `User`의 모든 `Post`와 상호작용하는 API를 Controller Method로 구현**  
> 。기존의 `User` Spring Bean 관련 API를 ```Spring Data JPA```를 이용해 관리하는 Controller Class( = ```UserResource```)에 `Post` Spring Bean 관련 API를 생성하여 함께 관리되도록 설정.
>
> > **특정 `User` instance에 Mapping된 모든 `Post` instance를 가져오는 API를 Controller Method로 구현**  
> > 。```GET  /users/{id}/posts```  
> > 。`HTTP Request`를 통해 Mapping된 URL에 `User`의 id를 포함하여 Application으로 전송 시 `@PathVariable`을 통해 매개변수에 `User` instance의 `Id`를 가져온 후 해당 `User` instance와 Mapping된 `List<Post> posts` instance를 return 하여 `Post` Detail을 가져오기.
> >
> > ```java
> > // 특정 User와 Mapping된 Post 가져오기
> >     @GetMapping(path="/jpa/users/{id}/posts")
> >     public List<Post> GetPostsByUserId(@PathVariable int id){
> >         Optional<User> user = userRepository.findById(id);
> >         if (user.isEmpty()){
> >             throw new UserNotFoundException("id :" + id);
> >         }else{
> >             // 해당 User instance에 Mapping된 List<Post> posts instance를 return.
> >             return user.get().getPosts();
> >         }
> >     }
> > ```
> >
> > 。`Optional객체.isEmpty()`를 활용하기 위해 `Repository객체.findById(id).get()`으로 Spring Bean을 직접 가져오는게 아닌 `userRepository.findById(id)`으로 `Optional객체`를 return.
> >
> > ![](/assets/images/velog/bd5eaefb5d9b6b81b4bb6fd87806f834aef9cb1408cd79bc59af454f836390ff.png)
> >
> > 。`Id = 1`에 해당하는 `User` Spring Bean에 ```List<Post>``` 객체를 return하여 `FK`로서 Mapping된 모든 `Post` instance를 가져오게됨.  
> > ▶ 해당 ```List<Post>``` 객체가 포함하는 `Post` instance는 연관관계 Mapping이 설정되어 `FK` ```user_id=1```인 `Post` instance를 포함.
> >
> > 。해당 ```List<Post>``` 객체는 `User` Spring Bean을 `HTTP Response`할때 ```@JsonIgnore```에 의해 포함되지않는다.
>
> > **특정 `User`의 특정 `Post`를 가져오는 API를 Controller Method로 구현**  
> > ```GET  /users/{userid}/posts/{postid}```  
> > 。`HTTP Request`를 통해 Mapping된 URL에 특정 `User`의 id와 `Post`의 ID를 포함하여 Application으로 전송 시  ```@PathVariable```으로  매개변수로 가져온 후 해당 ID에 해당하는 `User`의 `Post` 불러오기.
> >
> > ```java
> > // 특정 User와 Mapping된 특정 Post 가져오기
> >     @GetMapping(path="/jpa/users/{userid}/posts/{postid}")
> >     public List<Post> GetPostsByUserIdAndPostId(@PathVariable int userid,@PathVariable int postid){
> >         Optional<User> user = userRepository.findById(userid);
> >         if (user.isEmpty()){
> >             throw new UserNotFoundException("id :" + userid);
> >         }else{
> >             List<Post> posts = user.get().getPosts();
> >             posts.removeIf(post -> post.getId() != postid);
> >             return posts;
> >         }
> >     }
> > ```
> >
> > ![](/assets/images/velog/ec02ddcd95e935aa4f5c01a69efb3bb66c187a2c91c91c4d99b3a8b6009aa4af.png)
> >
> > 。```localhost:8080/jpa/users/1/posts/20001``` 입력 시 다음처럼 정상적으로 `id=1` `User`에 속하는 `id=20001`의 `Post`가 도출됨.
>
> > **특정 User의 Post를 생성하는 API 생성하기**  
> > 。```POST  /users/{id}/posts```
> >
> > > **```JpaRepository<Entity,ID Field>```를 상속하는 Interface 구축**  
> > > 。`Post`을 저장하기위한 Repository를 구축하기위한 용도  
> > > ▶ `User`관리를 위한 `UserRepository` Interface와 동일한 용도.
> > >
> > > ```java
> > > import org.springframework.data.jpa.repository.JpaRepository;
> > > public interface PostRepository extends JpaRepository<Post, Integer> { }
> > > ```

> > > **`POST`를 통해 `Post`를 생성하는 Controller method 구현**  
> > > 。```PostRepository``` instance를 생성 및 생성자 의존성주입.
> > >
> > > ```java
> > > UserRepository userRepository;
> > >     PostRepository postRepository;
> > >     // @Autowired  Spring Context가 생성자 기반 Denpendency Injection을 수행.
> > >     public UserResource(UserRepository userRepository, PostRepository postRepository) {
> > >     this.userRepository = userRepository;
> > >     this.postRepository = postRepository;
> > >     }
> > > ```
> > >
> > > 。```Post``` Spring Bean의 `User user` instance를 참조하기 위해서 Getter , Setter 를 정의.
> > >
> > > ```java
> > >     @ManyToOne(fetch= FetchType.LAZY)
> > >     @JsonIgnore
> > >     private User user;
> > >     public User getUser() { return user; }
> > >     public void setUser(User user) { this.user = user; }
> > > ```
> > >
> > > 。특정 id의 ```User``` instance를 찾은 후 생성할 `Post` Spring Bean의 `User user`에 해당 ```User``` instance를 설정.
> > >
> > > ```@Valid``` : `POST HTTP Request Body`와 Data Binding 전 유효성검증  
> > > ```@RequestBody``` : `POST HTTP Request Body`의 Data를 Data Binding하여 매개변수의 Java 객체로 변환하여 저장.  
> > > ```@PathVariable``` : URL의 `PathVariable`을 매개변수의 변수로 생성.  
> > > 。[ResponseEntity 관련](https://velog.io/@wjdtn747/Spring-Boot-3-Spring-Framework-6-Section-11)
> > >
> > > ```java
> > > // 특정 User에 Mapping된 Post 생성
> > >     @PostMapping(path="/jpa/users/{id}/posts")
> > >     public ResponseEntity<Post> CreatePost(@PathVariable int id, @Valid @RequestBody Post post){
> > >         // 특정 User instance 조회
> > >         Optional<User> user = userRepository.findById(id);
> > >         if (user.isEmpty()){
> > >             throw new UserNotFoundException("id :" + id);
> > >         }else{
> > >             // HTTP Request Body와 Data Binding된 Post instance의 User field를
> > >             // 상단에서 불러온 User instance로 설정.
> > >             post.setUser(user.get());
> > >             // 이후 해당 Post instance를 DB Table에 저장.
> > >             Post savedPost = postRepository.save(post);
> > >             // ResponseEntity를 이용한 REST API에서 알맞은 Response Status 반환하기
> > >             URI locationHeader = ServletUriComponentsBuilder.fromCurrentRequest()
> > >                     .path("/{id}").buildAndExpand(savedPost.getId()).toUri();
> > >             return ResponseEntity.created(locationHeader).build();
> > >         }
> > >     }
> > > ```
> > >
> > > 。URL에 포함된 ID에 해당하는 `User` instance를 DB Table에서 조회.  
> > > 。이후 Client가 `POST HTTP Request Body`를 전송 시 `@RequestBody`를 통해 `Post` instance로 DataBinding한 후  
> > > 해당 instance의 `User user` field를 사전에 조회한 `User` instance를 setter로 설정 후 `JpaRepository.save(post객체)`로 DB Table에 저장.  
> > > ▶ 최종적으로 해당 `User` instance를 가지는 `Post` instance가 생성됨.  
> > > ▶ Client는 POST Method를 통해 `JSON Format`으로 data를 입력하여 해당 API를 통해 `HTTP Request Message`를 전달.
> > >
> > > 。`Location Header`, `ResponseEntity`를 활용해 Application에서 Spring Bean( `Post` ) Instance 생성되었는지 알려주는 기능 추가.
> > >
> > > ![](/assets/images/velog/39f0a26324babfc06f49f1862cb9d7430ca77d402afb618cd341202be6e25f85.png)
> > >
> > > 。`API Tester`를 이용해 `HTTP Request Body`를 작성하여 해당 API로 `POST` 전.  
> > > ▶ `Location Header`를 통해 Client에게 `Post`가 해당 id로 정상적으로 생성되었음을 지시.
> > >
> > > 。 `201` : Created : `POST`로 성공적으로 새로운 Resource가 생성됨.
> > >
> > > ![](/assets/images/velog/d738e3b58a0363e32bde4b000f537a4f21546087178c970204922c2b4820145d.png)
> > >
> > > ![](/assets/images/velog/04509df6f15d76d749effb19f52c0680264248aff5820f69d840202856029185.png)
> > >
> > > 。최종적으로 DB의 `Post` Table에 해당 URL의 `PathVariable`를 통해 얻은 `User` instance의 id를 `foreign key`로서 생성된 ```user_id```열로 가지는 `Post` instance가 생성되며 POST의 `primary key`인 id는 ```@GeneratedValue```에 의해 자동 생성.
> > >
> > > 。GET으로 ```http://loca lhost:8080/jpa/users/10001/posts``` 검색시에도 해당 post의 대한 정보가 추가되어있음.
> > >
> > > ![](/assets/images/velog/f5b2e2b1b37e1d91877347ae5996021c229feb82eb4cca6c7ade7261f53b7a96.png)
> >
> > > **`JpaRepository` method를 통해 Background에서 발생하는 SQL Query 분석하기**  
> > > 。`spring.jpa.show-sql=true`를 통해 `JpaRepository객체.save()`같은 method에 해당하는 SQL을 Console에서 확인이 가능.  
> > > 。Client가 Application에게 `HTTP Request Method`를 포함하여 `HTTP Request Message`를 전송 시 URL과 `HTTP Request Method`에 Mapping된 Controller Method를 실행 및 해당 Method 내부의 `JpaRepository` method의 SQL 구문을 확인.
> > >
> > > 。console에 나온 log로 분석하면, ```@PathVariable int id```를 활용하여 ```select문```을 통해 특정 user 객체가 생성됨.
> > >
> > > ```
> > > Hibernate: select u1_0.id,u1_0.birth_date,u1_0.name from user_details u1_0 where u1_0.id=?
> > >   Optional<User> user = userRepository.findById(id);
> > > ```
> > >
> > > 。``` @RequestBody Post post```를 통해 생성된 post객체의 user field를 위 과정에서 생성된 user 객체로 설정 후 ```insert문```을 통해 post에 저장.
> > >
> > > ```
> > >   Hibernate: insert into post (description,user_id,id) values (?,?,?)
> > >   postRepository.save(post);
> > > ```
> > >
> > > 。```postRepository``` 는 ```JpaRepository<Post,Integer>```를 상속하므로, 해당 Post Bean의 인자를 통해 ```@Entity```로 생성된 DB의 post table에 ```insert```를 통해 저장됨.
>
> > **특정 Post를 삭제하는 메소드 구현하기.**
> >
> > ```java
> > @DeleteMapping(path="/jpa/posts/{id}")
> >     public void DeletePostById(@PathVariable int id){
> >         postRepository.deleteById(id);
> >     }
> > ```
> >
> > ![](/assets/images/velog/f42953ad4fe23a3ca6221bb3017f1a4a4bb98c8808f159e3ca86cd43382896c9.png)
> >
> > ![](/assets/images/velog/bf8742a7ad7e278dce2b1dc9d3d74c1e562c0199fff29a16ec502dfd0f1bfed0.png)

Postgres DB와 Spring Boot 연결하기 [참고](https://positive-impactor.tistory.com/116)
-
 。영속성 DB와 연결하는것이므로 `H2`와 같은 `In-Memory DB`처럼 Application을 재시작하면 Data가 초기화되는것이 아니기 때문에 초기값 설정용 `data.sql` , `schema.sql`을 정의 안해도된다.
 ▶ `DB` 사용 시 해당 `.sql`파일을 만들 필요는 없다.

 。`H2 DB` 등 `Spring JPA`를 통해 구현한 `DB Entity`의 구현내용을 재활용하여 `PostgreSQL DB`에도 적용이 가능하다.
  ▶ 。`Spring JDBC` , `Spring JPA`를 사용할 경우 `PostgreSQL DB` , `MySQL DB` , `H2-DB` 등에 관계없이 구축된 `DB Entity`을 매우 쉽게 적용할 수 있다.
  ▶ `Spring JDBC`의 `JdbcTemplate` Class를 이용하여 `SQL`을 하드코딩하여 `PostgreSQL DB`와 상호작용을 수행할 수 있다.

> > **Spring Boot에 `PostgreSQL DB` 연결 시 필요한 dependency**
> >
> > > **`Maven`**  
> > > 。`pom.xml`에 정의  
> > > 。**`Spring Web`**

  ```xml
<dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-web</artifactId>
</dependency>
  ```

> > > 。**`Spring JDBC`**
> > >
> > > ```xml
> > > <dependency>
> > >     <groupId>org.springframework.boot</groupId>
> > >     <artifactId>spring-boot-starter-data-jdbc</artifactId>
> > > </dependency>
> > > ```
> > >
> > > 。**`Spring Data JPA`**

  ```xml
<dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-data-jpa</artifactId>
</dependency> 
  ```

> > > 。**`PostgreSQL Driver`**

  ```xml
<dependency>
            <groupId>org.postgresql</groupId>
            <artifactId>postgresql</artifactId>
            <scope>runtime</scope>
</dependency>
  ```

> > > **`Gradle`**  
> > > 。`build.gradle`에 정의
> > >
> > > ```gradle
> > > implementation 'org.springframework.boot:spring-boot-starter-web' // Spring Web 
> > > implementation 'org.springframework.boot:spring-boot-starter-jdbc' // Spring JDBC
> > > implementation 'org.springframework.boot:spring-boot-starter-data-jpa' // Spring Data JPA
> > > implementation group: 'org.postgresql' , name: 'postgresql' , version: '42.2.23'  // PostgreSQL Driver
> > > runtimeOnly 'org.postgresql:postgresql' 
> > > ```

> > **`JDBC`를 통해 `application.properties`에 `PostgreSQL DB` `DataSource` 정의**  
> > 。`Spring Boot`가 기본적으로 자동으로 연결할 `PostgreSQL DB`의 `DataSource`를 설정하기위해 `application.properties`에 `postgresql`에 관한 `JDBC`를 정의.  
> > ▶ `@Bean`을 선언하여 직접 `DataSource` instance를 생성하는 방법은 아래에서 소개.  
> > ▶ ``JdbcUserDetailsManager(DataSource객체)``에서 사용됨.
> >
> > 。`Spring Boot`가 자동으로 연결할 `DataSource`를 설정 시 `application.properties`에 기존에 정의된 `h2-db` 설정을 삭제해야한다.
> >
> > ```
> > spring.datasource.url=jdbc:postgresql://주소:포트번호/DB이름
> > spring.datasource.username=DB계정이름
> > spring.datasource.password=DB계정비밀번호
> > spring.jpa.database-platform=org.hibernate.dialect.PostgreSQLDialect
> > spring.jpa.show-sql=true
> > spring.jpa.hibernate.ddl-auto=update
> > ```
> >
> > ![](/assets/images/velog/576514edd9f261b70e570fe7e307512db2039fd0f9b0583c534a7851dd80b336.png)

> -
> >
> > > **`spring.datasource.url=JDBC URL`** :  
> > > 。 특정 DB의 `JDBC URL`  
> > > ▶ Local에서 실행되고 있는 `PostgreSQL DB`의 URL을 정의.  
> > > 。`H2-DB`에서 동적 URL을 고정하기 위한 정적 JDBC URL 설정 시에도 사용됨.  
> > > `spring.datasource.url=jdbc:h2:mem:testdb`
> >
> > > **`spring.datasource.username` , `spring.datasource.password`** :  
> > > 。`DB`에 접근하기 위한 사용자 이름과 비밀번호
> >
> > > **`spring.jpa.database-platform`** :  
> > > 。`Hibernate`가 사용할 `PostgreSQL DB`의 Dialect
> >
> > > **`spring.jpa.show-sql`** :  
> > > 。`SQL Query`를 Console에 출력할지의 여부
> >
> > > **`spring.jpa.hibernate.ddl-auto`** :  
> > > 。Application 실행 시 `Hibernate`가 DB Schema를 자동 Update할지의 여부를 설정.  
> > > ▶ `spring.jpa.hibernate.ddl-auto=update`로 설정할 경우, `Entity` Class와 `DB Table Schema`를 동기화.
> > >
> > > > **`Hibernate`**  
> > > > 。`JPA`를 구현한 대표적인 오픈소스.  
> > > > 。`Hibernate JAR`을 class path에 추가해서 Hibernate를 JPA 구현체로 사용.
> > >
> > > > **`Dialect`** :  
> > > > 。`JPA` 또는 `Hibernate`에서 사용하는 특정 DB에 해당하는 SQL문법과 기능을 정의한 설정.  
> > > > ▶ 각 DB( `MySQL` , `PostgreSQL` , `Oracle` )등은 공통적으로 SQL 표준을 따르지만, 각각 조금씩 차이가 발생하는 SQL 문법을 가지므로** `Hibernate`는 해당 문법/기능적 차이를 `Dialect`를 통해 자동으로 조정**.
> > >
> > > > **주요 `Dialect`**
> > > >
> > > > > **`org.hibernate.dialect.MySQLDialect`** : `MySQL`
> > > >
> > > > > **`org.hibernate.dialect.MariaDBDialect`** : `MariaDB`
> > > >
> > > > > **`org.hibernate.dialect.PostgreSQLDialect`** : `PostgresDB`
> > > >
> > > > > **`org.hibernate.dialect.H2Dialect`** : `H2DB`
>
> > **`Spring JDBC`의 `PostgreSQL DB` `DataSource` instance 생성하기**  
> > 。`PostgreSQL`에서 `JdbcUserDetailsManager(DataSource객체)`을 통한 DB에 사용자 자격증명을 추가할때의 용도로 활용할 `DataSource` instance 정의하기. [JdbcUserDetailsManager 설정](/posts/spring-boot-3-spring-framework-6-section-18-spring-security-ea6a550635d8/)  
> > ▶ 사용자 자격증명 저장이 필요없는 경우, 설정안해도 `application.properties`에서 `Spring Boot`에 자동연결설정된 `DataSource`를 활용하여 기본적으로 `CRUD`를 수행 가능.
> >
> > > **`DataSource` 생성하는 `@Bean Method` 정의**  
> > > 。`@Configuration`이 선언된 `Configuration Class`에서 `DataSource` instance를 반환하는 `@Bean Method`를 생성.
> > >
> > > ```java
> > > 	@Bean
> > >     public DataSource pgdataSource() {
> > >         HikariConfig config = new HikariConfig();
> > >         config.setJdbcUrl("jdbc:postgresql://localhost:5432/GeoDB");
> > >         config.setUsername("postgres");
> > >         config.setPassword("wjd747");
> > >         return new HikariDataSource(config);
> > >     }
> > > ```
> > >
> > > 。``postgresql DataSource``를 정의하기위해 `application.properties`에서 작성된 `JDBC` 내용과 유사.
> > >
> > > > **`DataSource`** : `javax.sql.DataSource`  
> > > > 。`JDBC`에서 특정 `DB`의 `DB Connection`을 관리하는 Interface.  
> > > > ▶ `Application`이 `DB`에 접근 시 `DataSource`를 통해 Connection을 관리.
> > > >
> > > > 。최적화된 `DB Connection Pool`을 제공하고, `Spring Boot`에서 `Auto-Configuration`이 가능.
> > >
> > > > **`HikariCP`** :  
> > > > 。Spring Boot에서 기본적으로 활용하는 고성능 `JDBC Connection Pool`을 관리하는 `DataSource` Interface를 구현한 Class.  
> > > > ▶ `new HikariConfig()`를 통해 `DB Connection`이 구현된 `DataSource` instance 생성.
> > > >
> > > > 。 **`JDBC Connection Pool`을 통해 `DriverManagerDataSource`와 달리 `DB Connection`을 재사용**.
> > > >
> > > > > **`Connection Pool`** :  
> > > > > 。`DB Connection`을 매번 생성 시 성능 저하 발생하는 단점을 보완.  
> > > > > ▶ `Connection Pool`을 사용 시 일정 수의 `DB Connection`을 사전에 생성 및 재사용 가능하여 불필요한 `DB Connection` 생성을 방지 가능.
> > > >
> > > > > **`DriverManagerDataSource`** :  
> > > > > 。`Spring`에서 `JDBC Connection`을 위한 `DataSource` Interface를 구현한 Class.  
> > > > > ▶ `new DriverManagerDataSource()`를 통해 `DB Connection`이 구현된 `DataSource` instance 생성.
> > > > >
> > > > > 。 매번 새로운 `DB Connection`을 생성하며 연결을 재사용하지 않고 사용하므로 `HikariCP`에 대체됨.
>
> > **`Spring JPA` 기능을 활용하여 `PostgreSQL`과 연동**  
> > 。`Spring JPA`를 활용해 `REST API`를 통해 `PostgreSQL DB`와 상호작용 수행 시 활용.  
> > 。`PostgreSQL DB`의 Table과 Mapping된 `JPA` `Entity` Class 생성  
> > 。`H2 DB` 등 `Spring JPA`를 통해 구현한 `DB Entity`의 구현내용을 재활용하여 `PostgreSQL DB`에도 적용이 가능하다.
> >
> > > **DB Entity 생성**  
> > > 。`PostgreSQL DB`와 Data Binding되어 상호작용을 수행하는 `Entity` Class 생성  
> > > 。`@Entity`를 선언하여 `Entity` Class 생성 및 `@Id` 와 `@GeneratedValue`를 `primary key field`에 선언  
> > > ▶ 기존 `H2-DB`로 실습한 `Entity` Class를 그대로 활용.
> > >
> > > ```java
> > >   // PostgresUser.java
> > > import com.fasterxml.jackson.annotation.JsonIgnore;
> > > import com.fasterxml.jackson.annotation.JsonProperty;
> > > import jakarta.persistence.*;
> > > import jakarta.validation.constraints.Past;
> > > import jakarta.validation.constraints.Size;
> > > import java.time.LocalDate;
> > > import java.util.List;
> > > @Entity
> > > public class PostgresUser {
> > >     @Id
> > >     @GeneratedValue
> > >     Integer id;
> > >     @JsonProperty("username")
> > >     @Size(min=2, message = "Name should have at least 2 characters.")
> > >     String name;
> > >     @JsonProperty("birth_date")
> > >     @Past(message="Birth Date should be in the past.")
> > >     LocalDate birthDate;
> > >     public List<PostgresPost> getPosts() { return posts; }
> > >     public void setPosts(List<PostgresPost> posts) { this.posts = posts; }
> > >     @OneToMany(mappedBy="user")
> > >     @JsonIgnore
> > >     private List<PostgresPost> posts;
> > >     public PostgresUser(){}
> > >     public PostgresUser(Integer id, String name, LocalDate birthDate) {
> > >         this.id = id;
> > >         this.name = name;
> > >         this.birthDate = birthDate;
> > >     }
> > >     public Integer getId() { return id; }
> > >     public String getName() { return name; }
> > >     public LocalDate getBirthDate() { return birthDate; }
> > >     public void setId(Integer id) { this.id = id; }
> > >     public void setName(String name) { this.name = name; }
> > >     public void setBirthDate(LocalDate birthDate) { this.birthDate = birthDate; }
> > > }
> > > ```
> > >
> > > 。`id` field의 경우 `Wrapper Class`의 `Integer` type으로 설정.  
> > > ▶ `int`와 달리 `Wrapper Class`객체 이므로 `Null`값을 저장할 수 있다.  
> > > ▶ `DB`에서 `pk`가 없거나 아직 할당되지 않은 상태를 지시하기 위해 `NULL`을 사용할 수 있게 설정.  
> > > [Integer vs int](https://velog.io/@wjdtn747/Java-%EC%A0%95%EB%A6%AC)
> >
> > > **`int`와 `Integer` 차이**  
> > > 。`Java`에서 둘다 정수를 다루지만, 기본 자료형(`primitive type`)과 `wrapper class`라는 차이가 존재.
> > >
> > > > **`int`**  
> > > > 。기본자료형 ( `primitive type` )  
> > > > 。`null`값을 가질 수 없다.
> > >
> > > > **`Integer`**  
> > > > 。`java.lang.Integer` Class 객체  
> > > > ▶`int`를 객체로 감싼 `Wrapper Class` 객체  
> > > > ▶ `new` 키워드로 선언하여 객체 생성.
> > > >
> > > > 。`null`값을 저장 가능.  
> > > > ▶ `DB Entity`의 `primary key`로 활용.
> >
> > > **`JPA`의 `CRUD`를 수행하기위한 `JpaRepository<Entity,ID Field>` Interface 정의**
> > >
> > > ```java
> > > import org.springframework.data.jpa.repository.JpaRepository;
> > > public interface PgRepository extends JpaRepository<PostgresUser,Integer> { }
> > > ```
> > >
> > > .
> >
> > > **`JPA`의 `Business Logic`을 구현하기위한 `Service Class` 정의**  
> > > 。`Business Logic` 구현을 위한 Spring Bean이므로 `@Service` 선언.  
> > > ▶ `@Entity`에서 명시적 구체화.
> > >
> > > 。`JpaRepository<>` interface의 instance 생성 및 생성자주입을 수행하여 **`CRUD` method**를 구현
> > >
> > > ```java
> > > import java.util.List;
> > > import java.util.Optional;
> > > import org.springframework.stereotype.Service;
> > > @Service
> > > public class pgService {
> > >     // JpaRepository instance
> > >     PgRepository pgRepository;
> > >     // @Autowired 생략 가능한 Constructor Based Dependency Injection
> > >     public pgService(PgRepository pgRepository) {
> > >         this.pgRepository = pgRepository;
> > >     }
> > >     // Create
> > >     public PostgresUser CreatePGUser(PostgresUser user) {
> > >         return pgRepository.save(user);
> > >     }
> > >     // Update
> > >     public PostgresUser UpdatePGUser(PostgresUser user) {
> > >         return pgRepository.save(user);
> > >     }
> > >     // Read
> > >     public Optional<PostgresUser> GetPGUser(Integer id) {
> > >         return pgRepository.findById(id);
> > >     }
> > >     public List<PostgresUser> GetAllPGUsers() {
> > >         return pgRepository.findAll();
> > >     }
> > >     // Delete
> > >     public void DeletePGUser(Integer id) {
> > >         pgRepository.deleteById(id);
> > >     }
> > > }
> > > ```
> > >
> > > 。`JpaRepository.save(DB Entity)`는 `CREATE`와 `UPDATE` 기능을 수행.  
> > > ▶ 기존 `Entity`를 사용 시 `UPDATE`, 새로운 `Entity`를 사용 시 `INSERT`
> >
> > > **`CRUD`기능을 포함한 `REST API`를 구현할 Controller Class 생성**  
> > > 。`JPA CRUD`를 사전에 정의한 `pgService` Spring Bean instance를 생성하여 의존성 주입하여 수행.
> > >
> > > ```java
> > > import jakarta.validation.Valid;
> > > import org.springframework.http.ResponseEntity;
> > > import org.springframework.web.bind.annotation.*;
> > > import org.springframework.web.servlet.support.ServletUriComponentsBuilder;
> > > import java.net.URI;
> > > import java.util.List;
> > > import java.util.Optional;
> > > @RestController
> > > public class PgController {
> > >     // JPA Business Logic을 사전에 정의한 Spring Bean
> > >     pgService pgservice;
> > >     // @Autowired 생략 가능한 Constructor Based Dependency Injection
> > >     public PgController(pgService pgservice) {
> > >         this.pgservice = pgservice;
> > >     }
> > >     // GET Method 구현
> > >     // GET /users : 모든 사용자 조회
> > >     @GetMapping(path="/pg/jpa/users")
> > >     public List<PostgresUser> ListAllUsers(){
> > >         // JpaRepository를 구현한 Service Class의 JpaRepository객체.findAll() Method 활용.
> > >         List<PostgresUser> users = pgservice.GetAllPGUsers();
> > >         return users;
> > >     }
> > >     // GET /users/{id} : 특정 사용자 조회
> > >     @GetMapping(path="/pg/jpa/users/{id}")
> > >     public Optional<PostgresUser> GetUserById(@PathVariable int id){
> > >         // JpaRepository를 구현한 Service Class의 JpaRepository객체.findById() Method 활용.
> > >         // 가져온 데이터는 Optional<PostgresUser>로 return.
> > >         Optional<PostgresUser> user = pgservice.GetPGUser(id);
> > >         if(user.isEmpty()){ // 해당 id가 존재하지 않는 경우 발생.
> > >             throw new UserNotFoundException("id :" + id);
> > >         }
> > >         return user;
> > >     }
> > >     // POST Method 구현
> > >     // POST /users : 새로운 사용자 생성
> > >     @PostMapping(path="/pg/jpa/users")
> > >     public ResponseEntity<PostgresUser> createUser(@Valid @RequestBody PostgresUser user) {
> > >         // @RequestBody : HttpRequest의 Body(=JSON Format)를 Bean으로 변환하여 저장.
> > >         // JpaRepository를 구현한 Service Class의 JpaRepository객체.save() Method 활용.
> > >         PostgresUser savedUser = pgservice.SavePGUser(user);
> > >         //REST API에서 알맞은 Response Status를 Client에게 반환하는 코드
> > >         URI locationHeader = ServletUriComponentsBuilder.fromCurrentRequest()
> > >                 .path("/{id}").buildAndExpand(savedUser.getId()).toUri();
> > >         // 201 : created status에 해당하는 ResponseEntity<User> 객체를 생성하여 반환.
> > >         return ResponseEntity.created(locationHeader).build();
> > >     }
> > >     // Post의 Update를 수행하고 Save한 PostgresPost instance를 return.
> > >     // PUT /users/{id}
> > >     @PutMapping(path="/pg/jpa/users/{id}")
> > >     public PostgresUser UpdateUserById(@PathVariable int id, @RequestBody PostgresUser user){
> > >         // HTTP Request Body가 @RequestBody를 통해 변수에 Mapping되어 Update를 수행.
> > >         pgservice.UpdatePGUser(user);
> > >         return user;
> > >     }
> > >     @DeleteMapping(path="/pg/jpa/users/{id}")
> > >     public void DeleteUserById(@PathVariable int id){
> > >         // JpaRepository를 구현한 Service Class의 JpaRepository객체.deleteById() Method 활용.
> > >         pgservice.DeletePGUser(id);
> > >     }
> > > }
> > > ```
> > >
> > > ![](/assets/images/velog/d57e65aef803aa60efc8cb619b7e5a556f218c4819ba0cb498ac54c1b9c0ea6d.png)
> > >
> > > ![](/assets/images/velog/42b5541348df1fc1c6c46a2553f56ff6e4a42b2ec7295b24c9018ed76db581fd.png)
> > >
> > > 。`PostgreSQL DB`에 해당 `Entity` Class의 Table 명이 없을 경우 `Spring JPA`에 의해 자동생성됨.
>
> > **`Spring JDBC` 기능을 활용하여 `PostgreSQL`과 연동** [Spring JDBC](/posts/spring-boot-3-spring-framework-6-section-6-218cc9e03b87/)  
> > 。`SQL`을 조작하여 `PostgreSQL DB`과 상호작용시 사용.
> >
> > > **`Spring JDBC`를 통해 data의 삽입을 용이하게 하는 Spring Bean Class 생성**  
> > > 。해당 Class를 통해 `Spring Bean` instance를 생성하여 `Spring JDBC`를 통해 DB에 Insert를 수행.
> > >
> > > ```java
> > > import java.time.LocalDate;
> > > public class PostgresUserforJDBC {
> > >     int id;
> > >     String name;
> > >     LocalDate birth_date;
> > >     public PostgresUserforJDBC(int id, String name, LocalDate birth_date) {
> > >         this.id = id;
> > >         this.name = name;
> > >         this.birth_date = birth_date;
> > >     }
> > >     public int getId() {return id; }
> > >     public void setId(int id) {this.id = id;}
> > >     public String getName() {return name;}
> > >     public void setName(String name) {this.name = name;}
> > >     public LocalDate getBirth_date() {return birth_date;}
> > >     public void setBirth_date(LocalDate birth_date) {this.birth_date = birth_date; }
> > > }
> > > ```

> > > **`Spring JDBC`을 활용하여 `DAO`를 구현하는 Class 생성**  
> > > 。`Spring JDBC`를 통해 하드코딩한 SQL를 DB에 반영하는 Class객체에 `@Repository`를 선언하여 Spring Bean으로 구체화.  
> > > 。특정 SQL문을 `JdbcTemplate` Class의 instance를 활용하여 `JdbcTemplate객체.update(SQL구문)`로 DB에 SQL을 반영하는 Logic을 구현.  
> > > 。`DAO`(Data Access Obejct : DB에 접근하는 역할을 수행하는 객체)
> > >
> > > ```java
> > > import org.springframework.jdbc.core.JdbcTemplate;
> > > import org.springframework.stereotype.Repository;
> > > @Repository
> > > public class pgJdbcRepository {
> > >     private JdbcTemplate jdbcTemplate;
> > >     // @Autowired  : 생성자기반 의존성주입
> > >     public pgJdbcRepository(JdbcTemplate jdbcTemplate) {
> > >         this.jdbcTemplate = jdbcTemplate;
> > >     }
> > >     // text-block을 활용한 sql 문자열
> > >     private static String sqlinsert =
> > >             """
> > >             insert into postgres_user(id,birth_date,name) values(?,?,?);
> > >             """;
> > >     public void insert(PostgresUserforJDBC user){
> > >         jdbcTemplate.update(sqlinsert,user.getId(),user.getBirth_date(),user.getName());
> > >     }
> > > }
> > > ```

> > > **`CommandLineRunner` 상속 Class 생성**  
> > > 。`CommandLineRunner`를 상속한 Class를 정의하여 `run()`을 통해 application 구동 시 DB와 상호작용하는 기능을 구현한 `Spring Bean`( = `pgJdbcRepositor` ) instance의 method를 작동.  
> > > ▶ `JdbcTemplate`의 `update(sql)` method로 DB와 상호작용을 수행하는 method를 구현.
> > >
> > > 。`Query문` 입력 시 `text-block`내에 SQL문을 입력.
> > >
> > > ```java
> > >  import org.springframework.boot.CommandLineRunner;
> > > import org.springframework.stereotype.Component;
> > > import java.time.LocalDate;
> > > @Component
> > > public class pgCodeLineRunnerClass implements CommandLineRunner {
> > >     private pgJdbcRepository jdbcRepository;
> > >     // @Autowired  : 생성자기반 의존성주입
> > >     public pgCodeLineRunnerClass(pgJdbcRepository jdbcRepository) {
> > >         this.jdbcRepository = jdbcRepository;
> > >     }
> > >     @Override
> > >     public void run(String... args) throws Exception {
> > >         jdbcRepository.insert(new PostgresUserforJDBC(2, "Lee",LocalDate.now()));
> > >     }
> > > }
> > > ```
> > >
> > > 。`@SpringBootApplication` Class의 `Component Scan`에 의해 `@Component`가 선언된 해당 `CommandLineRunner` Class를 식별하여 `run() method`를 실행하여 `DAO`에서 구현된 `JdbcTemplate`와 `SQL`로 `Spring JDBC` 기능을 실행.
> > >
> > > ![](/assets/images/velog/306a62e5527ccf096b671891a41c5d3b0cc3cc6e95fa80fad070022dcb6b6da7.png)
> > >
> > > 。다음처럼 성공적으로 `insert into postgres_user(id,birth_date,name) values(?,?,?);` SQL 구문을 통해  Data Insert가 완료된것을 확인 가능.
> >
> > > **`JDBC` / `Spring JDBC` / `JPA` / `Spring Data JPA` 차이**
> > >
> > > > **`JDBC`** :  
> > > > 。SQL을 많이 작성하면서 Java 코드가 많다.  
> > > > ▶ 하드코딩이 많음.
> > >
> > > > **`Spring JDBC`** :  
> > > > 。SQL을 많이 작성  
> > > > 。`JdbcTemplate` instance를 통해 Java코드는 적게 사용.
> > >
> > > > **`JPA`** :  
> > > > 。SQL을 작성하지않음  
> > > > 。`EntityManager`을 통해 `DB Entity`를 DB Table로 Mapping 하는 과정 필요.
> > >
> > > > **`Spring JPA`** :  
> > > > 。`SQL` , `EntityManager`을 사용하지 않는다.  
> > > > ▶`EntityManager` 대신 **`JpaRepository<Entity class, ID>`** Interface를 상속한 Interface를 Instance로 생성하여 활용.
> > > >
> > > > 。`Spring JDBC` , `Spring JPA`를 사용할 경우 `PostgreSQL DB` , `MySQL DB` , `H2-DB` 등에 관계없이 구축된 `DB Entity`을 매우 쉽게 적용할 수 있다.
> > > >
> > > > 。 `Spring JDBC`의 `JdbcTemplate`객체의 경우 직접 `SQL`을 작성하여 `JdbcTemplate객체.update(SQL)`로 상호작용한다면 `JpaRepository`는 자동으로 `Query`가 생성되는 Method를 제공.
> > > >
> > > > > **`DAO` ( Data Access Object ) ** :  
> > > > > 。`DB`와 직접 상호작용을 수행하는 `Object`로서 개발자가 `SQL`을 직접 작성하여 `CRUD`를 수행.  
> > > > > ▶ `Spring`에서는 보통 `@Repository` Annotation으로 선언하여 `Spring Bean` instance으로 생성.
> > > > >
> > > > > 。`JdbcTemplate` 같은 Spring JDBC를 활용하여 DB와 상호작용하는 method를 제공하는 Class를 instance로 생성하여 활용.
> > > >
> > > > > **`ORM` ( Object-Relational Mapping )**  
> > > > > 。Application의 `DB Entity Class` instance를 RDBMS의 `DB Table`에 자동으로 영속화 하는것을 의미.  
> > > > > ▶ `DB Entity` instance와 `RDBMS DB Table` 간 자동 Mapping.
> > > > >
> > > > > 。 `SQL`을 직접 사용하지 않고, `DB Entity` instance를 중심으로 `DB`의 Data 조작을 수행.  
> > > > > ▶ `RDBMS` ( `H2-DB`, `mySQL` , `postgreSQL` ) 의 변경에도 유연한 적용이 가능.

Spring Security로 Authentication 구현
-
  。```Spring Security Framework```는 생성한 **모든 API에 대해 전부 보안을 적용**할 수 있다.

> 。`REST API`에 보안 ( 인증:Authentication / 권한:Authorization 등 ) 기능을 담당하는 ```Spring Security Framework``` 활용하기.  
> ▶ `HTTP Transaction`에서 Server의 특정 Resource 접근 시 자격증명을 전달하여 접근하도록 설정.  
> 。[Spring Security 공부내용](/posts/spring-boot-3-spring-framework-6-section-9-c311cbdcb52b/)
>
> > **Spring Security Dependency 추가하기.**
> >
> > ```xml
> >   <dependency>
> >             <groupId>org.springframework.boot</groupId>
> >             <artifactId>spring-boot-starter-security</artifactId>
> >   </dependency>
> > ```
> >
> > 。 dependency를 추가 후 spring application을 재실행 시 console의 log창에 개발용 자격증명의 `PW`가 생성되어 표시.  
> > 。 Spring Security Framework의 dependency를 추가하는 경우 Spring application의 `Controller`가 mapping하는 모든 url로 연결 시 Spring 로그인 창이 도출.
> >
> > 。`API Tester`로 `REST API`로 ```GET HTTP Request```를 전송하여 `User` Spring Bean instance를 생성 시 ```Http Status Code:401```( Resource에 유효한 자격 증명이 없기 때문에 `HTTP Request`가 적용되지 않았음 )이 Response됨.  
> > ▶ **자격증명을 전달하여 API가 동작하도록 설정**
>
> > **`Spring Security`의 개발용 자격증명**
> >
> > > `Spring Security`는 해당 Framework의 Dependency만 정의하더라도 Controller에 의해 Mapping된 **URL 접속 시 Spring Security의 기본인증폼을 전송**하며, Auto-Configuration에 의해 다음 **개발용 자격증명**을 자동 생성.  
> > > 。**Console에 표시된 PW는 Application이 재실행될때마다 초기화**  
> > > 。ID : `user`  
> > > 。PW : `console에 표시된 PW`
> >
> > > **개발용 자격증명의 Username과 Password 변경방법**  
> > > 。```application.properties```에 다음 구문을 추가.
> > >
> > > ```
> > > spring.security.user.name=user123
> > > spring.security.user.password=pw456
> > > ```
> > >
> > > 。해당 구문 추가 후 로그인 시 변경된 개발용 자격증명에 로그인이 가능.
>
> > **```Authorization Header```를 추가하여 `REST API`를 활용하여  `GET HTTP Request` 전송하기**  
> > 。```Authorization Header```에 Username과 Password를 입력하여 API를 전송.
> >
> > ![](/assets/images/velog/53dcc593570e9b3bffe972fc96b33628c37928a20e951eac783380ff01885d28.png)
> >
> > ![](/assets/images/velog/128476d328dd6e72bf759299e0473c22312a7efaf9748330d4d6e862d492786a.png)
> >
> > 。`Spring Security`에 의해 Application과 Mapping된 모든 `Resource URL`이 보호되었으나, `Authorization Header`를 `HTTP Request`에 첨부하여 전송 시 성공적으로 Resource가 반환됨.
> >
> > > **`HTTP Authorization Header`** :  
> > > 。Client가 Server에 인증정보를 전달하는 `HTTP Header`.  
> > > 。 `API`를 통해 `HTTP Request` 전달 시 권한( `token` 등 )을 포함하는 역할을 수행.  
> > > ▶ Server는 `Authorization Header`를 확인하여 `HTTP Request`의 허용여부를 결정.
>
> > **`API`를 통해 `POST HTTP Request`에 ```Authorization Header```를 첨부하여 전송하여 DB에 객체를 생성하기**  
> > 。```Authorization Header```에 자격증명을 첨부하여 API에  `POST Http Request`로 전송 시 ```HttpStatusCode:403```(서버에 요청이 전달되었지만, 권한 때문에 거절)이 반환.  
> > ▶ ```Spring Security```에서 Default로 설정된  **```CSRF Protection```**에 의해 ```PUT```, ```POST```, ```DELETE``` Request로 부터 DB를 보호하는 기능이 작동되었으므로.  
> > 。[CSRF 관련 공부내용](/posts/spring-boot-3-spring-framework-6-section-9-5ihrz0nl-a2ca3e5d83f6/)
>
> > **Filter Chain Customizing**  
> > 。승인되지 않은 요청에 대해서는 로그인 양식이 표현하는 기능 구현  
> > 。```CSRF```를 해제해서 ```POST, PUT, DELETE``` Request를 보내는 기능 구현.  
> > 。```Spring Security```는 기존의 filter chain을 Override할 경우 Chain 전체를 재정의해야함.  
> > ▶ `HttpSecurity`를 통해 기본기능과 추가기능을 모두 구현
> >
> > > **Spring Security 설정** [Spring Security 설정 예제](/posts/spring-boot-3-spring-framework-6-section-9-5ihrz0nl-a2ca3e5d83f6/)  
> > > 。**```SpringFilterChain```**에 관한 전반적인 Configuration Class를 구현.  
> > > ▶ 기본기능과 추가기능을 모두 구현해야함.  
> > > 。**```@Configuration```**을 선언한 class를 생성 및 `HttpSecurity` instance를 매개변수로하여 `SecurityFilterChain` type의 `Spring Bean` instance를 생성 및 return하는 `@Bean method`를 구현.  
> > > ▶ `@Bean method`에서는 `HttpSecurity` instance를 이용하여 `SecurityFilterChain`의 **기본기능( Default )과 추가기능( Additional )**을 모두 구현 후 `HttpSecurity` instance를 반환.
> > >
> > > ```java
> > > import org.springframework.context.annotation.Bean;
> > > import org.springframework.context.annotation.Configuration;
> > > import org.springframework.security.config.Customizer;
> > > import org.springframework.security.config.annotation.web.builders.HttpSecurity;
> > > import org.springframework.security.web.SecurityFilterChain;
> > > @Configuration
> > > public class pgSecurityConfiguration {
> > >     @Bean
> > >     public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
> > >         // 인증된 Http Request에 대해 승인처리 설정.
> > >         http.authorizeHttpRequests(
> > >                 auth->auth.anyRequest().authenticated()
> > >         );
> > >         // 인증되지않은 Http Request에 대해 로그인 양식 도출.
> > >         http.httpBasic(Customizer.withDefaults());
> > >         // CSRF 비활성화
> > >         http.csrf(csrf->csrf.disable());
> > >         // SecurityFilterChain instance를 Spring bean으로 반환
> > >         return http.build();
> > >     }
> > > }
> > > ```
> > >
> > > 。기본기능 : **Authentication 되지 않은 HttpRequest에 대해서 login form 표현**
> > >
> > > ```
> > >   HttpRequest객체.httpBasic(withDefaults())
> > > ```
> > >
> > > 。 **```Authorization Header```에 자격증명을 담아 `HTTP Request`를 전달해야하므로, ```formLogin```이 아닌, ```httpBasic``` 사용.**  
> > > ▶ ```httpBasic()```에 관련된 기본값인 ```withDefaults()```을 적용하여 기본 로그인 페이지로 이동하도록 설정.
> > >
> > > **`HttpSecurity객체.httpBasic(Customizer.withDefaults())`**  
> > > 。Spring Security에서 `HTTP Basic` 인증을 설정하는 method.  
> > > ▶ 사용자의 ID와 PW를 `HTTP Request`의 `HTTP Authorization Header`에 포함하여 인증하는 방식.
> > >
> > > 。`HTTP Basic` : ID와 PW를 `Base64`로 인코딩하여 `HTTP Authorization Header`에 포함하여 Server로 전송.
> > >
> > > ![](/assets/images/velog/6576f632950be473b6e1c2550da672e808ccfb1ec4069532d3c824027e1f29b7.png)
> > >
> > > ![](/assets/images/velog/f17e6485e4df8b493f048504ea393cef1541ddd2e7eb8da177bf68285b21f5b8.png)
> > >
> > > 。```Authorization Header```에 자격증명을 입력 한 후, `JSON Format`으로 data를 정의하여 API로 `POST HTTP Request`를 전달 시, `CSRF Protection`에 의한 제약 없이 정상적으로 DB에 전달되었음을 확인 가능.  
> > > ▶ ```POST, GET, PUT, DELETE``` 모두 사용 가능.
> >
> > > **Spring Security의 인증방식**  
> > > 。`HttpSecurity객체`를 이용하여 `Spring Security`를 설정
> > >
> > > > **`formLogin()`**  
> > > > ```HttpSecurity객체.formLogin()``` : 로그인 기능 활성화  
> > > > 。Spring Security에서 제공하는 인증방식.  
> > > > 。 Application에서 `UI`를 이용해 `Web Login Form`으로 로그인 시 활용하며 `Session` 기반 인증.  
> > > > ▶ Application에서 해당 User의 Session 상태가 유효한지 판단하여 처리.
> > > >
> > > > 。`Custom Login Page`를 사용 가능.  
> > > > 。쉽게 `Log-out` 가능.  
> > > > 。`CSRF Protection` , `HTTP Session`으로 보안을 유지.
> > > >
> > > > ![](/assets/images/velog/9aaf1cfe74d8ebbdc8674217d2966ae2378fd697a0092692c5d01b3d60a12d79.png)
> > > >
> > > > > **`Form Login` 특징**
> > >
> > > > **Client가 Server에 Mapping된 resource(= URL)을 요청 시 해당 URL이 인증이 필요한 경우 Server는 `Login page`를 반환**  
> > > > 。Client는 ID와 PW를 입력 후 로그인 요청 시 `POST` method로 data가 Server에 전송.  
> > > > 。Server는 해당 data를 확인 후 사용자 정보와 Matching할 경우 `Session`과 `Token`을 생성하여 저장.
> > >
> > > > **`httpBasic()`**  
> > > > 。http 프로토콜에서 정의한 기본인증방식.  
> > > > 。`REST API`에서 `HTTP Request`로 Application의 Resource에 접근 시 `Authorization Header`를 요구.  
> > > > ▶ **`REST API`에서 매 `HTTP Request`마다 `Authorization Header`에 ID와 PW를 포함하여 전송하여 인증하는 방식.**  
> > > > ▶ 접근인증방식은 브라우저에서 Client가 Username과 Password를 ```Authorization Header```를 통해 전송하면 됨.
> > > >
> > > > 。웹브라우저의 기본 팝업으로 `Authorization Header`의 `ID/PW` 입력 기능 제공.
> > > >
> > > > ![](/assets/images/velog/764ce8f7320b7f06e579036730eefe4d45d8c6d9ad9aaa2bd16cce6fb4f5a095.png)

번외 : REST API의 저장소를 H2-DB에서 MySQL로 변경하기.
-
。```MySQL DB```를 ```Docker Container```로 실행하여 Application을 ```MySQL DB```로 연결.

> 。H2-DB 관련 dependency 삭제 및 ```application.properties```에서 관련내용 지우기.  
> 。**JPA & Hibernate 사용 시 사용중인 DB의 교체가 매우 편리**  
> [전단계 Docker 관련 공부내용](/posts/spring-boot-3-spring-framework-6-section-9-5ihrz0nl-a2ca3e5d83f6/)
>
> > **Docker를 이용해서 MySQL 실행**  
> > 。Docker를 실행한 후 ```PowerShell```을 실행하여 다음 구문을 입력하여 MySQL에 속한 Docker Container 생성.
> >
> > ```
> > docker run --detach --env MYSQL_ROOT_PASSWORD=dummypassword --env MYSQL_USER=social-media-user --env MYSQL_PASSWORD=dummypassword --env MYSQL_DATABASE=social-media-database --name mysql --publish 3306:3306 mysql:8-oracle
> > ```
> >
> > 。생성이 될 경우 다음 구문으로 실행중인 Container 목록을 확인 가능.
> >
> > ![](/assets/images/velog/b1dce5980140181759f2e7ff52cc15f2106e2d7068d2311167bb77c45c7fbc62.png)
> >
> > 。```application.properties```에 다음 설정 정의 및 ```H2-DB```관련 설정 삭제.  
> > [Property 정보](/posts/spring-boot-3-spring-framework-6-section-9-5ihrz0nl-a2ca3e5d83f6/)
> >
> > ```
> > spring.jpa.hibernate.ddl-auto=update
> > spring.datasource.url=jdbc:mysql://localhost:3306/social-media-database
> > spring.datasource.username=social-media-user
> > spring.datasource.password=dummypassword
> > spring.jpa.properties.hibernate.dialect=org.hibernate.dialect.MySQL8Dialect
> > ```

> > **MySQL dependency 추가**  
> > 。```H2-DB``` 관련 dependency는 삭제하기.
> >
> > ```xml
> >   <dependency>
> >             <groupId>com.mysql</groupId>
> >             <artifactId>mysql-connector-j</artifactId>
> >   </dependency>
> > ```
> >
> > > 이때 , 브라우저에 ```localhost:8080/jpa/users```를 검색 시 Response에서 return되는 ```List<User Bean>```들이 포함되지 않는다.  
> > > 。이는 ```data.sql``` 내 정의한 초기값 data는 In-Memory DB(```H2-DB```)에 연결시만 실행되지 실제 DB(```MySQL```)로 연결 시 실행되지 않기 때문.
>
> > **API Tester을 이용해 POST Method로 User Bean 생성 후 조회하기.**  
> > 。POST Method로 HttpRequestBody에 생성할 Bean에 맞는 field 내용을 입력 후 API를 전송하여 각각 User과 해당 User의 Post Bean을 생성.
> >
> > ![](/assets/images/velog/28018d6e16cac3521bb8292eb89ebe77ded96fba45038be6b0b3bb38ea3e9930.png)
> >
> > ![](/assets/images/velog/f71045fc95a1d3027e0e0adb5d59bdcd19e51a571e60c7edff707df7735be1ff.png)
> >
> > 。이는 Docker를 통해 MySQL에 저장되므로 Application을 재시작하고, GET Method로 조회 시에도 정상적으로 생성한 Bean data가 response됨!
> >
> > ![](/assets/images/velog/02e3c98f80ae1fd09fc717574bc46f786971b2fcbbbacc660b9848c06d55ad8d.png)

- **Application과 MySQL이 연동되었는지 확인하기위해 ```MySQLShell```를 이용하여 MySQL DB에 생성된 데이터 조회하기**

> > > ```Windows PowerShell```을 관리자권한으로 실행후 ```mysqlsh```을 입력.
> >
> > > ```\connect DB사용자이름@localhost:포트번호``` 입력.  
> > > 。DB사용자 이름을 통해 3306 포트로 실행되는 DB로 연결.  
> > > ex) ```\connect social-media-user@localhost:3306```
> >
> > > 해당 DB의 MySQL Password를 입력.  
> > > ex) ```dummypassword ```
> >
> > > ```\use <schema>```으로 해당 DB schema 사용 선언.  
> > > ex) ```\use social-media-database```
> >
> > > ```\sql```을 입력 후 SQL Query를 입력하여 데이터 조회.  
> > > ex)
> > >
> > > ```
> > >   \sql
> > >   select * from post;
> > > ```
> > >
> > > ![](/assets/images/velog/f6f29ee0faa7884ced2c2e5629dcfbf7b74830027c5d42a1b5841648db254ba5.png)
> > >
> > > ![](/assets/images/velog/a21dbc96eb9d701b857a57218bf274f14412e9dce6026d19934ddc5600619aaa.png)
> > >
> > > 。다음처럼 생성된 데이터가 정상적으로 조회됨!
> > >
> > > > **DB에 생성된 데이터는 ```In-Memory DB```와 다르게 영속성을 가지게되므로, Application을 재실행해도 동일하게 조회가 가능하다!**
