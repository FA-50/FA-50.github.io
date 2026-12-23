---
title: Spring 기능 -  IoC / Spring Context
date: 2025-10-15 22:25:09 +0900
categories:
- Spring
tags: []
permalink: /posts/spring-ioc-spring-context-bcb7c46c36f3/
math: true
render_with_liquid: false
velog_id: 56d9b71c-f2af-4eb5-a500-48b625a18f08
last_modified_at: 2026-11-17 15:40:51 +0900
image:
  path: /assets/images/velog/0f15c60b7679033492d401c95b938690a6d9f6e6fddc64d535ff4e4db0a0bdb3.png
---

 >**`제어의 역전` (`IoC` : Inversion of Control)**
。`개발자`가 아닌 `Framework`가 `자바객체`의 전반적인 `생명주기`를 대신 관리하는 특성을 의미
▶ `Spring` 뿐만 아닌, 모든 `Framework`의 특징
<span>
。`사용자`는 `설정`만 수행하고, `객체` 생성 및 `생명주기` 관리는 `시스템`에서 수행
<span>
。`IoC`를 통해 `객체`들이 `약한 결합`이 되고, `재사용성`과 `테스트 용이성`이 향상
      <br>
>- **`Spring`의 `IoC`** : 
 。`개발자`가 `new`를 통해 `자바객체`를 직접 생성하는게 아닌 `Spring Context`에 의해 `Spring Bean`을 생성 및 관리를 수행하는 특성
  <SPAN>
。`어플리케이션 Runtime` 시 `Spring Context`에 의해 `Spring Bean`을 자동으로 생성하여 필요한 곳으로  `Auto-Wiring`하여  `DI`를 통해 `주입`하여 공급 후 `폐기`하는 `Runtime System` 구축
  
  
  

> **`Spring Container` ( = `IoC Container` , `Spring Context` )**
 。등록된 `Spring Bean`의 전체 `Life Cycle`과 `Dependency`의 관리를 수행 
  ▶ `Spring Bean`의 **`생성, 초기화, 구성, 파괴`**를 수행
           <span>
  。`Spring Context`는 기본으로 제공하는 전역의 `Spring Context`와 직접 `SpringContext 구현체`를 생성하여 활용하는 방식이 존재
      ▶ 보통 **전역의 `Spring Context`**를 활용
             <span>
  。`Spring Context`의 의미 : `Spring`은 모든 `Spring Bean`을 하나의 `문맥`으로 관리하므로 `Context`라고 칭한다.
               <span>
。`Spring Bean`의 제어권이 `개발자`가 아닌 `Spring Context`에 위임되어 전반적인 `생명주기`가 관리되므로 `IoC`의 특징을 가진다
                 <span>
   。`자바 객체`를 `Spring Context`로  `Spring Bean`으로서 등록 시 `싱글톤 객체`로서 관리됨.
       ▶ 어디서든 해당 `Spring Bean`을 `의존성 주입` 시 무조건 동일한 `싱글톤 객체`로 의존성 주입  
             <span>
 。`Spring Context` 내 `Spring Bean` 생성 시 `카멜케이스`로 생성됨
      ex ) `helloWorld`
               <span>
 。 `Spring Context`로 등록된 `A 클래스`의 `Spring Bean`을 생성 시 `new` 없이 `A a = A()`를 선언
  ▶ `Spring Context`의 `Bean Registry`에서 가져와서 `Auto-Wiring`을 거쳐 `DI`를 통해 `Spring Bean`을 주입
      >```java
A a = A() // Spring Context의 Bean Registry에서 주입
A b = new A() // HEAP에서 POJO로 생성 
>```
![](/assets/images/velog/45e78c59802bf65480e7c7d1c288789a46bc9542665aa5b43e3b1bc8e5e20fc8.png)
。`Spring Bean`은 `GC` 대신 `Spring Context`에 의해 `파괴`가 수행
 ▶ `new`를 통해 `HEAP 영역`에서 생성되는 `POJO`가 제때 `GC`되지않아 `메모리`에서 누적되어 발생하는 `OOM` 문제를 해결가능.
<br>
 >- **`Bean Registry`**
    。`Spring Context`의 내부에서 `Spring Bean`이 저장되어 `생명주기`를 관리하는 저장소
<BR>        
 >- **`Spring Context`에 `Spring Bean` 등록 시 `Map<String,Class>`로 저장**
        。`key : Spring Bean 클래스명`의 `카멜케이스명칭`
        。`Value` : `Spring Bean 클래스명.class`
        ▶ `클래스 리터럴`          
                 
            
   
             
> **`Spring Context`에 의한 `Spring Bean`의 `Life Cycle`**
。`어플리케이션 Runtime` 시 `Spring Context`에 의해 `Spring Bean`을 자동으로 생성하여 필요한 곳으로  `Auto-Wiring`하여  `DI`를 통해 `주입`하여 공급 후 `폐기`하는 `Runtime System` 구축
             <SPAN>
    <SPAN>
  1. **`Spring Context` 시작**
   。`어플리케이션 런타임` 시 `전역`으로 시작됨
      <SPAN>
  2. **`Spring Bean`으로 등록된 `클래스` 를 조회하여 정의 및 설정**
  。`Spring Context` 내 `Bean Registry`에 해당 `클래스 정보`를 `Spring Bean` 정보로서 등록
        <SPAN>
  3. **`Spring Bean` 생성**
   。`Bean Registry`에서 등록된 `클래스 정보`를 기반으로 `Spring Bean`을 생성 혹은 관리
     ▶ `new`를 통한 `POJO`로 생성되는게 아님을 인지
          <SPAN>
  4. **`의존성 주입` ( `DI` ) 수행**
    。`Spring Context`가 `Bean Registry` 내 저장된 `Spring Bean`을 필요로 하는 `의존객체`에 `의존성`을 정의하여 `Auto-Wiring`하여  `Spring Bean`을 `주입`
            <SPAN>
  5. **초기화 **
 。`init method` , `@PostConstruct`
              <SPAN>
  6. **사용**
                <SPAN>
  7. **소멸**
    。`destroy method` , `@
        PreDestroy`
    。사용이 끝난 경우 자동으로 `Sprint Context`에 의해 `폐기`
   ▶ `GC`가 아닌 `Spring Context`에 의해 폐기
  

          
          
  > **`Spring Context` `구현체` 종류**
    <span>
>- **`Bean Factory` Interface** : 
。기본적인 형식의 `Spring Context`
。현재는 거의 사용하지 않는다.
<br>
>- **`ApplicationContext` Interface** :
。`Enterprise 기능`이 존재하는 발전된 형식의 `Spring Context 인터페이스`
 ▶ `BeanFactory`의 `하위 인터페이스`
      <span>
。현재 가장 많이 사용되는 유형의 `Spring Context`
▶ `Web Application` , `REST API` , `Spring AOP` 등에서 주로 사용.

        
>**`ApplicationContext 구현체` 생성**
        。전역의 `ApplicationContext`가 아닌 `구현체`를 생성
 ▶ `Spring Bean`을 `전역 Spring Context`와 별개로 독립적으로 저장되어 `수명주기`의 관리가 수행됨
<br>
>- **`GenericApplicationContext`**
   `new GenericApplicationContext()`
        。기본적인 `Spring Bean` 저장기능 + `수명주기`를 관리하는 역할만 수행하는 `Context 구현체`
        ▶ `객체.refresh()`를 호출해야 등록된 `Spring Bean`이 초기화되어 호출가능
        <br>
 >- **`AnnotationConfigApplicationContext`**   
**`new AnnotationConfigApplicationContext(Configuration클래스.class)`**
 。`GenericApplicationContext `를 상속한 `Context 구현체`로서 추가 기능을 정의
  ▶ 내부에 `@Bean`이 정의된 `Configuration Class`를 생성자에 전달하여 `Context 구현체 생성`과 동시에 `Spring Bean`을 등록할 수 있다.
 ▶ `객체.refresh()`를 호출하지 않아도 자동으로 `Spring Bean`의 초기화가 수행됨
          <span>
    。해당 `Context 구현체`를 포함하는 `Class`에 `@ComponentScan("패키지경로")` 선언 시 해당 `패키지경로` 하위 `Spring Bean`들을 `Context 구현체`로 전부 식별 및 등록.
 >```java
@ComponentScan("com.ktcloud.springpractice")
public class AAAA {
    public static void main(String[] args) {
        try( var springContext = new AnnotationConfigApplicationContext(AAAA.class)){
            Arrays.stream(springContext.getBeanDefinitionNames()).forEach(System.out::println);
        }
    }
}
 >```
。 `com.ktcloud.springpractice` 하위 `Spring Bean`들이 전부 `springContext 구현체`로 등록
![](/assets/images/velog/76512a3a0e20ee9b0f41f15eb80c0f1473f3082ed9ee8a998f03070d31637151.png)
。 `SpringContext 구현체`에 등록된 `Spring Bean`의 이름 출력
  ▶ `camelCase`임을 확인가능
          
          
          
          
          
> **`SpringContext구현체 관련 메소드`**        
<br>
 >- **`SpringContext객체.registerBean(POJO.class)`**
。해당 `SpringContext 구현체`에 `POJO`를 `Spring Bean`으로서 등록
▶ 일반 `자바객체`를 `Spring Bean`으로서 등록하는 역할을 수행
          <br>
>- **`SpringContext객체.getBean("SpringBean이름" or SpringBeanClass명.class)`**
。해당 `Spring Context`에 포함된 **특정 `Spring Bean`을 호출**
>>- **`Class Type`으로 `Spring Bean`을 가져올 경우**
  <span>
  **`SpringContext객체.getBean(클래스타입.class)`**
      <span>
  。동일한 `Interface`를 구현하는 `Spring Bean`을 반환하는 `@Bean method`가 복수 존재 시 `@Primary`로 설정된 `@Bean Method`의 `Spring Bean`을 우선시하여 가져온다.
        <br>
 >>- **`Spring Bean`에게 할당된 이름으로 `Spring Bean`을 가져오는 경우**
    <span>
  **`SpringContext객체.getBean("스프링빈이름", 클래스타입)`**
    <span>
  。`Spring Bean`의 `명칭`으로 참조 시 `클래스타입`을 추가정의
      ▶ `클래스타입`을 정의하지 않으면 `Object Type`의 `Spring Bean`으로 반환
      <span>
。`Spring Bean 이름`은 `Spring Context`에 의해 `카멜케이스`로 작성됨을 유의
▶ `@Bean method`의 `Spring Bean`인 경우 `@Bean(name="이름")`을 통해 개발자가 임의로 부여가능
>-  <br>
        <br>
>- **`SpringContext객체.getBeanDefinitionNames())`**
    。특정 `SpringContext`객체에서 정의된 모든 `Spring Bean`의 이름이 정의된 문자열 벡터(`string[]`)를 반환.
  <span>
    `Arrays.stream(SpringContext객체.getBeanDefinitionNames()).forEach(System.out::println);` 
    。 특정 `SpringContext`객체의 Spring Bean의 이름을 나열.
  ![](/assets/images/velog/0f15c60b7679033492d401c95b938690a6d9f6e6fddc64d535ff4e4db0a0bdb3.png)
