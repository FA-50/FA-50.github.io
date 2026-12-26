---
title: 'Spring Boot 3 & Spring Framework 6 - Section 19 : Spring Security JWT 관련 설정'
date: 2025-03-22 14:18:03 +0900
categories:
- Udemy학습-Spring & React
tags: []
permalink: /posts/spring-boot-3-spring-framework-6-section-19-spring-security-jwt-a1e6c5f529a6/
math: true
render_with_liquid: false
velog_id: 28fb8696-2d5f-450d-9c4f-3caa584ba29c
last_modified_at: 2026-12-19 05:21:32 +0900
---

> > **Spring Security 학습 내용**  
> > 。[로그인 양식 하드코딩](/posts/spring-boot-3-spring-framework-6-section-7-ba0bb45c846c/)  
> > 。[Session , Cookie , Token 관련](/posts/velog-92e3950cc2f5/)  
> > 。[MVC , Spring MVC](https://velog.io/@wjdtn747/Spring-Boot-3-Spring-Framework-6-%EC%A4%91%EA%B0%84-%EC%A0%95%EB%A6%AC)  
> > 。[Spring Security - 1 : 로그인 양식 사용 설정 , 계정생성](/posts/spring-boot-3-spring-framework-6-section-9-c311cbdcb52b/)  
> > 。[Spring Security - 2 : Filter Chain 관련 설정](/posts/spring-boot-3-spring-framework-6-section-9-5ihrz0nl-a2ca3e5d83f6/)  
> > 。[Spring Security - 3 : 간단한 활용예제](/posts/spring-boot-3-spring-framework-6-section-16---application---3-spring-s-731024213300/)  
> > 。[Spring-Security - 4 : Token을 활용한 REST API Authentication](/posts/spring-boot-3-spring-framework-6-section-16---application---3-spring-s-731024213300/)

- [Spring Section 18 : Spring Security 기초 및 원리](/posts/spring-boot-3-spring-framework-6-section-18-spring-security-ea6a550635d8/)
- [Spring Section 19 : Spring Security JWT 관련 설정](/posts/spring-boot-3-spring-framework-6-section-19-spring-security-jwt-a1e6c5f529a6/)


> **`Spring Security`에서 `Authentication Header`에 자격증명을 담아서 로그인하는 방법**  
> 。`formLogin()` 등의 인증방식과 다르게 `Session`이 필요없는 `STATELESS` 방식이므로, `CSRF Protection`을 설정 가능.
> >
> > > **`HTTP Basic Authentication`** : `Basic Base64인코딩한ID:PW`  
> > > 。**`REST API`의 보안에서 사용되는 가장 간단한 `Authentication` 방식**.  
> > > 。`session`을 사용하지 않는 `stateless` 특징으로 `HTTP Request`마다 `Authentication` 정보를 포함해야한다.  
> > > ▶ `ID:PW`를 `Base64`로 인코딩하여 앞에 `Basic`을 명시한 `Base64코드` ( `Basic Base64코드` )을 `HTTP Request`의 `Authorization Header`로 포함하여 Authentication을 수행.
> > >
> > > 。 `Javascript`에서는 `window.btoa(id + ":" + pw)`로 `ID : PW`를 `Base64`로 인코딩한 `Base64코드`를 생성한다.
> > >
> > > 。`Basic Authentication`은 `expire date`이 없으며, 사용자 정보도 포함하지않아 권한을 확인할 수 없다.  
> > > 。`Base64 Encoding`을 사용하여 `Decoding`이 가능하며 암호화가 되지않아서 보안에 매우 취약.  
> > > ▶ 현재는 `REST API`보안 시 주로 `JWT` 사용
> >
> > > **`Custom Token`**  
> > > 。사용자가 임의로 Token System을 구축.  
> > > 。 보안결함이 존재할 수 있는 위험성과 서비스 제공자와 소비자가 이해해야하는 단점이 존재.  
> > > ▶ `JWT` 활용
> > >
> > > > **`JWT`사용 시 `Spring`에서 정의해야할 Dependency**
> > > >
> > > > > **`spring-boot-configuration-processor`**  
> > > > > 。`Spring Boot`에서 `@ConfigurationProperties`가 선언된 Class를 자동으로 문서화를 수행하고 `IDE`에서 자동완성기능을 제공하는 Library.  
> > > > > ▶ `META-INF/spring-configuration-metadata.json` 파일을 생성하여 문서를 자동화.
> > > > >
> > > > > ```xml
> > > > > <dependency>
> > > > >             <groupId>org.springframework.boot</groupId>
> > > > >             <artifactId>spring-boot-configuration-processor</artifactId>
> > > > > </dependency>
> > > > > ```

> > > > > **`spring-boot-starter-oauth2-resource-server`**  
> > > > > 。`Spring Boot Application`을 `Spring Security`와 통합하여 `OAuth 2.0 Resource Server`로 설정하는 Library.  
> > > > > 。`Maven`
> > > > >
> > > > > ```xml
> > > > > <dependency>
> > > > >             <groupId>org.springframework.boot</groupId>
> > > > >             <artifactId>spring-boot-starter-oauth2-resource-server</artifactId>
> > > > > </dependency>
> > > > > ```
> > > > >
> > > > > 。`Gradle`
> > > > >
> > > > > ```gradle
> > > > > implementation 'org.springframework.boot:spring-boot-starter-oauth2-resource-server'
> > > > > ```

> > > > > **`OAuth 2.0 Resource Server`** :  
> > > > > 。**`OAuth2.0 Authentication`을 기반으로 `Authenticated`된 사용자에 대해서만 접근할 수 있도록 보호된 `API`를 제공하는 Server**.  
> > > > > ▶ 기존 `Application`의 `REST API`가 노출되어있으므로, `Application`을 `OAuth 2.0 Resource Server`로 설정하여 보호된 `REST API`를 제공하도록 설정됨.
> > > > >
> > > > > 。 Client의 `HTTP Request`에 `Authentication Header`에 포함된 `Access Token`을 전달받아서 검증 후 `Authentication`을 수행하여 `API`에 접근.  
> > > > > ▶ Dependency를 추가 시 **`Access Token`** ( = `JWT` , `Opaque Token` 등 )을 검증하여 `Authenticated`된 `HTTP Request`만 허용하도록 설정됨.
> > > > > >
> > > > > > > **`Resource Server`** : `Access Token`을 검증하여 `HTTP Request`를 허용 또는 거부.
> > > > > >
> > > > > > > **`Authorization Server`** : `Access Token`을 발급 및 관리
>
> > **`JWK` ( JSON Web Key )**  
> > 。`Public Key` 정보를 `JSON Format`으로 표현한 데이터구조.  
> > ▶ `JWT Signature`의 검증을 수행하기 위해서 `Public Key`가 필요하므로 주로 `RSA`방식의 `JWT`의 `Signature`를 검증 시 활용.
> >
> > **`JWK Set`** : 여러개의 `Public Key`를 포함하는 `Public Key` 목록  
> > **`JWK Set URI`** : `JWK Set`을 제공하는 URI  
> > 。`JWT`의 발행자와 검증자가 `Public Key`를 안전하게 공유하고 사용하는 용도로 이용됨.
> >
> > > **`JWK` 사용 용도**
> > >
> > > > **`JWK Set URI`를 통한 `JWK Set` 제공**  
> > > > 。`Authentication Server`가 `URI` 접속 시 `JWK Set`를 제공하여 `Client`가 `JWK Signature`를 검증할 수 있도록 함.
> > > >
> > > > ex ) `https://example.com/oauth2/jwks` :   
> > > > ▶ `OAuth 2.0 Authentication Server`가 제공하는 `Public Key` 목록.

> > > > **`JWT Signature` 검증**  
> > > > 。`JWT`를 사용하는경우, 서명검증을 수행하기 위해 `Public Key`가 필요하므로, `JWK`를 사용하여 안전하게 `Public Key`를 참조.
> > >
> > > > **자동화 Key 관리**  
> > > > 。`Public Key`를 `JWK`로 제공 시 여러 서버간 `Public Key`를 쉽게 공유 및 갱신이 가능.
> >
> > > **`JWK` 구조**
> > >
> > > ```json
> > > {
> > >   "kty": "RSA",
> > >   "kid": "1234abcd",
> > >   "use": "sig",
> > >   "alg": "RS256",
> > >   "n": "modulus_in_base64url",
> > >   "e": "exponent_in_base64url"
> > > }
> > > ```
> > >
> > > > **`kty` ( Key Type )** :  
> > > > 。`Public Key`의 Type을 지정 ( ex. `RSA`, `EC` )  
> > > > ▶ `Public Key`의 알고리즘 식별 시 필요
> > >
> > > > **`kid` ( Key ID )** :  
> > > > 。`Public Key`의 고유 식별자  
> > > > ▶ `JWK Set`으로 여러 개의 `Public Key`를 제공하는 경우 식별용도로 활용됨.
> > >
> > > > **`use` ( Key Use )** :  
> > > > 。`Public Key`의 용도를 지시.  
> > > > 。`"use" : "sig"` : 서명용 , `"use" : "enc"` : 암호화용 등.  
> > > > ▶`JWT`는 주로 `Signature`의 검증으로 사용하므로 `sig`가 활용됨.
> > >
> > > > **`alg` ( Algorithm )** :  
> > > > 。`Public Key`를 사용할 알고리즘을 지정 ( ex. `RS256`, `RS512`, `ES256` )  
> > > > ▶ `JWT Signature`를 검증 시 사용할 알고리즘을 지정.
> > >
> > > > **`n` ( Modulus )** :  
> > > > 。`RSA Public Key`에서 사용되는 `Modulus`값을 `base64`로 인코딩하여 설정.  
> > > > ▶ `RSA`에서 `Public Key`의 유효성을 결정하는 핵심요소.
> > >
> > > > **`e` ( Exponent )** :  
> > > > 。`RSA Public Key`에서 사용되는 지수값을 `base64`로 인코딩하여 설정.

> **`Spring Boot`에서 `JWT` 실습 수행하기**
>
> > **`OAuth2.0` Dependency 추가**  
> > 。`Gradle`의 경우 `build.gradle`에 다음 구문을 정의 후 Reload 수행.  
> > `implementation 'org.springframework.boot:spring-boot-starter-oauth2-resource-server'`
>
> > **`JWT`를 기반으로 `Spring Security Configuration` 을 수행하는 Class 생성**  
> > 。이전의 `Spring Security`의 `Configuration Class` ( ex. `HTTP Basic Authentication`을 수행 )는 모두 삭제하거나 `@Configuration`을 삭제하여 비활성화.
> >
> > 。`JWT`는 `Session`을 사용하지않는 `STATELESS`이므로, `Session 정책`을 `Session`을 사용하지 않도록 설정 및 `CSRF` 비활성화.
> >
> > 。**`HTTPSecurity객체.oauth2ResourceServer(람다식)`**를 활용하여 `OAuth2.0 Resorce Server`를 이용하여 `HTTP Request`의 `Authentication Header`에 포함된 `Access Token` ( ex. `JWT`, `Opaque Token` 등 )을 전달받아 `JWT Decoder`의 Instance를 통해 `Decrypt`를 수행 및 유효성 검증을 수행하여 Authentication을 설정하여 `API`에 접근이 가능하도록 설정.
> >
> > 。`JwtDecoder Interface`의 구현체( = `NimbusJwtDecoder` )의 `Instance`를 생성하는 `@Bean Method`를 정의하여 `Encrypt`된 `JWT Token`을 `Decrypt` 후 유효성을 검증하는 역할을 수행.  
> > ▶ `JWT`를 `Decryption` 및 검증하는 용도로 활용되므로, `JWK URI`에서 `Pulbic Key`를 가져와서 `Decrypt`를 수행하는 `JwtDecoder Instance`를 생성하여 반환.
> >
> > 。해당 `@Bean jwtDecoder() Method`를 통해 `JwtDecoder` instance를 생성 후 `Spring Context`에 저장하며 `Spring Security`는 `OAuth2.0 Resource Server`로 동작 시 `JWT Token`을 자동으로 검증하지만, 기본 설정으로 `JWT`를 검증하는 `JWK Set`을 알 수 없으므로, `auth server`에서 제공하는 공개키인 `JWK Set`를 통해 비대칭키인 `JWT`의 서명을 검증.
> >
> > ```java
> > // JwtSecurityConfiguration.java
> > import org.springframework.context.annotation.Bean;
> > import org.springframework.context.annotation.Configuration;
> > import org.springframework.security.config.Customizer;
> > import org.springframework.security.config.annotation.web.builders.HttpSecurity;
> > import org.springframework.security.config.http.SessionCreationPolicy;
> > import org.springframework.security.oauth2.jwt.JwtDecoder;
> > import org.springframework.security.oauth2.jwt.NimbusJwtDecoder;
> > import org.springframework.security.web.SecurityFilterChain;
> > @Configuration
> > public class JwtSecurityConfiguration {
> >     @Bean
> >     public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
> >         // 모든 HTTP Request에 대해 인증된 사용자만 접근가능하도록 접근권한을 부여.
> >         return http.authorizeHttpRequests((auth)->{
> >                     auth.anyRequest().authenticated();
> >                 })
> >                 // HTTP Basic Authentication 활성화
> >                 .httpBasic(Customizer.withDefaults())
> >                 // Session Policy를 Session 비활성화로 설정.
> >                 .sessionManagement((session)->{
> >                     session.sessionCreationPolicy(SessionCreationPolicy.STATELESS);
> >                 })
> >                 // CSRF 비활성화
> >                 .csrf((csrf)->{
> >                     csrf.disable();
> >                 })
> >             	// Oauth2.0 Resource Server를 통해 HTTP Request의 Authentication Header에 포함된
> >                 // JWT Token을 커스텀 JWT Decoder를 통해 Decrypt 및 검증을 수행.
> >                 .oauth2ResourceServer(oauth2 -> oauth2
> >                         .jwt(jwt -> jwt
> >             					// 커스텀 Decoder를 통해 생성된 JwtDecoder Instance를 활용.
> >                                 .decoder(jwtDecoder()) 
> >                         ))
> >                 // HttpSecurity Instance를 생성
> >          		// → SecurityFilterChain instance로서 return.
> >                 .build();
> >     }
> >     @Bean
> >     public JwtDecoder jwtDecoder() {
> >         return NimbusJwtDecoder.withJwkSetUri("https://auth-server-url/.well-known/jwks.json").build();
> >     }
> > }
> > ```

> > **`JWT` 검증을 수행하기위한 `RSA` 기반의 `RSA Public Key`, `RSA Private Key`를 생성 및 해당 `RSA Public Key`를 기반으로 `JWT`를 `Descrypt`하는 `JWT Decoder @Bean Method` 구축하기**
> >
> > > **`RSA` 암호화 알고리즘의 `Key Pair` instance를 생성하는 `@Bean Method` 정의하기**  
> > > 。`RSA` 암호화 알고리즘을 통해 `Public Key` , `Private Key`로 구성된 `Key Pair` 객체 생성.  
> > > ▶ `oepnssl` 또는 `java.security.KeyPairGenerator` 활용.
> > >
> > > 。`@Configuration`이 선언된 `Configuration Class`에 `Key Pair` instance를 생성하여 반환하는 `@Bean Method` 정의.  
> > > ▶ `@Bean`를 선언하여 `Spring`에 의해 `KeyPair`을 필요로하는 `Method`의 매개변수로 자동으로 `Auto Wiring`.
> > >
> > > ```java
> > > import java.security.KeyPair;
> > > import java.security.KeyPairGenerator;
> > > import java.security.NoSuchAlgorithmException;
> > > 	@Bean
> > >     public KeyPair generateKeyPair() throws NoSuchAlgorithmException {
> > >     	// RSA 알고리즘을 사용한 KeyPairGenerator instance 생성
> > >         KeyPairGenerator keyPairGenerator =  KeyPairGenerator.getInstance("RSA");
> > >     	// 2048 bit의 키 크기 설정
> > >         keyPairGenerator.initialize(2048);
> > >     	// KeyPair instance 생성
> > >         return keyPairGenerator.generateKeyPair();
> > >     }
> > > ```
> > >
> > > 。 `RSA` 암호화 알고리즘으로 생성된 `2048 bit` 크기의 `Public Key`, `Private Key`를 포함한 `KeyPair` instance가 생성되어 `Spring Bean`으로 return.
> >
> > > **`RSA` 암호화 알고리즘으로 생성된 `KeyPair` instance를 이용하여 `RSAKey` instance 생성**  
> > > 。 `Nimbus JOSE+JWT` 라이브러리를 활용하여 `RSAKey` instance 생성.  
> > > 。`RSAKey` instance에 `RSA` 암호화 알고리즘의 `Private Key`, `Public Key`, `Key ID`를 정의 및 생성하여 return하는 `@Bean Method`를 생성.  
> > > 。`UUID.randomUUID().toString()` : 중복되지않는 랜덤한 `UUID`를 문자열로서 생성.
> > >
> > > ```java
> > > import java.security.interfaces.RSAPublicKey;
> > > import java.util.UUID;
> > > // KeyPair을 return하는 @Bean Method로부터 Auto Wiring되어 전달됨.
> > >     @Bean
> > >     public RSAKey generateRSAKey(KeyPair keyPair){
> > >         return new RSAKey
> > >   				// RSAKey KeyPair객체의 Public Key instance를 RSAPublicKey로 casting하여 설정.
> > >                 .Builder((RSAPublicKey)keyPair.getPublic())
> > >   				// RSAKey KeyPair객체의 Private Key instance를 RSAPrivateKey로 casting하여 설정.
> > >                 .privateKey((RSAPrivateKey)keyPair.getPrivate())
> > >   				// 중복되지않는 UUID를 통한 kid를 지정.
> > >                 .keyID(UUID.randomUUID().toString())
> > >                 .build();
> > >     }
> > > ```
> > >
> > > 。`RSA` 암호화 알고리즘으로 생성한 `KeyPair` 객체의 `PublicKey`와 `PrivateKey`를 `RSAKey` instance를 새로 생성 및 `casting` 후 적용한 `RSAKey` instance 생성.  
> > > ▶ `JWKSet` instance에 여러개의 `Public Key`를 정의하고자 `keyID` 지정.
> >
> > > **`RSAKey` instance를 이용하여 `JWKSource` ( JSON Web Key Source )을 생성하는 `@Bean Method` 정의**  
> > > 。`RSAKey` instance를 통해 `JWKSet` instance 생성 후 `JWKSource` instance를 생성하는 `@Bean Method` 생성  
> > > ▶ `RSAKey`를 return하는 `@Bean Method`로부터 `AutoWiring`하여 공급.
> > >
> > > 。`JWKSet` instance로 `JWKSource` instance 생성 시 `JWKSource Interface`의 instance를 생성 및 `Abstract Method get()`를 상속하여 `JWKSelector.select(JWKSet객체)`를 return하도록 구현.  
> > > ▶ `Abstract Method get()`은 `JWKSet`으로부터 `JWKSelector`를 통해 특정조건에 부합하는 `JWK`를 선택하여 `List<JWK>`로 반환.
> > >
> > > ```java
> > > 	// RSAKey를 return하는 @Bean Method로부터 매개변수로 AutoWiring.
> > > 	@Bean
> > >     public JWKSource generateJWKSource(RSAKey rsaKey){
> > >         // RSAKey instance를 활용하여 JWKSet instance 생성
> > >         JWKSet jwkSet = new JWKSet(rsaKey);
> > >         // JWKSource Interface의 instance 생성
> > >         JWKSource jwkSource = new JWKSource(){
> > >             // 생성자에서 JWKSource의 Abstract Method를 상속 및 구현
> > >             @Override // 원본 Interface에서 상속의 명시적 표현
> > >             public List<JWK> get(JWKSelector jwkSelector, SecurityContext securityContext) throws KeySourceException {
> > >                 // JWKSet instance로부터 JWKSelector를 통해 특정조건에 부합하는 JWK를 List<JWK>로 반환.
> > >                 return jwkSelector.select(jwkSet);
> > >             }
> > >         };
> > >         return jwkSource;
> > >     }
> > > ```

> > -
> > >
> > > > 람다식을 활용한 간단한 표현
> > > >
> > > > ```java
> > > > // RSAKey를 return하는 @Bean Method로부터 매개변수로 AutoWiring.
> > > >     @Bean
> > > >     public JWKSource<SecurityContext> generateJWKSource(RSAKey rsaKey){
> > > >         // RSAKey instance를 활용하여 JWKSet instance 생성
> > > >         JWKSet jwkSet = new JWKSet(rsaKey);
> > > >         // JWKSet의 특정조건에 부합하는 List<JWK>를 반환하는 get() Abstract Method가
> > > >         // 상속되어 구현된 JWKSource Interface의 instance 생성.
> > > >         return ((jwkSelector, securityContext) -> jwkSelector.select(jwkSet));
> > > >     }
> > > > ```

> > > > **`Interface`는 `abstract method`만을 포함하며 `Interface`를 상속 시 `Interface` 내부의 메소드를 모두 구현해야한다.**
> > > >
> > > > ![](/assets/images/velog/7b73a4168ed80dd78a8a08503d8c31b38c1c08aa73583f0473d0e6c7e3eee94e.png)
> >
> > > **`JWT`의 `Decryption`을 수행하는 `JwtDecoder`의 instance를 반환하는 `@Bean Method` 정의**  
> > > 。`JwtDecoder` instance의 경우 구현 Class인 `NumbusJwtDecoder`의 `NumbusJwtDecoder.withPublicKey(RSAPublicKey객체)` Method를 통해 생성하여 반환.
> > >
> > > 。**`NimbusJwtDecoder.withPublicKey(RSAPublicKey객체)`** :  
> > > `RSA` 암호화 알고리즘을 사용하는 `JWT`의 `Decrypt` 및 `Signature`의 유효성 검증을 수행하는 `NimbusJwtDecoder instance`를 특정 `RSAPublicKey` instance를 활용하여 생성하는 Method.
> > >
> > > ```java
> > > // RSAKey instance를 return하는 @Bean Method로부터 매개변수로 AutoWiring. 
> > >     @Bean
> > >     public JwtDecoder jwtDecoder(RSAKey rsaKey) throws JOSEException {
> > >         return NimbusJwtDecoder.withPublicKey(rsaKey.toRSAPublicKey()).build();
> > >     }
> > > ```
> > >
> > > ▶ `NimbusJwtDecoder.build()`를 통해 `NimbusJwtDecoder` instance를 `JwtDecoder`의 instance로서 생성하여 반환.

> **`OpenSSL`** :  
> 。암호화 및 보안통신을 위한 Opensource Library  
> ▶ `SSL/TLS` protocol을 지원하고 다양한 암호화 알고리즘( 대칭키 : `AES`, `DES` / 비대칭키 : `RSA` , `ECC` )를 제공.
>
> ![](/assets/images/velog/2149834c40d8831a5b141c0cdb516ee318ace286c53a5c3fe59e9868e9aac7c7.png)
>
> > **`JWT` 생성을 위한 `JWT` Resource 구현**  
> > 。특정 사용자가 `JWT`를 활용해 Application에서 `OAuth2.0`으로 보호된 `REST API`를 호출하기 위해서는 **사용자ID & PW를 포함한 `HTTP Basic Authentication`을 `HTTP Request`에 포함**하여 `@RestController`로 선언된 Class에 `Controller Method`에 Mapping된 `URL`에 전달하여 **`Spring Security`에 의해 유효한 `Signature`를 포함한 `JWT`를 생성** 후 `HTTP Response`로 반환하여 차후 자원을 요청할 `HTTP Request`의 `Authentication Header`에 `"Bearer JWT토큰코드"`로서  포함하여 전송.  
> > ▶ **Client는 해당 `Controller Method`의 API를 호출하여 `HTTP Basic Authentication`를 포함한 `HTTP Request`를 전송하고 `Controller Method`는 `HTTP Basic Authentication`의 정보를 기반으로 `JWT Token`을 생성하여 반환**
> >
> > > **`HTTP Basic Authentication`을 통한 `HTTP Request`가 전달하는 `Authentication` 정보 확인하기**  
> > > 。 `Controller Method`의 매개변수에 `Authentication` interface의 instance를 정의하여 Client에서 전송된 `HTTP Request`의 `HTTP Basic Authentication` 정보를 확인.  
> > > ▶ 사전에 `AuthenticationManager객체.authenticate(Authentication객체)`에 의해 사용자인증정보의 검증이 완료되어 `principal`, ``authorities``, `credentials` 정보를 포함한 `Authentication` instance가 매개변수로 전달됨.
> > >
> > > ```java
> > > import org.springframework.security.core.Authentication;
> > > import org.springframework.web.bind.annotation.PostMapping;
> > > import org.springframework.web.bind.annotation.RestController;
> > > @RestController
> > > public class JwtAuthenticationResource {
> > >     @PostMapping("/authenticate")
> > >     public Authentication authenticate(Authentication authentication){
> > >         return authentication;
> > >     }
> > > }
> > > ```
> > >
> > > ![](/assets/images/velog/44f4c9dd70bfc936742b6518fb9368eb70ee816069d17f67da2b00ed972f7ff4.png)
> >
> > > `Authentication` interface의 instance를 통해 `HTTP Basic Authentication`를 포함하여 `HTTP Request`로서 전송한 `Client`의 권한( `"authority"` ) , 인증여부 ( `"authenticated"` ) , Client의 ID ( `"username"` )를 알 수 있다.
> > >
> > > > **`Authentication` interface** :  
> > > > `org.springframework.security.core.Authentication`  
> > > > 。`Spring Security`에서 `Authentication` 정보를 지시하는 Interface  
> > > > ▶ 사용자의 인증상태 , 권한 , 인증된 사용자정보 등을 포함.
> > > >
> > > > 。`HTTP Request`의 `Authentication Header`에 포함된 사용자 인증정보를 `Controller Method`의 매개변수로 사전에 `AuthenticationManager객체.authenticate(Authentication객체)`에 의해 사용자인증정보가 검증되어 `principal`, ``authorities``, `credentials` 정보를 포함한 `Authentication` instance로서 mapping되어 전달됨.
> > > >
> > > > > **`SecurityContextHolder` , `SecurityContext` , `Authentication` 관계**
> > > > >
> > > > > ```
> > > > > SecurityContextHolder
> > > > >    └── SecurityContext (보안 컨텍스트)
> > > > >          └── Authentication (인증 정보)
> > > > >                ├── Principal (사용자 정보)
> > > > >                ├── Credentials (비밀번호, JWT 등)
> > > > >                └── Authorities (권한 정보)
> > > > > ```

> > > > **Spring `Authentication` instance 구성**
> > > >
> > > > ![](/assets/images/velog/c7810abf9f78b76969035d3d640bdb56cc9bbd7b71a9f031f97edbe3b58691f9.png)
> > > >
> > > > ▶  Client에서 전송된 `HTTP Request`의 `HTTP Basic Authentication` 인증정보가 포함된 `Authentication instance`
> > > >
> > > > > **`principal`** :  
> > > > > 。인증된 사용자의 세부정보를 의미.  
> > > > > ▶ 보통 `UserDetails` instance를 포함.
> > > >
> > > > > **`credentials`**  
> > > > > 。사용자가 인증 시 입력한 정보 ( ex. `username`, `password` )  
> > > > > ▶ 인증이 완료된 경우, 보안을 위해 `null`로 설정됨.
> > > >
> > > > > **`authorities`**  
> > > > > 。`principal`에 정의된 사용자가 보유한 역할, 권한 목록을 지시.  
> > > > > ▶ 주로 `"ROLE_USER" , "ROLE_ADMIN"` 등의 권한정보를 포함.
> > > > >
> > > > > 。검증전의 `credentials` 정보만 포함된 `Authentication` instance를 `AuthenticationManager객체.authenticate(Authentication객체)`로 전달 시 사용자인증정보를 검증 후 **인증성공 시 `principal`, ``authorities`` 정보를 추가로 포함한 완전한 `Authentication` instance를 return.**
> >
> > > **`JWT`를 생성하여 반환하는 `Controller Class` 구현**  
> > > 。`Java Record` 기능을 활용하여 `JWT` Token을 포함하는 Template 역할의 `Record`( = `JwtResponse` )의 `token` field에 생성자에 `JWT`의 문자열을 전달하여 `Record` instance를 생성하여 반환하는 `Controller Method` 구현.
> > >
> > > 。 `JwtEncoder` Interface의 field를 생성 후 `Constructor-based Dependency Injection`을 구현하여 `JwtEncoder` instance를 생성하여 return하는 `@Bean Method`로 부터 `Dependency Injection`을 수행.
> > >
> > > 。매개변수의 `Authentication` instance를 받아서 `JwtClaimsSet`객체를 생성 후 `JwtEncoder` instance를 활용해 `Jwt`객체를 생성하여 서명된 `JWT`의 문자열을 반환하는 Method를 정의.  
> > > ▶ `JwtEncoderParameters.from(JwtClaimsSet객체)`로 전달하여 `JwtEncoderParameters` instance 생성 및 `JwtEncoder객체.encode(JwtEncoderParameters객체)`로 `Jwt` instance 생성 및  `getter Method` ( `Jwt객체.getTokenValue()` )를 통해 서명된 `Jwt` 문자열 획득.
> > >
> > > 。권한목적의 커스텀 `Claim`의 값 설정 시 `HTTP Basic Authentication`을 통한 `Authentication` instance에 포함된 `authorities`  배열을 가져와서 `Stream`객체로 변환 후 `Stream객체.map(람다식)`을 통해 순회하면서 `authority`를 추출하여 `Stream객체.collect(Collectors.joining(" "))`를 통해 구분자를 `" "`로 설정하여 하나로 합친 문자열을 반환하여 커스텀 `Claim` 값으로 설정.  
> > > ▶ 해당 커스텀 Claim 생성 시 `JWT`내 `Payload`에서 `"scope" : "ROLE_ADMIN ROLE_DEVELOPER"`로 생성.
> > >
> > > ![](/assets/images/velog/d97d76ecdeb4974f4d060c06465d1b343b99d3a74255c67c92901e9f7a3759ef.png)
> > >
> > > ```java
> > > import org.springframework.security.core.Authentication;
> > > import org.springframework.security.oauth2.jwt.JwtClaimsSet;
> > > import org.springframework.security.oauth2.jwt.JwtEncoder;
> > > import org.springframework.security.oauth2.jwt.JwtEncoderParameters;
> > > import org.springframework.web.bind.annotation.PostMapping;
> > > import org.springframework.web.bind.annotation.RestController;
> > > import java.time.Instant;
> > > import java.util.stream.Collectors;
> > > @RestController
> > > public class JwtAuthenticationResource {
> > >     // JwtEncoder instance를 생성하여 return하는 @Bean Method로 부터 Dependency Injection.
> > >     private JwtEncoder jwtEncoder;
> > >     public JwtAuthenticationResource(JwtEncoder jwtEncoder) {
> > >         this.jwtEncoder = jwtEncoder;
> > >     }
> > >     // API 호출 시 HTTP Request의 HTTP Basic Authentication 정보를 활용해
> > >     // JWT Token을 생성 후 Record instance에 포함하여 HTTP Response로 반환.
> > >     @PostMapping("/authenticate")
> > >     public JwtResponse authenticate(Authentication authentication) {
> > >         return new JwtResponse(createToken(authentication));
> > >     }
> > >     // JWT Token을 생성하는 Method
> > >     private String createToken(Authentication authentication){
> > >         var claims = JwtClaimsSet.builder()
> > >                 // 발급자 이름 정의
> > >                 .issuer("self")
> > >                 // 발급시간 현재시점으로 설정
> > >                 .issuedAt(Instant.now())
> > >                 // 만료시간 30분 설정
> > >                 .expiresAt(Instant.now().plusSeconds(60*30))
> > >                 // 사용자 ID
> > >                 .subject(authentication.getName())
> > >                 // HTTP Basic Authentication에 포함된 authority 정보를 하나의 문자열로 합쳐서 반환 시
> > >                 // 커스텀 Claim의 값으로 설정하여 권한 목적의 Claim 생성
> > >                 .claim("scope",createScope(authentication))
> > >                 .build();
> > >         // Dependency Injection된 JwtEncoder instance를 활용해
> > >         // JwtClaimSet instance를 포함하여 JWT를 생성하여 반환.
> > >         return jwtEncoder.encode(JwtEncoderParameters.from(claims)).getTokenValue();
> > >     }
> > >     // HTTP Basic Authentication에 포함된 authority 정보를 하나의 문자열로 합쳐서 반환하는 Method.
> > >     private String createScope(Authentication authentication) {
> > >         return authentication.getAuthorities().stream()
> > >                 .map(a->a.getAuthority())
> > >                 // Stream 요소를 " "의 구분자로 하나의 문자열로 합쳐서 반환.
> > >                 .collect(Collectors.joining(" "));
> > >     }
> > > }
> > > // JWT Token을 포함하는 Template 역할의 Record
> > > record JwtResponse(String token){};
> > > ```
> > >
> > > ![](/assets/images/velog/b6029eda90bd871d03701f76b99a6689c2c83f1d65888baa292a2320dc69eee9.png)
> > >
> > > 。 해당 `Controller Method`의 `API`로 `HTTP Basic Authentication`을 포함한 `HTTP Request`를 전달하여 호출 시 `HTTP Basic Authentication`를 기반으로 생성된 `JWT`를 `Record` ( = `JwtResponse` )의 `token` field에 포함하여 `HTTP Response`로 반환.
> > >
> > > ![](/assets/images/velog/82154b6a14e8abe9658db9f8d7f1538e4d98489aa9d48b2acbc4cde40bd0787e.png)
> > >
> > > 。 생성된 `JWT`는 다음과 같은 유효한 `signature`를 가진 `header.payload.signature`를 포함한다.  
> > > ▶ `JWT`는 발급시점 ( `iat` )로부터 `1742627427-1742625627` = 1800초만큼 유효.
> > >
> > > ![](/assets/images/velog/940949dbdcd798ac5655ec4a413fd7357669ec11d20f4f0f6e53c8cdd7340cc6.png)
> > >
> > > 。생성된 `JWT`를 **`Bearer JWT토큰`** 양식으로 `HTTP Request`의 `Authetication Header`에 포함하여 전송 시 성공적으로 `Application`의 `Resource`를 반환함을 확인 가능.  
> > > ▶ `HTTP Request`의 `JWT`는 위에서 정의된 `JwtDecoder`에 의해 `Decrypt` 및 유효성검증이 수행된 후 `Resource`의 접근권한여부를 검증.
> > >
> > > > **`JoseHeader`**  
> > > > 。`JWT Header`를 설정하는 역할의 Class
> > > >
> > > > > **`JWT header`의 `header` 요소 종류**  
> > > > > 。`alg` : ( algorithm ) : 서명 알고리즘( Signature Algorithm )  
> > > > > ▶  **Signature Algorithm**은 주로 `Hashing Algorithm`인 `HS512` , `HS256` 등을 사용.
> > > > >
> > > > > 。`typ` : ( Type ) : Token Type  
> > > > > 。`kid` : ( Key ID ) : key의 식별자 ( 제외 가능. )
> > > >
> > > > > **`JoseHeader` Method**
> > > > >
> > > > > ```java
> > > > >   JoseHeader.withAlgorithm(SignatureAlgorithm.RS256)
> > > > >         .type("JWT") // JWT 타입 지정
> > > > >         .keyId("my-key-id") // 키 ID 설정 (옵션)
> > > > >         .build();
> > > > > ```

> > > > 。**`JoseHeader.withAlgorithm(Signature알고리즘 객체)`** : 특정 `Signature Algorithm` (`alg`) instance를 지정한 `JoseHeader` instance 생성.
> > > >
> > > > 。**`JoseHeader객체.type("토큰형식")`** : `JoseHeader` instance에 특정 `Token Type` (`tkp`)을 지정.
> > > >
> > > > 。**`JoseHeader객체.keyId("키ID")`** : `JoseHeader` instance에 특정 `Key ID` (`kid`)를 지정.  
> > > > ▶ 정의안해도된다.
> > > >
> > > > 。**`JoseHeader객체.build()`** : `Configuration`이 정의된 `JoseHeader` instance 생성.

> **`OAuth`를 활용하여 `Spring Application`에서 `Google Drive`의 파일에 Access하여 전달받는 기능 구현**  
> 。`OAuth` Protocol 활용 시 타사의 Application에 사용자 계정정보를 직접 제공하지않아도 타사의 Application의 `Resource`에 안전하게 접근이 가능.  
> ▶ `Google Drive`에 계정정보를 직접 노출하지 않고도 안전하게 연동하여 Resource를 가져올 수 있다.
>
> 。`OAuth`를 통해 `Google`에서 제공하는 로그인 서비스를 추가.  
> 。해당 `Spring Application`은 `Client`의 `Google Drive`에 저장된 파일에 `Access`를 수행하는 `Client Application`.
>
> > **`OAuth`( Open Authorization )** :  
> > 。사용자의 ID와 PW를 직접 제공하지 않아도, 타 Application의 `Resource`에 안전하게 접근할 수 있도록 하는 프로토콜.  
> > ▶ 사용자가 자신의 계정정보를 노출하지 않고도 다른 서비스와 안전하게 연동이 가능.
>
> > **`OAuth` 주요 개념**
> >
> > > **`Resource Owner`** :  
> > > 。`API`를 통해 보호된 `Resource`를 소유한 주체.
> > >
> > > ex) `Google Drive`의 파일을 소유하고 있는 Client

> > > **`Client Application`** :  
> > > 。`Resource Owner` 대신 `API`를 호출하는 Application
> > >
> > > ex) `Google Drive` 파일에 접근하고자 하는 `Spring Application`  
> > > ex) `Google` 로그인 서비스를 이용하는 웹사이트

> > > **`Resource Server`** :  
> > > 。`API`를 제공하고, 인증된 `Access Token`을 포함한 `HTTP Request`만 허용하는 Server
> > >
> > > ex) 접근하려는 `Google Drive` 파일을 보관하는 Server( = `Google Drive` )

> > > **`Authorization Server`** :  
> > > 。Client의 인증을 담당 및 인증된 Client에 대해 `Access Token`을 발급하는 `Server`
> > >
> > > ex) `Google OAuth Server` 

> > **`OAuth` 관련 의존성 추가**
> >
> > ```gradle
> > implementation 'org.springframework.boot:spring-boot-starter-web'
> > implementation 'org.springframework.boot:spring-boot-starter-oauth2-client' 
> > ```
> >
> > 。`OAuth2 Client` , `Spring Web` 추가.
>
> > **Application의 Test를 위한 `Google` 개발자 자격증명 생성**

                    [Google Firebase 활용사례](/posts/web-gis-application---gis-web-application-0a3f3d4d375f/)

> > > **[Google API Console](https://console.cloud.google.com/projectselector2/apis/dashboard?supportedpurview=project)에 접속하여 Google Cloud Project 생성**
> > >
> > > ![](/assets/images/velog/2648641a625db0c5a7bf430df4223ff070c3988432bad56ee6c8c21e475b6c0e.png)
> > >
> > > 。프로젝트 구성에서 앱정보와 대상 ( **외부** ) 등을 설정 후 생성완료.
> > >
> > > ![](/assets/images/velog/c9ae7673af55565c831251fe1372a4be7b8acbbe5c070f7e0e514f837b4f2ce9.png)
> > >
> > > 。이후 데이터 액세스에서 범위 추가 또는 삭제 ( `ADD OR REMOVE SCOPE` )로 접속하여 이메일정보와 프로필정보에 대한 액세스를 허용하도록 `SCOPE`를 설정.
> > >
> > > ![](/assets/images/velog/5f841503cacf4ccaefbe6ca76ea5ca486d8508fcae4588c8952a0871ace8aead.png)
> >
> > > **`OAuth` 클라이언트 ID 생성**
> > >
> > > ![](/assets/images/velog/4a428b120cda97176de0ec1565c04bb438201c0226e3fc7314fe5b31e6eff936.png)
> > >
> > > 。`클라이언트 - 클라이언트만들기` 순으로 접속.
> > >
> > > ![](/assets/images/velog/ddbe096119d9188eaf6863fbaad66bb90ed32cd1fa013408eb4ea6d178a166d2.png)
> > >
> > > 。`어플리케이션 유형`을 웹 애플리케이션으로 지정 후 `승인된 리디렉션 URI`에서 로컬서버의 URI( `http://localhost:8080/login/oauth2/code/google` )를 입력.  
> > > ▶ `Application`을 `Local환경`에서 실행 시 지정해야한다.
> > >
> > > ![](/assets/images/velog/8e3806c2ed46e9e2a6415a7c37faa0e3d509bde9e797c07702fdb03cf70fa535.png)
> > >
> > > 。다음처럼 `OAuth Client ID`가 성공적으로 생성되어 `ID`와 `Secret`이 제공됨.
>
> > **`Spring Application`에 생성한 `OAuth Client` 계정 등록하기**  
> > 。`application.properties`에서 다음 구문을 기입하여 위 과정에서 생성한 `OAuth Client`를 등록.
> >
> > ```
> > spring.security.oauth2.client.registration.google.client-id=OAuth클라이언트ID
> > spring.security.oauth2.client.registration.google.client-secret=OAuth클라이언트Secret
> > ```

> > **`Spring Application`에서 로그인이 수행 될 경우 접근될 기본 Resource 생성**
> >
> > ```java
> > import org.springframework.security.core.Authentication;
> > import org.springframework.web.bind.annotation.GetMapping;
> > import org.springframework.web.bind.annotation.RestController;
> > @RestController
> > public class BasicResource {
> >     @GetMapping("/")
> >     public Authentication home(Authentication authentication) {
> >         return authentication;
> >     }
> > }
> > ```
> >
> > ▶`localhost:8080/` 접속 시 `HTTP Request`의 `Authentication Header`의 `Authentication` instance가 `AuthenticationManager`을 통해 인증을 거친 후  `principal, authorities, credentials` 정보를 return.

                      [Spring Security 인증원리](/posts/spring-boot-3-spring-framework-6-section-18-spring-security-ea6a550635d8/)

> > **`Spring Application`에서 `Google`을 이용한 로그인 기능 구현하기**  
> > 。`@Configuration Class`에서 `HttpSecurity` instance의 Configuration을 수행 후 `SecurityFilterChain` instance를 return하는 `@Bean Method`를 생성.  
> > ▶ 해당 `HttpSecurity객체.oauth2Login(Customizer.withDefaults())`를 설정하여 `Spring Security`에서 `Oauth 2.0` 로그인 기능을 활성화.  
> > ▶ 다음 설정을 끝낸 후 `localhost:8080/login` 접속 시 해당 API를 보호하기위해 등록된 `OAuth2 Provider` ( ex. `Google` )에 의해 로그인옵션이 자동으로 표시됨.
> >
> > ```java
> > @Configuration
> > public class JwtSecurityConfiguration {
> >     @Bean
> >     public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
> >         return http.oauth2Login(Customizer.withDefaults()).build();
> >     }   
> > }
> > ```
> >
> > ![](/assets/images/velog/3752c6bff9a58dd0abb4db7e36af97730dce6bbbe50be691f206c922de7e9b87.png)
> >
> > ![](/assets/images/velog/9d8b7cfde0232b940703bb67515c985b7325ccb3d54c5796f8d5ca8e7f722651.png)
> >
> > ![](/assets/images/velog/59678257c43f367779061e3458c116f4ff78461a0d8dbad72eaf4f2ee3a61406.png)
> >
> > ![](/assets/images/velog/27510cf355294f0b61b3d29ddbfed866122e6a72ac03ae78fb89d688f33cf45b.png)
> >
> > 。 `Google`을 이용한 로그인을 통해 `OAuth`의 `OAuth2 Provider`에 의해 `Spring Application`의 보호된 `API`에 접근 가능.  
> > ▶ 다음은 `localhost:8080/`에 mapping된 `Controller Method`에 의해 `HTTP Response`로 return된 `Authentication` instance
>
> > **로그아웃 수행**  
> > 。`localhost:8080/logout` 입력 시 로그아웃을 수행하게 된다.
> >
> > ![](/assets/images/velog/fc86422457c9e3e8e223b2aba64eb9bc455dd9965c3f4cd2a1a140f6c534577a.png)
