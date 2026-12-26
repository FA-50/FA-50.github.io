---
title: 'AOP - 프록시 : ProxyFactory를 통한 프록시객체 생성'
date: 2026-05-11 20:40:40 +0900
categories:
- AOP
tags: []
permalink: /posts/aop---proxyfactory-363a7bbb2243/
math: true
render_with_liquid: false
velog_id: 0a29a90a-a6b8-48c7-a156-a58500edbde6
last_modified_at: 2026-12-11 16:30:15 +0900
---

> **`ProxyFactory`**  
> 。`프록시 객체`를 생성하는 `팩토리 클래스`  
> ▶ `프록시 객체`를 `팩토리 패턴`을 통해 생성
>
> 。`JDK 동적 프록시`와 `CGLIB`를 통해 `프록시`를 생성하는 방법을 내부에 `추상화`  
> ▶ `원본 클래스`의 상황에 맞는 `프록시`를 자동으로 생성
>
> > **`ProxyFactory객체.addAdvice(MethodInterceptor 구현체)`**  
> > 。`인터셉트`한 `원본 클래스 메서드`를 처리할 `로직`을 정의한 `MethodInterceptor 구현체`를 지정하는 메서드
>
> > **`ProxyFactory객체.setProxyTargetClass(true)`**  
> > 。`프록시 객체`를 무조건 `CGLIB 방식`을 통해 생성하도록 설정  
> > ▶ `인터페이스`를 `원본 클래스`로 지정 시 `JDK 동적프록시`를 통해 `프록시 객체`를 생성해야하지만, 해당 설정을 통해 `CGLIB`로 `프록시 객체`를 생성 가능
>
> > **`ProxyFactory객체.getProxy()`**  
> > 。`ProxyFactory`의 설정을 기반으로 `프록시 객체`를 생성

> **`MethodInterceptor`** : `org.aopalliance.intercept.MethodInterceptor`  
> 。[CGLIB : MethodInterceptor](/posts/aop---cglib-3d3e46f46eb9/)과 동일하게 `인터셉트`한 `메서드`의 `실행 전 후`를 `제어`하는 `로직`을 정의하는 `인터페이스`  
> ▶ `인터페이스 구현체`에서 `invoke() 구현 메서드`를 `오버라이딩` 후 `횡단관심사 로직`을 정의
>
> 。`CGLIB / JDK 동적프록시`에 상관없이 `ProxyFactory`에 적용 가능
>
> ```java
>  class SubLogicInterceptor implements MethodInterceptor {
>         @Override
>         public @Nullable Object invoke(MethodInvocation invocation) throws Throwable {
>             log.info("전처리");
>             Object proceed = invocation.proceed();
>             log.info("후처리");
>             return proceed;
>         }
>     }
> ```

> **`ProxyFactory`을 통해 `프록시 객체` 생성**
>
> > **`MethodInterceptor` 정의**
> >
> > ```java
> >  class SubLogicInterceptor implements MethodInterceptor {
> >         @Override
> >         public @Nullable Object invoke(MethodInvocation invocation) throws Throwable {
> >             log.info("전처리");
> >             Object proceed = invocation.proceed();
> >             log.info("후처리");
> >             return proceed;
> >         }
> >     }
> > ```

> > **`인터페이스`를 `원본 클래스`로 지정하여 `프록시` 생성 시`JDK 동적프록시` 방식으로 생성**
> >
> > ```java
> > public interface MockService {
> >     void logic1();
> > }
> > @Slf4j
> > public class MockServiceImpl implements MockService{
> >     @Override
> >     public void logic1() {
> >         log.info("[SUBJECT] MockServiceImpl.logic()");
> >     }
> > }
> > ```
> >
> > ```java
> >  	@Test
> >     void 동적프록시_테스트(){
> >         MockService mockService = new MockServiceImpl();
> >         ProxyFactory proxyFactory = new ProxyFactory(mockService);
> >         proxyFactory.addAdvice(new SubLogicInterceptor());
> >      	// proxyFactory.setProxyTargetClass(true);
> >      	// 프록시객체 생성
> >         MockService proxy = (MockService) proxyFactory.getProxy();
> >         log.info("prox.getClass() ={}", proxy.getClass());
> >     }
> > ```
> >
> > ```
> > 20:33:21.821 [Test worker] INFO org.wjdtn747.aopproject.springproxy.SpringProxyTests -- prox.getClass() =class jdk.proxy3.$Proxy27
> > ```
> >
> > ▶ `인터페이스`를 `원본클래스`로서 지정했으므로, `ProxyFactory` 내부에서 `JDK 동적프록시`를 통해 자동으로 `프록시 객체`를 생성
> >
> > 。`proxyFactory.setProxyTargetClass(true);`를 설정하는 경우 `인터페이스`가 `원본클래스`이더라도, `CGLIB` 방식으로 생성.
>
> > **`구체 클래스` ( Concrete Class )를 `원본 클래스`로 지정하여 `프록시` 생성 시 `CGLIB` 방식으로 생성**
> >
> > ```java
> > @Slf4j
> > public class ConcreteMockService {
> >     public void logic(){
> >         log.info("[SUBJECT] ConcreteMockService.logic()");
> >     }
> > }
> > ```
> >
> > ```java
> > 	@Test
> >     void CGLIB_테스트(){
> >         ConcreteMockService mockService = new ConcreteMockService();
> >         ProxyFactory factory = new ProxyFactory(mockService);
> >         factory.addAdvice(new SubLogicInterceptor());
> >         ConcreteMockService proxy = (ConcreteMockService) factory.getProxy();
> >         log.info("prox.getClass() ={}", proxy.getClass());
> >     }
> > ```
> >
> > ```
> > 20:40:09.936 [Test worker] INFO org.wjdtn747.aopproject.springproxy.SpringProxyTests -- prox.getClass() =class org.wjdtn747.aopproject.springproxy.app.ConcreteMockService$$SpringCGLIB$$0
> > ```
> >
> > ▶ `구체클래스`를 `원본클래스`로서 지정했으므로, `ProxyFactory` 내부에서 `CGLIB`를 통해 자동으로 `프록시 객체`를 생성