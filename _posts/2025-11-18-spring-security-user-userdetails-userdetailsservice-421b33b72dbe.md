---
title: Spring Security - User, UserDetails , UserDetailsService
date: 2025-11-18 21:15:30 +0900
categories:
- Spring Security
tags: []
permalink: /posts/spring-security-user-userdetails-userdetailsservice-421b33b72dbe/
math: true
render_with_liquid: false
velog_id: 85bb2888-7ce8-41c7-a117-0568d28b0038
last_modified_at: 2026-11-09 01:42:41 +0900
fa50_velog: true
fa50_links: {"Spring-Security-세션-기반-로그인-방식-구현": "/posts/spring-security-c788f85f0003/"}
---
![](../images/4e41b7ce924f0dd3540ab7c04bec29707ae64cafea9dd20bff0a042eba186494.png)


> **`UserDetailsService`** : 
 。`Spring Security`에서 `인증 / 인가 작업`을 수행 시 `인증정보`를 포함하는 `UserDetails`의 `조회`를 위해 `DB`에 저장된 `사용자정보`를 `UserDetails 객체`로서 조회하여 제공하는 `Core Interface`
          <SPAN>
         。 **`AutheticationProvider`에 의해 호출되어 `DB`에서 저장된 `사용자정보`를 조회 및 해당하는 사용자정보를 포함하는 `UserDetails 구현체`를 생성해서 전달하는 역할**을 수행.
        ▶ `AutheticationProvider`는 `Authentication 구현체`의 `Credentials`와 `UserDetails 구현체`의 `Password`를 비교하여 `사용자인증`의 `검증`을 수행.
            <br>
>- **`UserDetailsService.loadUserByUsername("username")`** : 
        。`DB`에서 해당 `자격증명`의 `ID`에 해당하는 `사용자 정보`를 조회 후 `UserDetails 객체`로 반환하는 `구현 메서드`
<span>
。[`세션 로그인`](https://velog.io/@wjdtn747/Spring-Security-%EC%84%B8%EC%85%98-%EA%B8%B0%EB%B0%98-%EB%A1%9C%EA%B7%B8%EC%9D%B8-%EB%B0%A9%EC%8B%9D-%EA%B5%AC%ED%98%84) 시 `@Service Class`에서 해당 `UserDetailsService 인터페이스`를 구현 후 해당 `구현 메서드`를 구현해야한다.
  ▶ `JWT 로그인` 시는 구현할 필요가 없음.
>```java
@Override
    public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
        Optional<Member> memberByUserName = memberRepository.findMemberByUserName(username);
        Member member = memberByUserName.orElseThrow(
                () -> new UsernameNotFoundException("해당 회원을 찾을 수 없음")
        );
        return new CustomUserDetails(
                member.getUserName(),
                member.getPassword(),
                member.getRole()
        );
    }
>```
。`검증` 수행 시 `AuthenticationProvider`에게 `DB`에서 가져온 `사용자 정보`를 포함한 `UserDetails DTO`를 생성 후 반환 
  ▶ `AutheticationProvider`는 해당 기능을 통해 `인증`에 필요한 `사용자 정보`를 포함하는 `UserDetails 구현체`를 전달 받아서 검증에 활용
   
            
> **`UserDetails`** :
  。`Spring Security`의 `인증 / 인가`에 필요한 `사용자` 별 세부 `인증 정보`를 저장하는 `DTO 역할`의 `Core Interface`.
  ▶ `인증 작업` 수행 시 `UserDetailsService`에 의해 `DB`에 저장된 `사용자`의 `이름, PW, 권한` 등의 `세부정보`를 포함한 `UserDetails 구현체` 생성 후 `AuthenticationProvider`에게 반환
<span>
。`UserDetails 구현체`는 `User 클래스`를 사용하거나, `커스텀 UserDetails 구현 클래스`를 정의해서 생성 가능
<br>
>- **`UserDetails 구현클래스`는 `DTO 역할`을 수행**
。`ex )` `~/dto 디렉토리` 내 저장
<span>
。어떤 `서비스`를 개발함에 따라 `로그인`한 `회원`이 가져야 하는 데이터는 다양하며, `커스텀 UserDetails 구현체`를 통해 `필요 정보`만 포함하도록 설정
  ex ) `배민`의 `로그인`한 `유저`는 `주소정보`가 있어야한다.
<span>
。`UserDetails 구현체`는 `원본 유저 테이블`에 저장된 `데이터`를 추출하여 **`Spring Security`에 의해 `인증`이 수행되는 `DTO 역할`**을 수행한다.
▶ `ID / PW / Authority` 외 더 필요한 정보를 추가 가능
<span> 
。`JWT`를 통한 `검증` 시에도 `UserDetails 구현체`는 `DTO`로서 사용됨
>```java
@RestController
@RequestMapping("/api/profiles")
public class ProfileController {
    @GetMapping("/me")
    public ResponseEntity<?> getMyProfile(
@AuthenticationPrincipal CurrentUser currentUser
) {
        UUID userId = currentUser.getId();
        String email = currentUser.getEmail();
        return ResponseEntity.ok("유저 ID: " + userId + ", 이메일: " + email);
    }
}
>```
▶ `인증` 이후 `인메모리 DB`에 저장되며 `Controller`에 `@AuthenticationPrincipal`을 통해 해당 정보로 주입됨
<br>
>- **`Lombok`의 `@Getter`를 통해 `추상메서드`를 축약한 `커스텀 UserDetails 구현체` 생성 가능** 
。`UserDetails 인터페이스`를 `구현` 및 `UserDetails 구현 클래스` 생성 시 `추상메서드` : `getUsername(), getPassword(), getAuthorities()`에 따른 `usename / password / role 필드`만 반드시 정의하고, 나머지 `필드 정보`는 `DTO`로서 선택적으로 추가해서 정의
>```java
@Getter
@RequiredArgsConstructor
public class CurrentUser implements UserDetails {
    private final String username;
    private final String password;
    private final String role;
    @Override
    public Collection<? extends GrantedAuthority> getAuthorities() {
        return List.of(
                new SimpleGrantedAuthority("ROLE_" + this.role.name())
        );
    }
}
>```  
 ▶ 나머지 `부정검사`를 수행하는 `구현메서드` : `isAccountNonExpired(), isAccountNonLocked(), isCredentialsNonExpired(), isEnabled()` 의 경우 선택적으로 `구현`         
>>- **[세션 로그인](https://velog.io/@wjdtn747/Spring-Security-%EC%84%B8%EC%85%98-%EA%B8%B0%EB%B0%98-%EB%A1%9C%EA%B7%B8%EC%9D%B8-%EB%B0%A9%EC%8B%9D-%EA%B5%AC%ED%98%84)에서의 `UserDetails 구현체`**
。`세션 로그인` 시 `UserDetailsService.loadUserByUsername("username")`에 의해 `DB`에서 가져온 `사용자 정보`를 포함한 `UserDetails DTO`를 생성 후 `AuthenticationProvider`에게 반환함으로써 `Spring Security`에 의해 식별
        
> **`User`** : 
        。`UserDetails`를 구현한 `구현체`
         ▶ `UserDetails`는 **`인터페이스`이므로 직접 Instance를 생성할 수 없으므로 `User` Class의 `Builder`로 `ID, PW, Role`를 지정하여 `UserDetails 구현체` 생성**.
                   <br>
>- **`User.build()`** : 
        。`UserDetails` Instance를 생성
        <br>
>- **```User.builder()```** : 
  。```User.withDefaultPasswordEncoder()```에서 **비밀번호 알고리즘( `.passwordEncoder()` )**을 추가 정의하여 `UserDetails 객체`를 생성하는 `Builder Method`.
          ▶ `User.withDefaultPasswordEncoder()`를 대체.
          <br>
>-  **```User객체.passwordEncoder(input -> 패스워드인코더().encode(input))```** : 
  。`Spring Bean`으로 사전등록한 특정 **`PasswordEncoder`( ex. `BCryptPasswordEncoder` )를 통해 `문자열`을 `인코딩`하여 반환하는 `함수형 인터페이스`를 정의**하여 해당 `UserDetails객체`의 `PasswordEncoder`를 설정
 ▶ 사전에 `@Configuration Class`에서 `PasswordEncoder`의 `@Bean method`가 존재해야 사용가능
>```java
	private UserDetails getUserDetails(String username, String password,roles role){
        // User.passwordEncoder(람다식)을 통해 input된 문자열을 PasswordEncoder 구현 Class를 통해
        // `Hashing`으로 Encoding을 수행하여 Hash값을 반환. 
        return User.builder().passwordEncoder((input)->
            passwordEncoderB().encode(input)
        ).username(username).password(password).roles(role.toString(),"DEVELOPER").build();
    }
 >```
