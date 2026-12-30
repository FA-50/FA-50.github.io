---
title: 'Spring 기능 - DI ( Dependency Injection ) '
date: 2025-10-17 16:30:18 +0900
categories:
- Spring
tags: []
permalink: /posts/spring-di-dependency-injection-20b5ef49370a/
math: true
render_with_liquid: false
velog_id: 610cb5cc-521c-42ad-af6e-6e62f2c7dd5d
last_modified_at: 2026-12-11 16:26:27 +0900
fa50_velog: true
fa50_links: {"JAVA-기본-Annotation": "/posts/java---annotation-3338b8fcfc3a/", "Spring-Boot-Profile-ConfigurationProperties": "/posts/spring-boot-profile-configurationproperties-441097acea69/", "Spring-PSA-Portable-Service-Abstraction": "/posts/spring-psa-portable-service-abstraction-6a3c128d9f99/", "Spring-Spring-기본-Annotation-종류": "/posts/spring-spring---annotation-a53645d493dc/"}
---
> **`의존성 주입`이 필요한 이유?**
。각 `Layer`을 구성하는 `Class`들은 서로의 `객체`들을 필요로 한다.
▶ `Spring Framework`은 각 `Layer`의 `클래스`를 `Spring Bean`으로 등록 및 `dependency`를 정의하여 `의존객체`에 `Spring Bean`을 주입


> **`의존성 주입` ( `DI` : Dependency Injection )**
。`객체`가 의존하는 다른 `객체`를 직접 생성하지 않고 외부에서 `주입`받는 것
<SPAN>
。`Spring Context`가 `Bean Registry` 내 저장된 `Spring Bean`을 필요로 하는 `의존객체`에 `의존성`을 정의하여 `Auto-Wiring`하여  `Spring Bean`을 `주입`
▶ **`의존성주입`**을 구현하지 않으면 `의존객체`에서 **`NPE` 발생**.
<span>
。`Spring Bean`으로 등록한 `Class`가 존재하는 경우 `의존성 주입`을 받을 수 있다.
  ▶ `@Component`가 선언된 `Class`
<span>
。`Spring Bean`의 `DI` 제어권이 `Spring`에 있으므로 `IoC` 제공
  <span>
。`Spring Bean`은 `Singleton 패턴`으로 관리되므로, 항상 `싱글톤 객체`로서 주입
    <br>
  >- **`인터페이스 구현체`들을 `Spring Bean`으로서 등록 시 `인터페이스 Type`을 요구하는 경우 어느 `Spring Bean`을 주입해야하는지 구별하지 못한다.**
 。[@Primary, @Qualifier](https://velog.io/@wjdtn747/Spring-Spring-%EA%B8%B0%EB%B3%B8-Annotation-%EC%A2%85%EB%A5%98)를 활용하여 특정 `구현체`를 `Spring Bean`으로서 주입되도록 지정
  <BR>
 >- **`의존성 주입`의 장점**
    。`낮은 결합도` : `Service`는 `Repository 구현체`를 몰라도 된다.
    。`유지보수 용이` : `DB`를 `Memory`, `JPA`로 교체하더라도 `Service`의 `소스코드` 수정은 없음.
    。`테스트용이` : `Mock객체` 주입이 용이
    。`확장성` : `구현체` 교체 시 `소스코드` 수정이 거의없어 `구현체` 추가 등 확장이 용이
    ▶ `OCP` 준수
<br>
>- **`Auto-Wiring`** : 
。`Spring Framework`에서 `Spring Bean` 의 `의존성`을 분석하여 올바른 `의존객체`를 자동으로 식별하여 `주입`하는 과정
 >>  **`@Autowired`** : 
。 `의존성 주입`을 수행하는 `어노테이션` 
      ▶ `Spring Context`에서 해당 `의존객체`의 `Class Type`에 해당하는 `Spring Bean`을 자동으로 선언된 `Field, Setter`의 `주입 방식`에 따라 `의존성 주입`을 수행

  
  
> **`의존성 주입` 방법**
。`생성자 주입`, `필드 주입`, `세터 주입`이 존재
<br>
>- **`생성자 주입` ( Constructor-based DI )**
。`생성자`를 사용하여 `의존객체`에 의존성을 정의하여 `Spring Bean`을 주입
    <span>
  。`@Bean` 또는 `@Autowired`가 선언된 `메서드`의 `매개변수`에 정의된 `자바 객체`를 자동으로 `Spring Context` 내 등록된 `Spring Bean`으로 `의존성 주입`
   ▶ 해당 `매개변수`로 `의존성주입`된 `Spring Bean`을 `필드`로 설정.
      <span>
   。`Lombok`의 `@RequiredArgsConstructor`를 선언해서 활용해도 된다.
    <span>
  。`클래스` 내 `생성자`가 단 하나만 존재해야 `@Autowired`를 생략가능
      ▶ `클래스` 내 `생성자`가 많은 경우 `@Autowired`를 명시적으로 선언
  <span>
。실무에서 가장 많이 사용
▶ `초기화` 이후 `재할당`이 불가능한 `불변객체`에 `Spring Bean`의 `의존성주입`이 적합한 방식이므로.
>```java
private final Dependency1 dependency1; // 불변변수
public YourBusinessClass(Dependency1 dependency1) {
        this.dependency1 = dependency1;
    }
>```
>- **`필드 주입` ( Field-based DI )** :
。`의존객체`인 `Field`에 `@Autowired` 선언하여 `의존성`을 정의하여 `Spring Bean`을 주입
    <span>
。 `Java Reflection`을 통해 주입하므로 `final`을 선언한 `불변객체`에는 `의존성 주입`을 수행할 수 없다.
      ▶ 주로 `테스트코드` 적용 시 활용
  [Java Reflection](https://velog.io/@wjdtn747/JAVA-%EA%B8%B0%EB%B3%B8-Annotation)
>```java
@Autowired
Dependency1 dependency1;
>```
>- **`Setter 주입` ( Setter-based DI ) **
 。`의존객체`의 `setter method`에 `@Autowired`를 선언하여 `의존성`을 정의하여 `Spring Bean` 주입
    ▶ `Setter` 자체가 비추천되는방식이므로 사용되진 않는다.
>```java
private Dependency1 dependency1;
@Autowired
public void setDependency1(Dependency1 dependency1) {
        this.dependency1 = dependency1;
    }
>```
      
> **`인터페이스 구현체`나 `클래스`를 `의존성 주입` 시 `Spring Context` 내 이를 상속하거나 구현하는 복수의 `Spring Bean`이 존재 시 사용하는 방법**
。`의존객체`에 `의존성주입`을 수행하기위해 `클래스` 또는 `인터페이스 구현체`에 해당하는 `Spring Bean`을 찾을때 **`Spring Context` 내 해당 `클래스` 또는 `인터페이스`를 상속하거나 구현한 복수의 `클래스`의 `Spring Bean`이 등록되있는 경우 어떤 `Spring Bean`으로 가져와야 할지 설정이 필요**
      <span>
   。`@Primary`, `@Qualifier`, `이름주입`, `PSA` , `프로필`의 방법이 존재
        ▶ `PSA`은 `소스코드`를 변경하지않고 `Configuration file`을 통해 특정 `Spring Bean`을 사용하도록 설정 [PSA](https://velog.io/@wjdtn747/Spring-PSA-Portable-Service-Abstraction)
        ▶ `프로필`의 경우도 특정 `프로필`을 `활성화`하는 방법으로 특정 `Spring Bean`을 사용하도록 설정 [프로필](https://velog.io/@wjdtn747/Spring-Boot-Profile-ConfigurationProperties)
      <br>
>- **`@Primary`** :
    。`Spring Bean`으로 등록되고 동일한 `Class` or `Interface`를 상속받은 `클래스` 중 우선적으로 `의존성 주입`을 수행할 `클래스`에 선언하여 우선권을 부여하는 `어노테이션`
      ▶ `Candidate Bean` 중 해당 `Class`의 `Spring Bean`을 우선적으로 `의존성 주입`
      <br>
 >- **`@Qualifier("스프링빈Class명")`** : 
。 `Spring Bean` 주입 시 주입할 `Spring Bean Class명`을 선언하여 해당 명칭의 `Spring Bean`을 `주입`하도록하는 `어노테이션`
  ▶ `@Qualifier`은 `@Primary`보다 더 높은 우선순위를 지님.
          <span>
     。`의존객체`에 `DI`가 수행되는 `생성자 매개변수`에 `@Qualifier("스프링빈Class명")`을 선언
    ▶ **`@Qualifier`를 통해 해당 명칭의 `Class Type`의 `Spring Bean`이 자동으로 `주입`**
   ▶ `Spring Bean`을 정의하는 `Class`에도 추가적으로 `Qualifier("사용자정의명칭")` 선언 시 `클래스명`이 아닌 `사용자정의명칭`으로 식별하여 `Spring Bean` 주입
            <br>
  >- **`이름주입`**
   。단순히 `생성자 매개변수` 이름을 `SpringBean명`으로 명시적으로 설정 시 해당 명칭의 `Spring Bean`을 `Context`의 `Bean Registry`에서 찾아서 자동으로 주입
   ▶ `SpringBean명` : `String Bean 클래스명`의 `카멜케이스` 
>```java
interface GamingConsole{
    String up();
}
@Component
@Primary
class MarioGame implements GamingConsole{
    public String up(){
        return "Mario goes upside";
    }
}
@Component
@Qualifier("wjdtn")
class SuperContraGame implements GamingConsole{
    public String up(){
        return "Character goes upside";
    }
}
@Component
class Runner {
    private final GamingConsole gc1;
    private final GamingConsole gc2;
    private final GamingConsole gc3;
    public Runner(GamingConsole gc1 , @Qualifier("wjdtn") GamingConsole gc2 , GamingConsole marioGame){
        this.gc1 = gc1; // @Primary
        this.gc2 = gc2; // @Qualifier
        this.gc3 = marioGame; // 이름주입
    }
    public void run(){
        System.out.println(gc1.up()); // Mario goes upside
        System.out.println(gc2.up()); // Character goes upside
        System.out.println(gc3.up()); // Mario goes upside
    }
}
>```

      
      