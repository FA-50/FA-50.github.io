---
title: JAVA - Annotation / Java Reflection / @Target , @Retention , @Inherited
date: 2025-07-26 14:03:21 +0900
categories:
- 자바 ( JAVA )
tags: []
permalink: /posts/java---annotation-3338b8fcfc3a/
math: true
render_with_liquid: false
velog_id: 826cc842-3ead-498b-990c-03cd503d67a3
last_modified_at: 2026-12-11 16:26:58 +0900
fa50_velog: true
---
   
 > **`Annotation`** : 
    。`Boiler Plate 코드`를 감소하기 위해 `소스코드`에 추가적인 `Metadata` 정보를 제공하는 `Java`의 기능
    ▶ `Java Compiler`에게 특정 동작을 지시하거나 `Runtime` 시점에서 `reflection`을 통해 특정 기능을 수행할 수 있도록 설정.
    <span>
。`어노테이션`은 일종의 `주석`으로서, `주석`은 `프로그램 실행` 시 제거되지만, `@Retention`을 통해 유지할 수 있음.
       <span>
  。 사용하지 않는 코드도 함께 포함되는 단점이 존재.
    <span>
。실무에서는 보통 `클래스`에 다량의 `Annotation`을 선언해야하는 경우 `Abstract Class`에 집중적으로 선언 후 `자식클래스`에서 상속 시 해당 `Annotation`을 동일하게 상속
  <span>
    。코드의 가독성을 증진하고 자동화된 기능을 제공하며 기본 `내장 Annotation` 뿐만 아닌, **사용자가 직접 `커스텀`하여 원하는 기능을 추가한 `어노테이션`을 정의가능**
    <span>
   。**`@`기호로 시작하여 `Class` , `Method` , `Field` , `매개변수` 등에 적용**.
      
      
> **`Java Reflection`**
。구체적인 `Class type`을 알지 못해도 해당 `클래스`의 `메소드 , type , 변수`에 접근할 수 있도록 하는 `JAVA API`
      <span>
 。`Compile` 시점이아닌 `Runtime`에서 `Field` , `Method` , `Constructor` , `Class` 등의 정보를 동적으로 분석 및 조작하는 기능.
      ▶ 실행중에 `Class`의 구조를 분석하고, instance를 생성하거나 Method를 호출할 수 있도록하는 기술.
      <span>
   。`Reflection`을 사용 시 `java.lang.Class`를 통해 `Class Metadata`를 가져오고, 동적으로 `Class 객체`를 생성하거나 `Field value`를 변경하거나 `Method`를 실행하는 작업을 수행가능.
        <span>
   。`JDK 동적 프록시`는 해당 `Java Reflection`을 기반으로 개발됨


        
> **`Meta Annotation` 종류**     
。직접 사용자가 정의한 `커스텀 어노테이션`을 생성하는 목적의 `Annotation`
        
        
> **`@Retention(RetentionPolicy.정책)`**
      。`Annotation`의 `RetentionPolicy`를 지정하는 역할의 Annotation
      ▶ `Annotation`을 정의하는 `java`파일의 `@interface` 앞에 선언.
        <span>
  。주로 `어노테이션`의 동작시점을 결정하는 역할로 사용
          <br>
      >- **`@Retention(RetentionPolicy.SOURCE)`** : 
        。`컴파일` 시 해당 `어노테이션`이 제거.
        ex) `@Override`
        <br>
      >- **`@Retention(RetentionPolicy.CLASS)`** : 
          。`컴파일`후에도 `Class` 파일에는 남아있지만, `런타임` 시점에서는 사용불가.
        <br>
       >- **`@Retention(RetentionPolicy.RUNTIME)`** : 
          。`컴파일` 후 `런타임` 시점까지도 유지되며, `Java Reflection`을 통해 접근
  
        
> **`@Target(ElementType.대상)`**
      。해당 커스텀 `Annotation`이 적용될 수 있는 `대상`( ex. `method` , `클래스` 등 )을 지정.
        ▶ 아래 `ElementType.대상`외에도 Package 등에도 적용 가능.
 >- **`@Target(ElementType.METHOD)`** : 
        。`커스텀 Annotation`이 **`Method`에만 선언되도록 설정**.
        <br>
   >- **`@Target(ElementType.FIELD)`** : 
          。`커스텀 Annotation`이 **`Field`에만 선언되도록 설정**
        <br>
 >- **`@Target(ElementType.TYPE)`** : 
          。`커스텀 Annotation`이 **`Class` , `Interface` , `enum`에만 선언되도록 설정.**

        
> **`@Inherited`**
      。해당 커스텀 `Annotation`이 자식 Class에 자동으로 상송되도록 지정.
      <br>
>- **`@Documented`**
      。`Annotation`이 `Javadoc` 문서에 포함되도록 지정.

        
  > **`커스텀 어노테이션` 생성**
      `@Retention(RetentionPolicy.RUNTIME)` : 
        。선언된 `커스텀 Annotation`이 `컴파일`뿐만아닌 `런타임`에도 유지되어 `Java reflection`에 의해 접근되도록 설정
        <span>
       `@Target(ElementType.METHOD)` :
          。선언된 커스텀 Annotation이 Method에서만 선언되도록 적용.
    >```java
import java.lang.annotation.ElementType;
import java.lang.annotation.Retention;
import java.lang.annotation.RetentionPolicy;
import java.lang.annotation.Target;
// 선언된 커스텀 Annotation이 Method에서만 선언되도록 적용.
@Target(ElementType.METHOD)
// 선언된 커스텀 Annotation이 Compile 뿐만아닌 Runtime에도 유지되어 java reflection에 의해 접근되도록 설정
@Retention(RetentionPolicy.RUNTIME)
public @interface Tracktime {}
    >```
    >```java
    @Pointcut("@annotation(com.wjdtn747.rest.webservices.aop_practice.aspects.Tracktime)")
    public void TracktimePointcut(){}
    >```
▶ 해당 `Annotation`을 `Pointcut`으로 활용 가능. 
>```java
          // @Pointcut Method 경로를 pointcut으로 설정하여 해당 Annotation에 접근 
@Before("com.wjdtn747.rest.webservices.aop_practice.aspects.CommonPointcutConfig.TracktimePointcut()")
    public void logMethodCall(JoinPoint joinPoint){
        // Advice 부분
        logger.info("logMethodCalled - {}",joinPoint);
    }
>```
▶ 이후 해당 Custom `Annotation`이 선언된 Method가 호출되기전에 이를 `Pointcut`에 의해 intercept하여 해당 `@Before(AspectJ Pointcut)`이 선언된 Method를 실행.          
 ![](../images/88c4a3d26f244f1edffe5483b03f14eb0802c005e8c69f17d3681b078ecf2d2e.png)