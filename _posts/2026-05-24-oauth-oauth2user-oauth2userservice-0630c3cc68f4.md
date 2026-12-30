---
title: OAuth - OAuth2User, OAuth2UserService
date: 2026-05-24 16:27:14 +0900
categories:
- Spring OAuth
tags: []
permalink: /posts/oauth-oauth2user-oauth2userservice-0630c3cc68f4/
math: true
render_with_liquid: false
velog_id: e81bf5aa-a448-45d5-a8a7-a104d3271313
last_modified_at: 2026-11-12 21:56:58 +0900
image:
  path: /assets/images/velog/318288b0bba05eb76d6364c208e75afff44ea0ba48201634da877823bba551e4.png
fa50_velog: true
fa50_links: {"OAuth-2.0-권한부여승인코드-방식": "/posts/oauth-2-0-43d33688a333/", "Spring-Security-User-UserDetails-UserDetailsService": "/posts/spring-security-user-userdetails-userdetailsservice-421b33b72dbe/"}
---
> **`OAuth2User`**
。`OAuth`의 [UserDetails](https://velog.io/@wjdtn747/Spring-Security-User-UserDetails-UserDetailsService) 역할을 수행하는 `Spring Security Core Interface`
<SPAN>
。`OAuth Client`가 요청한 `사용자정보`에 대해 `OAuth Provider`에서 응답한 `사용자정보`를 포항한 `Oauth2User` 생성
▶ 기존 `DB`에서 저장된 `사용자정보`를 가져와서 생성되는 `UserDetails`와 차이가 존재
<span>
。`OAuth2UserService`의 `loadUser(OAuth2UserRequest userRequest)`에 의해 생성
<br>
>- **`커스텀 OAuth2User 구현체` 정의**
。`@Getter`를 통해 `구현메서드` : `email / name / attributes`의 `getter`를 축약
<span>
。`DTO`로서의 `필드` 및 `OAuth Provider`에서 제공되는 `사용자정보`에 해당하는 `필드`( `attributes` )를 정의해야한다.
>```java
@Accessors(chain = true)
@Getter
public class CurretUser implements OAuth2User {
    private String email;
    private String name;
    private Map<String,Object> attributes;
    @Setter
    private String role;
    @Override
    public Collection<? extends GrantedAuthority> getAuthorities() {
        return List.of(
                new SimpleGrantedAuthority("ROLE_" + this.role.name())
        );
    }
    @Builder
    public CurretUser(String email, String name, Map<String, Object> attributes){
        this.email = email;
        this.name = name;
        this.attributes = attributes;
    }
	public static CurrentUser from(CurretUser user){
        if(user == null) throw new IllegalArgumentException("MEMBER_NOT_FOUND");
        return CurrentUser.builder()
                .name(user.getName())
                .email(user.getEmail())
                .build()
                // MemberDetails 내 @Accessor 을 통해
                // setter에서 객체를 반환하도록 설정.
                .setId(user.getId())
                .setRole(user.getRole());
    }
}
>```
>- **`attributes`** : 
。`OAuth Provicer`가 `Resource Server`에서 반환한 `사용자정보 데이터`를 저장하는 `Map 자료구조 field`
▶ `Map <Key,Value> 객체`로 반환
<span>
ex ) `OAuth Provider : Goole`인 경우 `클라이언트`에서 `사용자정보`를 `이름, 이메일`에 대해 `권한`을 부여받은 경우 `사용자 정보`는 다음처럼 반환.
>```json
{
  "sub": "123456",
  "email": "test@gmail.com",
  "name": "kim"
}
>```
▶ `Map 객체`에서 `Map객체.get("key명")`을 통해 가져와서 활용



> **`OAuth2UserService`** : 
。`OAuth 2.0`의 [UserDetailsService](https://velog.io/@wjdtn747/Spring-Security-User-UserDetails-UserDetailsService) 역할을 수행하는 `인터페이스`
<span>
。`권한부여승인코드`를 통해 획득한 `Access Token`을 통해 `OAuth Provider`에 `요청` 및 `OAuth Provider`에서 전달된 `사용자 정보`를 기반으로 `UserDetails 구현체`를 생성하는 역할을 수행 
▶ `서비스 계층`에서 `구현클래스` : `DefaultOAuth2UserService`를 `상속`하여 `loadUser()`를 통해 해당 작업을 수행



> **`DefaultOAuth2UserService`**
。**`OAuth2UserService`** 기반의 `구현 클래스`
▶ 실제로 `OAuth Provider`에서 전달된 `사용자 정보`를 기반으로 `UserDetails 구현체`를 생성하는 역할을 수행 
<br>
>- **`loadUser(OAuth2UserRequest userRequest)`**
。`OAuth Provider`에서 제공된 `사용자정보`를 조회하고 `OAuth2User`를 생성 및 반환하는 `구현메서드`
▶ `UserDetailsService.loadUserByUsername("username")` 역할을 수행 



> **`loadUser()`를 활용한 `권한부여승인코드` `요청 / 응답` 과정**
![](../images/318288b0bba05eb76d6364c208e75afff44ea0ba48201634da877823bba551e4.png)
。`loadUser()`가 호출되기 이전 `권한부여승인코드 상 1 ~ 6번 과정`이 수행되어있음.
▶ `OAuth2UserRequest`에 포함된 `Access Token`을 활용하여 `7번 과정`을 시작
>```java
@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class MemberService extends DefaultOAuth2UserService {
    private final MemberRepository memberRepository;
    @Override
    public OAuth2User loadUser(OAuth2UserRequest userRequest) throws OAuth2AuthenticationException {
        // ~ 권한부여승인코드 상 1 ~ 6번이 자동으로 수행
        //
        // 권한부여승인코드 7 ~ 8번  
        // OAuth2UserRequest의 Access Token, ClientRegistration을 기반으로
        // OAuth Provider에게 요청 및 반환받은 사용자정보를 기반으로 UserDetails 구현체 생성
        OAuth2User oAuth2User = super.loadUser(userRequest);
        //
        // 반환받은 사용자정보를 활용하여 회원가입을 수행하는 로직 정의
        //
        return oAuth2User;
    }
}
>```
。`super.loadUser(userRequest);`이 수행된 이후 `응답`받은 `사용자정보`를 포함하는 `OAuthUser 구현체`를 기반으로 **`회원가입` 등의 `로직`**을 수행
▶ `응답`받은 `사용자정보`는 해당 `메서드`에서 반환된 `OAuthUser 구현체` 내 `Map<K,V>의 attributes 필드`에 포함
<SPAN>
。`회원`의 `개인정보`를 더 요구하기 위해서는 `OAuth Provider`에게 추가적으로 `자원`에 대한 `권한`을 추가적으로 `요청`
<br>
>- **`OAuth2User oAuth2User = super.loadUser(userRequest);`**
。`loadUser() 메서드` 내에서 `OAuth2UserRequest`를 `부모클래스 : DefaultOAuth2UserService`에 전달함으로써 `OAuth2UserRequest` 내 포함된 `AccessToken`과  `OAuth Provider` 정보를 기반으로 `OAuth Provider`에 `요청` 및 수신받은 `사용자정보`를 포함한 `OAuth2User 구현체`를 반환
▶ `권한부여승인코드 7 ~ 8번 과정`에 해당


> **`OAuth2UserRequest`**
。`OAuth Provider`에 `사용자정보`를 `요청`하기 위한 `요청 객체`
▶ 내부에 `Access Token`, `ClientRegistration` 등의 `OAuth 로그인` 시 필요한 정보를 포함
<br>
>- **`OAuth2AccessToken`**
。[`권한부여승인코드`](https://velog.io/@wjdtn747/OAuth-2.0-%EA%B6%8C%ED%95%9C%EB%B6%80%EC%97%AC%EC%8A%B9%EC%9D%B8%EC%BD%94%EB%93%9C-%EB%B0%A9%EC%8B%9D)를 송신하여 획득한 `Access Token`
▶ `OAuth2UserRequest객체.getAccessToken()`를 통해 획득 가능
<br>
>- **`ClientRegistration`**
。`application.yml` 내 정의한 `OAuth Client / Provider`를 포함하는 `객체`
▶ `client-id, client-secret, provider 정보, redirect-uri, scope` 등
<span>
。`OAuth2UserRequest객체.getClientRegistration()`를 통해 획득 가능
>>- **`ClientRegistration객체.getRegistrationId()`**
。`Provider 정보`를 `반환`
ex ) `kakao`, `google`, ...


