---
title: Spring Security - JWT를 검증하는 필터 구현 , @AuthenticationPrincipal
date: 2025-11-23 12:53:58 +0900
categories:
- Spring Security
tags: []
permalink: /posts/spring-security-jwt-a41682471a7c/
math: true
render_with_liquid: false
velog_id: 22d1cec7-736e-4a4f-8f44-601b276f714a
last_modified_at: 2026-12-18 16:54:18 +0900
image:
  path: /assets/images/velog/e801b5fccd4725cdfe5ef907efc3bbeb0d69cfe2f3d61e301eff935fc24eb651.png
fa50_velog: true
fa50_links: {"Spring-Security-Filter": "/posts/spring-security-filter-81356c605710/", "Spring-Security-JWT-발급": "/posts/spring-security-jwt-241f871ae33e/", "Spring-Security-SecurityContextHolder-SecurityContext-Authentication": "/posts/spring-security-securitycontextholder-securitycontext-authentication-d1c2b6c88026/", "Spring-Security-Web-Security-Configuration-설정": "/posts/spring-security-web-security-configuration-fed08d0413d6/", "Spring-Security-사용자정의-UserDetails-구현체-정의": "/posts/spring-security---userdetails-098506b92543/"}
---

> 




> **`AbstractAuthenticationToken`를 상속한 `토큰 클래스`를 정의**
[UserDetails 구현체 정의](https://velog.io/@wjdtn747/Spring-Security-%EC%82%AC%EC%9A%A9%EC%9E%90%EC%A0%95%EC%9D%98-UserDetails-%EA%B5%AC%ED%98%84%EC%B2%B4-%EC%A0%95%EC%9D%98)
。해당 `토큰 클래스`는 `UserDetails 구현체`를 `생성자`에 전달하여 `토큰 클래스 객체`를 생성하도록 설정
▶ 아래에서 구현할 `JWT Filter`에서 `JWT 검증`이 끝난 후 `인증`된 `UserDetails 구현체`를 기반으로 `토큰 클래스 객체`를 생성 후 `SecurityContextHolder` 내 `개별 스레드`로 구분된 `SecurityContext`에 등록됨.
<span>
。 `로그인`한 사용자의 `UserDetails 구현체`를 저장하여 `Security Context Holder`에 등록하는 `Authentication 구현체`
>```java
public class AuthenticationToken extends AbstractAuthenticationToken {
	private final CurrentUser currentUser;
	public AuthenticationToken(
		CurrentUser currentUser,
		Collection<? extends GrantedAuthority> authorities
	) {
		super(authorities);
		super.setAuthenticated(true);
		this.currentUser = currentUser;
	}
	@Override
	public Object getCredentials() {
		return currentUser.getId();
	}
	@Override
	public Object getPrincipal() {
		return currentUser;
	}
}
>```
。 반드시 `super.setAuthenticated(true);`를 설정해야한다.
▶ `AbstractAuthenticationToken.Authenticate`의 기본값이 false이므로 
>```java
// AbstractAuthenticationToken 에서 상속
@Override
public Object getPrincipal() {
		return currentUser;
	}
>```
。 해당 `메서드`를 통해 `토큰`의 `Principal` 역할의 `UserDetails 구현체`를 반환하도록 설정하여 `컨트롤러`에서 ``@AuthenticationPrincipal``를 통해 주입
>>**`AbstractAuthenticationToken`** : 
。`Authentication 인터페이스`를 구현하기위한 `추상클래스`
▶ 해당 `추상클래스`를 상속한 `구현체`를 정의 후 전달된 `JWT 토큰`의 구성요소인 `principal`( = `UserDetails 구현체` ), `authorities` 정보를 포함한  `AuthenticationToken 구현체`를 `SecurityContextHolder` 내 `개별 스레드`로 구분된 `SecurityContext`에 등록하여 `인가` 설정




> **`JWT Token`은 `Request Authorization Header`에 `Bearer {token}` 형식으로 저장**
>- **`JWT` 검증순서**
1. `Http Request`에서 `authorization header` 가져오기
2. `Bearer 키워드` 제거 후 `토큰`만 가져오기
3. `token`의 `유효` 여부 검사
4. `유효`하면 `id값` 꺼내서 `SecurityContextHolder`에 `인가된 객체`로 저장



> ** `클라이언트`가 전송한 `JWT`가 해당 `서버` `발급된 토큰`인지에 대한 `검증`을 수행하는 `필터 구현체` 정의**
。**`OncePerRequestFilter`를 `상속`**하여 `요청`이 `어플리케이션` 내에서 여러번 `forward`하더라도 해당 `필터 구현체`는 단 한번만 동작하도록 설정
▶ `OncePerRequestFilter`는 `GenericFilterBean 구현체`이므로 `상속` 시 **동일하게 `Filter 구현체`가 됨**
▶ 일반 `Filter 인터페이스`를 `구현`한 경우 `요청`이 `forward` 할때마다 해당 `필터 구현체`도 각각 `검증`을 수행하게됨.
[Spring Security - Filter](https://velog.io/@wjdtn747/Spring-Security-Filter)
>```java
// OncePerRequestFilter를 상속하여 어플리케이션 내 한번만 검증을 수행
@Component
@RequiredArgsConstructor
public class JwtFilter extends OncePerRequestFilter {
	// JWT 토큰 접두사
	private final String TOKEN_PREFIX = "Bearer ";
	private final JwtService jwtService;
	@Override
	protected void doFilterInternal(
HttpServletRequest request, 
HttpServletResponse response,
FilterChain filterChain
) throws ServletException, IOException {
		// Request의 Authorization Header 가져오기
		String authorizationHeader = request.getHeader(HttpHeaders.AUTHORIZATION);
		// Request에 Authorization Header가 미설정된 경우 JWT 검증을 수행하지않고 다음 필터로 전달
		if (authorizationHeader == null) {
			filterChain.doFilter(request, response);
			return; // 종료
		}
		// JWT 토큰 가져오기 ( Bearer 접두사 제거 )
		String token = authorizationHeader.substring(TOKEN_PREFIX.length());
		// JwtDecoder객체.decode(토큰)를 통해 JWT 검증 수행
		// 해당 서버의 Public Key로 발급한 JWT토큰이 아닌 경우 다음 필터로 전달
		if(!jwtService.validate(token)){
			filterChain.doFilter(request, response);
			return; // 종료
		}
		// 검증이 완료된 경우 해당 JWT ID를 가져온 후 
 		// 해당 JWT ID를 기반으로 UserDetails 구현체를 생성 및
		// 위에서 AbstractAuthenticationToken를 상속하여 정의한 
 		// AuthenticationToken 객체의 생성자에 전달하여 생성
		Long jwtTokenId = jwtService.parseId(authToken);
		DefaultCurrentUser currentUser = jwtService.getUserDetailFromToken(authToken);
		AuthenticationToken token = new AuthenticationToken(
			currentUser,
			currentUser.getAuthorities()
		);
		// 해당 AuthenticationToken 객체는 Authentication 인터페이스의 구현체이므로
 		// SecurityContextHolder에 등록
		SecurityContextHolder.getContext().setAuthentication(authToken);
		// 모든 작업이 끝난 후 다음 필터로 전달
		filterChain.doFilter(request, response);
	}
}
>```
。`HttpServletRequest객체.getHeader("Authorization")`을 통해 `HttpRequest`의 `Authorization Header` 가져오기
  ▶ 이때 해당 `"Authorization"`는 이미 `Enum`으로 구현됨. ( `HttpHeaders.AUTHORIZATION` ) 
  <span>
。`Request`에 `Authorization Header`가 미설정된 경우 `JWT 검증`을 수행하지않고 다음 `필터`로 전달 
<SPAN>
 。`JWT 검증`의 경우 `JwtDecoder객체.decode(토큰)`를 통해 수행
   ▶ 해당 `서버`의 `Public Key`로 발급한 `JWT토큰`이 아닌 경우 다음 `필터`로 전달
    [JWT 발급 / 검증](https://velog.io/@wjdtn747/Spring-Security-JWT-%EB%B0%9C%EA%B8%89)
  <span>
。`검증`이 모두 완료된 경우 `JWT Token ID`를 기준으로 [JwtService](https://velog.io/@wjdtn747/Spring-Security-JWT-%EB%B0%9C%EA%B8%89) 클래스 내 구현된 `메서드`를 통해 `UserDetails`를 생성 후 이를 기반으로  위에서 정의한 `인증`된 `AuthenticationToken 클래스 객체` 생성 후 `SecurityContextHolder`에 등록
▶ `AuthenticationToken 클래스`는  `AbstractAuthenticationToken 클래스`를 상속하여 정의한 `Authentication 인터페이스 구현체`이므로 `SecurityContextHolder`에 등록 가능 
▶ `JwtFilter` 에서 `SecurityContextHolder` 에 `setAuthentication` 할 때 `Authentication.getPrincipal()` 으로 세팅한 `DefaultCurrentUser` 가 `@AuthenticationPrincipal UserDetails객체`로 `주입` [SecurityContextHolder/SecurityContext/Authentication](https://velog.io/@wjdtn747/Spring-Security-SecurityContextHolder-SecurityContext-Authentication)
<br>
>- **이후 정의된 해당 `커스텀 JWT 필터 구현체`를 `@Configuration 클래스`의 `Security Filter Chain`에 추가**
<span>
。 `Spring Filter`로서 사용 시 `Web Security Configuration`의 `SecurityFilterChain`의 `HttpSecurity.addFilterBefore(필터구현체)`를 통해 해당 `커스텀 필터 구현체`를 포함
▶ 이후 `SecurityFilterChain`는 `Servlet Filter Chain` 사이로 `Delegating Filter Proxy`를 통해 `의존성 주입`
[Spring Security Filter Chain](https://velog.io/@wjdtn747/Spring-Security-Web-Security-Configuration-%EC%84%A4%EC%A0%95)
<span>
。`JWT 기반 로그인 검증`을 수행하는 경우 `Security Filter Chain`의 `UsernamePasswordAuthenticationFilter` 직전에 `JWT 토큰검사 필터`를 삽입
  <span>
▶ `로그인` 이후 `SecurityContextHolder`의 `Authentication 구현체`에 등록 시 `UsernamePasswordAuthenticationFilter`와 `DefaultLoginPageFeneratingFilter`는 `Skip`하도록 설정
<span>
 ▶ `Authentication 구현체`가 등록되지 않은 경우 `UsernamePasswordAuthenticationFilter`와 `DefaultLoginPageFeneratingFilter`가 동작하여 `로그인 페이지` 도출
>```java
httpSecurity.addFilterBefore(jwtAuthenticationFilter, UsernamePasswordAuthenticationFilter.class)
>```



> **`@AuthenticationPrincipal`**
。현재 `로그인`한 `사용자 정보`를 가져오기위한 용도로 사용되며 `로그인`되어 `SecurityContext`에 저장된 `인증`된 ``Authentication 객체``의 `principal`을 `UserDetails 구현체`에 `주입`하는 `어노테이션`
▶ `Controller`의 `매개변수`에 `UserDeatils 구현체`와 함께 선언하여 주입을 수행하도록 설정
<span>
。`JwtFilter` 에서 `SecurityContextHolder` 에 `setAuthentication` 할 때 `Authentication.getPrincipal()` 으로 세팅한 `DefaultCurrentUser` 가 `주입`
>```java
	@GetMapping("/duplicate-id")
	@ResponseStatus(HttpStatus.OK)
	public ApiResult<Boolean> isDuplicateId(
		@AuthenticationPrincipal DefaultCurrentUser defaultCurrentUser,
		@RequestParam(required = false) Long id
	){
		System.out.println(defaultCurrentUser.getId());
		System.out.println(defaultCurrentUser.getUsername());
		System.out.println(defaultCurrentUser.getAuthorities());
		///
}
>```
![](../images/e801b5fccd4725cdfe5ef907efc3bbeb0d69cfe2f3d61e301eff935fc24eb651.png)
▶ 현재 `SecurityContextHolder`에 등록된 `UserDetails` 정보를 기반으로 출력