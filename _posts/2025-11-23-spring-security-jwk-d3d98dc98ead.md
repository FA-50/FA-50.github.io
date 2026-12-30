---
title: Spring Security - JWK
date: 2025-11-23 10:35:43 +0900
categories:
- Spring Security
tags: []
permalink: /posts/spring-security-jwk-d3d98dc98ead/
math: true
render_with_liquid: false
velog_id: c9dd0051-7de2-4cce-9947-4e65a465e875
last_modified_at: 2026-11-09 01:05:59 +0900
fa50_velog: true
---
> **`JWK` ( JSON Web Key )**
        。`Public Key` 정보를 `JSON Format`으로 표현한 데이터구조.
        ▶ `JWT Signature`의 검증을 수행하기 위해서 `Public Key`가 필요하므로 주로 `RSA`방식의 `JWT`의 `Signature`를 검증 시 활용.
        <BR>
  >-  **`JWK Set`** : 
  。여러개의 `Public Key`를 포함하는 `Public Key Set`
  <BR>
>-   **`JWK Set URI`** : 
    。`JWK Set`을 제공하는 URI 
       ▶ `JWT`의 `발행자`와 `검증자`가 `Public Key`를 안전하게 공유하고 사용하는 용도로 이용됨.

  
> **`JWK` 사용 용도**
>- **`JWK Set URI`를 통한 `JWK Set` 제공**
          。`Authentication Server`가 `URI` 접속 시 `JWK Set`를 제공하여 `Client`가 `JWK Signature`를 검증할 수 있도록 함. 
          ex ) `https://example.com/oauth2/jwks` : 
          ▶ `OAuth 2.0 Authentication Server`가 제공하는 `Public Key` 목록.
          <br>
>- **`JWT Signature` 검증**
          。`JWT`를 사용하는경우, `서명검증`을 수행하기 위해 `Public Key`가 필요하므로, `JWK`를 사용하여 안전하게 `Public Key`를 참조.
          <BR>
>- **`자동화 Key` 관리**
          。`Public Key`를 `JWK`로 제공 시 여러 `서버` 간 `Public Key`를 쉽게 `공유` 및 `갱신`이 가능.

            
> **`JWK` 구조**
 >```java
{
  "kty": "RSA",
  "kid": "1234abcd",
  "use": "sig",
  "alg": "RS256",
  "n": "modulus_in_base64url",
  "e": "exponent_in_base64url"
}
 >```
>- **`kty` ( Key Type )** : 
            。`Public Key`의 `Type`을 지시 ( ex. `RSA`, `EC` )
            ▶ `Public Key`의 알고리즘 식별 시 필요
            <SPAN>
          。`KeyPairGenerator.getInstance("RSA")`를 통해 지정됨
            <br>
>- **`kid` ( Key ID )** : 
            。`Public Key`의 고유 `식별자
`
            ▶ `JWK Set`으로 여러 개의 `Public Key`를 제공하는 경우 `식별용도`로 활용
            <span>
            。`RSAKey객체.keyId("ID문자열")`을 통해 지정됨
            <br>
>- **`use` ( Key Use )** : 
            。`Public Key`의 용도를 지시.
        ex ) `"use" : "sig"` : 서명용 , `"use" : "enc"` : 암호화용 등.
            ▶`JWT`는 주로 `Signature`의 검증으로 사용하므로 `sig`가 활용됨.
            <br>
>- **`alg` ( Algorithm )** : 
            。`Public Key`를 사용할 알고리즘을 지정 ( ex. `RS256`, `RS512`, `ES256` )
            ▶ `JWT Signature`를 검증 시 사용할 `알고리즘`을 지정.
            <br>
>- **`n` ( Modulus )** : 
            。`RSA Public Key`에서 사용되는 `Modulus`값을 `base64`로 인코딩하여 설정.
            ▶ `RSA`에서 `Public Key`의 유효성을 결정하는 핵심요소.
            <br>
>- **`e` ( Exponent )** : 
            。`RSA Public Key`에서 사용되는 지수값을 `base64`로 인코딩하여 설정.