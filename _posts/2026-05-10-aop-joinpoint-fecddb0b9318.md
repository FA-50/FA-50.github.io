---
title: AOP - JoinPoint
date: 2026-05-10 16:18:15 +0900
categories:
- AOP
tags: []
permalink: /posts/aop-joinpoint-fecddb0b9318/
math: true
render_with_liquid: false
velog_id: f6c0c6c5-a4da-476d-ba08-2d69a247beaf
last_modified_at: 2026-12-15 21:54:22 +0900
---

> **`JoinPoint`**  
> 。`JoinPoint`는 `AOP`가 개입 가능한 `실행 지점`을 의미.  
> ▶ `Advice 메서드`의 `매개변수`로 전달되는 `JoinPoint`( `org.aspectj.lang.JoinPoint` )와는 다른 개념.
>
> 。`어플리케이션` 내 수많은 `JoinPoint`에서 `Pointcut`을 통해 `Advice`를 적용할 `JoinPoint`를 선택하여 `Weaving`을 수행

> **`JoinPoint / ProceedingJoinPoint`**  
> 。주로 `@Aspect` 내 `Advice 메서드`에서 `Pointcut`으로 지정된 범위의 `AOP 적용 메서드 제어`를 제공하는 `자바 객체`
>
> 。`JoinPoint`는 단순히 `인터셉트`된 `AOP 적용 메서드`의 `정보`를 제공
>
> 。`ProceedingJoinPoint`는 `AOP 적용 메서드`의 `실행 자체`를 제어
>
> > **`JoinPoint`** : `org.aspectj.lang.JoinPoint`  
> > 。`Pointcut`으로 지정된 `JoinPoint`에 포함되어 `인터셉트`하는 `AOP 적용 메서드`의 `실행 정보`를 제공하는 `정보객체`  
> > ▶ `AOP 개념`의 `JoinPoint`와 다른 단순한 `자바객체`
> >
> > 。 주로 `@Before, @After`의 `Advice 메서드`에서 `AOP 적용 메서드 실행정보`를 제공하는 용도로 사용
> >
> > 。`Pointcut`에 정의되어 `인터셉트`된 `Spring Bean`의 **`Method의 이름, 매개변수, 반환값` 등의 정보를 `JoinPoint 객체`에 포함하여 `@Aspect 클래스`에서 `Advice 어노테이션`이 선언된 `매개변수`로 전달**
> >
> > ```java
> > // com.ktcloud.excercise.AOP 패키지의 하위 Spring Bean의
> > 	// 모든 Method가 호출되기 전에 intercept하여 선언된 Method가 실행.
> > 	@Before("execution(* com.ktcloud.excercise.AOP.*.*(..))")
> > 	// JoinPoint를 통해 인터셉트한 Method의 이름, 매개변수, 반환값등의 정보를 매개변수로 제공.
> > 	public void beforeLogMethodCall(JoinPoint joinPoint) {
> > 		// Logger Logic 구현
> > 		logger.info("beforelogMethodCalled - {}",joinPoint);
> >       // beforelogMethodCalled - execution(void com.ktcloud.excercise.AOP.AOPPractice.run(String[]))
> > 	}
> > ```

> **`JointPoint객체.getSignature().getName()`**  
> 。`인터셉트` 된 `메서드명`
>
> **`JointPoint객체.getArgs()`**  
> 。`인터셉트`한 `메서드`의 `매개변수`를 반환
>
> > **`ProceedingJoinPoint`** : `org.aspectj.lang.ProceedingJoinPoint`  
> > 。 **`AOP 적용 Method`의 실행을 `제어`하는 역할의 `인터페이스`**  
> > ▶ `AOP`에서 `@Around Method`의 `매개변수`로 전달되어 `AOP 적용 메서드 실행`을 제어하는 용도로 사용
> >
> > ```java
> > @Aspect
> > @Configuration
> > public class PerformanceTrackingAspect {
> >     public Logger logger = LoggerFactory.getLogger(getClass());
> >     // Pointcut으로 정의된 Package의 하위경로의 Class에서 호출되는 AOP 적용 Method를
> >     // Intercept하여 실행 전후의 시간을 측정.
> >     @Around("execution(* com.wjdtn747.rest.webservices.aop_practice.AOPPractice1.*.*(..))")
> >     public Object findExecutionTime(ProceedingJoinPoint proccedingjoinPoint) throws Throwable {
> >         // Timer 시작 시점
> >         long startTimeMilis = System.currentTimeMillis();
> >         // AOP 적용 Method를 실행 후 반환값을 변수로 assign.
> >         Object returnValue = proccedingjoinPoint.proceed();
> >         // Timer 종료 시점
> >         long endTimeMilis = System.currentTimeMillis();
> >         long durationTimeMilis = endTimeMilis - startTimeMilis;
> >         logger.info("@Around 적용 Aspect - {} Method 실행시간 {} ms", proccedingjoinPoint , durationTimeMilis);
> >         return returnValue;
> >     }
> > }
> > ```

> **`ProceedingJoinPoint객체.proceed()`**  
> 。`AOP 적용 Method`를 실행.  
> ▶ 실행을 `지연`하거나, 조건에 따라 실행을 취소가능.
>
> **`ProceedingJoinPoint객체.getArgs()`** :  
> 。`AOP 적용 Method`의 `매개변수`를 `배열`로 가져오는 역할을 수행