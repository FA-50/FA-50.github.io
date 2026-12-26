---
title: 자바객체( POJO, DTO , DAO , VO )
date: 2025-10-15 22:23:54 +0900
categories:
- Spring
tags: []
permalink: /posts/spring-bean-mgaacfad-1662dc67b63b/
math: true
render_with_liquid: false
velog_id: f776a678-1384-4227-aaf6-c7adbe725b87
last_modified_at: 2026-11-09 01:15:52 +0900
image:
  path: /assets/images/velog/5df064f8bb88abb4fa7ca66829eaafc61c21d1fcad024bbc3a2eb0288da03015.png
---

> **자바 `객체` 관련**  
> 。대표적으로 `POJO` , `Java Bean` , `Spring Bean`이 존재  
> [Spring Bean](/posts/spring-bean-5905a884fd2b/)

> **`POJO`( Plain Old Java Object )**  
> 。 특정 기술 (ex : Framework )에 종속되어있지않은 상태인 순수한 `자바객체`  
> ▶ `DTO` , `VO` 등의 경우도 `POJO`  
> ▶ `Spring Bean`에 등록되지 않은 `자바객체`를 `POJO`라고 간주할 수 있다.
>
> 。`EJB`에 종속된 무거운 `자바 객체`를 생성하는것에 반발하여 도출된 용어
>
> 。`Spring Framework`에서 `Spring Context`에 의해 관리되는 경우 `Spring Bean`이고 관리되지않는 경우 `POJO`
>
> > **`Java Bean`**  
> > 。 `EJB`에 의한 제약조건이 부여된 `자바객체`  
> > ▶ `Java Bean` $\in$ `POJO`
>
> > **`Java Bean` 특징**
> >
> > ```java
> > class JavaBean implements Serializable {
> >     private int age;
> >     public JavaBean(){}
> >     public int getAge(){
> >         return this.age;
> >     }
> >     public void setAge(int a){
> >         this.age = a;
> >     }
> > }
> > ```
> >
> > 。 모든 `필드`는 `private`로 구성되며 오직 `메소드`로서 `getter` & `setter`로 접근 가능  
> > ▶  **`캡슐화`**
> >
> > 。 `인자`가 없는 `기본생성자`만 가진다.
> >
> > 。 `Serializable interface`를 상속하여 전송용도로 활용할 수 있음
> >
> > > **`EJB`( Jarkata Enterprise Beans )**  
> > > 。`서버측 어플리케이션`의 `생산성` 향상과 `이동성`을 실현하기 위해 제작한 규격.  
> > > ▶ 기업환경의 시스템을 구현하기 위한 `Server측`의 `Component 모델`
> >
> > > **`Serializable 인터페이스`** : `java.io.Serializable`  
> > > 。`객체`를 **`직렬화`(`Selialization`)**하는 용도의 `인터페이스`  
> > > ▶ 해당 `인터페이스`를 상속하여 네트워크를 통해 객체를 전송하거나 ( `Web API` ) , `객체`를 `파일`이나 `DB`에 저장 시 활용
> > >
> > > 。해당 `인터페이스`에는 `객체`를 `이진데이터`( `ByteStream` )으로 `직렬화`하거나 `역직렬화`하는 기능을 정의  
> > > ▶ **`Byte Stream`** : `데이터`를 `Byte` 단위로 input , output 할 수 있는 `Stream 객체`
> > >
> > > > **`직렬화` (`Serialization`)** :  
> > > > 。`객체`를 `Byte Stream`으로 변환하여 `파일`에 저장하거나 `네트워크`를 통해 전송할 수 있도록 하는 과정
> > >
> > > > **`역직렬화`** ( `Deserialization` ) :  
> > > > 。`Byte Stream`을 `객체`로 변환하는 과정.

> **`Persistence Layer`의 `Java Bean 객체`**  
> 。`DAO` , `DTO` , `VO`

> **`DAO` ( Data Access Object ) ** :  
> 。`DB`에 접근하여 `상호작용`하는 `객체`  
> ▶ `DB`의 데이터로 접근하는 `Transaction Object`로서, `DB`의 데이터를 조회하거나 조작하는 기능을 수행
>
> 。`DB Connection`을 통해 `DB`와 `상호작용`하는 `객체`  
> ▶ `SOLID`의 `단일책임 원칙`에 의해 `DB 연결 기능`이 없고 오직 `상호작용` 기능만 수행
>
> 。`Spring`은 `JdbcTemplate`, `JPA`와 같은  DB와 `CRUD`하는 기능을 제공하는 `Repository Class`를 선언 및 `Spring Bean`으로 생성하여 `DB`와의 `CRUD`를 수행하는 `DAO`로서 작용하도록 설정.

> **`VO` ( Value Object )**  
> 。`DTO`와 달리 `Getter`만 제공하는 간단한 형태의 `POJO`  
> ▶ `도메인 객체` ( = `Business Model` ) 선언 시 활용
>
> 。주로 `Java Record`를 통해 생성
>
> 。`VO`는 `Business Logic`이 구현된 `메서드`를 구현하면 안된다.  
> ▶ `getter` 또는 `값`에 대한 `유효성 검증 메서드`만 구현.
>
> 。`DB Entity`와는 다른 개념  
> ▶ `Entity`는 오직 `Class`를 활용하여 구현
>
> ```java
> @Getter
> @NoArgsConstructor
> @AllArgsConstructor
> public class Member {
> 	private Long id;
> 	// 유저로 부터 받는 부분
> 	private String loginId;
> 	private String password;
> 	private String name;
> 	private String email;
> 	private String mobile;
> 	private Gender gender;
> 	private LocalDate birthday;
> 	private LocalDateTime createdAt;
> 	private LocalDateTime updatedAt;
> }
> ```

> **`DTO` ( Data Transfer Object )**  
> 。`계층`( 레이어 )간 데이터 교환에서 데이터를 전송하는 객체를 의미하는 `POJO`
>
> 。`Repository`에서 `DB Entity` 자체가 아닌, 필요한 일부의 `데이터`를 포함하여 `클라이언트`에게 반환하는 `운반용 객체` 용도로서도 사용
>
> 。 순전히 데이터를 저장 및 회수하는 기능을 제외하고 아무 기능을 가지고 있지 않음.  
> ▶ `Getter` , `Setter` Method만 포함하고있는 순수한 Class.
>
> 。`1계층` 간 전달용도로 사용되야하며 `2계층` 이상으로 동일한 `DTO`가 전달되는것은 지양해야하나, `팀원`간의 협의에 따라 전달되는 경우도 존재.

    ex ) `@Controller`에서 `@RequestBody`를 통해 `매핑`되어 수신한 `DTO`를 `@Service Class`의 `메서드`까지 전달하여 사용 

  。**`Record`로 `DTO`를 선언하여 `불변객체`를 통해 데이터전송을 수행하여 `불변성`을 보장가능**
      ▶ 해당 `DTO`의 값 `재할당`을 금지하고 읽기만 가능

。주로 `API 요청/응답`에서 `Message Body`를 바인딩하여 `데이터`를 전달하는 용도로 사용
      ▶ `DTO 객체`는 `@ResponseBody`의 `JacksonMessageConverter`를 통해 `JSON`으로 변환되어 `Http Body`에 적재하기 적합

> > **`DTO` 수가 많아지면 `Mapper Class`를 정의하여 `유지보수성` 증진**  
> > 。`Entity` 수정 시 동시에 `DTO`를 수정해야하므로, `DTO`가 많은 경우 `유지보수성`이 떨어지는 단점이 존재
> >
> > ```java
> > public class MemberMapper {
> >     public static MemberDetails toMemberDetails(Member member){
> >         return MemberDetails
> >                 // 필드 설정
> >                 .builder().build();
> >     }
> > }
> > ```
> >
> > ▶ `Entity -> DTO`로 변환하는 `책임`을 지닌 `Mapper 객체`를 정의하여 `정적 팩토리 메서드 패턴`을 통해 변환을 수행
>
> > **`DTO`에 `Spring Bean`을 사용하지 못하는 이유**  
> > 。`Spring Bean`은 기본적으로 `싱글톤패턴`이므로 `데이터 전달용도`로는 부적합

> **`DTO`를 선언하는 3가지 방법**
>
> > **1. `기능` 별로 `요청`과 `응답`의 `DTO`를 각각 생성**  
> > 。`불변`을 위해 주로 `Record`로 선언
> >
> > ```java
> >  // Bean에 대해 Validation 을 수행
> > public record MemberCreateRequest(
> > 	@NotBlank
> >  	String loginId,
> > 	// 최소 8자 이상 대문자 소문자 숫자 특수문자 포함
> > 	@NotBlank
> > 	@Pattern(regexp="^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[!@#$%^])[A-Za-z\\d!@#$%^]{8,}$")
> > 	String password,
> > 	@NotBlank
> > 	String name,
> > 	@NotBlank
> > 	@Pattern(regexp="^[0-9A-Za-z._%+-]+@[0-9A-Za-z.-]+\\.[A-Za-z]{2,6}$")
> > 	String email,
> > 	@NotBlank
> > 	@Pattern(regexp="^(0\\d{1,2})-(\\d{3,4})-(\\d{4})$")
> > 	String mobile,
> > 	@NotNull
> > 	Gender gender,
> > 	@NotNull
> > 	LocalDate birthday
> > ) { }
> > ```
> >
> > 。 `Member`를 생성하는 `기능`의 `요청`에 사용되는 `DTO`
>
> > **2. `요청 / 응답`을 각각 `클래스`로 분할 및 `기능 별 DTO`를 `Record` 또는 `Static Nested Class`로 구현**  
> > 。`Nested Class`의 경우에도 기본적으로 `default`로 설정되어있으므로 다른 `패키지`의 `클래스`에서 `DTO`로서 사용 할 수 있으므로 `public`으로 명시적으로 선언
> >
> > 。`Swagger`를 통한 `API 문서화`를 수행하는 경우 `API 문서`에서 동일한 명칭의 `DTO` 간 충돌이 발생할 수 있으므로 `@Schema(name = "API 문서내 이름")`으로 별칭을 부여해야한다.
> >
> > ```java
> > public class ProductRequest {
> > 	@Schema(name = "ProductReqpuest.Create")
> > 	public record Create(
> > 		@NotBlank String name,
> > 		@NotNull Long price,
> > 		@NotNull Long quantity
> > 	){}
> > 	@Getter
> > 	@AllArgsConstructor
> >     @Schema(name = "ProductReqpuest.Update")
> > 	public static class Update{
> > 		@NotBlank
> > 		private String name;
> > 		@NotNull
> > 		private Long price;
> > 		@NotNull
> > 		private Long quantity;
> > 	}
> > }
> > ```
> >
> > 。`요청`의 `DTO`를 포함하는 역할의 `클래스` 내 각 `기능별 DTO`를 구현
> >
> > ```java
> > 	@PostMapping
> > 	@ResponseStatus(HttpStatus.CREATED)
> > 	public void create(@RequestBody @Valid ProductRequest.Create request){
> > 		productService.create(
> > 			request.getName(),
> > 			request.getPrice(),
> > 			request.getQuantity()
> > 		);
> > 	}
> > ```
> >
> > ▶ 사용하는쪽은 다음처럼 `클래스.중첩클래스명`로서 `Type`을 선언하여 사용
>
> > **3. `요청 / 응답`을 각각 `인터페이스`로 분할 및 `기능 별 DTO`를 `Record` 또는 `Class`로 내부에 구현**  
> > 。`인터페이스` 내부에 `DTO`로 활용할 `Record` 또는 `클래스`를 정의
> >
> > ```java
> > public interface MemberResponse {
> >     @Schema(name = "ProductReqpuest.Details")
> > 	record Details(
> > 		String loginId,
> > 		String name,
> > 		String email
> > 	){
> > 		// 정적 팩토리 메서드
> > 		public static Details of(MemberEntity memberEntity){
> > 			return new Details(
> > 				memberEntity.getLoginId(),
> > 				memberEntity.getName(),
> > 				memberEntity.getEmail()
> > 			);
> > 		}
> > 	}
> > }
> > ```
> >
> > ▶ `클라이언트`에게 `DB Entity 객체` 반환 시 `연관관계 객체` 등 모든 `field`를 포함해서 반환하면 안되므로 `정적 팩토리 메서드`를 통해 `DTO`를 생성하여 반환
> >
> > 。사용하는 쪽은 `인터페이스명.내부클래스`로 `Data Type`으로 설정하여 사용