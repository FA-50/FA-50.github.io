---
title: Spring Security - SecurityContextHolder / SecurityContext / Authentication
  / GrantedAuthority
date: 2025-11-18 20:57:38 +0900
categories:
- Spring Security
tags: []
permalink: /posts/spring-security-securitycontextholder-securitycontext-authentication-d1c2b6c88026/
math: true
render_with_liquid: false
velog_id: cb64d65a-172c-4740-b752-19591b4c9329
last_modified_at: 2026-12-20 11:54:16 +0900
image:
  path: /assets/images/velog/f8be9ca32cdf5644f89c84bf5ab66c88fc815b7baf203f33886504b4adaeaad8.png
fa50_velog: true
fa50_links: {"Spring-Security-IDPW-또는-JWT로-로그인-시-인증정보가-Security-Context-Holder에-저장되는-과정": "/posts/spring-security-idpw---jwt--------security-context-holder-61183d67a328/"}
---
> **`SecurityContextHolder` / `SecurityContext` / `Authentication` 관계**
>```
SecurityContextHolder
   └── SecurityContext (보안 컨텍스트)
         └── Authentication (인증 정보)
               ├── Principal (사용자 정보)
               ├── Credentials (비밀번호, JWT 등)
               └── Authorities (권한 정보)
>```
 。`Authentication` $\in$ ``SecurityContext`` $\in$ `SecurityContextHolder`

> **`SecurityContextHolder`** : 
。현재 실행중인 `thread`의 `SecurityContext`를 저장 및 관리하는 `저장소 객체`
  ▶ `ThreadLocal`을 기반으로 동작하여 `Thread`별 `SecurityContext객체`를 독립적으로 관리
          <span>
    。[`스레드` 별 `인증`](https://velog.io/@wjdtn747/Spring-Security-IDPW-%EB%98%90%EB%8A%94-JWT%EB%A1%9C-%EB%A1%9C%EA%B7%B8%EC%9D%B8-%EC%8B%9C-%EC%9D%B8%EC%A6%9D%EC%A0%95%EB%B3%B4%EA%B0%80-Security-Context-Holder%EC%97%90-%EC%A0%80%EC%9E%A5%EB%90%98%EB%8A%94-%EA%B3%BC%EC%A0%95)이 완료된 개별 사용자의 `인증정보`가 포함된 `Authentication 구현체`가 저장된 ``사용자 별 고유한 SecurityContext객체``를 저장.
            ▶ `어플리케이션` 어디에서든지 현재 로그인한 `사용자 인증정보`가 포함된 `Authentication 구현체`를 가져올 수 있음.
<BR>
>- **`SecurityContextHolder`가 `Spring Bean`이 아닌 `ThreadLocal` 기반인 이유?**
。`SecurityContextHolder`를 만약에 `Spring Bean`으로 등록하는 경우, `전체 사용자`가 해당 `SecurityContextHolder`를 `싱글톤`으로서 서로 공유하는 문제점이 존재
  ▶ 다른 `사용자`가 `SecurityContext`의 `Authentication`의 보안이 필요한 `필드`에 접근 가능.
  <span>
。따라서, `ThreadLocal`을 통해 각 `사용자`의 `스레드`마다 독립적인 `Security Context`를 제공
 ▶ `Tomcat`의 경우 `사용자 요청` 당 `스레드` 하나를 할당하므로 각 `사용자`는 고유한 `Security Context`를 가질 수 있다.
  <br>
>- **`ThreadLocal`** `java.lang.ThreadLocal`
  。`스레드` 마다 독립적인 `값`을 저장할 수 있게하는 `Java Class`
  ▶ `VIEW`의 `Model 객체` 같은 느낌
  <span>
。 `ThreadLocal`을 통해 `Thread Safe`를 제공
▶ 동일한 `SecurityContextHolder` 내 에서도 `스레드 별`로 서로 다른 `Security Cotext`를 가질 수 있음.
<span> 
  。해당 `ThreadLocal`가 가진 `SecurityContext` 내 `Authentication 객체`를 유일하게 관리하도록 설정하여 `동시참조`를 차단 











  
> **`SecurityContext`** :
 。현재 `로그인`한 `사용자`의 `인증정보` ( `Authentication` )를 포함하는 `Container` 역할의 객체
            ▶ `AuthenticationProvider`에 의해 인증이 완료된 `Authentication 구현체`를 저장
            <span>
  。`SecurityContextHolder`에서 `스레드 별`로 저장 및 관리가 수행되며 ``SecurityContextHolder``를 통해 접근 가능.
![](../images/f8be9ca32cdf5644f89c84bf5ab66c88fc815b7baf203f33886504b4adaeaad8.png)
 。`SecurityContext` 내부에 현재 `스레드`로 `로그인` 중인 `Authentication 객체`의 `principal`을 `Controller`의 `@AuthenticationPrincipal`을 통해 `UserDetails 구현체`에 `의존성 주입`하여 현재 `로그인 사용자`의 `principal` 정보를 전달이 가능
<br>
>- ** `WAS`를 통한 별도의 `스레드`로 접속한 각 `사용자`는 `인증`이 완료되어 완전히 생성된 `Authentication 구현체`를 `SecurityContextHolder` 내 `스레드` 별로 구분된 `Security Context`에 저장 **
。인증이 완료된 `Authentication 구현체`는 `스레드` 별로 할당된 `SecurityContext`에 저장되므로, 다른 `스레드`에서 해당 `Authentication 구현체`를 조회할 수 없다.

              
> **`Authentication`** : 
     `org.springframework.security.core.Authentication`
    。`Spring Security`에서 사용자의 `Authentication` 정보를 `추상화`하는 `인터페이스`
   ▶ `사용자정보` ( `principal` ) , `권한정보` ( `authorities` ) , `토큰` ( `credentials` ) 등을 포함.
                <span>
。`Authentication`의 `authorities`는 여러개의 `권한` ( `Collection<GrantedAuthority>` )를 가질 수 있다.
 ▶ 하나의 `User`는 여러 `역할`을 가질 수 있음.
<br>
>- **`인증`을 수행 시 `로그인 정보`를  `credentials`에 포함 후 생성하여 활용되고, `인증`이 끝난 후 완전한 `Authentication 구현체`로서 `SecurityContextHoder` 내 `스레드별 SecurityContext`에 저장**
。 `로그인` 수행 시 `credentials`를 포함한 `Authentication 구현체`를 생성 후 [인증](https://velog.io/@wjdtn747/Spring-Security-IDPW-%EB%98%90%EB%8A%94-JWT%EB%A1%9C-%EB%A1%9C%EA%B7%B8%EC%9D%B8-%EC%8B%9C-%EC%9D%B8%EC%A6%9D%EC%A0%95%EB%B3%B4%EA%B0%80-Security-Context-Holder%EC%97%90-%EC%A0%80%EC%9E%A5%EB%90%98%EB%8A%94-%EA%B3%BC%EC%A0%95)이 완료된 경우 `DB`에서 해당 `사용자 정보`를 포함하는 `UserDetails 구현체`를 생성하여 `principal`과 `authorities`를 포함한 완전한 `Authentication 구현체`를 생성 후 `SecurityContextHolder`의 `현재 스레드`의 `SecurityContext`로 등록
<br>
>- **`Authentication 구현체`는 `Spring Bean`이 아닌, `ThreadLocal 환경`에서 관리**
。`Security Context Holder`가 `ThreadLocal 기반`인 이유
<span>
。`Authentication`을 `Spring Context` 내 저장 시 `싱글톤`으로 관리되는 경우 해당 `Authentication`으로 다른 사람이 `의존성 주입`받아서 해당 `Authentication` 정보를 확인하는 `단점`이 존재하므로.
▶ `ThreadLocal`은 각각의 `사용자`의 `스레드`마다 `SecurityContext`를 통해 서로 격리되어 다른 `스레드`에서 `Authentication 구현체`를 조회할 수 없다.
             <br>
>- **`Authentication 구현체` 구조**
  ex)  `클라이언트`에서 전송된 `HTTP Request`의 `HTTP Basic Authentication` `인증정보`가 포함된 경우의 `서버`에서 생성된 `Authentication 구현체`의 구조
  ![](../images/c7810abf9f78b76969035d3d640bdb56cc9bbd7b71a9f031f97edbe3b58691f9.png)
**`principal`** : 
。인증된 `사용자`의 `세부정보`를 의미.
▶ 보통 `UserDetails 객체`의 내용을 포함
<span>
。`CurrentUser principal = (CurrentUser) authentication.getPrincipal();`
▶ 다음처럼 가져온 후 `UserDetails 객체`로 `캐스팅`해서 활용
             <span>
**`credentials`**
             。사용자가 `인증` 시 입력한 `인증정보`를 포함 ( ex. `username`, `password` , `JWT Token` )
               <span>
  。초기 `HTTP Request`의 `Authorization Header`에 포함된 `인증정보`를 `credentials`에 포함한 `Authentication 객체` 생성 및 `AuthenticationManager`에 의한 `검증` 수행
    ▶ `검증`이 끝난 후 `Authentication 객체`는 `principal`과 `authorities`는 포함하고 `credentials`는  보안을 위해 `null`로 설정 
             <span>
**`authorities`**
             。`principal`에 정의된 사용자가 보유한 `역할, 권한` 목록을 지시.
               <span>
。`Collection<GrantedAuthority> 객체`를 포함하여 여러 `역할`을 가질 수 있다.
▶ 주로 `"ROLE_USER" , "ROLE_ADMIN"` 등의 `권한정보`를 포함.



> **`GrantedAuthority`**
。`Spring Security`에서 `사용자 권한 정보`( `Role` / `Authority` )를 표현하는 `인터페이스`
▶ 현재 `인증`된 `사용자`의 `권한`을 포함하는 `컨테이너 객체` 역할을 수행
<SPAN>
。`Role`을 설정 시 예전에는 `prefix` : `ROLE_`을 `사용자`가 정의해야했지만, 현재는 `Spring` 내부에서 자동으로 적용
▶ 사용자가 `MEMBER`를 `권한명`으로 설정 시 `ROLE_MEMBER`로 자동으로 반영
  ex) `ROLE_ADMIN`, `ROLE_MEMBER`
>```java
public interface GrantedAuthority extends Serializable {
    String getAuthority();
}
>```
。`GrantedAuthority`는 단순히 `문자열 권한` ( `"ROLE_USER"`, `"ROLE_ADMIN"` )을 `감싸는` 역할의 `객체`
>```java
UserDetails userDetails =
    User.builder()
        .username("user")
        .password("1234")
        .roles("USER")
        .build();
>```
。해당 `UserDetails 구현체` 내 `"ROLE_USER"`로서 `GrantedAuthority 구현체`로 저장
▶ 주로 `UserDetails 구현체`, `Authentication 구현체` 내부에 `Collection<GrantedAuthority>`로서 저장되어 `권한 인가` 시 활용
<br>
>- **`SimpleGrantedAuthority`**
。`Spring Security`에서 기본적으로 사용하는 `GrantedAuthority 구현체`
▶ `getAuthority()`를 `메서드 오버라이딩` 및 `사용자 권한`(`Role / Authority`)을 단순한 `문자열` 형태로 저장하는 `객체`
>```java
@Override
	public Collection<? extends GrantedAuthority> getAuthorities() {
		return List.of(new SimpleGrantedAuthority("ROLE_" + role.name()));
	}
>```
。 보통 `UserDetails`에서 `getAuthorities()`를 통해 반환됨
▶ `{ ROLE_USER }` 