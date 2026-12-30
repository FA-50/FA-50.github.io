---
title: Spring Security - OAuth 로그인 시 JWT Filter를 활용한 JWT 검증 수행 ( OAuth-2 )
date: 2026-05-31 11:37:54 +0900
categories:
- Spring OAuth
tags: []
permalink: /posts/spring-security-oauth-----jwt-filter----jwt-----oauth-2-7106c592efff/
math: true
render_with_liquid: false
velog_id: 33a1f8d9-e364-46eb-b1e7-b5b41c969d39
last_modified_at: 2026-12-11 16:30:15 +0900
image:
  path: /assets/images/velog/9cf4e0dd111c5e906f8c87a29330eb07203814c1774acd509f5340de9d549666.png
fa50_velog: true
fa50_links: {"Spring-Security-Filter": "/posts/spring-security-filter-81356c605710/", "Spring-Security-JWT를-검증하는-필터-구현": "/posts/spring-security-jwt-a41682471a7c/", "Spring-Security-SecurityFilterChain": "/posts/spring-security-securityfilterchain-597b65ec641f/"}
---
>- **`커스텀 JWT 필터`는 [OncePerRequestFilter](https://velog.io/@wjdtn747/Spring-Security-Filter)를 `상속` 및 `doFilterInternal()`를 `구현`하면서 `필터체인` 내 구성할 수 있도록 적용**
<BR>
>- **`커스텀 JWT 필터 구현체`를 `@Configuration 클래스`의 `Security Filter Chain`에 추가**


  
  

>[이전 JWT 발급 작업](https://velog.io/@wjdtn747/Spring-Security-SimpleUrlAuthenticationSuccessHandler)
<BR>
>- **`로그인` 시 `JWT 검증`하는 `필터 구현체` 정의**
。[참고](https://velog.io/@wjdtn747/Spring-Security-JWT%EB%A5%BC-%EA%B2%80%EC%A6%9D%ED%95%98%EB%8A%94-%ED%95%84%ED%84%B0-%EA%B5%AC%ED%98%84)
>```java
@Component
@RequiredArgsConstructor
public class JwtAuthenticationFilter extends OncePerRequestFilter {
    private final TokenProvider tokenProvider;
    private final AuthService authService;
    @Override
    protected void doFilterInternal(
            HttpServletRequest request,
            HttpServletResponse response,
            FilterChain filterChain
    ) throws ServletException, IOException {
        // Authentication Header 내 토큰 추출
        String extractedToken = extractToken(request);
        // 토큰 유효성 검사
        if (Strings.isNotBlank(extractedToken)
        && tokenProvider.validate(extractedToken)){
            // 2-1. 토큰이 유효한 경우
            // 토큰에서 Claims 정보를 추출한 DTO를 정의
            TokenBody tokenBody = tokenProvider.parseJwt(extractedToken);
            // 토큰의 Claims 정보를 기반으로 DB에서 계정을 찾아서 OAuth2User 구현체 생성
            CurrentUser currentUser = authService.loadCurrentUserByEmail(tokenBody.email());
            // OAuth2User 구현체를 기반으로 Authentication 구현체인 AbstractAuthenticationToken 구현체를 생성
            // `인증`된 `토큰`은 `Credentials 정보`가 필요없으므로, `Null` 설정
            UsernamePasswordAuthenticationToken token = new UsernamePasswordAuthenticationToken(
                    currentUser,
                    null,
                    currentUser.getAuthorities()
            );
            // SecurityContextHolder에서 현재 스레드의 SecurityContext를 가져온 후
            // Authentication 구현체를 등록
            SecurityContextHolder.getContext().setAuthentication(token);
            // 이후 등록된 Authentication 구현체에 의해서
            // 필터체인 내 다음 필터 ( UsernamePasswordAuthenticationFilter )가 동작하지 않음.
        }
        // 2-2 토큰이 무효한 경우
        // 다음 필터 ( UsernamePasswordAuthenticationFilter )로 전송하여 로그인을 수행하도록 설정
        // 필터체인 내 다음 필터로 전송하는 메서드
        filterChain.doFilter(request, response);
    }
    public String extractToken(HttpServletRequest request){
        String bearerToken = request.getHeader(HttpHeaders.AUTHORIZATION);
        // 단락평가를 이용하여 Bearer 제거 및 가공
        if(
                Strings.isNotBlank(bearerToken)
                && bearerToken.startsWith("Bearer")
        )
            return bearerToken.substring(7);
        return null;
    }
}
>```
1. **`Http Request` 내 `Authorization Header`에서 `토큰` 추출**
。 `Bearer 키워드` 제거한 후 반환
<br>
2. **`토큰 유효성 검사` : `Request`의 `Authorization Header`에 `JWT Token`이 미포함된 경우 `다음 필터`로 전달하도록 설정**
<br>
2-1.  **`토큰이 유효한 경우` : `토큰`을 기반으로 `Security Context Holder`에 해당 `스레드`의 `Authentication 구현체`를 등록하여 `인증 유지`**
<span>
。`JWT 토큰`의 `Claims 정보`를 기반으로 `OAuth2User 구현체` ( = `UserDetails` )를 생성 및 이를 기반으로  `AbstractAuthenticationToken 구현체`를 생성 후 `Security Context Hoder`에 등록
▶ `AbstractAuthenticationToken`는 `Authentication 구현체`
<span>
。`AbstractAuthenticationToken` 생성 시 `인증`된 `Authentication 구현체`는 `Credentials 정보`가 더 이상 필요없으므로, `Null`로 설정 
<span>
。 `SecurityContextHolder`에서 `현재 스레드`의 `SecurityContext`를 가져온 후 `Authentication 구현체`를 등록
<span>
▶ 이후 `2-2`의 `filterChain.doFilter(request, response);`에 의해 [`Security Filter Chain`](https://velog.io/@wjdtn747/Spring-Security-SecurityFilterChain) 내 다음 `필터` ( [`UsernamePasswordAuthenticationFilter`](https://velog.io/@wjdtn747/Spring-Security-SecurityFilterChain) ) 이동 시 등록된 `Authentication 구현체`에 의해 다음 `필터`가 동작하지 않음.
<br>
2-2. **`토큰이 무효한 경우` : 단순히 다음 `필터`로 전달하여 `후속`에서 `로그인`을 수행하도록 설정**
<br>
>- **`필터 구현체`를 `Security Filter Chain` 내 등록**
。`JWT 기반 로그인 검증`을 수행하는 경우 `Security Filter Chain`의 `UsernamePasswordAuthenticationFilter` 직전에 `JWT 토큰검사 필터`를 삽입
  <span>
▶ `로그인` 이후 `SecurityContextHolder`의 `Authentication 구현체`에 등록 시 `UsernamePasswordAuthenticationFilter`와 `DefaultLoginPageFeneratingFilter`는 `Skip`하도록 설정
<span>
 ▶ `Authentication 구현체`가 등록되지 않은 경우 `UsernamePasswordAuthenticationFilter`와 `DefaultLoginPageFeneratingFilter`가 동작하여 `로그인 페이지` 도출
>```java
@Configuration
@RequiredArgsConstructor
public class SecurityConfig {
    private final JwtAuthenticationFilter jwtAuthenticationFilter;
    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity httpSecurity){
        return httpSecurity
                .addFilterBefore(jwtAuthenticationFilter, UsernamePasswordAuthenticationFilter.class)
  //
}
>```
![](../images/9cf4e0dd111c5e906f8c87a29330eb07203814c1774acd509f5340de9d549666.png)
▶ 이후 `JWT 토큰`을 `인증헤더`에 넣어서 전송하면서 로그인 시 다음처럼 `OAuth2User`에 포함된 `Email` 정보를 확인 가능






