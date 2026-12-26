---
title: 'TestingAuthenticationToken : @EnableMethodSecurity가 설정된 상황에서 메서드 보안 활성화 시
  테스트코드 작성'
date: 2025-12-24 22:07:37 +0900
categories:
- Application Test
tags: []
permalink: /posts/testingauthenticationtoken-enablemethodsecurity-98c1cf65c650/
math: true
render_with_liquid: false
velog_id: 8bdd5db1-7ee1-4630-931c-626478eaa0ab
last_modified_at: 2026-12-11 16:26:43 +0900
---

> [@EnableMethodSecurity](/posts/spring-security-enablemethodsecurity-preauthorize-postauthorize-secure-54849dfcaf03/)
>
> 。`@EnableMethodSecurity(prePostEnabled = true)`가 활성화되어 `@PreAuthorize`가 선언된 `메서드`에 대해 `테스트 코드` 작성 후 실행 시 `SecurityContextHolder`에 ``@PreAuthorize``의 검증조건에 부합하는 `Authentication 객체`를 등록해야한다.
>
> 。**`TestingAuthenticationToken`**을 활용하여 `Auhtentication 인터페이스 구현체`를 구현하여 `SecurityContextHolder`에 임시등록하는 기법을 사용.  
> ▶ `JWT 토큰` 전달 시 `AbstractAuthenticationToken`을 통해 `JWT 토큰`의 `principal`과 `authorities` 정보를 포함한 `Auhtentication 인터페이스 구현체`를 `SecurityContextHolder`에 등록하는 방법과 유사  
> [AbstractAuthenticationToken](/posts/spring-security-jwt-a41682471a7c/)
>
> > **`TestingAuthenticationToken( principals, credentials, authorities )`**  
> > 。**`AbstractAuthenticationToken 추상클래스`을 상속**하여 구축한 `테스트` 전용의 `Authentication 인터페이스 구현체`  
> > ▶ 간단하게 `SecurityContext`에 `인증 정보`를 주입가능
> >
> > 。인자에 보통 `principals`는 `UserDetails 구현체`를 포함
>
> > **`테스트`를 적용할 `메서드`**
> >
> > ```java
> > 	@Override
> > 	@PreAuthorize("hasRole('SUPERADMIN') and #adminId == authentication.principal.id")
> > 	public void createAdmin(AccountRequest.Create request, UUID adminId) {
> > 		accountRepository.save(
> > 			Account.createAdmin(
> > 				request.name(),
> > 				request.email(),
> > 				passwordEncoder.encode(request.password()),
> > 				request.gender(),
> > 				request.addressGu(),
> > 				request.addressDong(),
> > 				request.avgspeed(),
> > 				request.weight()
> > 			)
> > 		);
> > 	}
> > ```
> >
> > 。`@PreAuthorize("hasRole('SUPERADMIN') and #adminId == authentication.principal.id")`  
> > ▶ 수행할 `스레드`의 `SecurityContext`에 등록된 현재 `Authentication`는 `ROLE_SUPERADMIN`이면서 `매개변수`로 전달된 `adminId`는 현재 `Authentication`의 `principal.id`와 동일해야함.
>
> > **`테스트 코드`** [DefaultCurrentUser - UserDetails](/posts/spring-security---userdetails-098506b92543/)
> >
> > ```java
> > 	@Test
> > 	void 어드민계정생성_성공__슈퍼어드민(){
> > 		// begin
> > 		TestingAuthenticationToken testAuth = new TestingAuthenticationToken(
> > 			new DefaultCurrentUser(
> > 				account.getId(),
> > 				account.getEmail(),
> > 				account.getRole()
> > 			),
> > 			null
> > 			,
> > 			"ROLE_SUPERADMIN"
> > 		);
> > 		SecurityContextHolder.getContext().setAuthentication(testAuth);
> > 		// when
> > 		accountService.createAdmin(accountDto, account.getId());
> > 		// then
> > 		Account foundedAccount = accountRepository.findByName("이정수").orElse(null);
> > 		Assertions.assertNotNull(foundedAccount);
> > 		Assertions.assertEquals(AccountRole.ADMIN, foundedAccount.getRole());
> > 		Assertions.assertTrue(passwordEncoder.matches("wjdu7471231", foundedAccount.getPassword()));
> > 	}
> > ```
> >
> > 。`Authentication 인터페이스 구현체`인 `TestingAuthenticationToken 객체`를 생성 및 `SecurityContextHolder`에 등록
> >
> > 。현재 `SecuritContext`에 등록된 `Authentication 객체`의 `ID`를 `매개변수`로 전달