---
title: 'HTTP : Cookie / Session / Token'
date: 2025-08-10 15:44:36 +0900
categories:
- 컴퓨터네트워크
tags: []
permalink: /posts/http-cookie-session-token-885f44f7941b/
math: true
render_with_liquid: false
velog_id: 41efcbdd-9fdd-4a7f-b059-a038696a213d
last_modified_at: 2026-12-19 02:26:56 +0900
---

  > **`HTTP` 프로토콜의 `Stateless`를 보완하기 위해 사용하는 방법** :
            。**`HTTP`는 `Stateless Protocol`**이므로,  Server와 Client 간 `HTTP Transaction` 후 `TCP Connection`을 종료하면 상태정보를 유지하지 않는다.
            ▶ 통신이 끊어지면 상태정보가 유지되지 않으므로, 이를 보완하기위해 `HTTP`는 **`Cookie`를 활용하여  `Session` , `Token`**를 사용하여 `상태정보` 유지

        
 > **쿠키 ( `cookie` )** : 
       。`Stateless Protocol`을 보완하고자 `HTTP Server`에서 특정 `HTTP Client`의 `HTTP Transaction`의 `History`를 조회할 수 있는 수단으로 활용하는 저장용 파일
▶   `만료기간`이 존재하는 `4kb` 용량제한이 존재하는 `key-value` 저장소.
▶ `브라우저`는 `Session ID` 또는 `JWT Token`을 포함한 `쿠키`를 저장 및 관리
>```java
Cookie cookie = new Cookie("custom-cookie", "custom-val");// 쿠키명, 쿠키값
cookie.setMaxAge(60*60); // 쿠키는 토큰, 세션 정보를 포함하므로 수명을 지정. : 초단위
cookie.setPath("/"); // 쿠키가 유효한 경로를 지정
>```
 。`HTTP`는 `Stateless`하여 `HTTP Request`는 요청한 사용자 정보에 대한 `State`를 포함하지 않으므로, `브라우저`의 `식별 데이터`를 포함한 **`Cookie`**를 `HTTP Request`의 `헤더`에 포함하여 `HTTP Server`로 전송함으로써 **`HTTP Server` 측에서 사용자의 신원을 파악**
▶ `HTTP Server`는 각각의 `브라우저`에 할당한 `식별용 데이터`를 **`서버 백엔드 DB`를 통해 `인덱싱`함으로써 특정 `브라우저`의 `History`을 조회**
  <span>
 。**`쿠키`는 `Token / Session` 을 통한 `인증` 시  `서버 / 클라이언트` 간 `식별용 데이터`를 포함하여 송수신하는 역할을 수행**
▶  `HTTP Server`가 아닌, **`브라우저`에 `쿠키`를 저장하므로 민감한 `사용자 정보`를 `쿠키`에 포함하지 않고, 오직 `식별 용도`의 `데이터`( `Session ID`, `JWT 토큰` )를 `쿠키`에 저장하여 송수신**
    ▶ `보안`이 취약한 특성으로 `서버`로 부터 접속한 `브라우저`를 `식별`하는 용도로 활용
 ex ) `사용자 정보`는 `Session`으로서 `Server-Side`의 `세션 저장소`에 저장하고, `Cookie`는 `세션 식별` 용도의 `Session id`만 송수신하는 역할을 수행
            <SPAN>
。`브라우저`의 `Cookie File`에 `식별용 데이터`를 저장 후 장시간이 지난 이후에도 `브라우저`에서 `식별용 데이터`를 포함하여 `HTTP Request` 하는 경우 **`HTTP Server`의 `백엔드 DB`에서 삭제하지 않는 한 여전히 `브라우저`에 대한 정보를 유지**할 수 있다.
  ><br>
  >- **`Cookie`의 주요용도**
  >>- **User Session State**
       。사용자의  `로그인 정보` 유지를 위한 `Session id` 또는 `JWT Token`를 각 `HTTP 요청 / 응답`마다 자동으로 `헤더`에 포함하면서 `송수신` 
    ▶ `Server`에 로그인 시 `HTTP Request`에 `Cookie Header Line`를 포함하여 전송하면 `사용자 세션 시간`동안 `브라우저`를 `HTTP Server`가 식별하면서 `로그인` 유지
          <br>
  >>- **장바구니**
     。`브라우저`에 할당한 `식별번호`를 `서버 백엔드 DB`를 통해 `인덱싱`함으로써 `브라우저`에게 장바구니 등의 기능을 제공
              <br>
  >>- **Recommendation**
     。`식별번호`에 해당하는 `브라우저`의 구매정보를 조회함으로써 상품 추천이 가능
   >- <br>
            <br>
   >- **`Cookie` 주요요소**
 >>- **`HTTP Response Message`의 `HTTP Header`의 `Cookie Header Line`**
。 `Set-cookie : 쿠키식별데이터`
<br>
>>- **`HTTP Request Message`의 `HTTP Header`의 `Cookie Header Line`**
 。`cookie : 쿠키식별데이터`
  <br>
>>- **`HTTP Client`의 `브라우저`에서 보관되는`Cookie File`**
  。 `Client Host`의 `State`를 유지
  。`HTTP Server`에서 전송한 `쿠키식별데이터`를 `Server Host Name`과 함께 저장
    <br>
>>- **`HTTP Server`의 `백엔드 DB`**
  。`식별번호`로 `브라우저`의 `History`를 인덱싱 
>- <br>
            <br>
   >- **`Cookie` 원리**
      。해당 과정은 단순히 `쿠키 식별번호`를 활용한 과정이며, 실무에서는 `JWT 토큰` / `Session id`를 포함하여 송수신하는 용도로 사용됨
              <SPAN>
    。`브라우저`에서 초기 `HTTP Server` 접속 시 `HTTP Server`에서 해당 `브라우저`에 대한 `식별번호`를 할당 후 `브라우저`는 `Cookie File`에 해당 `식별번호`를 포함
  ▶ 이후 `HTTP Request`에 `Cookie Header Line`을 포함하여 `HTTP Server`에 전송 시 `서버 백엔드 DB`를 통해 `식별번호`를 `인덱싱`하여 해당 `브라우저`의 접속기록을 조회
 ![](/assets/images/velog/2ef946b088816d4860b6fc80a79bcbe780a0636ba9e09f16e0912580b45eb6c5.png)
>>- **사용자가 `Client`의 `웹브라우저`를 통해 `웹페이지`를 요청하기위해 우선 `Amazon 웹서버`에 `HTTP Request Message` 전송**
     。이때. 해당 `웹브라우저`로는 `Amazon 웹서버`에 처음 방문하고, `Ebay 웹서버`는 이미 방문한적이 있다고 가정
      <br>
 >>- **`Amazon 웹서버`에서 `HTTP Request`를 수신 시 송신한 `브라우저`에 대한 유일한 `쿠키식별번호`를 생성 및 `백엔드 DB`에 `Entry` 생성**
      。해당 `쿠키식별번호`를 통해 차후 `백엔드 DB`에서 `인덱싱`을 수행
      <BR>
   >>- **`Amazon 웹서버`에서 해당 `식별번호`를 `HTTP Response Message`에 `HTTP Header`로서 `Set-cookie : 쿠키식별번호`를 포함하여 해당하는 `브라우저`로 응답**
     ex ) `Set-cookie : 1678`
       <span>
   。`Set-cookie` : `서버`에서 `쿠키 / 세션`을 생성 후 `쿠키 / 세션ID`를 `브라우저`로 전달 시 이를 포함하는 `헤더`
    ▶ 이후 해당 생성된 `쿠키 / 세션ID`는 `cookie 헤더`에 포함되어 통신됨
  <BR>
    >>- **`HTTP Response Message` 수신 시 `브라우저`의 `Cookie File`에 `Server Host name`과 `Set-cookie :쿠키식별번호`를 추가**
   。이를 통해 현재 `브라우저`는 `Amazon 웹서버`와 `Ebay 웹서버`의 `Entry`를 보유한 상태
    <br>
   >>- **`브라우저`에서 해당 `웹페이지`를 요청하고자 `HTTP Request Message`의 `헤더`에 `Cookie : 쿠키식별번호`를 포함 후 `Amazon 웹서버`로 요청 **
  。`브라우저`는 `Cookie File`을 참조하여 `Server`에 대한 `식별번호`를 발췌 후 `HTTP Request Message`에 `식별번호`를 포함하는 `Cookie`를 포함
    <br>
 >>- **`Amazon 웹서버`에서 해당 `식별번호`를 `백엔드 DB`에서 `인덱싱`함으로써 해당 `브라우저`의 할도을 추적가능**
      。`Amazon`의 경우 해당 `식별번호`에 해당하는 `브라우저`의 `웹페이지` 방문기록을 조회할 수 있고, 회원가입을 하지 않더라도 `장바구니` 등의 서비스를 제공가능
   >- <br>
<br>
            >- **Cookie 종류**
          >>- **`Session Cookie`**
          。만료시간(`Expire data`)를 설정 및 `메모리`에만 저장.
          。Browser 종료 시 Cookie를 삭제.
          <br>
          >>- **`Persistent Cookie`**
          。장기간 유지되는 Cookie.
          。파일로 저장되어 Browser 종료와 관계없이 `영속적`으로 존재
          <br>
          >>- **`Secure Cookie`**
          。`HTTPS`에서만 사용.
          。cookie 정보가 암호화되어 전송.
          <br>
          >>- **`Third-Party Cookie`**
          。방문 domain 및 다른 domain의 cookie( ex. 광고 배너 )등을 관리 시 유입경로를 추적하기위해 사용.
    
    

            
  > **`세션` ( `Http session` )** 
            。`브라우저`와 `Server` 간의 송수신 연결상태를 유지할 수 있는 방법
            ex) `웹서버`에 로그인 시, 새로고침하거나 브라우저를 닫았다 열어도 일정 기간은 `로그인 유지`되어있는데, 이처럼 `연결상태 유지`할수있게 하는 것이 `Session`
      <SPAN>
   。`HTTP`는 `세션`을 구현하므로 `로그인 인증`을 유지하지만 `FTP`의 경우 `세션`을 구현하지 않으므로 매 `요청`마다 인증을 수행해야한다.
           <SPAN>
   。`서버`에서 `브라우저`를 식별하기 위해 `쿠키`를 활용하여 `Set-cookie / cookie 헤더`에 `Session ID`를 포함하면서 `HTTP 요청 / 응답`을 수행하여 통신
    ▶ `HTTP Session id`를 식별자로 구별하여 접속한 Server의 `Session Storage`에서 `세션`을 식별
<br>
>- **`Spring`에서의 `JSESSIONID`**
。`Spring Security`에서 `세션 인증 기반` `로그인`을 수행하는 경우 자동으로 `JSESSIONID 쿠키`가 생성되어 `클라이언트`로 전달
▶ `서버 인메모리 DB`에 `Sesssion`을 전달하고, `클라이언트`에게 `Session ID`를 `JSESSIONID 쿠키`에 담아 응답
        <br>
    >- **`쿠키`와 차이점?**
        。`Cookie`는 `식별용 데이터`를 포함하여 `브라우저`에 저장 및 관리되지만, **`Session`은 `HTTP Server` 측의 `Session Storage`에 저장하여 관리됨**
       ▶  **`브라우저`에 `쿠키`를 저장하므로 민감한 `사용자 정보`를 `쿠키`에 포함하지 않고, 오직 `식별 용도`의 `데이터`만 `쿠키`에 포함**
             <span>
   。`쿠키`의 경우 단순히 `식별용 데이터`( `Session ID` 등 )를 송수신하여 `서버`에서 `브라우저`를 `식별`하고 `로그인 상태`를 유지하는 역할을 수행하지만, **`세션`은 `사용자 정보`를 `Server Side`의 `세션 저장소`에 저장되므로 `로그인 인증 정보` 등 민감한 정보를 관리하는 역할을 수행**
       ▶ `HTTP 요청 / 응답` 시 `cookie 헤더`를 통해 `Session ID`만 송수신되고, 이를 통해 `서버`에서만 `세션 저장소`의 `Session`을 식별하여 활용하므로 보안이 우수.
              >> **Http Session 절차** [출처](https://velopert.com/2350)
              ![](/assets/images/velog/f91a9b62fb2bd979a90aa947fd16fb9e9e396998b62239236e2d4f57623db1ba.png)
              >>- **`HTTP Client`**가 `HTTP Server`에 Resource를 요청.
              <br>
              >>- **`HTTP Server`**에서는 `Http Request`에 포함된 `Cookie`에서 `Session id`를 확인 후 없을 경우, 새로 발행한 `Session`을 `세션 저장소`에 저장 및 해당 `세션`의 `Session id`를 `HTTP Response Message`의 `Cookie Header Line`인 **`Set-Cookie`** 에 포함하여 응답
              。`Set-cookie` : `서버`에서 `쿠키 / 세션`을 생성 후 `쿠키 / 세션ID`를 `브라우저`로 전달 시 이를 포함하는 `헤더`
    ▶ 이후 해당 생성된 `쿠키 / 세션ID`는 `cookie 헤더`에 포함되어 통신됨
                <br>
             >>- **Client**는 `브라우저`에 수신한 `Cookie`에 포함된 `Session id`를 `쿠키`로 저장 및 `Http Request Message`의 `Cookie Header Line`에서 `Session id`를 포함하여 원하는 Resource를 요청
                  <br>
>>- **Server**는 `HTTP Request`에 포함된 `Session id`를 통해 `세션저장소`에서 해당 `Session`을 찾은 후 상태정보를 유지하며 request에 대한 response를 전송.

   
                    
> **토큰 ( `token` )**
                        。`Client-side`에서 인증정보를 보관하는 방법.
                    ▶ Server가 아닌, 인증정보를 `client-side`에 암호화하여 저장.
               <span>
                 。`Cookie`에 `토큰`을 저장 및 송수신 함으로써 `서버`와 `클라이언트`간 `요청 / 응답`을 수행
          ▶ `클라이언트 브라우저`에는 `토큰`을 `쿠키`로 저장 후 `서버`에 `요청` 시 `토큰`을 전송
                    <span>
                        。`Session`기반 인증방식은 Client에서 Server에 특정 User에 대한 정보를 요청할때마다 일일이 `Session id`의 일치여부를 확인.
                    ▶ 매 `요청`마다 Server의 DB를 일일이 `인덱싱` 하는 것이 부담이되므로 `Token` 기반 인증방식이 등장하여 단순히 `인즌 헤더`에 포함된 `토큰`에 대해 해당 `서버`로부터의 발급여부와 유효여부에 대해서만 검증만 수행
                    >>- **JSON 토큰 ( `JWT` : Json Web Token )** : 
 。`Web`에서 `Authentication`과 정보교환 등을 수행하기위해 사용하는 `Token` 기반 인증 방식.
 。로그인 후 Server가 Client에게 발급하는 `Token`으로 활용
  ▶이후 Client에서 전송하는 `HTTP Request`마다 `JWT`를 포함하여 인증을 수행.
  <span>
  。Client가 `Token`을 보관하면서 `Stateless` 특징을 지니므로, `Session`이 필요없다.
   ▶ 또한 `Session`처럼 DB 조회없이 `token`만으로 Authenticate가 가능.
         <SPAN>
。`JWT`의 `payload`에 사용자 정보를 보관 가능.