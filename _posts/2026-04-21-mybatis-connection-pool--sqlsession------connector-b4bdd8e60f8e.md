---
title: MyBatis - Connection Pool에서 SqlSession을 생성하여 반환하는 Connector 클래스 정의 및 활용
date: 2026-04-21 17:54:45 +0900
categories:
- MyBatis / JPA
tags: []
permalink: /posts/mybatis-connection-pool--sqlsession------connector-b4bdd8e60f8e/
math: true
render_with_liquid: false
velog_id: cab93ab4-49f4-48a9-9871-08bb8183ed5e
last_modified_at: 2026-11-09 05:49:14 +0900
fa50_velog: true
fa50_links: {"MyBatis-Java-Bean-방식을-활용하여": "/posts/mybatis-java-bean-81d22b8ca3b0/"}
---



> **`인터페이스` 정의**
。`MyBatis`의 `Connection Pool` 이외에도 `HikariCP`을 활용하여 `SqlSession`을 생성하도록 `인터페이스`로 `일반화` 수행
<span>
  。 `SqlSession`을 생성하고 반환하는 `추상 메서드` 정의 및 `접속정보 필드`를 정의
  ▶ `Connector` 역할의 `자식 클래스`에서 해당 `필드`를 참조 가능
>```java
public interface MyBatisSessionConnector {
	String DRIVER = "com.mysql.cj.jdbc.Driver";
	String URL = "jdbc:mysql://localhost:3306/mybatis_shop";
	String USERNAME = "root";
	String PASSWORD = "wjd747";
	// SqlSession을 생성하여 반환하는 추상 메서드
	SqlSession openSession();
	// AutoCommit을 활성화한 SqlSession을 생성하여 반환하는 추상 메서드
	SqlSession openSession(boolean autoCommit);
}
>```
  
> **`HikariCP`의 `Connection Pool`을 기반으로 `연결`을 정의 및 `SqlSession`을 생성하여 반환하는 `Connector 클래스` 정의**
  。`인터페이스`를 구현 및  `HikariCP`에서 가져온 `Connection 객체`를 전달하여 `SqlSession 객체` 생성하는 `유틸 클래스`
  <span>
  。[DataSource, TransactionManaver -> Environment -> Configuration](https://velog.io/@wjdtn747/MyBatis-Java-Bean-%EB%B0%A9%EC%8B%9D%EC%9D%84-%ED%99%9C%EC%9A%A9%ED%95%98%EC%97%AC) 순으로 `Java Bean`을 생성 후 `SqlSession 객체`를 생성하여 반환
    <span>
   。`Connector 객체` 생성 시 `생성자 매개변수`에 `Mapper 인터페이스`가 위치한 `패키지 경로` / `Entity 클래스`의 `패키지 경로`를 입력하도록 설정
      ▶ `src/main/java 이하 경로`를 기준으로 입력
>```java
public class HikariMyBatisConnector implements MyBatisSessionConnector {
	private static SqlSessionFactory sqlSessionFactory;
	private final HikariDataSource dataSource;
	public HikariMyBatisConnector(
		String mappersPackage,
		String aliasPackage
	) {
		// 인터페이스에 정의된 접속정보 필드를 기반으로 Connection Pool 생성
		HikariConfig hikariConfig = new HikariConfig();
		hikariConfig.setDriverClassName(DRIVER);
		hikariConfig.setJdbcUrl(URL);
		hikariConfig.setUsername(USERNAME);
		hikariConfig.setPassword(PASSWORD);
		dataSource = new HikariDataSource(hikariConfig);
		Environment prod = new Environment(
			"prod",
			new JdbcTransactionFactory(),
			dataSource
		);
		// Configuration Java Bean 생성
		Configuration configuration = new Configuration(prod);
		// 별칭을 부여함으로써 MemberMapper.xml의 SQL구문의 ReturnType을 정의할 수 있도록 설정
		TypeAliasRegistry typeAliasRegistry = configuration.getTypeAliasRegistry();
		typeAliasRegistry.registerAliases(aliasPackage);
		// Camel Case -> Snake Case 변환
		configuration.setMapUnderscoreToCamelCase(true);
		// Mapper 인터페이스 디렉토리 등록
		configuration.addMappers(mappersPackage);
		sqlSessionFactory = new SqlSessionFactoryBuilder().build(configuration);
	}
	@Override
	public SqlSession openSession() {
		return sqlSessionFactory.openSession();
	}
	@Override
	public SqlSession openSession(boolean autoCommit) {
		return sqlSessionFactory.openSession(autoCommit);
	}
}
>```
  >- **`Mapper.xml 파일`의 `SQL매핑태그`에서 `Java Class`를 `Return Type`으로 설정**
      。`Java Bean`을 통해 생성한 `Configuration 객체`에서 `TypeAliasRegistry`를 추출 후 `반환 Type`에 해당하는 `도메인 Class`의 `디렉토리 경로`를 입력
   ▶ 설정된 `디렉토리`에 존재하는 모든 `Class Type`으로 `SQL매핑태그`에서 반환 받을 수 있음
      <span>
       。이를 통해 `MyBatis`에서 `Java Class Type 객체`로 `Return` 받을 수 있음. 
  >```java
  // domain 디렉토리 이하 모든 Class Type으로 반환받을 수 있음
String aliasPackage = "com.uos.mybatis.domain"; 
TypeAliasRegistry typeAliasRegistry = configuration.getTypeAliasRegistry();
typeAliasRegistry.registerAliases(aliasPackage);
  >```
 >- **`MyBatis`의 `Pooled Connetion Pool`을 사용하도록 설정하기**
      。`HikariCP`를 생성하는 코드를 다음으로 교체
  >```java
PooledDataSource pooledDataSource = new PooledDataSource();
		pooledDataSource.setDriver(DRIVER);
		pooledDataSource.setUrl(URL);
		pooledDataSource.setUsername(USERNAME);
		pooledDataSource.setPassword(PASSWORD);
  >```
  
  
 
      
> **`Hikari Connection Pool`을 통해 `SqlSession` 생성 및 활용**
>- **`Entity` 설정하기**
     。해당 `Entity 디렉토리 경로`는  `TypeAliasRegistry`에 등록되어 식별
 >- **`Mapper 인터페이스` 설정하기**
 >```java
 public interface MemberMapper {
	List<MemberDto> findAll();
	Optional<Member> findById(Long id);
}
 >```
 >- **`Mapper.xml파일` 설정하기**
        
      