---
title: Token, JWT Token ( Access / Refresh ) , 블랙리스트 / 화이트리스트
date: 2025-11-20 21:03:04 +0900
categories:
- Spring Security
tags: []
permalink: /posts/token-jwt-token-45c8dcd24ae7/
math: true
render_with_liquid: false
velog_id: 0789ee19-e4ae-4813-9202-01d74a0f584c
last_modified_at: 2026-12-14 10:44:32 +0900
fa50_velog: true
fa50_links: {"Encoding-Hashing-Encryption-대칭키암호화-AES-비대칭키암호화-RSA": "/posts/encoding-hashing-encryption---aes---rsa-8d293588b763/", "Spring-Security-JWT를-통한-로그인-기능-구현": "/posts/spring-security-jwt-8adffb927856/", "Spring-Security-개요": "/posts/spring-security-4885d4acf503/"}
---
> **`프론트 + 백엔드` ( `React + Spring` )에서는 `세션 인증 방식`으로 `통신`이 어렵다.**
<span>
。`세션 기반 인증 방식`은 `서버`에 정보를 `요청 및 응답`할 때마다 `JSessionId 쿠키`를 포함하고, 해당 `쿠키` 내 `세션 ID`를 저장 및 `HTTPS`를 통해 `암호화`되어 `프론트엔드`에서 사용이 어려운 단점이 존재. 
▶ 매번 `요청`마다 `프론트엔드`에서 `JSessionId`를 `요청 헤더`에 포함 및 `서버`에서 해당 `세션 ID`를 확인하여 `In Memory DB`에서 확인해야하므로 `비효율적`
<span>
▶ **따라서, `React + Spring` 등의 `통신 방식`은 주로 `JWT 토큰`을 사용한다.**








> **토큰 ( `token` )**
。`Client-side`에서 `서버`로 접근가능한 `Key` 같은 `인증정보`를 보관하는 방법.
                    ▶ `서버`가 아닌, 인증정보를 `client-side`에 암호화하여 저장.
      <span>
  。`서버`에서 `토큰`의 발급만 수행하고 `저장 & 관리`하지 않아서 부하가 적다.
    ▶ **`세션방식`에 반해 `분산환경`에서 유리**
                      <SPAN>
      。`HTTP Servcer`는 `stateless` 특징으로 상대를 알 수 없다.
▶ `사용자`는 매번 `요청` 시 `Authorization Header`에 `토큰`을 포함하고, `서버`는 전달된 `토큰`이 해당 `서버`에서 발급했는지 판단하기 위해 `검증`을 수행
           <br>
>- **`토큰`은 `문자열`로서, 생성 시 `사용자`에 의해 `임의`로 `만료`가 불가능**
。오직 `만료기간`이 경과해야 `만료`되는 단점이 존재.
▶ `수명`이 `일주일` 동안 지속되는 `Refresh Token`은 해당 문제에 치명적.
<span>
。따라서, `화이트리스트` / `블랙리스트` 방식을 통해 해당 `JWT 토큰`을 등록하여 `서버`쪽에서 해당 `토큰`의 `로그인`을 `명시적`으로 차단하는 `로직`을 작성해야함.
                        
                        
                        
                        
> **`JSON 토큰` ( `JWT` : Json Web Token )** : 
 。`웹`에서 `Authentication`과 정보교환 등을 수행하기위해 사용하는 `Token` 기반 `인증 방식`
    ▶ [비대칭키 암호화 : RSA](https://velog.io/@wjdtn747/Encoding-Hashing-Encryption-%EB%8C%80%EC%B9%AD%ED%82%A4%EC%95%94%ED%98%B8%ED%99%94-AES-%EB%B9%84%EB%8C%80%EC%B9%AD%ED%82%A4%EC%95%94%ED%98%B8%ED%99%94-RSA) 방식으로 `암호화`하여 `공개키`와 `비밀키`가 필요
<SPAN>
。 `JWT`는 `유효기간`이 `만료`될때까지 유지되며 빠르게 해제가 불가능.
    ▶ `Access Token / Refresh Token` 방식을 통해 `토큰수명`을 짧게 관리함으로써 `보안`을 향상
                      <SPAN>
 。`클라이언트`가 로그인 후 `서버`가 `클라이언트`에게 발급하여 `쿠키` / `리디렉션`으로 제공
  ▶ 이후 `클라이언트`에서 전송하는 `HTTP Request`마다 `Authorization Header`에 `JWT`를 포함하여 `인증`을 수행.
  <span>
  。`클라이언트`가 `Token`을 보관하면서 `Stateless` 특징을 지니므로, `Session`이 필요없다.
   ▶ 또한 `Session`처럼 `DB 조회`없이 `Token`만으로 `Authenticate`가 가능.



> **`JWT`**
<BR>
>- **`서버`에서 `JWT 토큰 발급` 시 `Cookie`로, `클라이언트`에서 `서버 요청` 시   `Authentication Header`에 `Bearer {token}` 형식으로 지정**
<br>
>- **`JWT 토큰`은 `Base 64`로 `인코딩`되어있어 `복호화`가 가능**
。`토큰`을 타인이 쉽게 `복호화`가 가능하므로, `payload`에 `민감정보`를 넣으면 안된다. 
             <span>
。오직 `JWT 토큰`의 `Signature`만 `Secret Key`를 통해 `암호화`가 되어있음.
<BR>
>- **`JWT 토큰`의 `서명`을 생성하기 위해서 `Secret Key`를 필수로 요구**
。해당 `Secret Key`를 기반으로 `RSA 알고리즘` 기반으로 `토큰`의 `서명`을 수행
  <span>
。`Secret Key` 설정 시 최소한 `8 Byte` 이상이어야한다.
▶  `비대칭키` ( `RS256 , ES256` ) 등은 최소 `2048bit`의 사용을 권장하므로 `KeyPairGenerator`에서 `문자열 key 크기`를 `2048 bit` = `8 Byte`으로 생성하도록 설정.
▶  `레인보우 테이블`에 의해 하나씩 `브루트포스` 되는것을 막고자 `UUID` 2개를 생성 및 조합 후 `Base64`로 `인코딩`한 `문자열`을 `Key`로 설정
[UUID Generator](https://www.uuidgenerator.net/version7), [Base64 Encoder](https://www.base64encode.org/ko/)
<span>
。외부로 탈취되면 안되므로, `application.yml` 내 `placeholder`로 등록하는 `환경변수` ( `.env` )로 저장
▶ `어플리케이션`에는 `@Value` 또는 `@ConfiguationProperties`로 가져올 수 있음.
>```yaml
custom:
  jwt:
    secrets:
      app-key: ${base64UuidKey}
>```
▶ `general` or `secrets` 등의 `명칭`으로 관리하는게 좋다.
  
  
> **`JWT 토큰` 종류**
<br>
>- **`Access Token`**
 。`짧은 유효기간` : `30분`
             <span>
    。`Access Token`의 `만료시간`이 짧은 경우 유출되더라도 피해를 최소화하여 보안성이 좋지만, 자주 로그인해야하는 불편함이 존재
   ▶ `Access Token`의 `유효기간`을 짧게 구축하되 `만료` 시 `Refresh Token`를 기반으로 새로운 `Access Token`을 발급하는 방식으로 구현
      ▶ `사용자`는 `Access Token`이 만료되더라도 다시 로그인할 필요가 없다.
<SPAN>
。`Access Token`은 `프론트엔드 단`에서 `Axios API`의 `인터셉터`를 통해 `인증 헤더`의 `만료된 토큰`을 교환하도록 `로직`을 작성.
▶ 만약 `요청 전송 직전`에 `Access Token`의 `유효기간`을 먼저 확인 후 `3분` 이내 인 경우 `Access Token`을 재발급
        <br>
>- **`Refresh Token`**
 。`Access Token`보다 `긴 유효기간` ( `일주일` )을 가진 `재발급 용도 토큰`
  ▶ `만료` 시 로그인을 다시해야함   
           <span>
。`서버`에서 사용되어 `Access Token`이 `만료`된 경우 `재발급`하는 역할
▶ `클라이언트`( = `프론트엔드` )에서 직접 다룰 일이 없으므로 보통 `HttpOnly 쿠키`에 저장 
<SPAN>
。`Refresh Token`은 `갱신 용도 토큰`으로서, `식별용 ID`를 제외한 내부 `Payload 정보`가 필요 없음.
▶ `최소 정보`를 포함하도록 `Access Token`에 비해 많은 정보를 포함하지 않도록 설정.
>> **`로그아웃` 시 `Refresh Token`을 `블랙리스트 / 화이트리스트`로 등록하여 해당 `토큰`을 통한 `로그인` 차단**
。`Token`은 직접 `만료`가 불가능하므로, `Refresh Token`이 오래 살아있으면 해당 기간동안 `무한 로그인`이 발생




> **`토큰`의 `인증 관리` 전략**
。블랙리스트 방식`은 `규모가 큰 프로젝트` / `화이트리스트 방식`은 `규모가 작은 프로젝트`에서 사용
▶ `블랙리스트 & 화이트리스트`를 둘다 혼합해서 사용이 가능.
<br>
>- **`블랙리스트`**
。`블랙리스트 테이블`에 `로그아웃 할 사용자`의 `토큰`을 `입력`함으로써 해당 `토큰`을 통한 `로그인`을 차단하는 방식
         <span>
。`블랙리스트`는 주로 `RDBMS`의 `테이블` 상에서 관리
▶ `Redis` 등의 `인메모리 DB`에서 관리 시 `휘발성`이 매우 크기 때문에, `로그아웃`된 `토큰 정보`를 잃은 후 해당 `토큰`으로 `재로그인`하는 `보안 위험`이 존재
<span>
。`블랙리스트 테이블`의 경우 `토큰` 외에도 `로그아웃 시점`의 `IP주소`, `IP주소`를 통한 `로그아웃 장소 위치`를 기록가능
<br>
>- **`화이트리스트`**
。`화이트리스트 테이블`에 `로그인 중 인 사용자`의 `토큰`을 `입력`하는 방식
▶ `로그아웃` 시 해당 `테이블`에서 `토큰`을 삭제
           <SPAN>
。`화이트리스트`의 경우 주로 `Redis`에서 `로그인` 을 관리
▶ `로그인` 시 `Redis`에 `Refresh Token`을 저장하므로, `화이트리스트 방식`으로서 `로그아웃` 시 해당 `Redis`에서 해당 `Refresh Token`을 삭제
<span>
▶ `인메모리 DB`이기에, `로그인 중인 사용자 토큰 정보`를 잃어도, 해당 `사용자`는 다시 `로그인`을 수행해서 발급받으면 되므로 `보안위협`이 약함.
             
             
   > **`Header`**
。`서명 알고리즘`에 대한 정보를 제공
<span>
           。`typ`( `Token Type` )과 `alg`( `Signature Algorithm` )로 구성
   >```java
{
  "typ": "JWT", // 토큰 타입
  "alg": "HS256" // 서명 알고리즘 (HMAC-SHA256)
}
   >```
 ▶ `Base64`로 `인코딩`되어 포함
             
 > **`Payload`**
     。`JWT`의 `Claims`를 포함하는 부분
▶ `노출`되도 상관없는 `값`에 해당
   >```java
{
  "iss": "example.com",
  "sub": "user123",
  "aud": "myapp",
  "exp": 1716239022,
  "iat": 1716235422,
  "role": "admin" // private claim
}
   >```
▶ `Base64`로 `인코딩`되어 포함
  <span>
 。`iss` : ( issuer ) : `발급자` 
ex ) `assetbox`
<span>
 。`sub` : ( subject ): `주제`
ex ) `access-token`
<span>  
 。`aud` : ( audiance ) : `대상자`
  ex ) `assetbox-user`
<span>
 。 `exp` : ( expiration ) : 토큰만료시간
  <span>
。 `iat` ( Issued at ) : 토큰발급시간
<span>
[jjwt](https://velog.io/@wjdtn747/Spring-Security-%EA%B0%9C%EC%9A%94)를 통한 `토큰` 생성 시 
             
 > **`서명` : `Signature`**
。`서버`의 특정 `문자열 Key`를 기반으로 `서명알고리즘` ( `RSA` 등 )을 통해 `단방향 알고리즘` 처리한 `서명`
    <span>
    。`토큰`을 `유효성 검증` 시 사용하는 고유한 `서명`
      ▶ `JWT`에 `Header.Payload`를 서명 후 `Base64`로 `인코딩`하여 포함
             <span>
      。`서명`에 사용되는 `Private Key`는 보안을 위해 `특정길이` 이상을 사용하도록 강제
      ▶ `비대칭키` ( `RS256 , ES256` ) 등은 최소 `2048bit`의 사용을 권장하므로 `KeyPairGenerator`에서 `문자열 key 크기`를 `2048 bit` = `8 Byte`으로 생성하도록 설정.
<SPAN>
。 `위조` 여부는 `JWT`의 `Signature`를 기반으로 해당 `서버`에서 도출된 `서명`인지 판단.
  ▶ `서명`은 `복호화`가 불가능하고, `해싱`을 통해 동일한 `문자열`을 입력해도 항상 `해시값`이 변화하므로 노출되도 안전.

  
  
  
  
 > **`Signature` 생성과정**
<span>
   1. **`Header` , `Payload`를 각각 `Base64`로 `인코딩`**
             <span>
   2. **`인코딩`된 두 `문자열`을 `.`으로 결합**
     ▶ `인코딩된Header.인코딩된Payload`
            <span>
3.** 지정된 `알고리즘`과 `Key`로 `서명`을 수행하여 `서명 Byte값`을 생성**
    ex ) `RS256` : `SHA256`으로 `private key`를 활용하여 `서명`
          <span>
   4. **`서명` 후 생성된 `byte값`을 `base64`로 `인코딩`하여 `Signature` 생성**
       ▶ `JWT = Header.Payload.Signature`의 `Signature`이 된다.
 
            
            
            
> **`Signature` 검증과정**
<span>
             1. **`클라이언트`로 부터 수신한 `JWT`에서 `Header`, `Payload` , `Signature` 분리**
          。해당 `Header`, `Payload`, `Signature`은 각각 `Base64Url`로 `인코딩`된 상태
             <span>
             2. **`Header`를 `디코딩` 후 얻은 `JSON`에서 `서명 알고리즘` ( `alg` )에서 허용된 `알고리즘`인지 `검증`**
             <span>
        3. **`Signature`을 `디코딩` 후 얻은 `서명 Byte값`을  `서버`의 `발급자`의 `Public Key`로 검증**
               <SPAN>
         4. **`검증` 후 `payload`의 신뢰여부를 결정**
                 。실패 시 `토큰`을 거부







> **`서버`에서 `Access Token / Refresh Token`을 `클라이언트`에게 `응답`하는 방법**
<BR>
>1. **`Access Token`은 `Response Body` / `Refresh Token`은 `HttpOnly`과 `Secure flagf`가 적용된 `Cookie`에 저장 후 `클라이언트`에게 응답**
[쿠키 방식](https://velog.io/@wjdtn747/Spring-Security-JWT%EB%A5%BC-%ED%86%B5%ED%95%9C-%EB%A1%9C%EA%B7%B8%EC%9D%B8-%EA%B8%B0%EB%8A%A5-%EA%B5%AC%ED%98%84)
<br>
2. **`URL`의 `Query Parameter`에 `AccessToken / Refresh Token`을 포함 후 `Redirection`을 통해 `응답`**
。해당 방식을 사용하는 경우 `클라이언트`가 아닌, `프론트엔드=`의 `내장 Express 서버`로 반환하면서 보호됨 
<span>
。[리디렉션 방식](https://velog.io/@wjdtn747/Spring-Security-SimpleUrlAuthenticationSuccessHandler)
예시 .
>```
  http://localhost:3000/auth?
  access=eyJhbGciOiJIUzUxMiJ9.eyJzdWIiOiIxIiwicm9sZSI6IuqwkjIiLCJpYXQiOjE3Nzk3NTg0MjksImV4cCI6MTc3OTc2MDIyOX0.cy-HFQUXCDD-dyXpeOOPu07uTisUGaW99-oMVgC5clFPGyesVatm9-aKWkDnr729aIU1VFQUQL1j_g_1bOrPWA
  &
  refresh=eyJhbGciOiJIUzUxMiJ9.eyJzdWIiOiIxIiwicm9sZSI6IuqwkjIiLCJpYXQiOjE3Nzk3NTg0MjksImV4cCI6MTc4MDM2MzIyOX0.SXgYJD9AZNkime65UGFPoNHadv_wkPuY8K5P6kSAlo0gsoo7XfjY_a9ZhItQBrGR-rCui-Go1SVN7urHKIxpEA
>```


