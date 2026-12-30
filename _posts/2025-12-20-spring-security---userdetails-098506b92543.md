---
title: Spring Security - JWT 사용 시 커스텀 UserDetails DTO 정의
date: 2025-12-20 13:48:59 +0900
categories:
- Spring Security
tags: []
permalink: /posts/spring-security---userdetails-098506b92543/
math: true
render_with_liquid: false
velog_id: cbd9ec63-cbc5-4a53-bfd3-67bd1d7ffeb4
last_modified_at: 2026-11-10 16:29:20 +0900
fa50_velog: true
fa50_links: {"Spring-Security-User-UserDetails-UserDetailsService": "/posts/spring-security-user-userdetails-userdetailsservice-421b33b72dbe/"}
---



> **`커스텀`한 `UserDetails 구현체`를 생성**
。기존 `UserDetails`에 `개별 사용자의 이름, PW, 권한` 등의 세부정보를 추가로 정의하여 현재 `로그인`한 `유저`의 정보를 추가로 포함하는  `UserDetails 구현체`를 정의
[UserDetailsService / UserDetails](https://velog.io/@wjdtn747/Spring-Security-User-UserDetails-UserDetailsService)
<SPAN>
。해당 `UserDetails 구현체`는 `원본 유저 테이블`에 저장된 `데이터`를 추출하여 `Spring Security`에 의해 `인증`이 수행되는 `DTO 역할`을 수행한다. 
<span>
 **。`Controller`의 `@AuthenticationPrincipal`을 통해 해당 `UserDetail 구현체`에 현재 로그인중인 `Authentication 객체`의 `principal`을 주입하여 `@PathVariable` 등을 사용하지 않아도 현재 로그인한 사용자의 `principal` 정보를 가져올 수 있음 **
  
  


>- **`UserDetails 구현체`의 `템플릿` 역할의 `인터페이스` 정의**
 。해당 `UserDetails 구현체`가 수행할 동작을 정의
▶ `인증`이 끝난 후 `어플리케이션`에서 활용할 `사용자 정보`를 포함해야하므로, `Password`는 제외
>```java
public interface CurrentUser {
	UUID getId();
  	String getEmail();
	UserRole getRole();
}
>```
>- **`UserDetails 구현체 클래스` 정의**
。해당 ``UserDetail 구현체``는 `Controller`에서 `@AuthenticationPrincipal`에 의해 주입되서 활용됨 
<span>
。`UserDetails 인터페이스` 구현 시 `getUsername()`, `getPassword()`만 구현
>```java
@Getter
@Accessors(chain = true)
public class CurrentUser implements UserDetails {
    @Setter
    private Long id;
    private String email;
    private String name;
    private String nickName;
    @Setter
    private Role role;
    private Map<String, Object> attributes;
    @Override
    public Collection<? extends GrantedAuthority> getAuthorities() {
        return List.of(
                new SimpleGrantedAuthority("ROLE_" + this.role.name())
        );
    }
    @Builder
    private CurrentUser(
            String email,
            String nickName
    ){
        this.email = email;
        this.nickName = nickName;
        this.name = nickName;
    }
    public static CurrentUser from(Users user){
        if(user == null) throw new CustomException(ErrorCode.USER_NOT_FOUND, "계정이 없어 UserDetails의 생성이 불가능합니다.");
        return CurrentUser.builder()
                .nickName(user.getNickname())
                .email(user.getEmail())
                .build()
                .setId(user.getUserId())
                .setRole(user.getRole());
    }
}
>```
。`new SimpleGrantedAuthority("ROLE_" + role.name())`를 통해 `로그인`한 `사용자`의 `역할`을 정의하여 `권한` 설정하도록 설정하기.
▶ 이후 `서비스 레이어 방어로직` 또는 `auth.requestMatchers(SecurityPath.ADMIN).hasRole("ADMIN");` 등을 통한 `권한 검증` 시 활용

> **이후 `JWT 필터`를 통해 `JWT 토큰`으로 인증 후 `@AuthenticationPrincipal`를 통해 `인증`돤 `Authentication 구현체`는 `DefaultCurrentUser`가 아닌, `CurrentUser`로 주입**
。해당 `JWT 토큰`은 `인증`이 끝난 경우 `CurrentUser` 정보를 저장하여 `SecurityContextHolder` 내 보관됨 
>```java
@RestController
@RequestMapping("/api/profiles")
public class ProfileController {
    @GetMapping("/me")
    public ResponseEntity<?> getMyProfile(@AuthenticationPrincipal CurrentUser currentUser) {
  //
        UUID userId = currentUser.getId();
        String email = currentUser.getEmail();
        //
        return ResponseEntity.ok("유저 ID: " + userId + ", 이메일: " + email);
    }
}
>```
  