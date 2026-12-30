---
title: Spring Security - Form Based Login
date: 2026-05-17 23:00:03 +0900
categories:
- Spring Security
tags: []
permalink: /posts/spring-security-form-based-login-2b1f296153e4/
math: true
render_with_liquid: false
velog_id: 24f19dbf-2f5d-4b44-a4fc-af45d757dc23
last_modified_at: 2026-12-05 20:18:58 +0900
fa50_velog: true
fa50_links: {"HTTP-Cookie-Session-Token": "/posts/http-cookie-session-token-885f44f7941b/"}
---

> **`Form-based Login`**
。`HTML`의 `<form> 태그`를 기반으로 동작하는 `세션 기반 로그인 방식`
▶ `Spring Security` 사용 시 기본적으로 `세션 기반` `로그인 페이지`가 도출
<span>
。`Form-base Login` 방식으로 `로그인`하는 경우 `Cookie`로 `JSESSONID`라는 이름으로 `Session ID`를 전달하여 `브라우저`의 `로그인 상태`를 유지
<span>
。따로 `Authentication 객체`를 지정하지 않은 경우 기본적으로 `root 계정`을 제공
 <br>
>- **기본 생성되는 `루트 계정`**
id : `user`
pw : `콘솔창` 도출
▶ `인증` 시 `인증세션`을 유지


> **`Form-based Login` 특징**
         <br>
>- **`Session 기반 인증 방식`이므로, `CSRF Protection`이 반드시 활성화**
<br>
>- **`사용자`가 `인증`을 완료한 경우 해당 사용자에 대해 `Session Cookie`를 발급**
。용자가 수행하는 모든 `API 호출`에 대하여 일일이 로그인 할 필요없이 해당 `Session Cookie`를 `HTTP Request`에 포함하여 전송
<BR>
>- **`Client`가 `Server`에 Mapping된 `resource`(= URL)를 요청 시 해당 `URL`이 `인증`을 요구하는 경우 자동으로 `Login page`를 반환**
 。`Custom Login Page`를 생성하여 UI를 변경하여 사용 가능.


> **`Session Cookie`**
                    。`브라우저`가 실행되는동안 유지되는 `Cookie`로서 사용자의 `브라우저` 종료 시 자동으로 삭제.
            ▶ `사용자 세션`을 유지하거나 `로그인 상태` 관리 시 사용.
             <span>
         。사용자가 로그인 시 `Server`는 `Session Cookie`를 발급하고, `Client`는 이를 `HTTP Request`에 포함하여 `Server`로 전송.
            <span>
                    。`Spring`에서 `formLogin()`등의 인증방식을 통해 로그인 시 생성.
                    ▶ 검사 → `All` → `Headers` → `Request Header`의 `Cookie`에서 생성된 `Session Cookie`의 ID를 확인 가능
                    ![](../images/0d601c07c626216a85882b999423f86407ee255116d8309e14ea290fd29bfcc2.png)


  

> **`Form Based Login`의 경우 기본 `로그인페이지`와 `로그아웃페이지` URL 제공**
      。`Spring Security 의존성` 추가 후 `세션 인증 기반` `Form based Login`을 수행하는 경우 기본적으로 제공되는 기능.
        <span>
。**`localhost:8080/login`** : 
 ▶ `Spring Login Form` 도출
               ![](../images/9aaf1cfe74d8ebbdc8674217d2966ae2378fd697a0092692c5d01b3d60a12d79.png)
。 **`localhost:8080/logout`** : 
 ▶ `Session Cookie`를 삭제하여 기존 로그인된 자격증명을 로그아웃
▶ 차후 `HTTP Request` 전송 시 `Authorization Header`에 포함되지않아서 `요청`이 거절됨.
    ▶ HTML의 `<a class="nav-link" href="/logout">`으로 간단하게 로그아웃 버튼을 생성할 수 있다.


> **`Form-based Login` 관련 설정**
。`SecurityFilterChain` 관련 `@Configuration 클래스`에서 설정을 수행
      <br>
>- **`httpsecurity객체.formLogin(form객체 -> ...)`**
       。`HttpRequest`에 대한 `Spring Security`의 기본 `Form-Based Login`( `HTML Login Page` )을 활성화하는 `메서드`
            ▶ `클라이언트`가 `어플리케이션`에 접근할 때 `로그인 페이지`를 제공하고, `로그인 요청`을 처리하는 기능 수행.
              <span>
  。 **`JWT`을 `인증방식`으로 사용하는 경우 `Session`을 통해 로그인 상태를 유지하는 `formLogin()`을 사용할 필요가 없으므로 `비활성화`**.
            <br>
>- **`httpsecurity객체.logout(logoutConfig -> ...)`**
。`Form-based Login`에서 `로그아웃`을 수행하는 `메서드`
<br>
 >- **`httpsecurity객체.formLogin(Customizer.withDefaults()) / .logout(Customizer.withDefaults())`** :
。 `formLogin()` / `logout()`에 관련된 `Spring 기본 설정`으로 설정
         ▶ ```withDefaults()```는 `Customizer Class`의 `static method`로서 정의됨.
      
      
      
      
      
      
      
      
      
> **`formLogin()` 관련 설정**      
。`Spring Securirt`의 `HTML` 기반 `<form> 로그인` 관련 설정을 수행 시 사용하는 `메서드`
>```java
httpSecurity.formLogin(
                form ->{
                  form.usernameParameter("loginAccount")
                  .passwordParameter("loginPwd")
                  .loginPage("/login-page")
                  .loginProcessingUrl("/login")
                  .successForwardUrl("/")
                  .defaultSuccessUrl("/") 
                  .failureUrl("/login-page?error=true")
                  .failureForwardUrl("/login-page?error=true");
                }
)
>```      
>- **`form객체.usernameParameter("<Input> ID명")`** : `기본 : "username"`
。`로그인 요청` 시 `<form> 태그` 내 `ID값`을 읽어올 `<input> 태그 ID`를 지정하는 `메서드` 
▶ `<input type="text" name="<Input> ID명">`
<br>
>- **`form객체.passwordParameter("<Input> ID명")`**
。`로그인 요청` 시 `<form> 태그` 내 `PW값`을 읽어올 `<input> 태그 ID`를 지정하는 `메서드` 
▶ `<input type="password" name="<Input> ID명">`
<br>
>- **`form객체.loginPage("커스텀로그인페이지URL")`**
。`기본 로그인 페이지 URL` ( = `/login` )이 아닌, `커스텀`한 `로그인 페이지 URL`을 지정하는 `메서드`
▶ 로그인 시 해당 `메서드`의 `url`로 자동 진입
                <SPAN>
。`사용자`가 `인증`되지 않은 상태로 `보호`된 `자원`에 접근 시 해당 `URL`로 이동
<br>
>- **`form객체.loginProcessingUrl("/URL")`**
  。`로그인 인증 요청`을 처리할 `URL`을 지정
<SPAN>
。`<form action="/login-process" method="post">` 인 경우, `form객체.loginProcessingUrl("/login-process")`를 설정하여 `<form>`에서 `로그인 요청` 시 `로그인 인증`을 처리
<br>
>- **`form객체.successForwardUrl("/URL")`**
。`로그인 성공` 시 `Forward`를 통해 `URL`을 실제로 변하지 않고, `페이지`만 변경하는 용도로 `URL`을 지정
▶`로그인` 하는 도중 `페이지`를 변경하는 경우
<span>
·실패한 경우, 원래 `요청`한 `이전 페이지`로 이동
<br>
>- **`form객체.defaultSuccessUrl("/기본URL")`**
。`로그인 성공` 시 영구적으로 `페이지 이동`할 `기본 URL`을 지정
<span>
。`직전페이지`를 기억하므로, `로그인 성공` 시 `직전 페이지`로 이동이 가능.
<br>
>- **`form객체.failureUrl("/login-page?error=true")`**
。`로그인 실패` 시 `Redirection`을 통해 이동할 `URL`을 지정
  <span>
。`Query Parameter`를 표시할 수 있음.
<br>
>- **`form객체.failureForwardUrl("/URL")`**
。`로그인 실패` 시 `Forward`를 통해 이동할 `URL`을 지정
▶ `URL 주소`는 고정하고, `페이지`만 변경



> **`logout()` 관련 설정**
>```java
httpSecurity.logout(logOutConfig->{
                    logOutConfig.logoutUrl("/logout") // 로그아웃 URL
                            .invalidateHttpSession(true) // 로그아웃 시 Session을 없앨건지 여부 설정
                            .deleteCookies("JSESSIONID") // 해당 쿠키를 삭제
                            .clearAuthentication(true); // 인증정보 삭제 여부 결정
                })
>```
>- **`logoutConfig.logoutUrl("/URL명")`**
。`로그아웃` 수행 시 `기본 로그아웃 페이지 URL` ( = `/logout` )이 아닌, `커스텀 로그아웃 페이지 URL`을 지정하는 `메서드`
<BR>
>- **`logoutConfig.invalidateHttpSession(boolean)`**
。`로그아웃` 시 기존 `로그인한` `세션 정보`를 삭제할 건지 여부를 결정
▶ `boolean`으로 지정
<BR>
>- **`logoutConfig.deleteCookies("쿠키명")`**
。`세션`이 저장되는 `쿠키`( [JSESSIONID](https://velog.io/@wjdtn747/HTTP-Cookie-Session-Token) )를 삭제
<BR>
>- **`logoutConfig.clearAuthentication(boolean)`**
。`인증정보` 삭제 여부를 결정







      
      
      

