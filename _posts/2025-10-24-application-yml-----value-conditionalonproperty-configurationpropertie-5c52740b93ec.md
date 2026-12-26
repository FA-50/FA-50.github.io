---
title: 'application.yml 관련 어노테이션 - @Value , @ConditionalOnProperty , @ConfigurationProperties
  , @EnableConfigurationProperties  , @Profile '
date: 2025-10-24 17:46:06 +0900
categories:
- Spring Boot
tags: []
permalink: /posts/application-yml-----value-conditionalonproperty-configurationpropertie-5c52740b93ec/
math: true
render_with_liquid: false
velog_id: 1d856f5b-cf10-4a22-bbb2-e0a44d12c298
last_modified_at: 2026-12-18 02:37:40 +0900
image:
  path: /assets/images/velog/6ef8b2f5a3372ad6a194fe3963145838e193ce2c3815c45404e084449b389645.png
---

> **`application.yml 파일` 내 작성된 `property`를 `어플리케이션`으로 반영하는 `어노테이션`**

> **`@Value("${prefix명.property명}")`**  
> 。`SpringEL` 방식을 통해 `applications.yml`에 정의된 `property값`을 `field`에 `주입`
>
> 。`@Value`는 `컴파일`이 아닌 `런타임`에 `값 할당`이 수행되므로 `final 변수`에는 선언 불가능하여 `불변성` 보장 불가능.  
> ▶ `final 변수`는 `컴파일단계`에 값을 할당해야함  
> ▶ `yml 파일`에서 가져온 `데이터`에 `불변성`을 보장하기 위해서는 `@ConfigurationProperties`를 활용한 방법을 사용
>
> ```java
> @Value("${db.select}")
> private String select; // select = "mariadb" 로 설정
> ```
>
> ▶ `db.select: mariadb`인 경우

> **`@ConditionalOnProperty(prefix="prefix명" , name = "property명", value="property값")`**  
> 。`applications.yml`에 정의된 변수와 값에 따라서 반환되는 `Spring Bean`의 `Spring Context` 등록여부를 결정
>
> 。`Spring Bean`으로 등록하는 기능이 없으므로 `@Bean` 또는 `@Component`와 함께 사용
>
> ```java
> 	@Bean
>     @ConditionalOnProperty(prefix = "db", name = "select", havingValue = "maridb")
>     public MariaDBJdbcConnector mariaDBJdbcConnector(){
>         return new MariaDBJdbcConnector();
>     }
> ```
>
> ▶ `db.select=mariadb`인 경우 `Spring Bean`으로 등록

> **`@ConfigurationProperties(prefix="prefix명")`**  
> 。`application.yml`에 정의된 `property` 중 제공된 `prefix`를 가진 `property`만을 선별해서 `자바 클래스`의 각각의 `field`로 `mapping`한 `자바 객체`를 생성하는 `어노테이션`
>
> 。`진입점 클래스`에 `@ConfigurationPropertiesScan`를 선언하여 해당 `@ConfigurationProperties 클래스`를 식별하도록 해야한다.
>
> ```yml
> # application.yml
> custom:
>   jwt:
>     secrets:
>       appkey: ${secret}
>       originkey: ${origin}
>     validations:
>       access: 1800000
>       refresh: 604800000
> ```
>
> ```java
> @SpringBootApplication
> @ConfigurationPropertiesScan
> public class JwtApplication {
>     public static void main(String[] args) {
>         SpringApplication.run(JwtApplication.class, args);
>     }
> }
> ```
>
> ▶ `진입점 클래스`에 `@ConfigurationPropertiesScan`를 선언
>
> ```java
> @RequiredArgsConstructor
> @Getter
> @ConfigurationProperties(prefix = "custom.jwt")
> public class JwtProperties {
>     private final Validations validations;
>     private final Secrets secrets;
>     @Getter
>     @RequiredArgsConstructor
>     public static class Secrets{
>         private final String appkey;
>         private final String originkey;
>     }
>     @Getter
>     @RequiredArgsConstructor
>     public static class Validations{
>         private final Long access;
>         private final Long refresh;
>     }
> }
> ```
>
> ▶ `중첩 클래스`로 선언 시 `final 키워드`를 선언하여 `불변성`을 보장 가능
>
> 。`application.yml` 이하 `prefix`로 지정된 `custom.jwt` 이하 각 `속성`을 `필드`로 선언  
> ▶ 해당 `속성` 내 `속성`이 추가로 존재시, `중첩클래스`로 표현
>
> ![](/assets/images/velog/6ef8b2f5a3372ad6a194fe3963145838e193ce2c3815c45404e084449b389645.png)
>
> 。해당 `@ConfigurationProperties 클래스`는 보통 `~/properties 디렉토리` 내 저장
>
> > **`필드`가 `final`이 아닌 경우, `@Setter`을 설정해야 `yml파일`에서 자동으로 주입**
> >
> > ```java
> > @Getter
> > @Setter
> > @ConfigurationProperties(prefix = "custom.redis")
> > public class RedisProperties {
> >     private String host;
> >     private String port;
> > }
> > ```

> **`yml파일`에서 `property`를 가져올때 가져온 `값`의 `불변성`을 보장하는 방법**  
> 。`@EnableConfigurationProperties`를 선언한 `Spring Bean`과 함께 사용 시 `application.yml`과 바인딩한 `불변객체`를 생성 가능  
> ▶ `@Value`와 달리 `불변성` 보장
>
> ```java
> // application.yml의 property와 데이터를 바인딩하는 클래스
> @ConfigurationProperties(prefix = "kt.techup")
> public record MappedByConfig(int id, String name, int age) { }
> @Getter
> @Component
> // @ConfigurationProperties 클래스를 Spring Bean으로 등록 및 선언된 클래스로 바인딩 수행
> @EnableConfigurationProperties(MappedByConfig.class)
> class PojoForConfig {
> 	// application.yml의 property와 데이터를 바인딩한 불변객체
> 	private final MappedByConfig mappedByConfig;
> 	// 스프링빈 의존성주입
> 	public PojoForConfig(MappedByConfig mappedByConfig) {
> 		this.mappedByConfig = mappedByConfig;
> 	}
> }
> @Component
> class Runner implements CommandLineRunner {
> 	private PojoForConfig mc; // Spring Bean 의존성주입
> 	public Runner(PojoForConfig mc) {
> 		this.mc = mc;
> 	}
> 	public void run(String[] args) {
> 		System.out.println(mc.getMappedByConfig().name()); // 불변객체에서 lee 출력
> 	}
> }
> ```
>
> 。`record`를 활용하여 `yml파일`과 `데이터바인딩`을 설정한 `@ConfigurationProperties 클래스` 선언  
> ▶ `Getter , Setter , 생성자`를 자동 정의
>
> 。`@EnableConfigurationProperties`를 선언한 `클래스` 내 `데이터바인딩`한 `불변객체` 선언 및 `의존성주입`  
> ▶ `@EnableConfigurationProperties(클래스명.class)`을 통해 해당 `클래스`를 `Spring Bean`으로 등록

> **`@EnableConfigurationProperties(@ConfigurationProperties클래스.class)`**  
> 。`@ConfigurationProperties`가 선언된 `클래스`를 `Spring Bean`으로 등록 및 **`application.yml`의 `property`를 해당 `클래스`에 `바인딩`하는 역할을 대신 수행**하는 `어노테이션`  
> ▶ 해당 `바인딩`을 대신 수행하여 `@ConfigurationProperties`가 선언된 `클래스`의 `필드`에 `final`을 선언 및 `Setter`를 정의를 안할 수 있다.

> **`@Profile`**  
> 。특정 `환경`( `dev`, `qa` 등 )의 `프로필`이 `활성화`된 경우에만 선언된 `Spring Bean`을 등록하도록 조건을 설정하는 `어노테이션`  
> ▶ `Spring Bean`으로 등록할 `클래스`에 선언
>
> ```java
> @Component
> @Profile({"test", "qa"})
> class Runner implements CommandLineRunner {
> 	private MappedByConfig mc;
> 	public Runner(MappedByConfig mc) {
> 		this.mc = mc;
> 	}
> 	public void run(String[] args) {
> 		System.out.println(mc.toString()); // id=1, name=lee, age=28
> 	}
> }
> ```
>
> ▶ `qa`, `test` `환경`의 `프로필`인 경우에만 `Spring Bean`으로 등록하여 `CommanLineRunner` 실행
>
> > **선언방법**  
> > **`@Profile("환경명")`** :  
> > 。해당 `환경`의 `프로필`이 `활성화`된 경우 `Spring Bean`으로 등록
> >
> > **`@Profile({"환경명1", "환경명2", ... })`** :  
> > 。정의된 `환경`의 `프로필`이 `활성화`된 경우 `Spring Bean`으로 등록
> >
> > **`@Profile("!환경명")`**  
> > 。해당 `환경`의 `프로필`이 `활성화`되지 않은 경우 `Spring Bean`으로 등록