---
title: Spring Security - AuthenticationManager , AuthenticationProvider
date: 2025-11-18 21:05:08 +0900
categories:
- Spring Security
tags: []
permalink: /posts/spring-security-authenticationmanager-authenticationprovider-fdf6cd0e38b9/
math: true
render_with_liquid: false
velog_id: b77bd5c4-cf88-403a-8130-f572d5f26e13
last_modified_at: 2026-11-09 01:05:30 +0900
fa50_velog: true
---


> **`AuthenticationManager`**
    。`Spring Security`에서 `HTTP Request`로 전달되는 `사용자 인증`( `Authentication` )의 `검증`을 담당하는 `인터페이스`
    <span>
  。`AuthenticationProvider`들을 등록 및 관리하는 역할을 수행
▶ `특정 인증방식` ( `password` , `JWT` 등 )에 대한 `검증기능`이 구현된 수많은 `AuthenticationProvider`를 `사전등록`
 ▶ 각 `사용자`가 다양한 `사용자인증정보`을 통한 `로그인`을 수행하더라도 해당 `인증`에 대한 `검증`을 제공하는  **`AuthenticationProvider`를 `자동으로 식별` 후 `인증`에 대한 `검증`을 수행**
    <span>
 。보통 `WebSecurityConfiguration`를 담당하는 `@Configuration Class` 내에서 `@Bean method`를 통해 `Spring Bean`으로 등록
 >```java
  // @Configuration Class
	@Bean
	public AuthenticationManager authenticationManagerBean(AuthenticationConfiguration authenticationConfiguration)
		throws Exception {
		return authenticationConfiguration.getAuthenticationManager();
	}
 >```
>-   **`AuthenticationManager객체.authenticate(Authentication객체)`**
>```java
public interface AuthenticationManager {
    Authentication authenticate(Authentication authentication) throws AuthenticationException;
}
>```
。**`HTTP Request`를 통해 ``credentials``만 포함된 미완성된 `Authentication 구현체`를 전달 시 `사용자`의 `Authentication`를 `검증`**
   ▶ `검증 성공` 시  `principal`, `authorities`가 추가된 완전한 `Authentication 구현체`를 반환
▶ `검증 실패` 시 `AuthenticationException` 발생.
<span>
。`Authentication 구현체`의 `credentials`에 저장된 `사용자인증` 종류 ( `jwt` , `password` 등 )에 대한 적절한 `검증`기능을 지닌 `AuthenticationProvider`를 적절하게 식별 후 `UserDetailsService`의 `UserDetails`와 전달된 `credentials`를 비교하여 `검증`
  
  
        
> **`AuthenticationProvider`**
       。`Spring Security`의 특정 `사용자인증` ( `jwt` , `password` 등 )에 대한 `검증`을 수행하는 `인터페이스`
       ▶ `AuthenticationManager`에 등록되어 활용
  <span>
 。`사용자`가 `특정 인증 방식` ( `JWT` )의 `로그인 요청`을 보낼 경우  `Authenticatiion Manager`에 의해 해당 인증 방식을 검증하는 `AuthenticationProvider`가 식별되어 `검증`을 수행
    <span>
。`UserDetailsService`를 통해 `인증`에 필요한 `사용자 정보`를 `DB`에서 가져와서 `UserDetails 구현체`를 생성 후 활용
        <br>
>- **`JWT` 기반의 `로그인 로직`을 통해 `Security Context Holder`에 저장되는 과정**
![](../images/1a74a3a5d6800efb07459c2d3a1b76433adff390cd67fc233f1824d39fc87b17.png)
    1. ** `Authentication 구현체`의  `Credential`의 `인증정보` ( = `JWT` ) 획득 및 `AuthenticationManager`에 의해 해당 `인증정보`에 적합한 `AuthenticationProvider` 식별**
  。식별된 `AutheticationProvider` : `JwtAutheticationProvider`
          <br>
  2. **`JwtAutheticationProvider`는 전달된 `JWT 토큰`의 `서명`을 검증**
<br>
  3. **해당 `JWT`의 `Claims`에 포함된 `username`를 토대로 `UserDetailsService`를 호출하여  ``DB``에서 `UserDetails 구현체`를 생성 후 사용자 정보를 포함한 `Authentication 구현체`를 생성 후 반환**
   。`검증`이 성공할 경우, `principal`, ``authorities`` 정보를 추가로 포함한 완전한 `Authentication 구현체`를 생성하여 반환
▶ 이후 `SecurityContextHolder`에 저장되어 `인증상태` 유지
          <br>
>- **`AuthenticationProvider` 종류**
    <span>
> **`JwtAutheticationProvider`** : 
  。`JWT` 기반 인증을 처리하는 `AuthenticationProvider`.