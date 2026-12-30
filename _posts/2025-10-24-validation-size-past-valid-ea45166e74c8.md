---
title: Spring Bean 검증 - @NotNull , @NotBlank , @NotEmpty , @Size, @Valid , @Min, @Max
  , @Pattern
date: 2025-10-24 16:29:15 +0900
categories:
- Spring
tags: []
permalink: /posts/validation-size-past-valid-ea45166e74c8/
math: true
render_with_liquid: false
velog_id: 5710525d-8f2d-4355-9d8b-778b2893b31c
last_modified_at: 2026-12-08 18:56:51 +0900
fa50_velog: true
---
> **Validation Annotation** : **```jakarta.validation.constraints```**
。`Spring Bean`의 `field`에 대해 `작성제한` (글자수, 한글, 특수문자 등)을 적용할때 사용하는 **`유효성검사` 용도의 `어노테이션 Class`**를 포함하는 `패키지`
<SPAN>
。보통 `@Valid`가 선언된 `DTO`의 `Field`에 선언하여 `서버`에 전달되는 `데이터`에 대해 `Validation`을 수행
>```
implementation 'org.springframework.boot:spring-boot-starter-validation'
>```
 ▶ 다음 `의존성`을 추가해야 `@Range` 등의 `어노테이션`을 활용가능
![](../images/32f2c6823140f1329fb7838db70ed986b3052f732a9e8d56f8c794cd6e278717.png)
 。 `@NotNull` , `@NotBlank` , `@NotEmpty` , `@Size`, `@Min` , `@Max` , `@Valid`
 <span>
 。`Spring Bean`의 `field`에 선언하는 경우 `Data Binding`된 값이 `어노테이션`의 제약조건에 부합하지 않는 경우 `검증 실패`하도록 설정
  
  
  
>  **`@Valid` / ```@Validated```** :
。 ```RequestBody```와 `DTO`간의 **`Binding`이 되기 이전 `DTO`의 `field`에 선언된 `Validation`에 의해 `Binding`되는 값에 대하여 사전에 `Validation`을 먼저 수행하도록** 설정하는 `어노테이션`
▶ 주로 **`DTO`와  ```@RequestBody```**를 통해 `바인딩` 되는 `Http Request`의 `JSON파일` 검증 시 사용 
>```java
// Bean에 대해 Validation 을 수행
public record MemberCreateRequest(
	@NotBlank
 	String loginId,
	// 최소 8자 이상 대문자 소문자 숫자 특수문자 포함
	@NotBlank
	@Pattern(regexp="^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[!@#$%^])[A-Za-z\\d!@#$%^]{8,}$")
	String password
){}
@PostMapping("/members")
	@ResponseStatus(HttpStatus.CREATED)
	public void create(@Valid @RequestBody MemberCreateRequest request)
>```
▶ `HTTP Request Body`를 통해 `Controller`로 전달되는 `JSON`을 `MemberCreateRequest DTO객체`로 `역직렬화` 하기 전 `@Valid`를 통해 `DTO` 내 정의된 `Validation 어노테이션`들을 통해 `필드값`에 부합하는지 `검증`
  
  
> **`@NotNull`** : 
  。`Data Binding`된 값( 모든 `참조 타입 객체` )이 `null`이 아니어야 한다.
  ▶ `null`값만 차단하며 `""`의 경우는 허용

  
  
  
> **`@NotEmpty`**
  。`Data Binding`된 값( `String`, `Collection`, `Map`, `Array` )이 `null`이 아니면서 `길이 > 0`을 만족
  ▶ `null`과 `""`를 모두 차단
      
> **`@NotBlank`**
      。`Data Binding`된 값( `String` )이 `null`이 아니면서 `trim` 후 `길이 > 0`을 만족

      
 
> **```@Past```** : 
。 `Data Binding`된 값이 `현재시점`을 기준으로 `과거시점`이어야 한다.
<br>
  >- `@Past(message="에러메세지")` : 
  。검증 실패 시 표현될 메시지.


>**```@Size```** :
 。`Data Binding`된 값( `문자열`, `배열`, `컬렉션` )의 크기가 **`min`과 `max` 사이인 경우에만 값을 저장하도록 유효성 검증**.
 <span>
  。`JPA` 혹은 `Hibernate`로부터 독립적인 Spring Bean 생성
  <span>
  。위반하여 `Validation Error`이 발생하면 이는 `BindingResult`의 `객체`에 의해 검출될 수 있음.
 >```java
@Size(min = 10, message="Enter at least 10 characters")
private String description;
 >```
 >- `@Size( min="최솟값" )` : 입력값의 최솟값 설정
>- `@Size( max="최댓값" )` : 입력값의 최댓값 설정
>- `@Size( message="에러메세지" )` : 검증 실패 시 표현될 메시지.
        <span>
ex ) `@Size(min=2, message = "Enter at least 2 characters")`

> **`@Pattern(regexp="정규표현식")`** 
  。`정규표현식`으로 설정한 `조건`을 기반으로 선언된 `필드`의 `입력값 검증`
    ▶ `regex`는 `AI`한테 물어보기
    >```java
     @Pattern(regexp="^[0-9A-Za-z._%+-]+@[0-9A-Za-z.-]+\\.[A-Za-z]{2,6}$")
	String email     
   >```       
          
          
          
          
  > **`@Min("숫자")` , `@Max("숫자")`** 
 。`숫자형`의 `Data Binding`된 값( `숫자` )의 크기를 제한
          
          
