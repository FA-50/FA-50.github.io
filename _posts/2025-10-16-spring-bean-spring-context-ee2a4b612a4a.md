---
title: Spring Bean - Spring Context에 등록
date: 2025-10-16 22:34:40 +0900
categories:
- Spring
tags: []
permalink: /posts/spring-bean-spring-context-ee2a4b612a4a/
math: true
render_with_liquid: false
velog_id: 807835dc-ecf7-48e2-8c33-464194f38ab0
last_modified_at: 2026-12-16 11:21:29 +0900
---

> **`Spring Framework`에서 `Spring Bean`을 등록하여 `Spring Context`에게 `제어`를 맡기는 방법**  
> 。해당 3가지 방법을 수행하지않아 `Spring Bean`으로 등록되지 않은 `자바 객체`는 `POJO`
>
> > **`XML`에 `Spring Bean`을 등록**
> >
> > ```xml
> > <beans>
> >   <bean id="memberService" class="com.example.MemberService"/>
> > </beans>
> > ```
> >
> > 。`XML`에 `Spring Bean`을 일일이 기입하여 등록
>
> > **`Annotation`을 선언하여 `Spring Bean`을 등록**  
> > 。`어플리케이션 전역`으로 관리되는 `Spring Context`에 `@SpringBootApplication`가 선언된 `진입점 클래스` 이하 `패키지 경로`에 존재하는 `Spring Bean`을 등록  
> > ▶ 가장 많이 사용하는 방식
> >
> > 。**`@Configuration -> @Controller -> @Service -> @Repository -> @Component` **순으로 선언된 `클래스`가 `Spring Bean`으로서 등록  
> > ▶ `단방향 의존성`에 따라 `고수준 클래스`로서 `Service 클래스 객체`를 포함하는 `Controller 클래스`가 `Service 클래스`보다 먼저 `Spring Bean`으로 등록되어야한다.
>
> > **`Spring Context`의 `구현체`를 생성 및 `Spring Bean`을 등록**  
> > 。전역의 `Spring Context`가 아닌 `Spring Context`의 구현체 ( = `ApplicationContext` )를 생성하는 방식
> >
> > **`new AnnotationConfigApplicationContext(Configuration클래스.class)`**
> >
> > ▶ 내부에 `@Bean`이 정의된 `Configuration Class`를 전달하여 `Spring Bean`을 등록  
> > ▶ `Spring Bean`을 독립적으로 저장가능
> >
> > ```java
> > import org.springframework.context.annotation.AnnotationConfigApplicationContext;
> > import org.springframework.context.annotation.Bean;
> > import org.springframework.context.annotation.Configuration;
> > import org.springframework.context.annotation.Primary;
> > interface GamingConsole{
> >     String up();
> > }
> > class MarioGame implements GamingConsole{
> >     public String up(){
> >         return "Mario goes upside";
> >     }
> > }
> > class SuperContraGame implements GamingConsole{
> >     public String up(){
> >         return "Character goes upside";
> >     }
> > }
> > // Configuration class 선언
> > @Configuration
> > public class MemberService {
> >     @Bean( name = "lee" )
> >     public GamingConsole gm1(){
> >         return new MarioGame();
> >     }
> >     @Bean
> >     @Primary
> >     public GamingConsole gm2(){
> >         return new SuperContraGame();
> >     }
> >     public static void main(String[] args) {
> >         // Spring Context 구현체 생성
> >         try(var ct = new AnnotationConfigApplicationContext(MemberService.class)){
> >             String result1 = ct.getBean(MarioGame.class).up(); // Class Type으로 Spring Bean 가져오기
> >             String result2 = ct.getBean("lee", MarioGame.class).up(); // 스프링빈명칭으로 Spring Bean 가져오기
> >             String result3 = ct.getBean(GamingConsole.class).up(); // Interface Type으로 Spring Bean 가져오기
> >             System.out.println(result1); // "Mario goes upside"
> >             System.out.println(result2); // "Mario goes upside"
> >             System.out.println(result3); // "Character goes upside"
> >         }
> >     }
> > }
> > ```
> >
> > 。`객체`를 생성하여 반환하는 method에 `@Bean`을 선언
> >
> > 。`Spring Context 구현체`에 `Configuration Class`를 매개변수로 전달하여 를 생성  
> > ▶ `Configuration class`에 정의된 `@Bean`들을 일괄적으로 `Spring Context 구현체`에 등록
> >
> > ![](/assets/images/velog/4145d97579d0c32a15c23c174c58828649ecfe3de9f45ba6b214a0fbd0447572.png)
> >
> > **`@ComponentScan("경로")`** :  
> > 。`Spring Context 구현체`( ex. `AnnotationConfigApplicationContext` )가 위치한 `Configuration Class`에 선언하여 정의한 `패키지 경로`의 하위에 있는 모든 `Spring Bean`을 `Spring Context 구현체`에 식별 및 `등록`되도록하는 `어노테이션`
> >
> > ```java
> > @Component
> > @Qualifier("wjdtn")
> > class SuperContraGame implements GamingConsole{
> >     public String up(){
> >         return "Character goes upside";
> >     }
> > }
> > @Component
> > class Runner {
> >     private final GamingConsole gc2;
> >     public Runner( @Qualifier("wjdtn") GamingConsole gc2){
> >         this.gc2 = gc2;
> >     }
> >     public void run(){
> >         System.out.println(gc2.up()); // Character goes upside
> >     }
> > }
> > @Configuration
> > @ComponentScan("com.ktcloud.springpractice")
> > // 해당 패키지에 있는 어노테이션이 선언된 클래스들을 Spring Bean으로 등록
> > public class AAAA {
> >     public static void main(String[] args) {
> >         try( var springContext = new AnnotationConfigApplicationContext(AAAA.class)){
> >             springContext.getBean(Runner.class).run();
> >         }
> >     }
> > }
> > ```
> >
> > ▶ `ApplicationContext 구현체`에 `@Component`가 선언된 `SuperContraGame`와 `Runner`를 `Spring Bean`으로 등록

> **`Spring Context 구현체`에서 `Spring Bean`를 가져오는 방법**
>
> ```java
> // Spring Context 구현체 생성
>         try(var ct = new AnnotationConfigApplicationContext(MemberService.class)){
>             String result1 = ct.getBean(MarioGame.class).up(); // Class Type으로 Spring Bean 가져오기
>             String result2 = ct.getBean("lee", MarioGame.class).up(); // 스프링빈명칭으로 Spring Bean 가져오기
>             String result3 = ct.getBean(GamingConsole.class).up(); // Interface Type으로 Spring Bean 가져오기
>             System.out.println(result1); // "Mario goes upside"
>             System.out.println(result2); // "Mario goes upside"
>             System.out.println(result3); // "Character goes upside"
>         }
> ```
>
> > **`Class Type`으로 `Spring Bean`을 가져올 경우**
> >
> > **`SpringContext객체.getBean(클래스타입.class)`**
> >
> > 。동일한 `Interface`를 구현하는 `Spring Bean`을 반환하는 `@Bean method`가 복수 존재 시 `@Primary`로 설정된 `@Bean Method`의 `Spring Bean`을 우선시하여 가져온다.
>
> > **`Spring Bean`에게 할당된 이름으로 `Spring Bean`을 가져오는 경우**
> >
> > **`SpringContext객체.getBean("스프링빈이름", 클래스타입)`**
> >
> > 。`Spring Bean`의 `명칭`으로 참조 시 `클래스타입`을 추가정의  
> > ▶ `클래스타입`을 정의하지 않으면 `Object Type`의 `Spring Bean`으로 반환
> >
> > 。`Spring Bean 이름`은 `Spring Context`에 의해 `카멜케이스`로 작성됨을 유의  
> > ▶ `@Bean method`의 `Spring Bean`인 경우 `@Bean(name="이름")`을 통해 개발자가 임의로 부여가능