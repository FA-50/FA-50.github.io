---
title: 'AOP - 프록시 : JDK 동적프록시'
date: 2026-05-10 16:44:47 +0900
categories:
- AOP
tags: []
permalink: /posts/aop---jdk---cglib-eca90384a5c5/
math: true
render_with_liquid: false
velog_id: 74d7ff9f-6905-491f-84d7-02a79438c1a7
last_modified_at: 2026-12-11 16:30:15 +0900
fa50_velog: true
fa50_links: {"JAVA-기본-Annotation": "/posts/java---annotation-3338b8fcfc3a/", "구조패턴-프록시-패턴-Proxy": "/posts/proxy-b804d948fc22/"}
---
> `Spring AOP`는 [프록시 패턴](https://velog.io/@wjdtn747/%EA%B5%AC%EC%A1%B0%ED%8C%A8%ED%84%B4-%ED%94%84%EB%A1%9D%EC%8B%9C-%ED%8C%A8%ED%84%B4-Proxy)을 기반으로 구현
▶ `Spring AOP`의 `프록시 패턴 구현 방식`으로 `JDK Dynamic Proxy / CGLIB`가 존재.
<SPAN>
。`JDK 동적프록시`와 `CGLIB`는 `런타임 시점`에서도 `원본 객체`를 감싸는 `프록시 객체`를 동적으로 `자동 생성`하여 제공
  <SPAN>
>- **`Spring AOP`에 `프록시`를 사용하는 이유?**
。`Spring AOP`는 실제 `객체`가 아닌, `프록시 객체`를 대신 생성하여 원본 객체를 래핑한 후 `실행 시점`을 설정하여 `로깅 / 트랜잭션` 등의 `횡단 관심사`를 수행



> **기존의 `프록시` 방식의 문제점**
>```java
@Slf4j
public class Distributor implements Provider{
    private Provider provider;
    private String result;
    public Distributor(Provider provider){
        this.provider = provider;
    }
    @Override
    public String provide() throws Exception{
        if(result == null){
            this.result = provider.provide();
        }
        return this.result;
    }
}
>```
  。`컴파일` 이전에 다양한 `타입`의 `원본 클래스 객체`를 `캡슐화`하는 `프록시 클래스`를 각각 `수동`으로 정의해야하는 단점이 존재
  ▶ `동적 프록시 / CGLIB`를 사용하는 경우, `프록시 클래스`의 정의 없이 `런타임 환경`에서 `원본 객체`를 `캡슐화`하는 `프록시 객체`를 `동적`으로 `자동 생성` 가능.


>**`JDK 동적 프록시` ( JDK Dynamic Proxy )** : 
   。[Java Reflection](https://velog.io/@wjdtn747/JAVA-%EA%B8%B0%EB%B3%B8-Annotation)을 사용하여 `런타임`에서 `인터페이스 기반`으로 `동적`으로 `프록시 객체`를 `자동 생성`하는 방식
  ▶ `인터페이스`를 `구현`하는 `프록시 객체`를 `런타임`에서 `자동 생성`
  <SPAN>
 。`JDK 동적프록시`는 `JDK`에 포함되어 `언어 차원`에서 제공하는 기능.
   <SPAN> 
 。과거 `Spring AOP`의 `기본 프록시 방식`이었으나, 현재는 `CGLIB`로 대체
             <BR>
 >- **`인터페이스 기반 프록시`**
     。`프록시객체`가 `프록시`할 `클래스타입`은 `인터페이스`이어야한다.
               <span>
 。과거 `서비스 계층`에서 `Service Interface`와 `Service Impl`을 나누는 이유.
>```java
interface Service {}
class ServiceImpl implements Service {} 
>```
▶ `Service 인터페이스`를 구현하는 `프록시 클래스`( `프록시 implements Service` )를 `런타임`에서 생성
                 <span>
 。 `인터페이스`를 선행적으로 구현해야하는 단점이 존재
    ▶ 현재는 `Spring`이 `CGLIB`를 사용하므로  따로 `JDK 동적프록시`를 적용하지 않는 한, `인터페이스`로 분리하지 않아도 된다.
                 
                 
> **`JDK 동적 프록시` 원리**  
     <br>
 >- **`프록시 객체`의 `캡슐화` 대상이 되는 `인터페이스`와 `구체 클래스`( Concrete Class ) 정의**
>```java
public interface PaymentService {
    void payment();
}
@Slf4j
public class ConcretePayment implements PaymentService{
    @Override
    public void payment() {
        log.info("결제를 수행합니다.");
    }
}
>```  
>- **`InvocationHandler 구현체` 정의**
      。`InvocationHandler`로부터 `invoke() 추상메서드`를 `오버라이딩`하여 `매개변수`의 `Method객체.invoke()`를 통해 `인터셉트` 한 `메서드 실행시점`을 정의 및 `실행 전후 로직`을 정의
      ▶ `AOP`는 `횡단관심사 로직`을 해당 부분에서 정의
                     <span>
 。이후 `Proxy.newProxyInstance`에 매개변수로 전달하여 `프록시객체` 생성 및 해당 `프록시 객체`가 메서드 호출 시 해당 `invoke()`에 의해 `인터셉트`
>```java
@Slf4j
@RequiredArgsConstructor
public class PaymentHandler implements InvocationHandler {
    private final PaymentService paymentService;
    @Override
    public Object invoke(
            Object proxy,
            Method method,
            Object[] args
    ) throws Throwable 
        log.info("결제 전 로깅 수행");
        // 반환값이 없는 경우 Null값으로 반환
        Object invoke = method.invoke(
                paymentService,
                args
        );
        log.info("결제 후 로깅 수행");
        return invoke;
    }
}
>```
    >- **`Proxy.newProxyInstance()`를 통해 `프록시 객체`를 `런타임`에서 `동적`으로 생성**
      。`targetObject`는 `캡슐화`할 `원본 객체`에 해당
                   <span>
。`JDK 동적프록시`는 `Java Reflection`의 `Proxy.newProxyInstance()`를 통해 `런타임` 시점에서 `원본 객체`를 `캡슐화`하는 `프록시 객체`를 `동적`으로 생성
                     ▶ 해당 `원본 클래스`로 `캐스팅`한 `프록시 객체`를 생성
>```java
public class PaymentServiceTests {
    @Test
    void t1(){
        ConcretePayment targetObject = new ConcretePayment();
        PaymentHandler paymentHandler = new PaymentHandler(targetObject);
        // 프록시 생성
        PaymentService paymentService = (PaymentService) Proxy.newProxyInstance(
                PaymentService.class.getClassLoader(),
                new Class[]{PaymentService.class},
                paymentHandler
        );
        paymentService.payment();
    }
}
>```
>```
13:18:08.092 [Test worker] INFO org.wjdtn747.aopproject.jdk_dynamic_proxy.s02.PaymentHandler -- 결제 전 로깅 수행
13:18:08.096 [Test worker] INFO org.wjdtn747.aopproject.jdk_dynamic_proxy.s02.ConcretePayment -- 결제를 수행합니다.
13:18:08.097 [Test worker] INFO org.wjdtn747.aopproject.jdk_dynamic_proxy.s02.PaymentHandler -- 결제 후 로깅 수행
>```
▶ `프록시객체`의 `메서드 호출` 시 `인터셉트` 후 `InvocationHandler 구현체` 내 정의된 `invoke() 메서드`의 `로직`을 수행
                         
                         
                         
 > **`Proxy.newProxyInstance(ClassLoader객체, Class<?>[] interfaces,  InvocationHandler h)`**
  。`JDK 동적 프록시 객체`를 `런타임 환경`에서 생성하는 `메서드`
  ▶ `JDK 동적프록시`는 `Java Reflection`의 `Proxy.newProxyInstance()`를 통해 `런타임` 시점에서 `원본 객체`를 `캡슐화`하는 `프록시 객체`를 `동적`으로 생성   
 <span>
。`컴파일 단계`에서 사전에 `프록시 클래스`를 정의할 필요 없이, `런타임`에서 동적으로 `프록시 객체`를 생성 
▶ 사용자가 정의한 클래스에도 따로 `프록시 클래스`를 지정하지 않더라도, 동적으로 해당 클래스의 프록시객체를 생성
>```java
MockService mockService = (MockService) Proxy.newProxyInstance(
                MockService.class.getClassLoader(),
                new Class[]{MockService.class},
                handler
        );
>```
▶ `MockService 구현체`로서의 `프록시 객체`를 생성되며  `프록시 implements 인터페이스` 형태로 생성됨.
         <br>
>- **`ClassLoader객체`** : 
 。`프록시 클래스`에 `원본 인터페이스 정보`를 `로딩`할 `클래스 로더`
▶ `JDK 동적프록시`에 의해 `런타임`에서 `프록시 객체`를 `동적`으로 생성하는 경우, `원본 인터페이스`의 `.class파일`을 읽는 `Java Class Loader`를 통해 `원본클래스` 로딩을 수행
ex ) `인터페이스.class.getClasssLoader()`
<br>
>- **`Class[] interfaces`** : 
。`프록시객체`가 구현할 `인터페이스 목록`
ex ) `new Class[]{ 인터페이스.class }`
<br>
>- **`InvocationHandler`** :
。`프록시객체`의 `메서드 호출`을 `인터셉트` 시 처리할 `Invocation Handler`
                



>**`InvocationHandler`**
  。`JDK 동적프록시`에서 `프록시 객체`의 `메서드 호출`을 가로챈 후 처리하는 `역할`의 `인터페이스`              
   ▶ `사용자`가 `프록시 객체`의 `메서드 호출` 시 `원본 객체`의 `메서드`를 실행하는게 아닌, `InvocationHandler`의 `invoke()`가 호출
<span>
。`인터셉트`한 `메서드`의 `매개변수` 또는 `반환 결과`를 수정할 수 있다.
                     <SPAN>
   。**`InvocationHandler 구현체` 생성 후 `Proxy.newProxyInstance()`의 `인자`로 전달**하여 `프록시 객체`의 `메서드 호출`을 처리하도록 설정
<br>
>-  **`invoke(Object proxy, Method method, Object[] args)`** :  `생성된 프록시객체 / 인터셉트한 메서드객체 / 매개변수`
   。`인터셉트`한 `프록시 객체`의 `메서드 실행시점`과 `실행 전후 로직`을 결정하는 `메서드`
 ▶ `AOP Advice`의 `@Around 메서드`와 유사
<span>
  。주로 `로깅` / `트랜잭션` 등의 `횡단관심사 코드`를 정의
>```java
// Java Reflect의 Invocation Handler를 구현
@Slf4j
@RequiredArgsConstructor
public class PaymentHandler implements InvocationHandler {
    private final PaymentService paymentService;
    @Override
    public Object invoke(
            Object proxy,
            Method method,
            Object[] args
    ) throws Throwable {
        log.info("결제 전 로깅 수행");
        // 반환값이 없는 경우 Null값으로 반환
        Object invoke = method.invoke(
                paymentService,
                args
        );
        log.info("결제 후 로깅 수행");
        return invoke;
    }
}
>```
 。`InvocationHandler 구현체`에서 `메서드 오버라이딩` 후 `매개변수`의 `매서드객체.invoke(원본클래스객체, 매개변수)`를 설정하여 `인터셉트` 한 `메서드 실행시점`을 결정
                ▶ `메서드 실행 전후`의 `로직`을 제어 가능
<span>
。`매서드객체.invoke(원본클래스객체, 매개변수)`를 통해 원본 메서드의 `실행 결과`를 반환 받을 수 있다.
▶ `반환값`이 없을 경우 `Null`이 도출
                         
   
 