---
title: API Documentation - Swagger
date: 2025-10-30 19:35:27 +0900
categories:
- Spring 외부 라이브러리
tags: []
permalink: /posts/api-documentation-swagger-ad5f137877f9/
math: true
render_with_liquid: false
velog_id: 771ffd64-887f-4a80-b492-77ce32c0b943
last_modified_at: 2026-11-01 14:21:04 +0900
image:
  path: /assets/images/velog/6b3bda8a370d7f31cd7f4058afd11907fd422585ca87be0ad7417715143d8972.png
---

> **`API 문서`** :  
> 。`API`를 개발자가 파악하여 사용하도록 명확한 `가이드라인`을 제공하는 `문서`  
> ▶ Web application 개발 시 `백엔드팀`이 구축한 `API`를 `swagger`로 `문서화`하여 `프론트엔드`로 전달하여 `API logic`의 이해를 높이는 역할을 수행.  
> ex) [카카오 REST API Document](https://developers.kakao.com/docs/latest/ko/daum-search/dev-guide#search-book)

> **`API 문서 명세` 종류**  
> 。`API`의 문서화를 수행하기 위한 `API Specification format`  
> ▶ `API`를 `문서화`하여 `프론트엔드` 등의 `개발자`가 쉽게 이해하고 테스트할 수 있도록함.
>
> 。`API`를 정해진 규칙에 맞게 **`.json` or `.yaml`으로 정의됨**
>
> > **`Swagger Specification`** :  
> > 。초창기 `API 설계`에 대한 `API 문서화 표준`
> >
> > 。`JSON` , `YAML`을 지원.
> >
> > 。**현재 `OAS` ( Open API specification )**으로 이름이 변경되어 대체  
> > ▶ `Swagger`라는 키워드는 `Documentation tool`의 일종으로 사용됨.
>
> > **`OAS` ( Open API Specification )**  :  
> > 。`Swagger Specification` 기반으로 발전된 형태의 **현재 `API 문서`의 공식 표준**
> >
> > 。`JSON` , `YAML`을 지원.  
> > 。누구나 사용하도록 `API endpoint`가 개방됨.  
> > ▶ 이를 통해 `API Source code`를 보거나 추가적인 `API Document`를 참고할 필요 없이 서비스를 이해할 수 있음.
> >
> > ![](/assets/images/velog/fa375a7bf088954f9bdbc02efa3eb58cc60d73c0a3e7c3dfab0373b0800f64ef.png)
> >
> > ▶ `OAS`의 `명세`로서 `swagger`를 통해 `/v3/api-docs`에서 다음처럼 출력

> **`API Documentation Tool`**  
> 。`Swagger`, `RestDocs`가 존재
>
> > **[`Swagger`](https://springdoc.org/)** :  
> > 。` API`를 `OAS` 사양으로 `API 명세`를 정의하는 `Open API Document`를 **자동으로** 생성하는 `프레임워크`  
> > ▶ `어노테이션` 기반이므로 활용하기 간편
> >
> > 。`Controller`들을 `Controller class` 별로 자동으로 문서화.
> >
> > 。`프로젝트` 내 `API`들을 정의하는 `Controller`를 자동으로 조회하여 `api-docs`라는 `JSON 데이터`를 생성 후 이를 기반으로 `Swagger UI HTML 페이지`를 생성.  
> > ▶ 실제 `Swagger 문서`는 `api-docs`를 기반으로 생성됨.
> >
> > 。`API 문서`를 `JSON / YAML 포맷`으로 제공( `/v3/api-docs` )하거나 `SwaggerUI`를 통해 `웹` 상에서`OAS API Document`에 대한 `시각화 HTML 페이지`를 쉽게 조회 및 테스트 가능
> >
> > 。**`Controller Class`에 `요청 & 응답` 뿐만 아니라 `Swagger`의 `API 문서화` 기능을 작성해야하므로 `SRP 원칙` 위배**  
> > ▶ `유지보수` 가 어렵다.
>
> > **`Swagger`는 `외부 공개`용 `API 문서`에 적합하지 않은 `개발자 전용 API 문서`**  
> > 。`프론트 - 백엔드 협업 용도`로 사용되는 `개발단계`의 `API 문서`는 `Swagger`로 작성해야하며, 실제 `end to end`의 `고객`에게는 다음처럼 디테일하게 작성해야한다.
> >
> > 。`Swagger`는 무조건 `개발 서버`에서만 사용해야하며, `운영서버`에서 사용하면 안된다.  
> > ▶ `API 호출`을 통해 `DB`가 오염될 수 있으므로.
> >
> > 。실제 `고객`에게 전달되어야 하는 `API 문서`는 따로 정의해야한다.  
> > ex ) [토스 API 문서](https://docs.tosspayments.com/reference)
>
> > **`application.yml` 설정** [Spring doc](https://springdoc.org/#swagger-ui-properties)
> >
> > ```yml
> > springdoc:
> >   api-docs:
> >     enabled: true
> >     path: /v3/api-docs # api-docs의 엔드포인트 지정 : localhost:8080/v3/api-docs
> >   swagger-ui:
> >     enabled: true
> >     path: /v3/api-docs # swagger ui의 엔드포인트 지정
> >     operations-sorter: alpha 
> >     display-request-duration: true 
> > 	doc-expansion: full # list , full , none
> >     persist-authorization: true # false , off , on , true
> > ```

> **`springdoc: api-docs: enalbed: true`**  
> 。`api-docs`를 자동 생성하도록 설정  
> ▶ 기본적으로 `true`로 설정됨.

> **`springdoc: api-docs: path: URL경로`**  
> 。`api-docs`를 조회할 `URL`을 설정
>
> **`operations-sorter`** : `API 정렬 순서`  
> ▶ `alpha` : `알파벳 순` / `method` : `HTTP Method 순`
>
> **`display-request-duration`** : `응답 예시`에 `응답시간` 도출
>
> ![](/assets/images/velog/1e11009649bd4b4b1ebdf7a032a3671e553cf24d5e69e6755b9253942870ed62.png)
>
> **`doc-expansion: `** :  
> 。처음 `swagger` `진입` 시 `API 문서` `닫힘 / 펴진 상태`로 도출하는 것을 설정  
> ▶ `full` / `list` / `none`
>
> **`persist-authorization`** : `인증정보` 설정 시 `인증`을 유지하는 `상태`  
> ▶ `false`, `off`, `on`, `true`

> **`API 문서` 생성 시 고려사항**
>
> > **`API 개발` 시 `클라이언트`에게 전달해야하는 사항**  
> > 。 `클라이언트`가 다음 사항을 잘 알고 있어야 `API`를 사용 가능  
> > ▶ 다음 내용들을 `Swagger`를 통해 자동 생성
> >
> > 。**`Resource`** ( 자원 )  
> > 。**`Actions`** ( 수행 작업 )  
> > 。`Validation`을 포함한 **`HTTP Request & Response`에 사용되는 `DTO` 구조 **
>
> > **`API Document`가 최신으로 `Up-to-date` 되었는지, 코드와 정확하게 `동기화`되었는지 확인**
>
> > **`API Document`가 `일관된 형식`을 유지하는지 보장**  
> > 。일반적인 기업에서는 수백개의 `API`가 존재하므로 `사용자` 입장에서 각자 `일관된 형식`으로 구성되어야 사용이 간편

> **`API 문서` 자동 생성**  
> 。`Swagger`를 활용하여 `OAS`( Open API Document )를 자동 생성
>
> > **`springdoc-openapi` 라이브러리 Dependency 추가하여 `API 문서` 생성**  
> > ```springdoc-openapi``` :  [spring-doc 사이트](https://springdoc.org/)  
> > 。`Spring 프로젝트`를 기반으로 **`OAS API 문서`의 자동 생성을 수행하는 `라이브러리`**
> >
> > 。 `Application Runtime` 시 `@RestController`, `@RequestMapping`, `@GetMapping`, `@RequestParam` 등의 `어노테이션`을 검사하여 `API`를 추론.
> >
> > 。`JSON`, `YAML` 로 `API 문서`를 자동 생성  
> > ▶ `Swagger UI`와 자동으로 연동되어 `웹`에서 확인가능
> >
> > 。```springdoc-openapi v2.6.0``` 기준 `OpenAPI 3`, `Spring-boot v3`, `swagger-ui`를 지원.
> >
> > ```gradle
> > implementation 'org.springdoc:springdoc-openapi-starter-webmvc-ui:3.0.2'
> > ```
> >
> > 。해당 `의존성`을 `build.gradle`에 정의 시 `/v3/api-docs`에 `API 문서`가 `JSON`으로 생성 및 ```Swagger UI```를 통해 `웹`에서 `API Document`가 `시각화` 된 `HTML 페이지`를 조회가능
>
> > **`Swagger UI`** :  ``http://localhost:8080/swagger-ui/index.html``  
> > 。`OAS`의 `API Document`와 상호작용하여 `Web UI`로 볼 수 있는 기능  
> > ▶ `/v3/api-docs`의 `API Document`를 `웹`에서 시각화하는 `HTML 페이지`가 자동생성
> >
> > 。`Postman`처럼 간편하게 `API 테스트`를 수행할 수 있음
> >
> > ![](/assets/images/velog/6ba71c20700023f1bb66bf7dfdce2554685de3f057e31c11db997d50a0533cf3.png)
> >
> > 。`Controller`에서 사용되는 `Request & Response DTO`에 대한 `Schema 정보`도 조회가능  
> > ▶ 각 `DTO`의 `field` 우측 `빨간색 별표`는 `null`이거나 `공백`이면 안된다는 표시를 의미
> >
> > ![](/assets/images/velog/42b0f13d358855bd93cd212b088bf5ae1a1e0c3c9271fe1f629a1c046eafcd81.png)
>
> > **`OpenAPI JSON`**  
> > `http://localhost:8080/v3/api-docs`  
> > 。`OAS`의 `API 명세`에 대한 `정의`를 `JSON Format`으로 제공  
> > ▶ 해당 `페이지`로 검색하는 경우 `API`에 관한 `OpenAPI`에 관한 정보를 `JSON format`의 `API Document`로 확인 가능
> >
> > 。`클라이언트`가 해당 `API`의 `Resource`, `Action`,  `HTTP Message Structure`에 관한 정보를 손쉽게 확인가능
> >
> > ![](/assets/images/velog/a87a44bdf9096ad66a79a34d17465cf7e4f19113ed99a85dec3c14154f910cbd.png)
> >
> > 。**`openapi`** : `OAS`의 Version  
> > 。**`info`** : `API 문서`의 `metadata`  
> > 。**`servers`** : 테스트가 가능한 서버에 관한 정보  
> > 。**`paths`** : 각 `Controller`에서 Mapping한 `URL 엔드포인트`에 대한 정보  
> > 。**`components`** : `API`에서 사용하는 `DTO`의 `schema 정보`

> **`Swagger` 관련 `어노테이션`**
>
> 。`어노테이션` 적용 시 `Swagger UI`와 `/v3/api-docs`의 `json`에 반영

> **`@Tag(name = "지정할 컨트롤러클래스명")`**  
> 。`Swagger`에 의해 표시될 `Controller Class`의 `명칭`을 임의로 설정
>
> ```java
> @Tag(name="멤버컨트롤러", description="설명")
> @RestController
> public class MemberController {}
> ```
>
> ![](/assets/images/velog/20b9b138fc8beb0966cb53ae46d166a3df2a6a1a080f7e11e0fa5212ad26d36e.png)
>
> ▶ `컨트롤러 클래스` 별로 정의 시 다음처럼 도출됨.
>
> > **`@RequestBody(content = @Content(...))`**  
> > 。해당 `Controller`의 `API`에서 예제 `RequestBody`를 입력하는 `어노테이션`
>
> > **`@ApiResponse(responseCode = "HTTP상태코드" , description = "설명")`**  
> > 。해당 `Controller`의 `API`에서 발생할 수 있는 가능성이 존재하는 `HTTP Status Code` 및 `description`를 정의하는 `어노테이션`  
> > ▶ 이후 `Swagger`를 통한 `API 문서`에서 생성됨
> >
> > 。`API 문서`에는 `@ResponseStatus`뿐만아니라 해당 `어노테이션`의 `Http Status Code`도 추가됨
>
> > **`@ApiResponses(value = { @ApiResponse(..) , @ApiResponse(..), .. })`**  
> > 。선언된 `Controller`의 `API`에서 발생할 수 있는 여러 `@ApiResponse`들을 `그루핑`하는 `어노테이션`  
> > ▶ `Controller`는 `200`의 `http status code` 뿐만 아니라 `500` 등 해당 `API 컨트롤러`에서 발생할 수 있는 모든 `CASE`의 `Http Status Code`를 고려해야함
> >
> > 。`@ApiResponses` 또는 `@ApiResponse` 들을 `API`들에 공통적으로 적용하는 경우 `클래스 레벨` , 특정 `API`에만 선언 시 `메서드 레벨`에 선언하여 적용
>
> > **`활용 례`**
> >
> > ```java
> > @RequestBody(
> >             content = @Content(
> >                     examples = @ExampleObject(
> >                             value = """
> >                                     {
> >                                       "email": "newgamer@test.com",
> >                                       "password": "mypassword123",
> >                                       "nickname": "새싹게이머"
> >                                     }
> >                                     """
> >                     )
> >             )
> >     )
> >     @ApiResponse(
> >             responseCode = "200",
> >             description = "회원가입 성공",
> >             content = @Content(
> >                     mediaType = MediaType.APPLICATION_JSON_VALUE,
> >                     examples = @ExampleObject(
> >                             """
> >                                     {
> >                                               "success": true,
> >                                               "message": "가입되었습니다.",
> >                                               "data": {
> >                                                 "userId": 5,
> >                                                 "email": "newgamer@test.com",
> >                                                 "nickname": "새싹게이머",
> >                                                 "role": "USER",
> >                                                 "status": "ACTIVE",
> >                                                 "provider": "LOCAL",
> >                                                 "profileImageUrl": null,
> >                                                 "createdAt": "2026-05-21T10:30:00",
> >                                                 "lastLoginAt": null
> >                                               }
> >                                     }
> >                             """
> >                     )
> >             )
> >     )
> > ```
> >
> > ![](/assets/images/velog/a0a6cc8f7de3ae2737127171cb34183db1b00b25cb3a3c235f006f7b588e3f1e.png)
> >
> > ▶ 다음처럼 표현 가능
>
> > **`Swagger 어노테이션 추상화`**  
> > 。복수의 `Controller`에서 동일한 `Swagger 어노테이션`을 사용하는 경우 `추상클래스`로 `추상화`하여 동일하게 상속받도록 구현할 수 있다.  
> > ▶ `어노테이션`을 선언한 `클래스 상속` 시 해당 `어노테이션`을 `선언`한 것과 동일한 효과가 존재
> >
> > ```java
> > // Swagger에 표시할 각 API의 HTTP Status를 API 전체에 일괄적으로 적용하기위해  클래스 레벨 선언
> > @ApiResponses(value = {
> > 	@ApiResponse(responseCode="400", description = "유효성 검사 실패"),
> > 	@ApiResponse(responseCode = "500", description = "서버 에러")
> > })
> > public abstract class SwaggerSupporter {
> > }
> > ```

> **`@Hidden`**  
> 。`API 문서`내 포함하지 않을 `클래스`를 설정하는 용도로 사용하는 `어노테이션`  
> ▶ 주로 `@RestControllerAdvice` 등이 선언된 `클래스`에 함께 선언

> **`@Schema(name = "API문서에서 표현될 명칭")`**  
> 。해당 `DTO` 또는 `클래스`가 `API문서`내에서 표현될 `별칭`을 지정하는 `어노테이션`  
> ▶ 주로 `인터페이스` 또는 `중첩 클래스`로 구현된 `DTO`에 별칭을 부여시 주로 활용됨.
>
> 。주로 `클래스` 간 `명칭 중복`을 방지하는 용도로 사용  
> ▶ `명칭 중복`될 경우 `덮어쓰기`되므로.
>
> > **주로 `DTO`의 `Field`에 선언하여 각 `필드`에 대한 `Validation` 등의 정보를 넣을 수 있음**
> >
> > ```java
> > 		@NotBlank                       // Validation
> >         @Length(min = 10, max= 50)      // Validation
> >         @Schema(
> >                 description = "추가될 아이템의 이름",
> >                 example = "롱소드",
> >                 requiredMode = Schema.RequiredMode.REQUIRED,
> >                 minLength = 10,
> >                 maxLength = 50
> >         )
> >         String name,
> > ```
> >
> > ```java
> > 		@NotNull
> >         @Min(value = 1000L)
> >         @Schema(
> >                 requiredMode = Schema.RequiredMode.REQUIRED,
> >                 minimum = "1000"
> >         )
> >         Long price
> > ```
> >
> > ▶ `Validation 정보`를 전달
> >
> > ![](/assets/images/velog/f7f457c056800bf60619cdfb7bb948c9b364bae2094824bb48a9cb658304f114.png)
> >
> > ▶ 다음처럼 `DTO`에 `Validation`이 추가됨

> **`@Parameter(hidden=true)`**  
> 。`Controller`의 `매개변수`에 선언하여 `API 문서`에 해당 `매개변수`를 표시할건지의 여부를 설정

> **`@Operation`**  
> 。`메서드 레벨`에서 선언하여 `Swagger 문서`에서 `단위 Controller` 별 `API`의 기능을 정의하는 `어노테이션`
>
> 。`parameters` 지정 시 `DTO` 같은 경우는 자동으로 `Swagger`가 식별하여 이름과 설명을 작성하므로 `QueryString`이나 `PathVariable`에 대해서만 해당 `parameter`를 작성하는게 좋은거같다.
>
> ```java
> 	@Operation(
> 		summary = "비밀번호 변경", // API에 대한 요약
> 		description = "계정의 비밀번호 변경 관련 API", // API에 대한 상세설명
> 		parameters = {
> 			@Parameter(name = "accountId" , description = "계정 ID")
> 		}
> 	)
> 	ResponseEntity<ApiResult<Void>> updatePassword(
> 		UUID accountId,
> 		AccountRequest.UpdatePassword request
> 	);
> ```
>
> ![](/assets/images/velog/6b579c53296102241eef3e6bfa7cab2522dbefb1d63103de3cedad63df4e6be7.png)
>
> > **`인증헤더`가 필요하다고 명시가 필요한 경우**
> >
> > ```java
> > @Operation(
> >             summary = "내 계정 정보 조회",
> >             description = "현재 로그인한 유저의 계정 정보를 조회하는 API",
> >             security = {
> >                     @SecurityRequirement(name = "bearerAuth")
> >             }
> >     )
> > ```

> **`DTO`의 각 `필드값`에 대한 `설명`을 작성**
>
> ```java
> public record PostDescription(
>         @Schema(
>                 description = "게시물 제목을 입력",
>                 example = "게시물 제목1"
>         )
>         String title,
>         @Schema(
>                 description = "게시물 내용을 입력",
>                 example = "게시물 내용1"
>         )
>         String content,
>         @Schema(
>                 description = "게시물 작성자를 입력",
>                 example = "게시물 작성자1"
>         )
>         String authorName,
>         @Schema(
>                 description = "게시물 작성일을 입력",
>                 example = "2026-06-11"
>         )
>         LocalDateTime createdAt
> ) implements Serializable {
> }
> ```

> **`@Content`를 통해 `Request Body`와 `Response Body`의 `예시`를 지정하는 경우**
>
> > **`요청` 정의**
> >
> > ```java
> > @RequestBody(
> >             content = {
> >                     @Content(
> >                             mediaType = "application/json",
> >                             schema = @Schema(
> >                                     implementation = ProductsRequestDTO.class
> >                             )
> >                     )
> >             }
> >     )
> > ```

> > **`응답` 정의**
> >
> > ```java
> > @ApiResponse(
> >             responseCode = "201",
> >             description = "저장된 상품에 대한 내역",
> >             content = {
> >                     @Content(
> >                             mediaType = "application/json",
> >                             schema = @Schema(
> >                                     implementation = ProductsResponseDTO.class
> >                             )
> >                     )
> >             }
> >     )
> > ```
> >
> > ▶ `Products.class`의 형식대로 `DTO` 설정
> >
> > ![](/assets/images/velog/36edec35cb687cb288c71ae5b245322dbf2a6b83ba290e04c5fb57c7b3dc223f.png)