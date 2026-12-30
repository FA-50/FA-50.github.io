---
title: Spring Security - PasswordEncoder
date: 2025-11-18 21:32:28 +0900
categories:
- Spring Security
tags: []
permalink: /posts/spring-security-passwordencoder-237af1bd0e09/
math: true
render_with_liquid: false
velog_id: 49b7213d-febf-4c05-b1ca-a1f311f62dcd
last_modified_at: 2026-10-11 02:24:54 +0900
fa50_velog: true
---
  >  **`PasswordEncoder`** :
  。입력된 비밀번호 문자열에 `단방향 인코딩` ( `Hashing 알고리즘` : `scrypt`, `bcrypt`, `argon2`, ... )을 적용하여 **`Hashing`을 수행하는 기능을 상속하는 `Spring Security`의 `인터페이스`**
    ▶ `PasswordEncoder`를 구현한 Class는 문자열에 대해 `Hashing`을 수행하며 수행된 `Hash값`은 `DB`에 저장됨. 
    <span>
 。 **`PasswordEncoder`를 구현한 Class는 `Hashing`을 통한 단방향변환을 수행하므로 `Encoding`처럼 복원이 불가능**. 
      ▶  `Encoder` 명칭에 혼동 주의.
<br>
      >- **`Spring Bean`으로 등록**
。`WebSecurityConfiguration`을 담당하는 `@Configuration Class` 내 `BCryptPasswordEncoder객체`를 생성하여 `PasswordEncoder type`으로 `Spring Bean`으로 등록하는 `@Bean Method`를 정의
      ▶ 이후 `UserDetails`에서 활용
 >```java
// @Configuration
  @Bean
    public PasswordEncoder passwordEncoderB(int strength){
        return new BCryptPasswordEncoder(strength);
    }
 >```
> **`PasswordEncoder 구현체` : `Hash Algorithm`** 
     。 `BCryptPasswordEncoder` , `Argon2PasswordEncoder` , `SCryptPasswordEncoder`
      ▶ `구현체`는  `User.passwordEncoder(람다식)`에 활용되어 입력되는 `문자열`에 대해 `Hashing`을 수행.
>```java
	private UserDetails getUserDetails(String username, String password,roles role){
        // User.passwordEncoder(람다식)을 통해 input된 문자열을 PasswordEncoder 구현 Class를 통해
        // `Hashing`으로 Encoding을 수행하여 Hash값을 반환. 
        return User.builder().passwordEncoder((input)->
            passwordEncoderB().encode(input)
        ).username(username).password(password).roles(role.toString(),"DEVELOPER").build();
    }
>```
▶ `Hash` 알고리즘의 Instance를 생성하여 `PasswordEncoder`의 구현체로서 `Spring Bean`으로 반환하는 `@Bean Method`를 활용.

  
  
> **```BCryptPasswordEncoder(강도)```** :
              `new BCryptPasswordEncoder(강도)`
   。`Spring Security`에서 기본제공하면서 `BCrypt hashing Algorithm`을 사용하는 `PasswordEncoder 인터페이스 구현체`
  ▶ **`BCrypt hashing function`을 활용해서 `비밀번호 암호화` 및 DB의 저장된 비밀번호와 일치 여부를 확인**해주는 `검증 메서드` ( `PasswordEncoder구현Class.matchers()` )  를 포함
      <span>
    。`PasswordEncoder구현Class.encode()`, `PasswordEncoder구현Class.matchers()`, `PasswordEncoder구현Class.upgradeEncoding()`의 Method가 존재.
        <span>
  。생성자에 `Hashing` 작업량의 강도를 설정하는 숫자를 반영. ( 기본값 : `10` )
  <br>
 >- **`passwordEncoder객체.matches(평문패스워드 , 암호화패스워드)`**
      。`로그인` 시 `사용자`에 의해 입력된 `Raw Password`와 해당 `PasswordEncoder`에 의해 `암호화`되어 `DB`에 저장된 `Hash Password`에 대한 `비교검증`을 수행하는 `메서드`
        
      
