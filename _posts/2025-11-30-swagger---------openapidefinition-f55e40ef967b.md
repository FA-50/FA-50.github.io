---
title: Swagger 관련 공통 설정 수행 ( @OpenAPIDefinition )
date: 2025-11-30 18:22:42 +0900
categories:
- Spring 외부 라이브러리
tags: []
permalink: /posts/swagger---------openapidefinition-f55e40ef967b/
math: true
render_with_liquid: false
velog_id: 42be551f-e6cb-412c-8bc0-35ac9c6b54d9
last_modified_at: 2026-10-27 19:42:11 +0900
image:
  path: /assets/images/velog/478532c4786aa0a39c61f9fda9f5e3c5271f28aad42260e1cd4ef6fc4aa3633a.png
---

> **`@OpenAPIDefinition`**  
> 。`@Configuration 클래스`에 선언하여 `OpenAPI Specification`에 따르는 `어플리케이션`의 `API 문서`에 대한 정보를 선언된 `클래스`에서 설정하도록하는 `어노테이션`
>
> > **`info = @Info(설정)`**  
> > 。`어플리케이션 API` 에 대한 `title`, `version`, `description` 등을 설정하는 `@Info 어노테이션`을 설정
> >
> > ```java
> > @Configuration
> > @OpenAPIDefinition(
> > 	 info = @Info(
> > 		 title = "테크업 쇼핑몰",
> > 		 version = "0.0.1",
> > 		 description = "테크업 쇼핑몰 API 명세  "
> > 	 )
> > )
> > ```
> >
> > ![](/assets/images/velog/478532c4786aa0a39c61f9fda9f5e3c5271f28aad42260e1cd4ef6fc4aa3633a.png)
> >
> > ▶ `API 문서` 상단에 다음 설정이 정의

> **`Swagger`로 구축한 `API 문서`에 `JWT 토큰`을 등록할 `Authorization 버튼` 생성 및 `Header`에 포함하도록 설정하기**  
> 。해당 기능을 통해 `JWT 토큰`을 입력 시 향후 `Swagger`에서 수행하는 `API 요청`에 자동으로 `토큰`이 `인증헤더`에 추가
>
> > **`@Configuration 클래스` 내 `OpenAPI 객체`에 설정을 정의한 후 `@Bean`을 통해 `Spring Bean`으로 등록**
> >
> > ```java
> > 	@Bean
> > 	public OpenAPI openAPI() {
> > 		return new OpenAPI()
> > 			.components(
> > 				new Components()
> > 					.addSecuritySchemes(
> > 						"Bearer Authentication", // 키명
> > 						new SecurityScheme()
> > 							.type(SecurityScheme.Type.HTTP)
> > 							.scheme("bearer")
> > 							.bearerFormat("JWT")
> > 					)
> > 			);
> > 	}
> > ```
> >
> > ▶ `"Bearer Authentication"`는 `키명`으로서 적용할 `컨트롤러 클래스`에 `@SecurityRequirement(name = "Bearer Authentication")`으로 선언하여 `Swagger API` 전송 시 `헤더`에 `토큰`을 포함하도록 설정
> >
> > ![](/assets/images/velog/2fa58d7e327c9b66992d832b51fc6418fcf5447cf74a17860011bc12ae97eb9d.png)
> >
> > ![](/assets/images/velog/02d9db5420fc0cdec1703eeffa7bc954061310f9b5050cacbb4a4a65232080b3.png)
> >
> > ▶ 우측에 `Authorize 버튼`이 생성되었으며 클릭 시 `JWT 토큰값`을 입력하는 창이 도출
>
> > **`Swagger`에서 추가된 `JWT토큰`을 `HTTP Request`의 `Authorization Header`에 추가하도록 해당 `컨트롤러`에 `@SecurityRequirement(name = "키명")`을 지정**
> >
> > 。`@SecurityRequirement(name = "Bearer Authentication")`를 `@Controller 클래스`의 `Controller` 별로 설정하여 해당 `JWT 토큰`을 요구하도록 설정가능  
> > ▶ `.addSecuritySchemes()`에서 지정된 `key명`을 `name`으로 설정
> >
> > 。이후 `Swagger`로 `API 요청` 시 해당 `API 요청`에 `Swagger`에서 추가한 `JWT토큰`이 포함되어 전송됨
>
> > **별도로 `JWT 토큰`을 요구하는 `Controller`에 대해서만 `JWT 토큰` 추가 시 사용하도록 설정하기**
> >
> > ```java
> > 	 @GetMapping("/{id}")
> > 	@ResponseStatus(HttpStatus.OK)
> > 	@SecurityRequirement(name = "Bearer Authentication")
> > 	public MemberResponse.Details detail(@PathVariable Long id){
> > 		return memberservice.getMember(id);
> > 	}
> > ```
> >
> > ![](/assets/images/velog/0297166d8931948171aeaa111b95f40bc8465496dacf33c56b207c52b221b763.png)
> >
> > ▶ 해당 `API`에 대해서 사용 시 `JWT 토큰`을 사전에 설정해야 사용가능

> **`Swagger`에서 `프로필 환경` 별 `서버 접속` 설정**  
> [Profile](/posts/spring-boot-profile-configurationproperties-441097acea69/)
>
> 。`Swagger` 접속 시 `어플리케이션`에서 활성화된 `프로필`에 따라 각각 `서버`에 대한 `API`를 구분해서 도출하도록 설정  
> ▶ `dev 환경`에서 `prod 환경 서버`로  `API 요청`을 전송하는것을 방지하기 위해 설정.
>
> > **`@Configuration 클래스` 내 `OpenAPI 객체`에 설정을 정의한 후 `@Bean`을 통해 `Spring Bean`으로 등록**  
> > 。`Enviroment 객체`를 `주입`받아서 현재 활성화 된 `프로필` 가져오기  
> > ▶ `switch 문`에 따라 `프로필` 별로 `URL`을 전달
> >
> > ```java
> > @Configuration
> > @RequiredArgsConstructor
> > public class SwaggerConfiguration {
> > 	private final Environment environment;
> > 	private String getServerUrl(){
> > 		// 현재 활성화된 프로필 가져오기
> > 		String profile = environment.getActiveProfiles()[0];
> > 		// 활성화 된 프로필별로 각각의 서버 URL을 반환
> > 		return switch(profile){
> > 			case "dev" -> "http://localhost:8081";
> > 			case "test" -> "http://localhost:8082";
> > 			default -> "http://localhost:8080";
> > 		};
> > 	}
> > 	@Bean
> > 	public OpenAPI openAPI() {
> > 		return new OpenAPI()
> > 			.servers(
> > 					List.of(new Server().url(getServerUrl())
> > 				)
> > 			);
> > 	}
> > }
> > ```
> >
> > ![](/assets/images/velog/6b6db334a3bf88090c495c8a996751965d0d212eed253c32b76a5569c7cb0c93.png)
> >
> > ▶ `test`로 `프로필` 설정 시 `swagger`에서 `http://localhost:8082`로 접속되었음을 확인 가능

> **`Swagger` 내 `API`를 `그룹별`로 분리하기**  
> 。해당 `API`들을 `URL 패턴`별로 `그룹`으로 분리를 수행  
> ex ) `/users/...`로 시작하는 `API`만 따로 `그룹`으로 분리
>
> > **`@Configuration 클래스` 내 `GroupedOpenApi 객체`에 대한 설정을 정의 후 `Spring Bean`으로 등록**  
> > ▶ 해당 `객체`는 `builder 패턴`으로 정의되어있으므로 `GroupedOpenApi.builder()...`으로 설정을 수행하면 됨.
>
> > **`GroupedOpenApi.pathsToMatch("/URL패턴1", "/URL패턴2" , ... )`**  
> > 。해당 `URL패턴`을 가지는 `API`를 대상으로 별도의 `그룹`으로 분리
> >
> > 。 분리 시 `중복`을 방지하기위해 다른 `API 그룹`을 정의하는 `GroupedOpenApi`에 대해서 `GroupedOpenApi.pathsToExclude("/URL패턴/**")`를 정의해야함.
> >
> > 。**`URL 엔드포인트` 중간에 `PathVariable`을 포함하는 경우 다음처럼 `*`로 표시**  
> > ▶ `/api/posts/{id}/comments`인 경우 `/api/posts/*/comments`로 설정
> >
> > ```java
> > @Bean
> >     public GroupedOpenApi commentApi(){
> >         return GroupedOpenApi.builder()
> >                 .pathsToMatch("/api/posts/*/comments/**","/api/requests/*/comments/**")
> >                 .group("Comment API")
> >                 .build();
> >     }
> > ```

> > **`GroupedOpenApi.pathsToExclude("/URL패턴1", "/URL패턴2" , ...)`**  
> > 。해당 `URL패턴`을 가지는 `API`를 `그룹`에서 제외하도록 설정
> >
> > ```java
> > 	@Bean
> >     public GroupedOpenApi userApi(){
> >         return GroupedOpenApi.builder()
> > 				// 해당 URL 패턴을 가지는 API만 포함
> >                 .pathsToMatch("/api/v1/users/**")
> >        			// 해당 URL 패턴을 제외한 API만 포함
> >        			.pathsToExclude("/api/v1/users/me/friends/**", "/api/v1/users/me/npcs/**", "/api/v1/users/me/inventory/**")
> >                 .group("유저")
> >                 .build();
> >     }
> > ```
> >
> > ![](/assets/images/velog/658ac0365b614e9b8fdc5c951b8fadd163ffb7448fe2f4c6124b48d78c44e41c.png)
> >
> > ![](/assets/images/velog/0cbf28f67980ffb6225bce4e2ddf6e5e0b97fd76b5801312d05f114d7b03a38d.png)
> >
> > ▶ 설정된 `URL 패턴`을 가지는 `API`만 따로 표시하는것을 확인 가능