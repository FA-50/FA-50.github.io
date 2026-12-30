---
title: Spring Security -    Filter
date: 2025-11-19 12:07:33 +0900
categories:
- Spring Security
tags: []
permalink: /posts/spring-security-filter-81356c605710/
math: true
render_with_liquid: false
velog_id: 57a61abd-e574-4f6f-9fd7-8992a3ccccd0
last_modified_at: 2026-11-09 00:29:55 +0900
image:
  path: /assets/images/velog/9db4a595e69fa4379c2439d5026d7113ef720b25c677e7337853bfd88576de08.png
fa50_velog: true
fa50_links: {"Spring-Security-SecurityFilterChain": "/posts/spring-security-securityfilterchain-597b65ec641f/"}
---
 >**`Filter` : 
。`WAS`에서 `Dispatcher Servlet`으로 전달되는 모든 `요청`을 전달하기 전 및 내부에서 `forward`되는 `요청`을 `인터셉팅`하여 ``검증`하는 역할을 수행하는 `서블릿`**
▶ `인증 / 검증` 용도로 사용
<span>
   。`필터`는 여러 `필터`로 구성되며, 각자의 `필터`는 독립적인 `역할`이 존재
▶ 주로 `접근 & 제어`에 대해 여러가지 `보안`을 제공
  <span>
。`요청` 전달 시 `Spring Security`에 포함된 `필터`가 자동으로 적용되어 `접근 적합성`을 평가하여 `인증정보`를 평가
  ▶ `인증정보 불일치`의 경우 `요청`의 접근을 차단.
<br>
>- **`Filter`의 문제점**
![](../images/9db4a595e69fa4379c2439d5026d7113ef720b25c677e7337853bfd88576de08.png)
。이미 `Dispatcher Servlet`에서 수신되면서 `Filter`에 의해 이미 `검증`된 `Request`를 내부 다른 `요소`에 `forward`되면서 중복으로 `Filter`를 매번 거치면서 `검증`을 수행하는 것은 비효율적.



> **`필터 종류`**
。`Servlet Filter`와 `Spring Filter`가 존재

 > **`Servlet Filter`**
 。`요청`이 `어플리케이션` 내 `Servlet` 간 이동 시 `filter`가 각각 새로운 `요청`으로 간주하여 항상 `검증`을 수행하는 `서블릿`
 <span>
。 `Dispatcher Servlet`에서 `요청`을 수신 시 각 다른 `Servlet`으로 `요청`을 전달하면서 `필터`에서 각 전달되는 **이미 `검증`된 `요청`의 `검증`을 반복하는 `비효율`이 존재**
  <span>
  。기본적으로 `Spring Bean`과는 다름을 유념
    ▶ `Spring Framework` 내 `Spring Bean`으로 등록된 `서블릿`은 `디스패처 서블릿` 외에는 없으먀 `Spring Filter`에서는 `Delegating Filter Proxy`를 사용하여 `Spring Bean`을 사용하도록 설정.

    
 > **`Spring Filter`**
  ![](../images/d2a60b99bf520fa97c60f201467646bdaab6bdb63478657904968c601e2126af.png)
  。`Servlet Filter` 사이에 `Delegating Filter Proxy`를 통해 구현된 `Spring Bean`을 `의존성 주입` 받아서 `Filter`로서 사용가능하도록하는 `Filter`
    <span>
 。기존 `Servlet Filter`의 `요청`이 `어플리케이션` 내에서 `forward`되면서 매번 `검증`하는 기능을 개선하기위해 `OncePerRequestFilter`를 `상속`한 `필터구현체`를 `SecurityFilterChain`에 포함하여 `의존성주입` 받아 `Filter`로 사용하여 한번만 `검증`하도록 개선
 ▶ `기술면접`에서 자주 등장
  <br>   
>- **`Delegating Filter Proxy`** : 
。`Filter Chain` 사이에 `Spring Bean`으로 구현된 `Spring Bean Filter`를 `의존성 주입`하여 사용할 수 있도록 만드는 `프록시객체`
      <span>
   。외부에서** `Web Security Configuration`으로서 `@Configuration Class`로 정의한 `SecurityFilterChain`을 `Spring Bean`으로서 등록 시 `Delegating Filter Proxy`를 통해 `Servlet Filter Chain`에 포함되어 `필터`로서 기능**
          ▶ 해당 기능을 사용하여 `Dispatcher Servlet`에 `요청`이 전달 될 때 `검증`만 수행하고 내부에서 `forward`되는 `요청`은 `검증`하지 않는 `filter`를 설정하는** `OncePerRequestFilter`**를 `SecurityFilterChain`에 추가하여 `FilterChain`에 포함하도록 설정
 
 
  
 > **`Filter` : **`jakarta.servlet`
  。`Servlet Filter` `인터페이스`
     ▶ 모든 `필터`는 `서블릿`에 해당
![](../images/eb255df93159116440e1ecb6c99e6585b55e14503af9c756febaff5584ab947f.png)
  。모든 `Filter`는 해당 `인터페이스`를 구현 및 `구현메소드` ( `doFilter()` )를 상속
  ▶ 해당 `Filter`를 구현 시  `Filter Chain`에 포함됨
  <br>
>- **`OncePerRequestFilter`**
。`Servlet Filter`에서 `요청`에 대해 여러번 중복해서 `검증`하는 `로직`을 개선하는 `Filter 구현체`
▶ `Dispatcher Servlet`에 `요청`의 수신하는 시점에서만 `검증`하고 나머지 `forward` 시는 `검증`을 `skip`하도록 설정 
  <span>
 。**`검증기능`이 설정된 `커스텀 Filter 구현체` 생성 시 해당 `OncePerRequestFilter`를 `상속`하도록 설정**
▶ 해당 `OncePerRequestFilter`를 상속한 `Filter 구현체`를 `SpringFilterChain`의 `HttpStatus.addFilterBefore(new Filter구현체())`로 설정
    ▶ 이후 해당 `SpringFilterChain`은 `Delegating Filter Proxy`에 의해 `의존성주입` 받아서 `Servlet Filter` 사이에서 `Filter`로서 기능
  <span>
。`Filter`에 의한 `필터링`이 완료된 경우 `필터명` 뒤에 `.FILTERED` 라는 `키워드`가 작성
    ▶ 이후 `요청`이 내부에서 `forward`할때마다 `검증`이 수행되는 경우 해당 `.FILTERED`의 유무에 따라서 `검증`의 수행을 `Skip`
<br>
>- **`doFilterInternal()` : `필터`는 `Filter Chain` 내 포함되므로, `FilterChain`을 `매개변수`로 받는 특징이 존재**
。`요청`이 도달하기 전 `WAS 밖`에서 `필터`를 통해 `요청`을 처리
<SPAN>
。또한, `디스패처 서블릿` 도달 전 `필터`일 수 있으므로, `HttpServletRequest, HttpServletResponse`를 `매개변수`로 전달받은 후 다음 `필터`로 전달 가능
▶ 이는 `Dispatcher Servlet`에 도달할 때까지 반복
<SPAN>
。**`filterChain.doFilter(request, response);`**
▶ `필터체인` 내 다음 `필터`로 전달하는 `메서드`
>```java
public class JwtAuthenticationFilter extends OncePerRequestFilter {
    @Override
    protected void doFilterInternal(
            HttpServletRequest request,
            HttpServletResponse response,
            FilterChain filterChain
    ) throws ServletException, IOException {
//		필터체인 내 다음 필터로 전송
		filterChain.doFilter(request, response);
    }
}
>```
  
    
 > **`SecurityFilterChain`** : [Security Filter Chain](https://velog.io/@wjdtn747/Spring-Security-SecurityFilterChain)
  。**```Spring Security```에서 제공하는 보안 filter 모음 역할의 `Interface`**.
  ( `Authentication Filter` , `Authorization Filter` , `CORS Filter` , `CSRF Filter` , `ExceptionTranslation Filter` 등)
  <span>
  。`Web Security Configuration`를 정의하는 `@Configuration Class`를 통해 `Spring Bean`으로 등록 시 `Delegating Filter Proxy`를 통해 `Servlet Filter Chain` 사이에서 `Filter`로서 `의존성 주입`되어 기능