---
title: Swagger - 인터페이스를 통해 Controller 코드와 Swagger 코드 분리
date: 2025-12-03 10:17:43 +0900
categories:
- Spring 외부 라이브러리
tags: []
permalink: /posts/swagger-----controller---swagger-1526c5245005/
math: true
render_with_liquid: false
velog_id: 4d3af15a-2ce4-4627-8198-f679276e76f8
last_modified_at: 2026-12-11 16:26:19 +0900
---

> **기존 문제**  
> 。`Controller`에 `Swagger`을 사용하여 `Swagger 어노테이션`을 선언 시 코드가 너무 복잡하게 보이는 단점이 존재.
>
> > **해결**  
> > 。`Controller` 당 `인터페이스`를 작성 후 해당 `인터페이스` 내 `Controller 구현메소드`를 작성 및 `Swagger 어노테이션`을 적용  
> > ▶ 이후 `Controller Class`에서 해당 `인터페이스`를 상속하는 형태로 `인터페이스 내 Swagger 어노테이션`을 `Controller 메서드`로 적용가능
>
> > **`컨트롤러 클래스` 당 선언할 `Swagger 어노테이션`을 적용한 `인터페이스`**  
> > 。각각의 `컨트롤러 메서드` 당 표현할 `Swagger 어노테이션`을 선언
> >
> > 。추가로 `공통 Swagger 설정용 인터페이스`도 `확장`
> >
> > ```java
> > @Tag(name = "Account", description = "계정 관련 API")
> > public interface AccountSwaggerSupporter extends SwaggerSupporter {
> > 	@Operation(
> > 		summary = "비밀번호 변경",
> > 		description = "계정의 비밀번호 변경 관련 API",
> > 		parameters = {
> > 			@Parameter(name = "accountId" , description = "계정 ID")
> > 		}
> > 	)
> > 	ResponseEntity<ApiResult<Void>> updatePassword(
> > 		UUID accountId,
> > 		AccountRequest.UpdatePassword request
> > 	);
> > 	@Operation(
> > 		summary = "계정 탈퇴",
> > 		description = "로그인한 계정 탈퇴 관련 API"
> > 	)
> > 	ResponseEntity<ApiResult<Void>> delete(
> > 		@Parameter(hidden = true) DefaultCurrentUser defaultCurrentUser
> > 	);
> > }
> > ```

> > **`컨트롤러 클래스`**  
> > 。`Swagger 인터페이스`와 `구현메서드`를 구현하는것으로 충분히 `Swagger 어노테이션`을 적용가능
> >
> > ```java
> > @RestController
> > @RequestMapping("/api/accounts")
> > @RequiredArgsConstructor
> > public class AccountController implements AccountSwaggerSupporter {
> > 	private final AccountService accountService;
> > 	@Override
> > 	@PatchMapping("/{accountId}/password")
> > 	public ResponseEntity<ApiResult<Void>> updatePassword(
> > 		@PathVariable UUID accountId,
> > 		@RequestBody @Valid AccountRequest.UpdatePassword request
> > 	) {
> > 		accountService.updatePassword(
> > 			accountId,
> > 			request.currentPassword(),
> > 			request.newPassword()
> > 		);
> > 		return empty();
> > 	}
> > 	@Override
> > 	@DeleteMapping("/retire")
> > 	public ResponseEntity<ApiResult<Void>> delete(
> > 		@AuthenticationPrincipal DefaultCurrentUser defaultCurrentUser
> > 	) {
> > 		UUID accountId = defaultCurrentUser.getId();
> > 		accountService.deleteAccount(accountId);
> > 		return empty();
> > 	}
> > }
> > ```
> >
> > ▶ **`컨트롤러 내 운영코드`와 `Swagger 코드`를 분리하여 가독성 증진**시킬 수 있다.