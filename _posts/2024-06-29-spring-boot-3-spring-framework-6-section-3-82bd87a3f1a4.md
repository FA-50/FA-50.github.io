---
title: Spring Boot 3 & Spring Framework 6 - section 3
date: 2024-06-29 15:07:57 +0900
categories:
- Udemy학습-Spring & React
tags:
- Spring
permalink: /posts/spring-boot-3-spring-framework-6-section-3-82bd87a3f1a4/
math: true
render_with_liquid: false
velog_id: 5e904aa9-840b-4060-bfd7-ee4d72bcf8e5
last_modified_at: 2026-11-29 04:48:38 +0900
fa50_velog: true
---


<h2>Auto-Wiring 기능을 활용해서 Spring Bean 자동생성하기.</h2>

- 기존의 방법은 Spring Bean을 수동으로 생성하는 방법!
。








```java
import org.springframework.stereotype.Component;
@Component
public class MarioGame implements GamingConsole {
    public void up(){
        System.out.println("jump");
    }
    public void down(){
        System.out.println("go down");
    }
    public void left(){
        System.out.println("go back");
    }
    public void right(){ System.out.println("go forward"); }
}
```
▶ `@Bean` Method를 통해 `Spring Bean` instance 생성 시 필요로하는 `GamingConsole` interface를 상속한 Class로서 `@ComponentScan`에 의해 식별되어 Auto-Wiring 되기 위하여 `@Component` 선언하여 `Spring Bean`으로 등록.
```java
import org.springframework.context.annotation.AnnotationConfigApplicationContext;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.ComponentScan;
import org.springframework.stereotype.Component;
@Component
//@Configuration
@ComponentScan("com.wjdtn747.rest.webservices.practice.Practice3")
public class App03GamingSpringBean {
    @Bean
    public GameRunner game1(GamingConsole gamingSource) {
        return new GameRunner(gamingSource);
    }
    public static void main(String[] args) {
    // Spring Context 생성
        try( var springContext = new AnnotationConfigApplicationContext(App03GamingSpringBean.class)){
            springContext.getBean(GameRunner.class).run();
        }
    }
}
```
`try(실행 할 코드){성공 시 실행할 코드}catch(Exception e){예외발생 시 실행할 코드}`



<h2>Spring Context class 내 Bean을 삭제한 경우</h2>

- `SpringContextClass` 에서 선언된 `@Bean game1`를 삭제 
- `GameRunner class` 앞에 `@Component`라고 선언.
```java
  // GameRunner.java
import org.springframework.stereotype.Component;
@Component
public class GameRunner {
    GamingConsole game;
    public GameRunner(GamingConsole game) {
        this.game = game;
    }
    public void run(){
        System.out.printf("running game is : %s",this.game );
        game.up();
        game.down();
    }
}
```
```java
  // App03GamingSpringBeans.java
@ComponentScan("com.wjdtn747.rest.webservices.practice.Practice3")
public class App03GamingSpringBean {
       public static void main(String[] args) {
        try( var springContext = new AnnotationConfigApplicationContext(App03GamingSpringBean.class)){
            springContext.getBean(GameRunner.class).run();
        }
    }
}
```
▶ `Spring Context`를 포함하는 Class는  `@Configuration` 또는 `@Component`을 포함하는 Configuration class이어야하나, 이미 `@ComponentScan`을 통해 자동으로 `@Component`를 선언한 class를 식별하여 해당 class의 `Spring Bean` instance이 생성되어 등록하므로 필요없다.
> 。 `Spring Context` Class 에서 선언된 `@Bean game1`을 삭제 후 `GameRunner class`와 `MarioGame class` 앞에 각각 `@Component`로 선언
  <span>
  。 `Spring Context` Class에서 `@ComponentScan`을 통해 이들 `Spring Bean`이 위치한 경로를 설정 후 class들을 `Spring Bean`으로서 호출 시 `@Component`로 선언된 각각의 class에서 `Spring Bean` Instance를 생성하여 Auto-Wiring.
▶  해당 `@Bean` 메소드를 통해 `GameRunner` `Spring Bean` Instance를 생성하는 방식에서 해당 `GameRunner` class에 `@Component`를 선언하여 `Spring Bean` instance를 생성하여 활용함으로써 `Spring Context`에 의해 식별되어 종속성이 정의되는 방식으로 설정. 
<span>
 > ▶ **Spring Context가 Spring Bean을 자동으로 생성 후 Auto-Wiring.**


            
<h3> 특정 Spring Context에서 어떤 Spring Bean이 사용되는지 확인하는 방법 </h3>

          
- `Arrays.stream(SpringContext객체.getBeanDefinitionNames()).forEach(System.out::println);`
`SpringContext객체.getBeanDefinitionNames())`
         
```java
  // App03GamingSpringBeans.java
@ComponentScan("com.wjdtn747.rest.webservices.practice.Practice3")
public class App03GamingSpringBean {
       public static void main(String[] args) {
        try( var springContext = new AnnotationConfigApplicationContext(App03GamingSpringBean.class)){
            Arrays.stream(springContext.getBeanDefinitionNames()).forEach(System.out::println);
        }
    }
}

```




          

**AutoWiring을 활용한 `Spring Bean` instance 생성방법 예시**
```java
package com.wjdtn747.springframework.Injection;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.context.annotation.AnnotationConfigApplicationContext;
import org.springframework.context.annotation.ComponentScan;
import org.springframework.context.annotation.Primary;
import org.springframework.stereotype.Component;
import java.util.Arrays;
@Component
interface DataService{
    int[] retrieveData();
}
@Component
@Primary
class MongoDbDataService implements DataService{
    public int[] retrieveData(){
        return new int[]{11,22,33,44,55};
    }
}
@Component
@Qualifier("sqlQual")
class MySQLDataService implements DataService{
    public int[] retrieveData(){
        return new int[]{1,2,3,4,5};
    }
}
@ComponentScan
// 경로설정 X -> 해당 package 내에서 @Component를 scan.
public class BusinessCalculationService {
    DataService dataService;
    public BusinessCalculationService(@Qualifier("sqlQual") DataService ds){
        this.dataService = ds;
    }
    public int findMax(){
        return Arrays.stream(dataService.retrieveData()).max().orElse(0);
    }
    public static void main(String[] args) {
        try(var ct = new AnnotationConfigApplicationContext(BusinessCalculationService.class)){
            System.out.println(ct.getBean(BusinessCalculationService.class).findMax());
        }
    }
}
```
![](../images/5d577372ea40ad689ced39911acbd53a5da21d85cffcbdcb6f77e4e3065285c3.png)
 ▶ `@Qualifier`로 AutoWire된 Spring Bean(= `sqlQual` )의 Stream( = Array )의 최댓값을 return.

