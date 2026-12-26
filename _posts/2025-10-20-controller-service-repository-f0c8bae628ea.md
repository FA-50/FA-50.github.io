---
title: 'Spring MVC에서의 3계층 : Controller , Service , Repository '
date: 2025-10-20 19:04:04 +0900
categories:
- Spring Boot
tags: []
permalink: /posts/controller-service-repository-f0c8bae628ea/
math: true
render_with_liquid: false
velog_id: d846957a-b736-4949-be72-459e2cf9b033
last_modified_at: 2026-12-20 07:19:31 +0900
image:
  path: /assets/images/velog/ff1a3a0355d5ff469f8f25d99d7fe30851793a6c0b90af04107b0b73e502cb02.png
---

> `레이어드 아키텍처` [레이어드 아키텍처](/posts/velog-1817738831a5/)  
> 。각 `계층`이 `독립적인 특정기능`을 집중해서 수행하도록 관리하는 방식  
> ▶ `SRP` 준수
>
> 。각 `계층`은 **`고수준 상위계층`으로부터 `저수준 하위계층`으로 `단방향 의존성`을 가지며** `상호작용`을 수행  
> ▶ `저수준 계층`에서 `고수준 계층`으로 `의존성`을 가지면 안된다.  
> ▶ `추상화`를 통해 `상위계층`은 `하위계층`의 세부사항을 알지 못해도 기능을 활용가능

> **`Spring MVC` 원리**
>
> ![](/assets/images/velog/9becc253a4bcbe0d29f940cf73fc695d1ea785d6d17995df29b15b42e94859aa.png)
>
> 。 `보라색` : `개발자`가 작성하는 `logic`  
> 。 `파란색` : `스프링`이 처리하는 `logic`  
> ▶ `개발자`는 `Controller` , `Service` , `Repository` 역할의 `Class`를 집중해서 개발

> **`Controller / Service / Repository Layer `**  
> 。`Spring Web`의 `Spring MVC 디자인패턴`에서 `Dispatcher Servlet`에서 `HandlerAdapter`를 통해 전달된 `클라이언트`의 실질적인 `요청`을 처리하는 `3계층`
>
> ![](/assets/images/velog/2ab0b3d8aeaac6ac88a1eb59bd7033a79e5e62a6147fd08f6d985a78d0ddd56c.png)
>
> 。한 `책임`을 구현 시 `Controller , Service , Repository `로 분할하여 구현  
> ▶ 각각의 기능을 수정하더라도 다른 `Layer`에는 영향이 없어야하며 유지보수성 증진  
> ▶ `관례` 상 `프로젝트` 내에서 각각의 `Controller , Service , Repository , DTO` 종류에 따라 `패키지`도 구별해서 분류해야함.
>
> 。`레이어드 아키텍처`에 따라 각각 **`요청 처리` , `Business Logic` , `DB 상호작용`에 대한 기능을 독립적으로 구현하며 `단방향 의존성`을 준수**해야한다.  
> ▶ `클라이언트`의 `요청`을 `레이어드 아키텍처`를 통한 `Controller -> Service -> Repository` 순서로 `단방향 의존`
>
> 。**실제 `지라`를 통해 `어플리케이션`을 `개발`시에도 `저수준 클래스 -> 고수준 클래스` 순서로 개발**  
> ▶ `repository -> service -> repository` 순서로 개발  
> ▶ `고수준 모듈`을 개발 후 `저수준 모듈`을 개발 시 이를 의존하는 `고수준 모듈`도 함께 고려해야하므로 `유지보수`가 좋지않다.
>
> ![](/assets/images/velog/2880943d6bb703e54a1988c36b912474392ede926c60b2ef495cf19a326008b1.png)

> **`Controller Layer`**  
> 。`Dispatcher Servlet`에서 전달받은  `요청`을 처리 및 응답하는 `@RequestMapping`, `@GetMapping`, ... 이 선언된 `method`  
> ▶ `@Controller 클래스` 내 포함 및 `엔드포인트`를 설정하여 `요청`에 대한 `매핑`을 정의
>
> 。`Controller`는 기능분리를 통해 `요청`과 `응답`, 그리고 어떤 `Service`를 사용할 건지에 대해서만 담당하여 집중
>
> 。 **`레이어드 아키텍처` 상 `Presentation Layer`에 대응**  
> ▶ 다음 `저수준 클래스`인 `Service Class`를 의존  
> ▶ `클래스` 내 `Service 클래스 객체`를 `필드`로 선언 및 `의존성주입` 후 `요청`을 전달
>
> > **`URL Mapping` = `Endpoint`를 구현**

> **`Service Layer`** :  
> 。`Controller`에게 전달된 `요청`을 처리하는 `Business logic`을 작성하는 `클래스`
>
> 。주로 `검증로직`등을 작성
>
> 。각 `Service Class`는 `인터페이스`를 상속하여 `Controller`에서 사용하는 `Service`를 변경하더라도 `Service 클래스` 내에서 코드수정이 발생하지않도록 함  
> ▶ `OCP` 준수
>
> 。`MVC` 내 `Business Logic` 작성 및 어떤 `Repository`를 선택하여 데이터를 상호작용할지 정의
>
> 。 **`레이어드 아키텍처` 상 `Business Layer`에 대응**  
> ▶ 다음 `저수준 클래스`인 `Repository Class`를 의존  
> ▶ `클래스` 내 `Repository 클래스 객체`를 `필드`로 선언 및 `의존성주입` 후 `요청`을 전달
>
> 。`@Service`를 선언하여 `Spring Bean`으로 등록
>
> > **`@Service Class`는 각 `Service Logic`을 `추상화`한 `Interface`를 우선적으로 정의한 후 `구현`하는 방식을 권고**  
> > 。 `Member 기능` 구현 시 각 `Service Logic`을 추상화한 `MemberService 인터페이스`와 해당 `인터페이스`를 구현한 `MemberServiceImpl 클래스`를 각각 생성
> >
> > 。 단 `Interface`당 `구현 클래스`가 하나밖에없는 경우 `관습적 추상화`가 되나 이건 본인의 취향에 따라 결정.  
> > ▶ `관습적 추상화` : `관례`를 지키고자 불필요한 `추상화`를 수행하는 것
> >
> > ![](/assets/images/velog/a30bb209483cd1faa2d93ef5d63b3dfd8b5b835330bf986a54ee7be601f1a261.png)
> >
> > **`인터페이스`**
> >
> > ```java
> > public interface MemberService {
> > 	void createMember(MemberCreateRequest memberCreateRequest);
> > }
> > ```

> > **`구현 @Service 클래스`**
> >
> > ```java
> > @RequiredArgsConstructor
> > @Service
> > public class MemberServiceImpl implements MemberService {
> > 	private final MemberRepository memberRepository;
> > 	@Override
> > 	@Transactional
> > 	public void createMember(MemberCreateRequest request){
> > 		//
> > 	}
> > }
> > ```

> **`Repository Layer`**  
> 。`DB`와의 `상호작용`을 담당하는 `Repository Class`  
> ▶ **`DAO`(Data Access Obejct**) 역할을 수행하는 `클래스`
>
> 。**`레이어드 아키텍처` 상 `Persistence Layer`에 대응**  
> ▶ `실제 DB`를 의존하여 연결됨  
> ▶ 단 `Jdbc`나 `JPA` 사용 시 해당 `구현체`( ex. `JdbcTemplate` , ...)를 `필드`로 선언하여 `의존성주입`하여 `DB`와 상호작용하여 사용
>
> 。 `@Repository`를 선언하여 `Spring Bean`으로 등록
>
> 。`JPA`의 경우 해당 `Repository`를 `JpaRepository 인터페이스`를 확장한 `인터페이스`로 대체

> **실습**
>
> ![](/assets/images/velog/653beba5c6823daabcac001652461f62ed50b0ae52a117467f5232b0af283464.png)
>
> `패키지`별로 구분
>
> > **`Controller`**
> >
> > ```java
> > @Controller
> > @ResponseBody
> > public class CourseController {
> > 	private CourseService courseService;
> > 	// 요청, 응답 역할을 수행하는 Controller
> > 	// 가장 고수준으로서 Service를 의존
> > 	@RequestMapping("/add-course")
> > 	public void addCourse(){
> > 		// Service에 정의된 Business Logic 수행
> > 		courseService.insertCourses();	
> > 	}
> > }
> > ```

> > **`Service`**
> >
> > ```java
> > // Business Logic 을 수행하는 Service 클래스
> > // 저수준인 Repository 클래스 의존
> > @Service
> > @RequiredArgsConstructor
> > public class CourseService {
> > 	private CourseRepository courseRepository;
> > 	public void insertCourses(){
> > 		// Repository를 통해 DB에 접근
> > 		courseRepository.insert(1,"수학");
> > 		courseRepository.insert(2,"영어");
> > 	}
> > }
> > ```

> > **`Repository`**
> >
> > ```java
> > // DB와 상호작용하는 Repository 클래스
> > // 가장 저수준이므로 의존하는 계층이 없다
> > @Repository
> > public class CourseRepository {
> > 	JdbcTemplate jdbcTemplate; // JdbcTemplate 구현체 의존성주입
> > 	private String insert_sql = """
> > 		insert into course_table values(?,?);
> > 		""";
> > 	public  CourseRepository(JdbcTemplate jdbcTemplate) {
> > 		this.jdbcTemplate = jdbcTemplate;
> > 	}
> > 	// JDBC를 통해 DB랑 상호작용
> > 	public void insert(int courseId, String courseName){
> > 		jdbcTemplate.update(insert_sql, courseId,  courseName);
> > 	}
> > }
> > ```