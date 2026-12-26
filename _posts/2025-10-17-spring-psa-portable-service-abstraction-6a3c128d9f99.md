---
title: Spring 기능 - PSA ( Portable Service Abstraction )
date: 2025-10-17 20:57:34 +0900
categories:
- Spring
tags: []
permalink: /posts/spring-psa-portable-service-abstraction-6a3c128d9f99/
math: true
render_with_liquid: false
velog_id: b851870c-5d71-43e5-bb30-0e4d4c27c283
last_modified_at: 2026-12-10 12:56:46 +0900
image:
  path: /assets/images/velog/1632322042aaea8999429c13282567f6a1a0d1820f38f13552241c684b769f83.png
---

> **`PSA` ( Portable Service Abstraction )**  
> 。특정 기술과 관련된 `서비스`를 `추상화`하여 일관된 방식으로 사용할 수 있게 하는 기능  
> ▶ `소스코드 변경`이 없이 `환경설정`만 변경하여 `다른 서비스`를 이용할 수 있도록함
>
> 。`서비스`가 다르더라도 `추상화`를 통해 `서비스`를 하나로 묶어서 `개발자`가 동일한 `메소드`로 사용할 수 있게 해주는 `Spring`의 `추상화 계층`  
> ▶ `추상화 계층`을 통해 `기술`을 내부에 숨기고 개발자에게 편의성을 제공
>
> 。주로 사용하는 `PSA 어노테이션` :  
> ▶ `@Transactional` : 어떤 `DB`를 쓰던 `DB Transaction`을 보장  
> ▶ `@Cacheable` : 어떤 `캐시`를 사용하던 `캐싱`을 보장하는 `어노테이션`  
> ▶ `@Slf4j` : 어떤 `로깅프레임워크`( ex. `Logback` )를 사용하던 `로깅`을 보장하는 `어노테이션`
>
> 。`OCP 원칙 준수` : `PSA` 적용 시 기존에 작성된 코드를 수정하지않고 확장이 가능
>
> 。동일 `PSA 인터페이스`를 구현하는 `Spring Bean`를 다른 `Spring Bean`로 교체 시 **`소스코드`를 변경하지 않고  `application.yml`의 `환경설정`을 변경하여 `Spring Bean`을 교체**할 수 있음
>
> > **`PSA` 원리**
> >
> > ![](/assets/images/velog/1632322042aaea8999429c13282567f6a1a0d1820f38f13552241c684b769f83.png)
> >
> > 。 `PostegreSQL` , `MySQL` 등의 각각 다른 `DB`들에 대해 `DAO` 역할을 수행하는 `Class 구현체`들을 `Spring`에서는 **`추상화`를 통해 공통된 `PSA 인터페이스`를 구현하도록하여 하나로 묶어서 동일한 `method`**로 `구현체`를 다룰 수 있도록한다.
> >
> > ```java
> > // PSA 인터페이스
> > interface jdbcConnector{
> >     void getConnection();
> > }
> > @Repository
> > class OracleJdbcConnector implements jdbcConnector{
> >     @Override
> >     public void getConnection(){}
> > }
> > @Repository
> > class SQLiteJdbcConnector implements jdbcConnector{
> >     @Override
> >     public void getConnection(){}
> > }
> > @Repository
> > class MariaDBJdbcConnector implements jdbcConnector{
> >     @Override
> >     public void getConnection(){}
> > }
> > @Service
> > public class DbClient {
> >     private final jdbcConnector connector;
> >     public DbClient(jdbcConnector connector){
> >         this.connector = connector;
> >     }
> > }
> > ```
> >
> > 。단. 위 코드의 문제점으로 `DbClient`에서 `생성자 주입` 시 적합한 `Spring Bean`을 찾을 수 없는 오류가 발생.
> >
> > ![](/assets/images/velog/1df98623ee15160ee810107bb01522f32e6a812d9bdd6603181f308307a8e731.png)
> >
> > ▶ `의존객체`에 `Spring Bean` 후보가 3개 발생.
> >
> > 。 `@Primary` , `@Qualifier("클래스명")` , `이름 주입`의 방법으로 `소스코드`를 변경하여 `Spring Bean`을 설정하거나 `Configuration file`을 수정하여 `Spring Bean`을 설정

> **`PSA`를 통해 `의존객체`에 `PSA 인터페이스 구현체`의 `의존성 주입` 시 `Spring Context` 내 이를 구현하는 복수의 `Spring Bean`이 존재 시 사용하는 방법**
>
> 。`gradle`의 `Configuration file` ( `application.yml` or `application.properties` )에 `Spring Bean 명칭`을 변수로 설정 후 읽어와서 `Spring Bean`을 지정하는 방식  
> ▶ `기술`이 변하더라도 **```application.yml```의 `변수`만 수정하는 방식으로 `소스코드`는 변경하지 않아도되므로 `유지보수 용이`**
>
> 。`팩토리 메서드 패턴`으로 구현  
> ▶  중간에 `팩토리 클래스` 역할의 `Configuration Class`를 정의 및 내부에서  `applications.yml`에서 사전에 정의한 `값`에 따라 `Spring Bean`의 `등록여부`를 결정하는 `@Bean Method` 정의
>
> > **`application.yml` 설정**
> >
> > ```yml
> > spring:
> >   application:
> >     name: Springpractice
> > db:
> >   select: maridb
> > ```
> >
> > ▶ `db.select`에 `maridb`이라는 `값` 부여
>
> > **``팩토리클래스` 정의 후 `@ConditionalOnProperty`를 통해 `의존성`주입**  
> > 。`@Bean method`를 포함하므로 `Configuration Class`로 선언  
> > 。`application.yml`에 정의된 `변수값`에 따라 `구현체`를 자동으로 선택
> >
> > ```java
> > // PSA 인터페이스
> > interface jdbcConnector{
> >     void getConnection();
> > }
> > @Repository
> > class OracleJdbcConnector implements jdbcConnector{
> >     @Override
> >     public void getConnection(){}
> > }
> > @Repository
> > class SQLiteJdbcConnector implements jdbcConnector{
> >     @Override
> >     public void getConnection(){}
> > }
> > @Repository
> > class MariaDBJdbcConnector implements jdbcConnector{
> >     @Override
> >     public void getConnection(){}
> > }
> > @Configuration
> > class DBConnectorSelectFactory {
> >     @Bean
> >     @ConditionalOnProperty(prefix = "db", name = "select", havingValue = "maridb")
> >     public MariaDBJdbcConnector mariaDBJdbcConnector(){
> >         return new MariaDBJdbcConnector();
> >     }
> >     @Bean
> >     @ConditionalOnProperty(prefix = "db", name = "select", havingValue = "sqlite")
> >     public SQLiteJdbcConnector sQLiteJdbcConnector(){
> >         return new SQLiteJdbcConnector();
> >     }
> >     @Bean
> >     @ConditionalOnProperty(prefix = "db", name = "select", havingValue = "oracle")
> >     public OracleJdbcConnector oracleJdbcConnector(){
> >         return new OracleJdbcConnector();
> >     }
> > }
> > @Service
> > public class DbClient {
> >     private final jdbcConnector connector;
> >     public DbClient(jdbcConnector connector){
> >         this.connector = connector;
> >     }
> > }
> > ```
> >
> > 。`팩토리 클래스` 역할의 `DBConnectorSelectFactory`에 의해 `application.yml`에 설정된 값 ( `db.select=maridb` )에 따라서 `DbClient`의 `connector`에는 `MariaDBJdbcConnector`이 주입됨.  
> > ▶ `application.yml`의 `db.select` 값에 따라서 해당하는 `Spring Bean`이 등록되어 `의존성 주입`
> >
> > ▶ `서비스`가 변경 시 `소스코드` 자체의 변경없이 오직 `application.yml`만 수정
>
> > **번외 : `팩토리클래스` 정의 후 `@Value`를 통해 `의존성` 주입**  
> > 。`SpringEL` 방식을 통해 `applications.properties`에 정의된 `변수값`을 읽어와서 해당 값을 기반으로 `Spring Bean`을 등록하여 주입  
> > ▶ `@Value`를 선언한 `field`는 `final`을 선언하지 못하므로  중간에 읽어온 값을 `null`로 설정하면 작동을 못하므로 `@ConditionalOnProperty` 방식에 비해 비추천
> >
> > ```java
> >  @Configuration
> >  public class DBConnectorSelectFactory {
> >  	@Value("${db.select}")
> >  	private String select;
> >  	public DBConnector dbConnector() {
> >          // select = null; 살인코드
> >  		if ("maridb".equalsIgnoreCase(select)) {
> >  			return new MariaDBJdbcConnector();
> >  		} else if ("sqlite".equalsIgnoreCase(select)) {
> >  			return new SQLiteJdbcConnector();
> >  		} else {
> >  			throw new IllegalArgumentException("Unknown DB select value: " + select);
> >  		}
> >  	}
> >  }
> > ```