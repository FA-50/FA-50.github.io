---
title: Spring Security - CSRF
date: 2026-05-18 09:32:41 +0900
categories:
- Spring Security
tags: []
permalink: /posts/spring-security-csrf-5fb7e547dc89/
math: true
render_with_liquid: false
velog_id: 4d1ea2e7-1890-4df0-9953-de6230722b29
last_modified_at: 2026-12-08 00:16:18 +0900
fa50_velog: true
---
> **`CSRF`( `사용자 간 요청 위조` : Cross Site Request Forgery ) **
  。사용자 의도와는 무관하게 의도치않은 위조된 `HTTP Request`를 전송하는 것
▶ `악성사이트`가 중간에 `사용자 요청`을 `위조`해서 `대상 사이트`에 전송하면서 공격하는 방법
<SPAN>
。`위조된 사이트` 내 잘못된 `HTTP 요청`을 전달하는 `버튼`을 구현하여 `브라우저`의 `쿠키 정보` 내 `인증정보` 기반으로 해당 잘못된 `HTTP 요청`을 전송
<SPAN>
。`CSRF`의 경우 주로 `POST, PUT, PATCH , DELETE 요청`에 대해서 주의해야한다.
      <br>
>- **`CSRF` 원리**
<BR>
  1. `User`가 웹사이트 로그인 시 `User Session`가 생성되며, 해당 `User Session`는 `Server`에서 생성된 `Session Cookie`를 사용하여 식별
<BR>
  2. `User`가 의도적이지 않게 해당 웹사이트에서 브라우저를 종료하거나 `로그아웃`하지않고 다른 악성웹사이트로 이동 시 **`공격자`는 이전 웹사이트의 `Session Cookie`에 `Access`하여 탈취**
<BR>
3.  공격자는 탈취한 `Cookie`를 악용해서 이전 웹사이트에서 원치않는 `Request`를 강제로 실행.
  
  

> **`CSRF Protection`**  
  。`GET` `Http Request Method`를 제외한 **상태를 변화 가능하게 하는 `POST, PUT, PATCH , DELETE` Request**로부터 Protection을 수행.
  ▶ `HTTP Request`의 `X-CSRF-TOKEN`에 `CSRF token`이 포함되어야 `HTTP Request`를 받아들임으로 **위조요청을 방지**.
      <span>
    。`Spring Security`에서 기본적으로 활성화 되도록 설정되어 Protection이 적용됨.
        <span>
  。**`STATELESS`이거나 `non-Browser` Client를 위한 서비스인 경우, `CSRF`를 `disable` 설정하여 `CSRF Protection`을 비활성화**해도 된다.
    ▶ 따로 사용자에게 `세션` 또는 `토큰`을 부여하지 않으므로.
          <br>
> **`CSRF Protection` 해결 방법**
>- **`CSRF Token`** : 
 。`CSRF` 공격을 방지하기 위해 사용되는 `TOKEN Pair`
▶ 한 `토큰`은 `서버 세션 인메모리 DB`에 저장하고, 나머지 `토큰`은 `HTTP Response Header`에 저장
<span>
。`Spring Security`는 `CSRF`를 가진 `요청`만 `통신`을 허용하도록 설정되어`CSRF 토큰`이 없으면 무조건 차단
    ▶ 반드시 `HTTP 요청`의 `Header` : `X-CSRF 토큰`이 포함되어야함.
<SPAN>
          。**`Server`에서 `Client`의 이전 `HTTP Request`에서 `Session`과 연결된 `CSRF Token`을 발급 및 `Client`는 매번 `Http Request`를 전송할때마다 이전 `HTTP Request`에서 발급된 고유한 `CSRF Token`을 ``X-CSRF-TOKEN`` Header로 포함**하여 함께 전송하는 방식.
           ▶  `Thymeleaf`를 통해 Web Application을 build 시 `Spring Security`는 자동으로 모든 `Form`에 `CSRF Token`을 생성하여 추가된다.
          <span>
。`CSRF Token` 획득 방법 : 
            `Controller Method`의 매개변수의 `HttpServletRequest` instance를 통해 해당 `REST API` 호출시의 `HTTP Request`에서 보통 `form`에서 `type=hidden`으로 숨겨진 `<input>` field의 **`name="_csrf"`를 참조하여 `CSRF-TOKEN`을 `CsrfToken`으로 캐스팅하여 반환하는 `Controller Method` 생성**
          <SPAN>
        ``X-CSRF-TOKEN`` : `CSRF Token`을 `HTTP Request`의 `headers`에 포함하는 역할을 수행.
            ![](../images/cb11c5b1c96c4c312a1bcd63ddd7a70bca8217c8263e3757204777fe24d29ef7.png)
          <br>
>- **`CSRF 비활성화`** : 
          。 **Client에서 `JWT Token`을 사용하여 `REST API`를 호출하는 `Session`을 사용하지않는 `STATELESS`의 경우에만 `CSRF Protection` 비활성화**를 수행
          。`SecurityFilterChain`을 Configuration 후 반환하는 `@Bean Method`에서 `HttpSecurity객체`를 이용하여 `httpsecurity객체.csrf(csrf->csrf.disable());` 선언.
            <br>
>- **`SameSite Cookie`**
            。Client가 `Cookie`를 `HTTP Request`와 함께 전송할 수 있는 범위를 제한하는 보안속성
            ▶ **타 사이트에서 HTTP Request 시 `Cookie`가 전송되지 않도록 제한함으로써 `CSRF` 공격 방지용도로 활용**.
            <span>
 。Spring의 `application.yml`에서 다음을 설정.
>```
server.servlet.session.cookie.same-site=strict
>```
>>- **`same-site=strict`** : 
              。오직 동일한 사이트에서만 HTTP Request에 `Cookie`를 포함하여 전송.
              ▶ 가장 강력한 보안으로 사이트 간 모든 `HTTP Request`에는 `Cookie`를 미포함.
              <br>
>>- **`same-site=lax`** : 
              。외부 사이트에서 HTTP Request를 전송 시 `GET Request Method`에 대해서만 `Cookie`를 포함.
              ▶ `POST`, `PATCH` , `DELETE` 등의 `Request Method` 또는 `AJAX`의 `HTTP Request`에는 `Cookie`가 포함되지 않음.
              <span>
              。`CSRF` 공격을 방지하면서도 정상적인 링크 이동이 가능하도록 구축 시 사용.
              <br>
>>- **`same-site=none`** : 
              。모든 `HTTP Request`에 `Cookie`가 항상 포함되도록 설정.
                ▶ `CSRF`공격에 매우 취약하므로, `CSRF Token`을 활용하여 추가적인 보안조치를 수행해야한다.





> **`CSRF` 관련 설정**
。`SecurityFilterChain` 관련 `@Configuration 클래스`에서 설정을 수행
<BR>
> **`httpsecurity객체.csrf(콜백함수)`**
      。`HttpRequest`에 대한 `CSRF Protection`을 설정하는 method.
       ▶ `Spring Security`는 `CSRF Protection`이 기본적으로 활성화되어있으므로, 해당 method를 이용해 비활성화 설정이 가능.
              <span>
       。람다식의 매개변수로서 `CSRF` instance가 input.
>```java
http.csrf(csrf->csrf.disable());
>```
。`HttpSecurity객체`의 `Filter chain`에서 `CSRF Protection`을 비활성화하도록 설정
▶ 다음 코드는 다음처럼 `메서드참조`로 축약이 가능
 >```java
.csrf(AbstractHttpConfigurer::disable)
>```
  。 `Session`이 존재하지 않는 경우는 `비활성화`해도 되지만, `Session`이 존재하는 경우, 반드시 `CSRF protection`을 활성화해야한다.
▶ `Spring Security`에서는 default로 `CSRF protection` 활성화로 설정되어있으므로 `JWT 토큰`을 사용 시 비활성화











