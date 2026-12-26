---
title: Http Response의  JSON에 포함될 객체 Field 설정  - @JsonProperty , @JsonIgnore , @JsonInclude
date: 2025-11-11 17:56:36 +0900
categories:
- Spring Boot
tags: []
permalink: /posts/http-response--json-format------field---jsonproperty-jsonignore-jsonin-8a4a225a8b2b/
math: true
render_with_liquid: false
velog_id: c4d15180-3136-43d0-aad6-0bff9780fbab
last_modified_at: 2026-11-09 01:38:08 +0900
image:
  path: /assets/images/velog/ffdd75ff7f25bf3eee734572d3d874da2c8254981772266f14b86449a29cedae.png
---

> **`Jackson 어노테이션` : `com.fasterxml.jackson.annotation`**  
> 。`@ResponseBody`를 통해 `Controller`에서 반환되는 `DTO 객체`를 `JSON Format`으로 `직렬화` 시 `JSON`에 포함될 `객체 Field`에 대해 정의  
> ▶ `@JsonProperty` , `@JsonIgnore` , `@JsonInclude` , ...

> **`@JsonProperty("JSON키이름")`** :  
> 。`POJO`의 특정 `Field`에 선언하여 `직렬화` 시 `JSON`의 `mapping`된 `key`의 이름을 지정하는 `어노테이션`
>
> 。`POJO`의 `field`에 `@JsonProperty("JSON키이름")`을 선언 시 `직렬화`를 수행할 때 해당 `field`에 해당하는 `JSON`의 `key명`을 임의로 설정

> **`@JsonIgnore`**  
> 。`POJO`와 `JSON` 간 **`직렬화` 시  특정 `field`를 제외하는 용도로 `객체`의 `특정 field`에 선언하는 `어노테이션`**  
> ▶  특정 `객체`를 `Response`하는 경우 `JSON Data`에서 해당 `어노테이션`을 선언한 `객체 Field`를 `Response`에서 제외.

> **`@JsonInclude`**  
> 。`객체`를 `JSON`으로 `직렬화` 시 어떤 `field`를 포함할 지 설정하는 용도의 `어노테이션`
>
> 。`메서드레벨` / `클래스레벨`에서 선언 가능  
> ▶ `클래스레벨`인 경우 해당 `클래스` 내 모든 `Field`에 대해 일괄적으로 적용
>
> > **``@JsonInclude(JsonInclude.Include.NON_NULL)``**  
> > 。`객체`에서 선언된 `field`의 값이 `null`인 경우 해당 `field`는 제외

> **`Controller`에서 다음처럼 선언된 `객체`를 반환하는 경우**
>
> ```java
> @Getter
> @AllArgsConstructor
> public class ApiResult<T> {
> 	@JsonProperty("statuscode")
> 	private String code;
> 	@JsonIgnore
> 	private String message;	
>     @JsonInclude(JsonInclude.Include.NON_NULL)
> 	private T data;
> 	public static ApiResult<Void> ok(){
> 		return ApiResult.of("ok","성공",null);
> 	}
> 	public static <T> ApiResult<T> ok(T data){
> 		return ApiResult.of("ok","성공",data);
> 	}
> 	public static <T> ApiResult<T> of(String code, String message, T data){
> 		return new ApiResult<>(code,message,data);
> 	}
> }
> ```
>
> ![](/assets/images/velog/ffdd75ff7f25bf3eee734572d3d874da2c8254981772266f14b86449a29cedae.png)
>
> 。`@JsonProperty("statuscode")` 가 선언된 `field`는 `JSON`에서 `statuscode`라는 `key`로 출력
>
> 。`@JsonIgnore`가 선언된 `field`는 `JSON`에서 제외
>
> 。`@JsonInclude(JsonInclude.Include.NON_NULL)`가 선언된 `field`는 해당 `데이터`가 `null`이 아니므로 `JSON`에 포함