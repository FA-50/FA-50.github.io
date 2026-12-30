---
title: 'AOP - Advice ( @Before, @After, AfterReturning, @AfterThrowing, @Around ) '
date: 2026-05-10 16:16:56 +0900
categories:
- AOP
tags: []
permalink: /posts/aop-advice-before-after-afterreturning-afterthrowing-around-joinpoint-54237d26c5bc/
math: true
render_with_liquid: false
velog_id: e0431848-1b4b-4f09-8fc1-1c27549e207b
last_modified_at: 2026-12-18 07:07:47 +0900
fa50_velog: true
---
> **`Advice`**
 。`Pointcut`을 통해 선별된 `JoinPoint`에 대해 `인터셉트` 시 `Aspect`가 실행할 `로직`을 정의
             <span>
   。`횡단관심사`에 해당하는 `Code Section`을 `@Aspect 클래스` 내에 `메서드`로 지정 및 `Advice 어노테이션`을 선언
▶ `PointCut`을 통해 정의된 `Join Point`를 `인터셉트`하여 `Advice 어노테이션`이 적용된 `메서드`를 호출
        <span>
        。`Pointcut`으로 지정된 `JoinPoint`를 `인터셉트` 후 `Weaving 시점`에 따라서 `@Before` , `@After` , `@Around`등의 `Advice 어노테이션`이 존재.
 >```java
// Aspect 부분
@Before(Pointcut 부분 : "execution(* com.wjdtn747.rest.webservices.aop_practice.AOPPractice1.*.*(..))")
    public void logMethodCall(JoinPoint joinPoint){
        // Advice 부분
        logger.info("logMethodCalled - {}",joinPoint);
    }
 >```
 ▶ `com.wjdtn747.rest.webservices.aop_practice.AOPPractice1.*.*(..))"`의 하위 `패키지 경로`에 존재하는 모든 `Spring Bean`에서 실행되는 `메서드`들이 실행되기전 `인터셉트`하여 `logMethodCall()`을 실행
          <br>
> **`Advice 어노테이션` 종류**
 。`@Before`, `@After`, `AfterReturning`, `@AfterThrowing`, `@Around`
 ▶ `@Aspect 클래스` 내 `횡단관심사 로직`을 정의한 `메서드`에 선언
        <br>
>- **`@Before("AspectJ Pointcut")`** :  `org.aspectj.lang.annotation.Before`
   。**`PointCut`을 통해 정의된 `JoinPoint`의 `메서드`가 실행되기 전 `인터셉트`하여 `Weaving`하도록 하는 `Advice Annotation`**
    ▶ `Business Logic`이 수행되기 전 실행될 `기능`을 정의 시 사용.
 <br>
>- **`@After("AspectJ Pointcut")`**
。**`PointCut`을 통해 정의된 `JoinPoint`의 `메서드`가 실행된 후 `인터셉트`하여 `Weaving`하도록 하는 `Advice Annotation`**
          <span>
   。 **`@AfterReturning / @AfterThrowing`과 달리 `AOP 적용 Method`의 `성공 / 예외여부`와 관계없이 항상 실행.**
      <span>
    。주로 `자원 정리`, `로깅` , `Transaction 종료` 등의 **`후처리 Method`**에 선언.
    <br>
>- **`@AfterReturing(pointcut="AspectJ Pointcut",returning="반환될변수명")`**
 。`AOP 적용 Method`가 실행 시 **정상적으로 실행이 완료 된 경우 `@AfterReturing 메서드`가 실행**
        <span>
    。`AOP 적용 Method`가 `예외 발생` 시 실행되지 않는다.
  ▶ 해당 경우 `@AfterThrowing 메서드`가 호출됨
        <span>
        。`returning="반환값변수명" 속성`을 추가하여 **`AOP 적용 Method`의 `반환값`을 활용가능**
    ▶  `AOP 적용 Method`가 정상 실행한 경우에만 호출되므로 **`메서드 반환값`을 활용**
>```java
@AfterReturning(pointcut = "execution(* com.example.service.MyService.getData(..))", returning = "result")
    public void afterReturningAdvice(JoinPoint joinPoint, Object result) {
        System.out.println("메서드 실행 성공 후: " + joinPoint.getSignature());
        System.out.println("반환된 값: " + result);
    }
>```
 。`@AfterReturing(pointcut="AspectJ Pointcut",returning="반환값변수명")` 정의 후 매개변수에 `Object 반환될변수명` 정의 시 `AOP 적용 Method`의 `반환값`을 활용 가능
 <br>
>- **`@AfterThrowing(pointcut="AspectJ Pointcut",throwing="예외변수명")`**
 。`AOP 적용 Method`가 실행 중 **`예외`가 발생된 경우 해당 `어노테이션`이 선언된 `Method`가 실행.**
        ▶ `AOP 적용 Method`가 `예외 발생 `시 실행하므로 **`Exception`에 대한 정보를 사용가능**
          <span>
   。`AOP 적용 Method`가 정상 실행 시 호출되지 않는다.
   ▶ 해당 경우 `@AfterReturing`가 선언된 `메서드`가 호출됨
        <span>
  。`throwing="예외변수명"` 속성을 통해 `Pointcut`으로 지정된 `JoinPoint` 내 `AOP 적용 Method`에서 발생한 `Exception 객체`를 활용가능.
>```java
 @AfterThrowing(pointcut = "execution(* com.example.service.MyService.process(..))", throwing = "ex")
    public void afterThrowingAdvice(JoinPoint joinPoint, Exception ex) {
        System.out.println("메서드 실행 중 예외 발생: " + joinPoint.getSignature());
        System.out.println("발생한 예외: " + ex.getMessage());
    }
>```
。`@AfterThrowing(pointcut="AspectJ Pointcut",throwing="예외변수명")` 정의 후 매개변수에 `Exception 예외변수명` 정의 시 `AOP 적용 Method`에서 발생한 `Exception 객체`를 활용 가능.
    <br>
>- **`@Around("AspectJ Pointcut")`** : 
          。`AOP 적용 Method`의 `실행 전 후`를 모두 제어하는 기능을 제공하는 `Annotation`
        ▶ `@Before` + `@After`를 모두 합친 기능으로서 `실행여부`까지 제어가능.
          <span>
         。`AOP 적용 Method` 정상 실행 후 `반환값`을 임의로 변경가능.
            <span>
         。`@Around`를 통해 `AOP 적용 Method`의 `실행시간 측정`을 통한 `성능측정`이 가능.
▶ `로깅`에 유용함.
                 <span>
。`@Around Method`의 매개변수에 **`ProceedingJoinPoint 객체`를 선언하여 `ProceedingJoinPoint객체.proceed()`를 `@Around Method`내에서 원하는 시점에 기입**하여 `AOP 적용 Method`이 실행되도록 설정.
   >```java
@Aspect
@Configuration
public class PerformanceTrackingAspect {
    public Logger logger = LoggerFactory.getLogger(getClass());
    // Pointcut으로 정의된 Package의 하위경로의 Class에서 호출되는 AOP 적용 Method를
    // Intercept하여 실행 전후의 시간을 측정.
    @Around("execution(* com.wjdtn747.rest.webservices.aop_practice.AOPPractice1.*.*(..))")
    public Object findExecutionTime(ProceedingJoinPoint proccedingjoinPoint) throws Throwable {
        // Timer 시작 시점
        long startTimeMilis = System.currentTimeMillis();
        // AOP 적용 Method를 실행 후 반환값을 변수로 assign.
        Object returnValue = proccedingjoinPoint.proceed();
        // Timer 종료 시점
        long endTimeMilis = System.currentTimeMillis();
        long durationTimeMilis = endTimeMilis - startTimeMilis;
        logger.info("@Around 적용 Aspect - {} Method 실행시간 {} ms", proccedingjoinPoint , durationTimeMilis);
        return returnValue;
    }
}
>```
![](../images/dd7b9ecd5c636966d7626c3874a2bc66aa32c341bf6ae0bfc427079806c6ee33.png)
▶  `Pointcut`으로 정의된 `Package 하위경로`의 `Class`에서 호출되는 `AOP 적용 Method`를 `Intercept`하여 `실행 전후 시간`을 측정.
              <span>
。 `AOP`를 통해 `Aspect`의 `Advice`로서 작성한 `횡단 관심사 코드`를 특정 `Package 내부  Spring Bean`의 `Method 호출` 시 `Intercept`하여 모두 적용 가능.
          ▶ 따로 해당 Class에 `Advice` 기능을 각각 구현할 필요가 없이 공통적으로 적용하여 `Bolier Plate Code`의 발생을 감소
                
                
                
                
                
                
                
                
                
                
                
                
                
                
                
                
   > **`JoinPoint`**
。`JoinPoint`는 `AOP`가 개입 가능한 `실행 지점`을 의미.         
▶ `Advice 메서드`의 `매개변수`로 전달되는 `JoinPoint`( `org.aspectj.lang.JoinPoint` )와는 다른 개념.  
                <span>
  。`어플리케이션` 내 수많은 `JoinPoint`에서 `Pointcut`을 통해 `Advice`를 적용할 `JoinPoint`를 선택하여 `Weaving`을 수행
                
                
> **`JoinPoint / ProceedingJoinPoint`**
 。주로 `@Aspect` 내 `Advice 메서드`에서 `Pointcut`으로 지정된 범위의 `AOP 적용 메서드 제어`를 제공하는 `자바 객체`
        <span>
   。`JoinPoint`는 단순히 `인터셉트`된 `AOP 적용 메서드`의 `정보`를 제공 
<SPAN>
  。`ProceedingJoinPoint`는 `AOP 적용 메서드`의 `실행 자체`를 제어
<br>
>- **`JoinPoint`** : `org.aspectj.lang.JoinPoint`
。`Pointcut`으로 지정된 `JoinPoint`에 포함되어 `인터셉트`하는 `AOP 적용 메서드`의 `실행 정보`를 제공하는 `정보객체`
 ▶ `AOP 개념`의 `JoinPoint`와 다른 단순한 `자바객체`
  <span>
 。 주로 `@Before, @After`의 `Advice 메서드`에서 `AOP 적용 메서드 실행정보`를 제공하는 용도로 사용
    <span>
     。`Pointcut`에 정의되어 `인터셉트`된 `Spring Bean`의 **`Method의 이름, 매개변수, 반환값` 등의 정보를 `JoinPoint 객체`에 포함하여 `@Aspect 클래스`에서 `Advice 어노테이션`이 선언된 `매개변수`로 전달**
>```java
// com.ktcloud.excercise.AOP 패키지의 하위 Spring Bean의
	// 모든 Method가 호출되기 전에 intercept하여 선언된 Method가 실행.
	@Before("execution(* com.ktcloud.excercise.AOP.*.*(..))")
	// JoinPoint를 통해 인터셉트한 Method의 이름, 매개변수, 반환값등의 정보를 매개변수로 제공.
	public void beforeLogMethodCall(JoinPoint joinPoint) {
		// Logger Logic 구현
		logger.info("beforelogMethodCalled - {}",joinPoint);
      // beforelogMethodCalled - execution(void com.ktcloud.excercise.AOP.AOPPractice.run(String[]))
	}
>```
>  **`JointPoint객체.getSignature().getName()`** 
   。`인터셉트` 된 `메서드명`
<SPAN>
 **`JointPoint객체.getArgs()`** 
 。`인터셉트`한 `메서드`의 `매개변수`를 반환
      <BR>
 >- **`ProceedingJoinPoint`** : `org.aspectj.lang.ProceedingJoinPoint`
    。 **`AOP 적용 Method`의 실행을 `제어`하는 역할의 `인터페이스`**
     ▶ `AOP`에서 `@Around Method`의 `매개변수`로 전달되어 `AOP 적용 메서드 실행`을 제어하는 용도로 사용
>```java
@Aspect
@Configuration
public class PerformanceTrackingAspect {
    public Logger logger = LoggerFactory.getLogger(getClass());
    // Pointcut으로 정의된 Package의 하위경로의 Class에서 호출되는 AOP 적용 Method를
    // Intercept하여 실행 전후의 시간을 측정.
    @Around("execution(* com.wjdtn747.rest.webservices.aop_practice.AOPPractice1.*.*(..))")
    public Object findExecutionTime(ProceedingJoinPoint proccedingjoinPoint) throws Throwable {
        // Timer 시작 시점
        long startTimeMilis = System.currentTimeMillis();
        // AOP 적용 Method를 실행 후 반환값을 변수로 assign.
        Object returnValue = proccedingjoinPoint.proceed();
        // Timer 종료 시점
        long endTimeMilis = System.currentTimeMillis();
        long durationTimeMilis = endTimeMilis - startTimeMilis;
        logger.info("@Around 적용 Aspect - {} Method 실행시간 {} ms", proccedingjoinPoint , durationTimeMilis);
        return returnValue;
    }
}
>```
> **`ProceedingJoinPoint객체.proceed()`**
    。`AOP 적용 Method`를 실행.
    ▶ 실행을 `지연`하거나, 조건에 따라 실행을 취소가능.
      <SPAN>
> **`ProceedingJoinPoint객체.getArgs()`** : 
   。`AOP 적용 Method`의 `매개변수`를 `배열`로 가져오는 역할을 수행