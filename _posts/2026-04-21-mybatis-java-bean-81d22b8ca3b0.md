---
title: MyBatis - Java Bean 방식을 통해 전역설정 후 활용
date: 2026-04-21 09:14:30 +0900
categories:
- MyBatis / JPA
tags: []
permalink: /posts/mybatis-java-bean-81d22b8ca3b0/
math: true
render_with_liquid: false
velog_id: 6c1087aa-c259-4806-84da-1e23b67ff8b8
last_modified_at: 2026-12-15 22:05:55 +0900
---

> **`Java Bean` 방식을 사용하여 `Java`에서 `MyBatis`의 `전역설정`을 수행 및 `SQL 실행`하기**  
> 。기존의 `전역설정파일`( `mybatis-config.xml` )을 작성하는 방식을 `Java`의 `설정 클래스`를 `Java Bean`으로서 생성하여 수행  
> ▶ `<Configuration> / <Environment> / <TransactionManager> / <DataSource>` 등의 `태그`를 `Java Bean`으로 생성

> **`Mapper 인터페이스` 작성**  
> 。`Mapper.xml파일`의 `SQL매핑태그`와 `바인딩`할 `추상메서드`를 정의
>
> 。`Mapper.xml 파일`의 `<mapper namespace="인터페이스명">` 등록 시 `MyBatis`에 의해 해당 `Mapper 인터페이스`를 자동으로 `스캔`하여 가져와서 등록
>
> ```java
> public interface TestMapperV2 {
> 	Integer test();
> }
> ```

> **`Mapper.xml 파일` 작성**  
> 。`Mapper Interface`의 `추상메서드`와 `바인딩` 되어 실제 실행될 `SQL매핑태그`를 작성
>
> 。`<select>`의 `id="" 속성`은 `인터페이스 추상메서드 명`과 동일하게 설정  
> ▶ 설정 시 `인터페이스 추상메서드`와 `SQL매핑태그`는 서로 바인딩되어 연동되므로, `추상메서드` 호출 시 `SQL매핑태그`에 정의된 `SQL문`이 실행
>
> 。반드시 `Mapper 인터페이스`와 `미러링`되는 `resources 이하 디렉토리`에서 `Mapper 인터페이스`와 동일한 `파일명`으로 등록해야한다.  
> ex ) `src/main/java/mapper/TestMapperV2.Interface`인 경우 `src/main/resources/mapper/TestMapperV2.xml`로 설정
>
> 。`<mapper>`의 `namespace = "" 속성`은 `src/main/java` 기준 `절대경로`로 입력  
> ▶ 등록 시 `MyBatis`가 `Mapper 인터페이스`를 자동으로 `스캔`하여 식별
>
> ```xml
> <?xml version="1.0" encoding="UTF-8" ?>
> <!DOCTYPE mapper
>         PUBLIC "-//mybatis.org//DTD Mapper 3.0//EN"
>         "http://mybatis.org/dtd/mybatis-3-mapper.dtd">
> <mapper namespace="mapper.TestMapperV2">
>     <select id="test" resultType="int">
>         -- SQL 구문 입력
>         SELECT 1
>     </select>
> </mapper>
> ```

> **`Java 코드` 작성**  
> 。`<configuration> / <environment> / <transactionManager> / <dataSource>` 등의 `태그`들을 `Java Bean`으로 생성
>
> 。`DataSource, TransactionManager` -> `Environment` -> `Configuration` 순서로 `Java Bean` 생성하여 `Configuration 객체` 생성 후 `SqlSessionFactory 객체` 생성 및 `SqlSession 객체` 활용
>
> ```java
> public class SessionFactory {
> 	private static final String DRIVER = "com.mysql.cj.jdbc.Driver";
> 	private static final String URL = "jdbc:mysql://localhost:3304/mybatis_shop";
> 	private static final String USER = "root";
> 	private static final String PASSWORD = "wjd747";
> 	public static void main(String[] args) {
> 		// <DataSource>에 해당하는 Java Bean 생성
>   		// MyBatis의 ConnectionPool을 활용
> 		PooledDataSource pooledDataSource = new PooledDataSource();
> 		pooledDataSource.setDriver(DRIVER);
> 		pooledDataSource.setUrl(URL);
> 		pooledDataSource.setUsername(USER);
> 		pooledDataSource.setPassword(PASSWORD);
> 		// <TransactionManager> 에 해당하는 Java Bean 생성
> 		JdbcTransactionFactory jdbcTransactionFactory = new JdbcTransactionFactory();
> 		// <Environment>에 해당하는 Java Bean 생성 및 id = "exp3"으로 등록
> 		Environment exp3 = new Environment(
> 			"exp3",
> 			jdbcTransactionFactory,
> 			pooledDataSource
> 		);
>   		// <Configuration>에 해당하는 Java Bean 생성
> 		Configuration configuration = new Configuration(exp3);
> 		configuration.addMappers("mapper");
> 		SqlSessionFactoryBuilder sqlSessionFactoryBuilder = new SqlSessionFactoryBuilder();
> 		// 컨테이너 객체 생성
> 		SqlSessionFactory build = sqlSessionFactoryBuilder.build(configuration);
> 		try(SqlSession sqlSession = build.openSession()){
> 			TestMapperV2 mapper = sqlSession.getMapper(TestMapperV2.class);
> 			Integer result = mapper.test();
> 			System.out.println("result = " + result);
> 		}catch(Exception e){
> 			System.out.println(e.getMessage());
> 		}
> 	}
> }
> ```
