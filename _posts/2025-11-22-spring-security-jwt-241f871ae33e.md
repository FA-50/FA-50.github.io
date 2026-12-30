---
title: Spring Security - Nimbus-jose-jwt를 활용한 JWT 발급 및 검증기능
date: 2025-11-22 20:31:37 +0900
categories:
- Spring Security
tags: []
permalink: /posts/spring-security-jwt-241f871ae33e/
math: true
render_with_liquid: false
velog_id: 7b341708-6f61-4749-914f-7a7f1be85aa9
last_modified_at: 2026-12-18 23:08:56 +0900
fa50_velog: true
fa50_links: {"Encoding-Hashing-Encryption-대칭키암호화-AES-비대칭키암호화-RSA": "/posts/encoding-hashing-encryption---aes---rsa-8d293588b763/", "Spring-Security-JWT를-검증하는-필터-구현": "/posts/spring-security-jwt-a41682471a7c/", "application.yml-관련-어노테이션-Value-ConditionalOnProperty-ConfigurationProperties-EnableConfigurationProperties-Profile": "/posts/application-yml-----value-conditionalonproperty-configurationpropertie-5c52740b93ec/"}
---
> **`JWT 발급` 절차**
<BR>
>- **`JWT` 생성**
   。`로그인`한 `계정`을 기반으로 사용자 자격증명 ( `Credential` ) , 사용자 데이터 ( `payload` ) , `RSA 키쌍`을 인코딩하여 `JWT` 생성.
          <br>
>- **`JWT`를 `HTTP Request`의 `Authentication Header`의 일부로서 전송.**
          。`Authorization:Bearer JWT코드`
          <BR>
>- **`서버`에서 전송된 `JWT`를 Decoding**
 。`JWT`는 암호화가 적용되어 있으므로, `Encoding`된 `JWT`를 `Decoding` 시 `RSA 키쌍`을 필요로 한다.
  
            
  > **`nimbus 의존성` 추가**
>- **`spring-boot-starter-oauth2-resource-server`**
  。`Spring Boot Application`을 `Spring Security`와 통합하여 `OAuth 2.0 Resource Server`로 설정하는 Library.
            <span>
     。해당 `라이브러리`에 대한 `의존성` 추가 시 `Nimbus JOSE+JWT` `라이브러리`도 추가
              <span>
 >`implementation 'org.springframework.boot:spring-boot-starter-oauth2-resource-server'`
            
      
 > **`@Configuration Class`에 `JWT Encoder` 및 필요한 `Spring Bean` 정의하기**
    。`KeyPair` , `RSAKey` , `JWKSource` , `JwtDecoder` , `JwtEncoder`를 각각 `Spring Bean`으로 등록
  >```java
@Configuration
@RequiredArgsConstructor
public class KeyConfiguration {
	private final PojoJwtProperties pojoJwtProperties;
	@Bean
	public KeyPair generateKeyPair() throws NoSuchAlgorithmException {
		// RSA 알고리즘을 사용하는 KeyPairGenerator 설정 및 Key객체 생성하여 SpringBean으로 등록
        // Key 크기 : 2048bit 설정
		KeyPairGenerator keyPairGenerator = KeyPairGenerator.getInstance("RSA");
        keyPairGenerator.initialize(2048);
		return  keyPairGenerator.generateKeyPair();
	}
	@Bean
	// Spring Bean에 등록된 KeyPair을 매개변수로 의존성주입
	public RSAKey generateRSAKey(KeyPair keyPair){
		String keyId = pojoJwtProperties.getJwtProperties().keyId();
		return new RSAKey
			// Public Key객체를 RSAPublicKey로 casting하여 설정.
			.Builder((RSAPublicKey)keyPair.getPublic())
			// Private Key 객체를 RSAPrivateKey로 casting하여 설정.
			.privateKey((RSAPrivateKey)keyPair.getPrivate())
			// application.yml에 설정한 Key ID를 가져오기
			.keyID(keyId)
			.build();
	}
	@Bean
	// Spring Bean에 등록된 RSAKey를 매개변수로 의존성주입
	public JWKSource generateJWKSource(RSAKey rsaKey){
		JWKSet jwkSet = new JWKSet(rsaKey);
		return (((jwkSelector, securityContext) -> jwkSelector.select(jwkSet)));
	}
	@Bean
	// Spring Bean에 등록된 RSAKey를 매개변수로 의존성주입
	public JwtDecoder jwtDecoder(RSAKey rsaKey) throws JOSEException {
		return NimbusJwtDecoder.withPublicKey(rsaKey.toRSAPublicKey()).build();
	}
	@Bean
	// Spring Bean에 등록된 JWKSource<SecurityContext>를 매개변수로 의존성주입
	public JwtEncoder jwtEncoder(JWKSource<SecurityContext> jwkSource) throws JOSEException {
		return new NimbusJwtEncoder(jwkSource);
	}
}
  >```
                
            
>**[`RSA 암호화 알고리즘`](https://velog.io/@wjdtn747/Encoding-Hashing-Encryption-%EB%8C%80%EC%B9%AD%ED%82%A4%EC%95%94%ED%98%B8%ED%99%94-AES-%EB%B9%84%EB%8C%80%EC%B9%AD%ED%82%A4%EC%95%94%ED%98%B8%ED%99%94-RSA)을 설정한 `KeyPairGenerator`를 통해 `Key Pair 객체`를 생성하여 `Spring Bean`으로 등록**          
 。`@Configuration Class`에  `@Bean Method` 정의
            <span>
  。`RSA` 암호화 알고리즘을 통해 `Public Key` , `Private Key`로 구성된 `Key Pair` 객체를 생성하여 `Spring Bean`으로 등록
                ▶ `KeyPair`을 필요로하는 `Method`의 매개변수로 자동으로 `의존성 주입`
  >```java
@Bean
	public KeyPair generateKeyPair() throws NoSuchAlgorithmException {
		// RSA 알고리즘을 사용하는 KeyPairGenerator객체 생성 및 Key 크기 : 2048bit 설정
		KeyPairGenerator keyPairGenerator = KeyPairGenerator.getInstance("RSA");
        keyPairGenerator.initialize(2048);
		return  keyPairGenerator.generateKeyPair();
	}
  >```
▶  `RSA 알고리즘`으로 생성된 `2048 bit` 크기의 `Public Key`, `Private Key`를 포함한 `KeyPair 객체`가 생성되어 `Spring Bean`으로서 등록
              
              
              
              
 > **`KeyPair`** : `import java.security.KeyPair;`             
    。`KeyPairGenerator객체.generateKeyPair()`를 통해 생성된 `Public Key`, `Private Key`로 구성된 `Key Pair`객체.
>- **`KeyPair객체.getPublic()`** : 
                  。`Key Pair`객체의 `Public Key`를 호출하는 Method.
      <br>
>- **`KeyPair객체.getPrivate()`** : 
                  。`Key Pair`객체의 `Private Key`를 호출하는 Method.

    
> **`KeyPairGenerator`** : `import java.security.KeyPairGenerator;`
。`Java`에서 `KeyPair객체` = 비대칭키 ( `Public Key`, `Private Key` )를 생성 시 활용하는 Class.
                ▶ `RSA` , `EC` 등의 암호화 알고리즘에 적합한 `Key Pair`을 생성 가능.
>- **`KeyPairGenerator.getInstance("RSA")`** : 
                。특정 `암호화 알고리즘`을 기반으로하는 `KeyPairGenerator 객체`를 생성. 
                ( `"RSA", "EC" , "DSA"` 등 )
  ex) `KeyPairGenerator keyPairGenerator = KeyPairGenerator.getInstance("RSA");`
                  <span>
              。**해당 암호화 알고리즘이 없을 경우의 `Exception`을 반드시 정의**
                    ▶ `try ~ catch`문 또는 `throws NoSuchAlgorithmException` 정의
                <br>
>- **`KeyPairGenerator객체.initialize(키크기)`** : 
                。`KeyPairGenerator객체`의 생성할 `Key 크기`를 설정.
                ▶ `2048` 설정 시 `2048 bit`의 `Key`가 생성됨.
                <BR>
>- **`KeyPairGenerator객체.generateKeyPair()`** : 
                。비대칭키( `Public Key` + `Private Key` 쌍 )를 포함한 `KeyPair` 객체로서 생성.
              
              
              
              
              
              

              
> **생성될 `Public Key`의 `KeyID`를 `application.yml`에 정의 및 가져오기**
。`application.yml`에 `개인정보`를 `정적`으로 저장하면 안되므로 `placeholder`를 통해 `사용자`에 의해 `동적`으로 `환경변수`를 설정하여 입력받도록 설정
    ▶ 해당 `key id`로 `KeyPairGenerator`에 의해 생성된 `Public Key`는 향후 `JWT 토큰 검증` 시 식별되어 사용됨
                    <span>
    。 추가적으로 `AccessToken`과 `RefreshToken`의 `만료시간`을 `yml파일`에 지정하여 `개발자`가 `소스코드`를 수정하지않아도 단순하게 `yml파일`을 수정하여 `만료시간`을 수정하도록 설정
>```java
jwt:
  keyId: ${ketId:TopOfTheHeadKey}
  accessTokenExpiration: ${accssTokenMinute:5}
  refreshTokenExpiration: ${refreshTokenMinute:720}
>```
。`@ConfigurationProperties`를 통해 해당 값을 가져오기
[@ConfigurationProperties](https://velog.io/@wjdtn747/application.yml-%EA%B4%80%EB%A0%A8-%EC%96%B4%EB%85%B8%ED%85%8C%EC%9D%B4%EC%85%98-Value-ConditionalOnProperty-ConfigurationProperties-EnableConfigurationProperties-Profile)
>```java
@ConfigurationProperties(prefix = "jwt")
public record JwtProperties(
                    String keyId, 
                    Long accessTokenExpiration, 
                    Long refreshTokenExpiration
                    ) {
}
>```
>```java
@Getter
@Component
@RequiredArgsConstructor
@EnableConfigurationProperties(JwtProperties.class)
public class PojoJwtProperties {
	private final JwtProperties jwtProperties;
}
>```
              
              
              
              
> **`KeyPair 객체`를 `의존성 주입` 받아서 `RSAKey 객체` 생성 후 `Spring Bean`으로 등록** :  `import com.nimbusds.jose.jwk.RSAKey;`
   。 `Nimbus JOSE+JWT` 라이브러리를 활용하여 `RSAKey 객체` 생성.
              <span>
  。`@Configuration Class` 내 `@Bean Method`를 정의하여 `Spring Bean`으로 주입된 `KeyPair객체`를 기반으로  `Private Key`, `Public Key`, `Key ID`를 각각 설정하여  `RSAKey 객체`를 생성 후 `Spring Bean`으로 등록
   >```java
@Configuration
@RequiredArgsConstructor
public class KeyConfiguration {
	private final PojoJwtProperties pojoJwtProperties;
	@Bean
	// Spring Bean에 등록된 KeyPair을 매개변수로 의존성주입
	public RSAKey generateRSAKey(KeyPair keyPair){
		String keyId = pojoJwtProperties.getJwtProperties().keyId();
		return new RSAKey
			// Public Key객체를 RSAPublicKey로 casting하여 설정.
			.Builder((RSAPublicKey)keyPair.getPublic())
			// Private Key 객체를 RSAPrivateKey로 casting하여 설정.
			.privateKey((RSAPrivateKey)keyPair.getPrivate())
			// application.yml에 설정한 Key ID를 가져오기
			.keyID(keyId)
			.build();
	}
}
   >```
                
                
                

                
  > **`RSAKey`** : `import com.nimbusds.jose.jwk.RSAKey;` : 
      。`Nimbus JOSE+JWT` 라이브러리에서 `RSA`기반 `JWK`( JSON Web Key )를 다루는 `클래스`
    <span>
      。`RSA` 암호화 알고리즘으로 생성한 `KeyPair` instance의 `Public Key`와 `Private Key`를 `JWK Format`으로 변환하는 역할을 수행.
        ▶ 생성된 `JWK`는 `JWT` 검증시 사용.
<br>
>- **`RSAKey객체.Builder( RSAPublicKey객체 )`**
    。`RSAPublicKey 객체`를 기반으로 `빌더 패턴`으로 `RSAKey 객체` 생성.
       ▶  `(RSAPublicKey)keyPair.getPublic()`
                  <span>
    。`RSAKey객체.privateKey()` , `RSAKey객체.keyID()` 등의 추가 정의 없이 `RSAKey객체.Builder( RSAPublicKey객체 )`만 사용 시 `Public Key`만 포함된 `JWK 객체` 생성.
                    <br>
>- **`RSAKey객체.privateKey( RSAPrivateKey객체 )`**
         。`RSAKey 객체`에 `RSAPrivateKey 객체`를 `Private Key`으로서 포함하는 `메서드`
             ▶ **`비대칭키 암호화`를 통해 `Public Key`를 통해 암호화된 `JWT Signature`의 검증수행 시 `Private Key`가 필요**하므로, 해당 `메서드`를 통해 `JWK`에 `Private Key`를 추가.
            ▶  `(RSAPrivateKey)keyPair.getPrivate()`
        <span>
         。`RSAKey객체.Builder()`에 추가 정의 후 `.build()`를 추가 선언하여 `Private Key`가 추가정의된 `RSAKey 객체` 생성.
          <br>
>- **`RSAKey객체.toRSAPublicKey()`** : 
          。`RSAKey 객체`를 `RSAPublicKey` type의 객체로 변환
          <br>
>- **`RSAKey객체.keyID(ID문자열)`**
          。`JWK`의 고유식별자 ( `kid` )를 지정 시 사용.
         ▶ `Authetication Server`에서 `JWKSet`을 통해 여러개의 `RSAPublicKey`를 관리하므로 `kid`를 지정.
          ▶ `kid`를 정의할경우, 차후 **`JWT Signature`의 검증 시 특정 `Key`의 선택 시 `식별`에 유용함**.
<br>
>- **`RSAKey객체.build()`**
          。추가 설정된 `RSAKey 객체`를 생성.
                
                


   
                  
                  
                  
                  
> **`RSAKey 객체`를 `의존성 주입` 받아서 `JWKSource` ( JSON Web Key Source )을 생성 후 `Spring Bean`으로 등록**
  。`Spring Bean`으로 주입된 `RSAKey 객체`를 통해 `JWKSet 객체`를 생성 후 `JWKSource 객체`를 생성하는 `@Bean Method` 정의
  <SPAN>
  。`JWKSet 객체`는 `함수형 인터페이스`인 `JWKSource 인터페이스`의 `추상메서드`를 구현 시 활용
    <span>
 。 `Abstract Method get()`를 상속 및 구현한  `JWKSource Interface 구현체`를 생성 
      <span>
    。 `Abstract Method get()` 구현 시 `JWKSet`으로부터 `매개변수`로 주입된 `JWKSelector`를 활용해 `JWKSet`으로부터  `JWT`의 검증을 위해 적절한 `Public Key`를 포함하는 `JWK`를 선택하여 `List<JWK>`로 반환.
     ▶ `추상메서드` 구현 시 `JWKSelector.select(JWKSet객체)`를 return하도록 설정
>```java
@Bean
	// Spring Bean에 등록된 RSAKey를 매개변수로 의존성주입
	public JWKSource generateJWKSource(RSAKey rsaKey){
		JWKSet jwkSet = new JWKSet(rsaKey);
		JWKSource jwkSource = new JWKSource(){
			@Override
			public List<JWK> get(JWKSelector jwkSelector, SecurityContext securityContext){
    // // JWKSet 객체로부터 JWKSelector를 통해 특정조건에 부합하는 JWK를 선택하여 List<JWK>로 반환.
				return jwkSelector.select(jwkSet);
			}
		};
		return jwkSource;
	}
>```
 。`JWKSource Interface 구현체`를 생성 시 `람다식`을 통해 간단하게 표현 가능.
>```java
@Bean
	// Spring Bean에 등록된 RSAKey를 매개변수로 의존성주입
	public JWKSource generateJWKSource(RSAKey rsaKey){
		JWKSet jwkSet = new JWKSet(rsaKey);
		return (((jwkSelector, securityContext) -> jwkSelector.select(jwkSet)));
	}
>```
    
    
    

>  **`JWK` ( JSON Web Key )**
        。`Public Key` 정보를 `JSON Format`으로 표현한 데이터구조.
        ▶ `Private Key`로 서명된 `JWT Signature`의 검증을 수행하기 위해서 `Public Key`가 필요하므로 주로 `RSA`방식의 `JWT`의 `Signature`를 검증 시 활용.      
  <BR>        
> **`JWKSet`** : 
。여러 개의 `JWK`를 하나로 묶어 관리하는 객체
<BR>
 >- **`JWKSet.toJSONObject()`** : 
     。`JWKSet객체`를 `Object객체`로 `JSON Conversion`
     <br>
>- **`JWKSet.getKeyByKeyId(kid)`** : 
     。`JWKSet`이 포함한 특정 `kid`를 가진 `Public Key`를 포함하는 `JWK`를 검색하여 return.
     ▶ `OAuth2.0 Authentication Server`에 특정 `Public Key`의 `JWK`를 제공 시 사용.
  
  
> **`JWKSource`** : 
       。**`JWT`의 `발급` 및 `검증`을 수행 시 활용**하는 `함수형 인터페이스`.
       ▶ `JWT`를 처리하는 `Business logic`를 추상화.
  <span>
    。 `람다식`을 통해 `추상메서드 get()`을 구현하면서 `구현체` 생성
       <span>
       。`JWT`의 검증 수행 시 `JWKSource`에 의해 `JWT 검증`에 필요한 `Public Key`를 제공.
>```java
public interface JWKSource<C extends SecurityContext> {
    List<JWK> get(JWKSelector var1, C var2) throws KeySourceException;
}
>```
>- **`get(JWKSelector var1, C var2)`**
         。 `JWT`의 검증을 위해 적절한 `Public Key`를 포함하는 `JWK`를 찾는 역할을 수행하는 `JWTSource Interface`의 `Abstract Method`.
         ▶ 선택한 `JWK`를 `List<JWK>` type으로 반환
         <span>
         。`JWKSelector 객체`를 이용하여 특정 조건을 만족하는 `JWK`를 선택하도록 `Filtering`을 수행.

> **`JWKSelector`**
           。복수 이상의 `JWK` 중 특정 조건을 만족하는 `JWK`를 선택하는 역할을 수행.
           ▶ 복수 이상의 `JWK`가 존재하는 경우 `JWK`의 `kid`를 기반으로 특정 `JWK`를 선택.
>- **`JWKSelector.select(JWKSet객체)`**
           。`JWKSet`에서 특정 조건에 부합하는 `JWK`를 선택하여 Return.
    
    
    
    
    
    
    

> **`JWT`의 `디코딩` 및 `검증`을 수행하는 `JwtDecoder객체`를 `Spring Bean`으로 등록**
 。`JwtDecoder객체` 의 경우 `구현체`인 `NumbusJwtDecoder`의 `NumbusJwtDecoder.withPublicKey(RSAPublicKey객체)` `메서드`를 통해 생성하여 `Spring Bean`으로 등록
    <br>
 >- **`NimbusJwtDecoder.withPublicKey(RSAPublicKey객체)`** : 
 。`사용자`의 `RSAPublicKey객체`를 인자로 전달하여 `Base64`로 `인코딩`된 `JWT`를 `디코딩` 후 `Signature`의 `유효성검증`을 수행하는 `NimbusJwtDecoder 객체`를 생성하는  `static method`
>```java
// Spring Bean에 등록된 RSAKey를 매개변수로 의존성주입
    @Bean
    public JwtDecoder jwtDecoder(RSAKey rsaKey) throws JOSEException {
        return NimbusJwtDecoder.withPublicKey(rsaKey.toRSAPublicKey()).build();
    }
>```
 >- **`JwtDecoder객체.decode(JWT토큰)`**
           。`Bearer 접두사`를 제거한 `JWT 토큰`을 인자로 전달 시 `JWKSource`에 사전에 등록되어 `JWT 검증`에 필요한 `Public Key`를 제공받아서 `JWT토큰`의 `Signature`, `exp`, `iat` 등을 모두 검증하는 `메서드`
    ▶ 해당 `JWT`의 `유효성 검증`을 수행하여 `만료여부`도 판단.
    ▶ 해당 `JwtDecoder`는 `JWT 토큰 서명`의 `검증`에 필요한 `Public Key`를 참조하여 해당 서버의 `Public Key`로 발급한 `JWT토큰`인지 `검증`을 수행
           <SPAN>
          。`Oauth 2.0 Server`에서 활용하는 경우  `Spring Security`는 `OAuth2.0 Resource Server`로 동작 시 `JWT Token`을 자동으로 검증하지만, 기본 설정으로 `JWT`를 검증하는 `JWK Set`을 알 수 없으므로, `auth server`에서 제공하는 `공개키`인 `JWK Set`를 통해 `Private Key`로 서명된 `JWT 서명`을 검증.
>```java
@Bean
    public JwtDecoder jwtDecoder() {
        return NimbusJwtDecoder.withJwkSetUri("https://auth-server-url/.well-known/jwks.json").build();
    }
>```
   ▶ `OAuth2.0`의 `Public Key`를 사용하는 경우 다음처럼 설정 
    
> **`JWT Encoder`를 `Spring Bean`으로 등록**
    。`RSA 암호화 알고리즘`을 통한 `Encrypt`하여 `JWT`를 생성하는 `JWT Encoder` 구현.
           <span>
   。`JWKSource 객체` 를 `주입`받아 `JwtEncoder 인터페이스`의 `구현체`인 `NimbusJwtEncoder 객체`를 생성하여 `Spring Bean`으로 등록하는 `@Bean Method` 생성
>```java
// Spring Bean에 등록된 JWKSource<SecurityContext>를 매개변수로 의존성주입
    @Bean
    public JwtEncoder jwtEncoder(JWKSource<SecurityContext> jwkSource){
        return new NimbusJwtEncoder(jwkSource);
    }
>```

             
> **`JwtEncoder`**
    。`JWT`를 생성(`Encrypt`)하는 역할을 수행하는 `인터페이스`
             ▶ 기본 `구현체`로서 `NimbusJwtEncoder`를 제공.
<span>
 。`JwtDecoder`와 함께 사용 시 `JWT` 기반의 `Authentication System`을 구현가능.
             <br>
>- **`JwtEncoder.encode(JwtEncoderParameters객체)`** : 
             。`JwtEncoderParameters 객체`를 매개변수로 전달받아 `JWT`를 생성하여 반환하는 `메서드`
             ▶ `JWT`의 내용 ( `Claims` ) , 서명 ( `Signature` )를 포함하여 `JWT`를 생성.

  
>**`NimbusJwtEncoder`** : 
     。`Spring Security`에서 제공하는 `JwtEncoder`의 `구현 Class`
               ▶ `RSA`등의 암호화 알고리즘을 활용한 `JWT`의 생성이 가능.
               <span>
   。생성자에 `JWKSource 객체`를 전달하여 `NimbusJwtEncoder 객체`를 생성 가능 
                 
                 
                 
                 
> **`JWT` `발급` 및 `검증` 용도의 `JWT Class` 생성 및 `Spring Bean`으로 등록**
。`로그인` 시 `검증`이 끝난 경우 해당 `클래스`를 통해 `클라이언트`에게 `계정`의 `ID`를 `식별자`로 하는 `JWT 토큰`을 발급하여 반환
                 <span>
。`Request`의 `Authorization Header`에 포함된  `JWT 토큰`을 받아서 사전에 `Spring Bean`으로 등록한 `JwtDecoder객체.decode(Bearer가 제거된 토큰)`을 통해 `검증`을 수행
    ▶ 해당 `JwtDecoder`는 `JWKSource`를 통해 `검증`에 필요한 `Public Key`를 참조하여 해당 서버의 `Public Key`로 발급한 `JWT토큰`인지 `검증`을 수행
         ▶ `JWT`의 `검증 목적`의 `Filter 구현체`에서 해당 `검증기능`을 사용
                   [JWT를 검증하는 필터](https://velog.io/@wjdtn747/Spring-Security-JWT%EB%A5%BC-%EA%B2%80%EC%A6%9D%ED%95%98%EB%8A%94-%ED%95%84%ED%84%B0-%EA%B5%AC%ED%98%84)
 >```java
@Component
@RequiredArgsConstructor
public class JwtService {
	private final JwtEncoder jwtEncoder;
	private final JwtDecoder jwtDecoder;
    private static final String ACCOUNTID_CLAIM_KEY = "accountId";
    private static final String ROLE_CLAIM_KEY = "role";
	private static final String EMAIL_CLAIM_KEY = "email";
	private final AccountRepository accountRepository;
	// JWT 토큰 발급
	public String issue(UUID accountId, Long expirationMinute){
        Account foundedAccount = accountRepository.findByIdOrThrow(accountId);
		var claims = JwtClaimsSet
			.builder()
			.subject(accountId.toString())
            .claim(ACCOUNTID_CLAIM_KEY,accountId.toString())
			.claim(ROLE_CLAIM_KEY, foundedAccount.getRole().toString())
			.claim(EMAIL_CLAIM_KEY, foundedAccount.getEmail())
			.issuer("all4runner")
			.issuedAt(Instant.now())
			.expiresAt(Instant.now().plusSeconds(60 * expirationMinute))
			.build();
		return jwtEncoder
        // 수집된 Claim 정보로 정적팩토리메서드로 JwtEncoderParameters 객체 생성 후
        // 해당 객체를 기반으로 JWT 토큰 생성하여 반환
			.encode(JwtEncoderParameters.from(claims))
			.getTokenValue();
	}
	// JWT 토큰 검증
	public boolean validate(String token){
		try {
			// 여기서 Signature, exp, iat 등을 모두 검증
			jwtDecoder.decode(token);
			return true;
		} catch (JwtException e) {
			// 서명 불일치, 만료, 포맷 오류 등 모든 예외
			return false;
		}
	}
	// Jwt Token Id 가져오기
	public Long parseId(String token){
		return Long.valueOf((String)jwtDecoder
			.decode(token)
			.getClaims()
			.get(ACCOUNTID_CLAIM_KEY));
	}
    // 로그인 시 구현된 JWT 필터에서 검증이 다 끝난 경우 해당 Token의 Claims 정보를 기반으로
    // SecurityContext에 등록할 UserDetail 구현체
    public DefaultCurrentUser getUserDetailFromToken(String token){
		Map<String,Object> claims =  jwtDecoder
			.decode(token)
			.getClaims();
		UUID accountId = UUID.fromString(
			claims.get(ACCOUNTID_CLAIM_KEY).toString()
		);
		String email = claims.get(EMAIL_CLAIM_KEY).toString();
		AccountRole role = AccountRole.valueOf(
			claims.get(ROLE_CLAIM_KEY).toString()
		);
		return new DefaultCurrentUser(
				accountId,
				email,
				role
		);
	}
}
>```
。 `getUserDetailFromToken(String token)`는 [JWT 필터](https://velog.io/@wjdtn747/Spring-Security-JWT%EB%A5%BC-%EA%B2%80%EC%A6%9D%ED%95%98%EB%8A%94-%ED%95%84%ED%84%B0-%EA%B5%AC%ED%98%84)에서 검증이 완료된 `Jwt 토큰`의 `Claims`를 기반으로 `UserDetail 구현체`를 생성하여 반환
                   ▶ 이후 해당 `UserDetail 구현체`를 기반으로 `AuthenticationToken 클래스 객체`를 생성하여 `SecurityContext`에 등록
                 
                 
> **`Jwt`** :
  `org.springframework.security.oauth2.jwt.Jwt`
。`Spring Security`에서 `JWT`를 다룰때 사용하는 Class
  ▶ `JWT Token`의 `Header` , `Claims` , `Signature`를 포함하는 `Jwt` instance를 생성하여 활용.
>```java
public final class Jwt {
    private final String tokenValue;   // 서명된 JWT 문자열
    private final Instant issuedAt;    // 발급 시간
    private final Instant expiresAt;   // 만료 시간
    private final Map<String, Object> headers;  // JWT 헤더 (alg, typ 등)
    private final Map<String, Object> claims;   // JWT 페이로드 (sub, exp, roles 등)
  	public String getTokenValue();         // 서명된 JWT 문자열 가져오기
	public Instant getIssuedAt();          // 발급 시간 가져오기
	public Instant getExpiresAt();         // 만료 시간 가져오기
	public Map<String, Object> getHeaders();  // JWT 헤더 가져오기
	public Map<String, Object> getClaims();   // JWT 페이로드(Claims) 가져오기
}
>```
                 
> **`JwtEncoderParameters`** : 
      。`Spring Security`에서 `JWT`를 생성 시 필요한 Parameter( `Claim`, `Header` 등 )를 포함하는 용도의 Class.
           ▶ 주로 `JwtEncoder객체.encode(JwtEncoderParameters객체)` method의 매개변수로 전달되어 `JWT`를 생성 시 활용됨.
           <span>
       。`JwtClaimSet 객체`를 추가하여 사용자정보 ( `이름`, `권한`, `발급시간` ), `expire date` 등의 `Claims`를 설정.
       。`JoseHeader 객체`를 추가하여 `JWT Header`를 설정 가능.
     <br>
>- **`JwtEncoderParameters.from(JoseHeader객체,JwtClaimsSet객체)`**
             。`JwtEncoder`를 통해 `JWT`를 `encrypt` 하여 생성 시 필요한 parameter( `JoseHeader`, `JwtClaimsSet` )를 설정하는 역할을 수행하는 `JwtEncoderParameters`의 `static` method
             ▶ 해당 parameter를 포함한 `JwtEncoderParameters` instance를 생성하여 반환.
   <SPAN>
。설정된 `JwtEncoderParameters객체`는 `JwtEncoder객체.encode(JwtEncoderParameters객체)`를 통해 `JWT`로 생성

     
> **`JwtClaimSet`** : 
             。`JWT`의 `Claims` 정보를 포함하는 용도로 사용되는 Class.
             ▶  `JWT`에사용자정보 ( 이름, 권한, 발급시간 ), `expire date`을 포함할 수 있다.
             <span>
             。`JWT`이 전달하는 `Claim`을 지시하는 `JSON Object`로서 활용됨.
               <br>
> **`JWT payload`의 `Claim` 종류**
 。`iss` : ( issuer ) : 발급자 
 。`sub` : ( subject ): 사용자 ID 
 。`aud` : ( audiance ) : 대상자
 。 `exp` : ( expiration ) : 토큰만료시간
。 `iat` ( Issued at ) : 토큰발급시간
 >```java
JwtClaimsSet.builder()
        .issuer("my-app") // 발급자 설정
        .subject("user123") // 사용자 ID
        .issuedAt(Instant.now()) // 발급 시간
        .expiresAt(Instant.now().plusSeconds(60*60)) // 만료 시간 (1시간)
        .claim("roles", List.of("USER", "ADMIN")) // 사용자 역할 추가
        .claim("email", "user@example.com") // 추가 클레임
        .build();
  >```
>- ** `JwtClaimsSet.builder()`** : 
               `JwtClaimsSet 객체` 생성
             <br>
>-  **`JwtClaimsSet객체.issuer("발급자(iss)명칭")`** : 
               `JwtClaimsSet 객체`에 발급자 추가.
          <br>
>-  **`JwtClaimsSet객체.subject("사용자ID(subject)")`** : 
            `JwtClaimsSet 객체`에 사용자ID 추가.
          <br>
>-  **`JwtClaimsSet객체.issuedAt(Instant.now())`** : 
            `JwtClaimsSet 객체`에 발급시간(`iat`) 추가
            <br>
>- **`JwtClaimsSet객체.expiresAt(Instant.now().plusSeconds(60 * 60))`** : 
              `JwtClaimsSet 객체`에 만료시간(`exp`) 추가
              <br>
>- **`JwtClaimsSet객체.claim("설정할 Claim명", "설정될 Claim")`** : 
                `JwtClaimsSet객체`에 `Claim` 추가
              ▶ `Authentication 객체`의  `authorities` -> `authority` key의 value를 할당하여 `Jwt`의 권한을 정의.
                ex) `JwtClaimsSet객체.claim("roles",List.of("USER", "ADMIN"))` :
                。사용자역할 역할의 커스텀 `Claim` 정의.
                <br>
>- **`JwtClaimsSet객체.build()`** : 
                  `Configuration`이 정의된 `JwtClaimsSet객체` 생성.
  