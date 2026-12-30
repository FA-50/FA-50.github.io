---
title: Spring Security - Nimbus JOSE+JWT Library 관련 설정
date: 2026-05-28 08:31:47 +0900
categories:
- Spring Security
tags: []
permalink: /posts/spring-security-nimbus-josejwt-library-4d1441ff6d69/
math: true
render_with_liquid: false
velog_id: b178b5b7-5054-436e-b347-aebe656cf8fa
last_modified_at: 2026-12-02 00:11:08 +0900
fa50_velog: true
---


> **`Nimbus JOSE+JWT` Library** : 
   。`OAuth2.0 Resource Server` dependency를 추가할 경우 자동으로 같이 추가됨.
   。`Java`에서 `JWT`, `JWK` , `JWE`( JSON Web Encryption ) , `JWS` ( JSON Web Signature )를 쉽게 다룰 수 있도록 지원하는 오픈소스 Library.
       ▶ `JWT`의 검증 , `Encryption & Decryption` , `Public Key` 관리 등의 기능을 제공하는 도구.
                      <span>
    。`Spring Security`는 기본적으로 `Nimbus Library`를 활용하여 `JWT`를 `Decrypt`.


> **`HTTPSecurity객체.oauth2ResourceServer(람다식)`**
              。**`OAuth2.0 Resorce Server`**를 이용하여 `HTTP Request`의 `Authentication Header`에 포함된 **`Access Token` ( ex. `JWT`, `Opaque Token` 등 )을 전달받아 `JWT Decoder`의 Instance에 의해 `Decryption`을 수행 및 유효성 검증을 수행하여 `Authentication`**하는 Method.
              ▶ 검증을 수행한 후 `Authentication`된 `HTTP Request`에 대해서만 `API`에 접근할 수 있도록 처리.
    <SPAN>
 。`HttpSecurity객체.oauth2ResourceServer(람다식)`의 람다식 매개변수는 **`OAuth2ResourceServerConfigurer`** 객체를 매개변수로 전달.
      ▶ 해당 Instance에서 `.jwt()` , `.opaqueToken()`을 설정하여 `Resource Server`의 `Access Token` 검증방식 선택.
   <SPAN>
。**`JwtDecoder Interface`의 구현체의 Instance를 생성하는 `@Bean Method`를 정의하여 `Encrypt`된 `JWT Token`을 `Decrypt` 후 유효성을 검증하는 역할을 수행**
     ▶ `JWT`를 `Decryption` 및 검증하는 용도로 활용되므로, `JWK URI`에서 `Key`를 가져와서 `Decrypt`를 수행하는 `JwtDecoder Instance`를 생성하여 반환.
>```java
@Configuration
public class JwtSecurityConfiguration {
    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
     	// OAuth2.0 Resorce Server를 통해 HTTP Request의 JWT를 Decryption하여 
        return http.oauth2ResourceServer(oauth2 -> oauth2
                        .jwt(jwt -> jwt
                                .decoder(jwtDecoder())
                        ))
                // HttpSecurity instance를 생성한 후 return.
                // HttpSecurity는 SecurityFilterChain interface의 구현 Class이므로
     			// SecurityFilterChain의 instance로 활용이 가능.		
                .build();
    }
     // JWT는 RSA로 Encrypt 된 상태이므로 JWK URI 에서 Key를 가져와서 
     // Decrypt 및 유효성을 검증하는 JwtDecoder Instance를 생성하는 @Bean Method.
    @Bean
    public JwtDecoder jwtDecoder() {
        return NimbusJwtDecoder.withJwkSetUri("https://auth-server-url/.well-known/jwks.json").build();
    }
}
>```

> **`OAuth2ResourceServerConfigurer`**
     。`Spring Security`에서 `OAuth2.0 Resource Server`의 `Configuration`을 수행하는 용도로 사용.
▶ `OAuth2.0 Access Token`을 검증하는 보안필터를 설정.
            <span>
          。`HTTPSecurity객체.oauth2ResourceServer(람다식)`의 **람다식 매개변수로서 `OAuth2ResourceServerConfigurer` Instance가 전달**
     ▶ 해당 Instance에서 `.jwt()` , `.opaqueToken()`을 설정하여 `Resource Server`의 `Access Token` 인증방식 선택
              <BR>
>- **`OAuth2ResourceServerConfigurer객체.jwt(람다식)`**
   。`OAuth2.0 Resource Server`에서 `JWT` 기반 Authentication을 수행하는 Method.
              ▶ `Resource Server`가 `JWT Token`을 검증하도록 설정.
              <span>
  。**일반적으로 `Resource Server`에 의해 `HTTP Request`의 `JWT`를 `Custom JWT Decoder`를 통해 `Decrypt` 하여 검증하는 용도로 사용**.
                <span>
  。**람다식 매개변수는 `JwtConfigurer객체`를 받는다.**
                  ▶ `JwtConfigurer.decoder(JwtDecoder구현체Instance)`를 통해 `JWT Decoder` 설정

                  
> **`JwtConfigurer`**
   。`JWT` 기반 `Authentication Configuration`을 수행.
          ▶ 주로 `JWT Token`을 `Decryption`하는 용도로 사용됨.
                  <span>
    。`OAuth2ResourceServerConfigurer.jwt(람다식)`의 람다식 매개변수로 `JwtConfigurer instance`가 전달됨.
                    <BR>
>- **`JwtConfigurer객체.decoder(JwtDecoder구현체Instance)`**
       。`JWT`의 `Decryption`을 수행하는 `JWT Decoder`를 설정.

> **`JwtDecoder`**
      。`RSA`를 통해 `Encrypt`된 `JWT Token`을 `Decrypt` 및 유효성을 검증하는 역할을 수행하는 `Interface`
         ▶ `NimbusJwtDecoder`등의 구현 Class의 `instance`를 생성하여 `JwtDecoder`의 instance로 반환하는 **`Custom JWT Decoder @Bean Method`**를 정의하여 `OAuth2ResourceServerConfigurer객체.jwt(람다식)`에 활용.
                    <span>
     。`RSA`를 통해 `Encrypt`된 `JWT Token`을 `Decrypt` 시 **`Public Key`가 필요**하므로, `JWK URI` 에서 `Key`를 가져와서 `Decrypt`를 수행.
     ▶ `JWT Signature`의 검증을 수행하기 위해서 `Public Key`가 필요하므로 `JWK`를 활용한다.
>```java
 	// JWT는 RSA로 Encrypt 된 상태이므로 JWK URI 에서 Key를 가져와서 
     // Decrypt 및 유효성을 검증하는 JwtDecoder Instance를 생성하는 @Bean Method.
    @Bean
    public JwtDecoder jwtDecoder() {
        return NimbusJwtDecoder.withJwkSetUri("https://auth-server-url/.well-known/jwks.json").build();
    }
>```
                      
  
                        
> **`NimbusJwtDecoder`** : 
         。`Spring Security`에서 제공하는 `JWT Decoder`로서 `JWT`를 `Decrypt` 및 유효성 검증을 수행하며 **`JwtDecoder` Interface를 구현한 기본 Class**
      ▶ `JWK URI`, `RSA Public Key` 등을 통해 `JWT`의 `Signature`를 검증.
                        <br>
>- **`NimbusJwtDecoder.withJwkSetUri("JWK URI")`**
     。`RSA` 암호화 알고리즘을 사용하는 `JWT`를 `Decrypt` 및 `Signature`의 유효성 검증 시 사용하는 `NimbustJwtDecoder`의 instance를 생성하는 `static Method`.
      ▶ `JWK Set`을 제공하는 `Authentication Server`가 정의된 **`JWK Set URI`를 정의하여 자동으로 `Public Key`를 가져온 후 `Decrypt` 및 `JWT Signature`의 유효성 검증을 수행하는 `JwtDecoder` Instance를 생성**
                  <span>
         。**`JWK Set URI`** : `JWK Set`을 제공하는 URI
        `https://example.com/oauth2/jwks` : `OAuth 2.0 Authentication Server`가 제공하는 공개 키 목록.
  <br>
>- **`NimbusJwtDecoder.withPublicKey(RSAPublicKey객체)`** : 
     。`RSA` 암호화 알고리즘을 사용하는 `JWT`의 `Decrypt` 및 `Signature`의 유효성 검증을 수행하는 `NimbusJwtDecoder instance`를 특정 `RSAPublicKey` instance를 활용하여 생성하는 Method.
      ▶ Client가 `JWT`를 Server에 전송 시 **Server는 해당 `Public Key` 기반으로 생성된 `NimbusJwtDecoder` instance를 통해 전송된 `JWT Signature`를 유효성 검증 가능.**
<br>
>- **`NimbusJwtDecoder.build()`** : 
                    。`NimbusJwtDecoder`의 instance를 생성하는 `builder method`
                    ▶ `NimbusJwtDecoder`는 `JwtDecoder`의 구현 Class이므로 해당 `Interface`의 instance로서 활용 가능.
                