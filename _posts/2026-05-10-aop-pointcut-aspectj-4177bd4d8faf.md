---
title: AOP - Pointcut( AspectJ )
date: 2026-05-10 16:18:58 +0900
categories:
- AOP
tags: []
permalink: /posts/aop-pointcut-aspectj-4177bd4d8faf/
math: true
render_with_liquid: false
velog_id: c590c9b9-a312-447f-9be8-48a02857e11b
last_modified_at: 2026-12-15 21:54:25 +0900
fa50_velog: true
---

        
        

      

      
      
  > **`Pointcut`**
 。`AOP`에서 `Advice`를 적용을 목적으로 **`인터셉트`할 `JoinPoint 범위`를 지정 하는 `표현식 문법`**
    ▶ `Pointcut`을 설정한 `JoinPoint 범위`의 `Spring Bean`에서 발생하는 `Method 호출`만 `인터셉트`하여 `Advice`를 `Weaving`
      <span>
。`Pointcut`의 조건이 참일 경우, `Advice`가 `Weaving`되어 적용됨
<br>
>- **`@Pointcut("AspectJ Pointcut")`** : `org.aspectj.lang.annotation.Pointcut;`
   。**`Advice 어노테이션`들에게 `참조 용도`로 활용되는 목적으로 `pointcut 표현식`을 정의하는 `어노테이션`**.
▶ `Advice 어노테이션`에 선언된 `Pointcut`을  `@Pointcut Method`의 경로로 통일하여 관리
  <span>
  。`src/main/java` 이하 `디렉토리경로`를 입력
 >```java
 @Pointcut("execution(* com.example.service.*.*(..))")
public void allService(){}
 //
@Before("allService()")
public void log(){}
@After("allService()")
public void after(){}
 >```
  ▶ `인터셉트 범위`가 변경되더라도 **모든 ``Advice 어노테이션``의 `Pointcut`을 수정하는게 아닌, 간단히 `@Pointcut`에 정의된 `Pointcut`을 수정**
        
        
        
> **`AspectJ Pointcut` 표현식**
。`"execution"` , `"within"` , `"args"` 등의 `AspectJ Pointcut 표현식`을 사용하여 `Pointcut`을 `Advice 어노테이션`에 적용하여 `인터셉트 범위`를 정의
   ex) `@Before("execution(* com.example..*(..))")`
 ▶ `com.example` 하위 모든 `Spring Bean`의 모든 `메서드`를 `인터셉트 범위`로 지정하여 실행되기 전 `@Before`가 선언된 `Advice 메서드`를 실행
  <span>
  。`execution(public void org.wjdtn747.aopproject.service.AopService.logic())`로 지정이 가능.
   ▶ **`execution(접근제한자 반환타입 패키지경로.클래스명.메소드명(매개변수))`**
      <br>
 >- **`"execution(접근제한자 반환타입 패키지경로.클래스.메서드(매개변수))"`**
    。설정된 `Package 경로`의 `Spring Bean`의 `Method` 또는 `Class`를 호출할 경우 `Intercept`하도록 설정하는 `Pointcut 문법`
   ▶ `메서드 오버로딩`된 `메서드`까지 `구체적`으로 지정 가능
        <span>
ex )  `execution(* 패키지명.*.*(..))"` : 특정 `Package`의 1단계 하위 모든 `Class`에서 호출되는 모든 `Method`를 `Intercept`하여 선언된 `Advice Method`가 `Weaving`
>```java
@Pointcut("execution(* com.wjdtn747.rest.webservices.aop_practice.AOPPractice1.*.*(..))")
    public void DataPackageConfig(){}
>```
>- **`within(패키지.클래스.메서드)`**
   。특정 `클래스` 내부에서 호출되는 `메서드`를 호출 시 `인터셉트`하도록 설정하는 `Pointcut 문법`
          <br>
>- **`"bean(*스프링빈명*)"`**      
 。설정된 `이름`을 포함하는 `Spring Bean` 또는 `Spring Bean`의 `메서드 호출` 시 `인터셉트`하는 `Pointcut 문법`
    <br>
>- **`"@annotation(Annotation경로)"`** : 
    。특정 `어노테이션`이 붙은 `메서드`를 호출 시 `인터셉트`하는 `Pointcut 문법`
>```java
@Pointcut("@annotation(com.example.LogExecution)")
public void TracktimePointcut(){}
>```
 ▶ `@LogExecution`이 선언된 `메서드`를 호출 시 `인터셉트`