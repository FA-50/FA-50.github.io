---
title: "Controller 관련 - @RequestMapping , @GetMapping , @ResponseBody , @RequestBody\
  \ , @RequestParam , @PathVariable , \n@ResponseStatus, \n@ModelAttribute"
date: 2025-10-23 17:28:26 +0900
categories:
- Spring Boot
tags: []
permalink: /posts/requestmapping-getmapping-7bb7c310c6c2/
math: true
render_with_liquid: false
velog_id: 32eba232-db8d-4aaf-9422-765d8d74f15a
last_modified_at: 2026-11-09 01:14:51 +0900
image:
  path: /assets/images/velog/d466769b2ab8704841cfc29df99e7a5a6d8c3a8d8334e4edf8313cf3c945c92f.png
fa50_velog: true
fa50_links: {"REST-API": "/posts/rest-api-67eb56b84d9c/", "Spring-Bean-mgaacfad": "/posts/spring-bean-mgaacfad-1662dc67b63b/", "Spring-Spring-Bean-등록-어노테이션": "/posts/spring-spring-bean-62b031be8873/"}
---
 Controller를 선언하는 어노테이션
-
 
>。**`@RequestMapping`, `@GetMapping`**, **`@DeleteMapping`, `@PatchMapping`, ```@PostMapping``` , ```@PutMapping```**
<SPAN> 
。`클라이언트`의 **`요청`의 `URL 패턴`과 `HTTP Method`가 일치하는 경우 선언된 `메서드`로 `mapping`하는 `어노테이션`**
▶ `Spring MVC`의 `HandlerAdapter`, `HandlerMapping` 역할을 수행
<SPAN>
。`Web Controller Class`의 내부를 구성하는 `Controller Method`를 정의 시 사용 [Controller Class](https://velog.io/@wjdtn747/Spring-Spring-Bean-%EB%93%B1%EB%A1%9D-%EC%96%B4%EB%85%B8%ED%85%8C%EC%9D%B4%EC%85%98)
▶ 해당 method는 `Controller`로서 `요청`을 처리하고 `Service`, `Repository`를 통해 필요한 `logic`을 수행 후 결과를 `Dispatcher Servlet`으로 `응답`
  <SPAN>
  。기본적으로 `반환값`은 `View Resolver`에 의해 참조되며 `REST API`를 통한 `JSON` 등의 데이터를 반환 시 `@ResponseBody` 선언 시 `View Resolver`는 작동하지 않는다.
<span>
  。각 `REST API Controller`의 `URL Pattern` 설정 시 각 `Endpoint`에 적합하게 지정
  [REST API - Endpoint](https://velog.io/@wjdtn747/REST-API)
<br>
>- **`Spring MVC`의 `HandlerMapping`에 의해  더 구체적인 `URL 패턴`에 우선적으로 `경로 매칭`이 수행됨**
>```java
@GetMapping("/user/{id}")
@GetMapping("/user/me")
>```
。`/user/me` 전송 시 아래 `Controller`가 먼저 수신
  ▶ `me`를 `{id}`로 간주하기 전 `정적 경로`인 `/user/me`로 먼저 전달
  
  
  
  > **`@RequestMapping(path="url", method = RequestMethod.HTTP메서드명)`**
  。`HTTP method`를 설정하는 경우 `매핑`된 `URL Pattern`을 `요청` 시 `HTTP Method`에 해당하는 `요청`에 대해서만 해당 `Controller Method`를 사용
▶ 일일이 `RequestMethod`를 통해 `HTTP 메서드`를 지정해야하며 직관적이지 않으므로 잘 활용되지않음
<SPAN>
 。`HTTP Method 종류` : 
  **`GET`, `POST`, `DELETE`, `PUT`  , `PATCH`**
 >```java
 @RequestMapping(path="/say-hello-jsp" , method = RequestMethod.GET)
    public String sayHelloJsp() {
        return "sayHello";
    }
 >```
 >- **`클래스 레벨`에 선언하는 경우 `API`의 `URL Pattern`의 `prefix`를 지정**
  。 `클래스`에 `@RequestMapping("/api/users")` 선언 시 `Controller`에 `@GetMapping("/1")`을 선언하는 경우 해당 `Controller`로 `/api/users/1`의 `HTTP 요청`이 `라우팅`
>```java
@RestController
@RequestMapping("/members")
public class MemberController {
	private final MemberService memberservice;
	// localhost:8080/members/로 요청 시 해당 컨트롤러로 매핑
	@PostMapping("/")
	@ResponseStatus(HttpStatus.CREATED)
	public void create(@Valid @RequestBody MemberCreateRequest request) {
  				//
	}
>```

> **`@GetMapping(path="url")`**
。```@RequestMapping(path="url", method = RequestMethod.GET)```와 동일 기능을 수행하는 `어노테이션`
  <span>
。`REST API`에 의한 `Path Variable`를 정의할 경우 `path="URL"`에 `{Path Variable이름}`을 추가해야한다.
    ▶ `@GetMapping(path="/users/{id}")`
    <span>
。**`Http 메서드`**에 따라서 다음 `어노테이션`이 `구체화` : 
      **`@DeleteMapping`, `@PatchMapping`, ```@PostMapping``` , ```@PutMapping```** 
 >```java
@GetMapping(path="/users/{id}")
    public User GetUserById(@PathVariable int id){
        User user = userDaoService.findById(id);
        return user;
    }
 >```
 >- **`Http Method` : `GET`이 아닌 경우 `Http Message`에 `XML` 또는 `JSON`을 포함하여 전송**
 。`클라이언트`에서 `요청` 내 `HTTP Message Body`에 `JSON Format` 데이터를 포함 시 `@RequestBody`을 통해 `Jackson`이 동작하여 `JSON`을 `POJO`인 `DTO`로 `바인딩`하여 처리
 <br>
 >- **`@GetMapping(value={ "URL엔드포인트1", "URL엔드포인트2", ... })`**
      。설정된 `EndPoint`들로 `요청` 시 해당 `컨트롤러`로 `전달`
      ▶ `PathVariable`이 전달되는 `엔드포인트`와 `컨트롤러` 공유 가능
 >```java
 	@GetMapping(value={"/path2" , "/path2/{name}"})
    public String showIndex(
            @PathVariable(name = "name") Optional<String> name
            ){
       //
    }
 >```
 。 `/path2`로 요청 시 `name = null`로 설정되어 전달
      
      
      
      
HTTP Message를 통해 전달되는 JSON과 DTO 객체 간 변환을 수행하는 어노테이션
-
      
>。`@RequestBody`, `@ResponseBody`
 ▶ `Jackson Message Converter`를 이용
      [DTO](https://velog.io/@wjdtn747/Spring-Bean-mgaacfad)
   <SPAN>
。`DTO`는 `POJO`를 사용
     ▶ `Spring Bean`은 `Singleton` 특징으로 `데이터 전달`용도로는 사용하지 않는다.
      
      
      
 > **`@RequestBody`**
。`클라이언트`에서 `JSON Format`의 데이터를 `HTTP Request Body`에 포함하여 `Controller`의 `URL`로 요청 시 `Controller`의 `매개변수`에서 해당 `JSON 데이터`와 사전에 `Mapping`된 `DTO 객체`에 선언하여 수신받도록하는 `어노테이션`
▶ `Jackson`의 `역직렬화`를 통해 **선언된 `Controller Method`의 매개변수에 존재하는 `DTO 객체`와 `HTTP Request Body`의 `JSON`과 Mapping**
      <SPAN>
。`JSON`의 `key`와 매핑할 `DTO`의 `field`명을 동일하게 설정
    <span>
。**`GET` Method는 `@ResponseBody`를 사용 불가능!**
 ▶ `GET`은 기본적으로 `HTTP Request Body`를 포함하지않으므로 `Query String`을 통해 `클라이언트`로부터 데이터를 수신
<span>
    。 `Content Negotiation`을 통해 `HTTP Request Body`의 `데이터`를 `클라이언트`가 원하는 `Representation` ( `data type` or `language` )로 `Response` 받을 수 있음.
 >```java
// DTO 정의
public class UserCreateRequest {
	private String name;
	private int age;
	public UserCreateRequest(String name, int age) {
		this.name = name;
		this.age = age;
	}
	public int getAge() {
		return this.age;
	}
}
 >```
>```java
@RestController
@RequiredArgsConstructor
public class AnnotationController {
	AnnotationRepository annotationRepository;
  // REST API 역할의 Controller
	@PostMapping("/annotation/user")
	public void create(@RequestBody UserCreateRequest request) {
		System.out.println(request.getAge());
	}
}
>```
![](../images/d466769b2ab8704841cfc29df99e7a5a6d8c3a8d8334e4edf8313cf3c945c92f.png)

  
> **```@ResponseBody```**
。`REST API`를 구현하기위해 **`Controller`에서 `자원`을 포함하여 반환되는 `DTO 객체`를 `JSON`, `XML` format으로 `직렬화`**하여 `Dispatcher Servlet`을 통해 `HTTP Response Body`로 포함하여 `클라이언트`에게 반환하도록 하는 `어노테이션`
  <span>
  。**`@ResponseBody`를 선언하는 경우 `View Resolver`의 작동을 차단**
    ▶ `반환값`을 기준으로 `View`의 기반이 될 `템플릿 파일`을 검색을 수행하지않고 그대로 반환.
    <span>
   。`CharacterSet` 까지 자동으로 `인코딩`한 `문자열`을 반환할 수 있다
     ▶ 따로 `Content-type`에 `text/html;charset=UTF-8`을 설정할 필요가 없다.
      <span>
   。 `@RestController` 내부에 `@ResponseBody`를 포함하므로 따로 정의할 필요는 없다.
    <SPAN>
。`Controller Method`에서 `Response` 용도의 `DTO`의 일반 `POJO`를 반환값으로 설정 및 `@ResponseBody`를 선언 시 `Jackson`에 의해 `JSON`으로 `직렬화`되어 `HTTP Response Body`에 포함
      ▶ **`Response` 용도의 `DTO`는 `getter`를 포함해야한다.**
>```java
// @ResponseBody : 이미 @RestController에 포함
@RestController
public class CourseController {
    @GetMapping( path="/courses")
    public List<Course> retrieveAllCourses() {
        return Arrays.asList(
                new Course(1,"Learn AWS","wjdtn1"),
                new Course(1,"Learn DevOps","wjdtn2")
        );
    }
}
>```
 ![](../images/4d8392b5b33f6485e4c3e470917611f122771e27e42c77fde5c3950549d57b49.png)
▶ 반환된 `DTO 객체`가 `@ReponseBody`에 의해 `JSON`으로 `직렬화`되어 `브라우저`로 전달됨 
<br>
>- **`@ResponseBody`는 `Return Type`을 참고 후 해당하는 `Message Converter`를 찾아 적용하여 `Conversion`을 수행**
      <span>
  > **`Message Converter`**
  。`POJO`를 `JSON` 등의 다양한 `Format`으로 `직렬화`하는 역할을 수행.
  <span>
 。`Controller`에서 전달된 `JSON`을  `Message Converter`를 통해 `DTO`로 `역직렬화` 하거나 반환하는 `DTO`를 `HTTP Message`에 맞는 데이터( `JSON` 등 )으로 `직렬화`
  >>  **```JacksonHttpMessageConverters```**
  。`Spring Boot`의 기본 **`Http Message Converter`**
      <span>
   。`잭슨 라이브러리`를 활용해서 `객체`로 `컨버전`을 수행
      <span>
  。**`@RequestBody`, ```@ResponseBody```**에 포함되어 있음.
  ▶ 해당 `Message Converter`로 `POJO`를 전달 시 `JSON Conversion`하거나 `JSON` 전달 시 `POJO`로 `매핑`하는 역할을 수행.

URL 패턴에 포함된 매개변수를 수신하는 어노테이션
-
> 。`Query Parameter` : `@RequestParam`
      。`Path Variable` : `@PathVariable`

        
> **`@RequestParam`** : 
。`URL 패턴` 상 `Query Parameter`를 `Controller Method`의 매개변수로 `Binding`
      <span>
。`@RequestParam`는 `GET`의 `Query Parameter` 뿐만 아니라, `POST` method를 통해 전달되는 `Form Data`도 전달 받을 수 있다.
>```java
@Controller
public class gotoLoginPage {
    @RequestMapping("/login")
    public String gotoLoginPage(@RequestParam String name, ModelMap model) {
        model.put("name",name);
        return "login"; 
    }
}
>```
  。`URL 패턴` : `/login?name=wjdtn747`일 경우,
▶ 매개변수에 `@RequestParam String name` 설정 시 URL의 `Query Parameter`의 `name`과 `mapping`
>- **`@RequestParam(required = true)`** 
  。`요청` 시 `URL`에 해당 `Query Parameter`를 포함하지 않는 경우 `IllegalArgumentException`를 발생 
        ▶ `Client`에게 `400 에러`를 반환
        <span>
 。`Query String`이 꼭 필요하지 않는경우 `@RequestParam(required = false)` 설정
        ▶ `Spring`은 기본적으로 `required=false`
        <br>
>- **`@RequestParam(defaultValue = "기본값")`**
  。`요청` 시 `URL`에 해당 `Query Parameter`를 포함하지 않는 경우 설정된 `기본값`을 전달
        ▶ `초기 개발` 시 `값`을 안넣는 경우도 존재하여 `테스트`의 `임시값 설정 용도`로 사용
          <span>
     。`defaultValue = "20"` 입력 시 자동으로 `문자열`을 `정수형`으로 `형변환` 후 `매개변수`로 입력
  >> **`@RequestParam`은 `HttpServletRequest`에서 `Query String`을 가져오는 과정을 단축**
         。`WAS`에서 `HttpServletRequest`로 전달되는 `HttpServletRequest.getParameterMap()`을 통해 `Query String`을 가져오는 과정을 간편하게 단축
        
          
          
> **```@PathVariable```** : 
        。`@RestController`의 `Controller`에 요청되는 `REST API URL`에 포함된 `Path Variable`을 `Controller Method`의 매개변수로 Mapping.
> ```java
@GetMapping( path = "/courses/path-variable/{name}")
    public Course getCourse(@PathVariable String name) {
        // /{name} : Path Variable => 변수는 {}로 구분.
        return new Course(1,name,"wjdtn1");
    }
> ```
  。 `Controller`에 등록하는 `URL 패턴`의 `Path Parameter` 부분은 `{PathVariable명}`으로 지정. 
   ▶ `매개변수명칭`과 `URL 패턴`의 `{PathVariable명}`을 통일
          <br>
  >- **`@PathVariable()`**
 >> **`Path Variable`** : `/user/{name}`
。`REST API`의 `URI`에 포함되어 전달되는 `Path` 
 ▶ `@PathVariable`으로 수신
        
   
        

        
        
        
<h2>HTTP Response와 함께 알맞은 HTTP Status Code를 설정하여 반환하는 어노테이션</h2>

        
> **```@ResponseStatus(code=HttpStatus.상태코드)```**
。`Spring MVC`에서 `Controller`에 `특정 Exception`이 발생한 경우 정의된 `HTTP Status Code`와 함께 `Response`를 `반환`하도록 설정.
▶ `HTTP Response`의 `Status Code`를 설정
<span>
。`인자`로 `HttpStatus객체`( `org.springframework.http.HttpStatus` )의 `Status Code 프로퍼티`를 설정 시 `404`가 반환된다.
▶ **```@ResponseStatus(code= HttpStatus.NOT_FOUND)```**
>```java
@PostMapping("/users")
	@ResponseStatus(HttpStatus.CREATED)
	public void createUser(@RequestBody User user) {
		// 코드 
	}
>```
  
  
> **`@ModelAttribute`**
。`Spring MVC`에서 `HTTP Request`에서 전달된 `Query String`을 `DTO` 역할의 `POJO`로 즉시 `바인딩`하는 `어노테이션`
▶ `QueryString`을 `DTO`에 일일이 전달하는 코드를 작성할 필요 없음
  <br>
>- **`POJO`**
    。`POJO`는 반드시 `Query String` 입력을 위한 `기본 생성자`와 `Getter / Setter`를 정의해야한다.
  <span>
    。`바인딩`을 위해 `필드명`은 `QueryString명`과 동일해야한다.
    ▶ `localhost:8080/page-4?name=이름&password=비밀번호` 로 전달 시 해당 `POJO 객체`로 `바인딩`되어 `객체` 생성
>```java
	@Data
    @NoArgsConstructor
    class SignInForm{
        private String name;
        private String password;
    }
>```
>- **`@Controller`**
  。`HTTP Request` 전달 시 `빈 POJO 객체` 생성 후 `Query String`을 `Setter`를 통해 `필드`로 설정한 `POJO 객체`를 `Controller`의 `매개변수`로 전달 
>```java
	@GetMapping("/page-4")
    public String showPage4(
           @ModelAttribute SignInForm signInForm
    ){
        System.out.println(signInForm.name);
        return "model_test";
    }
>```  
  