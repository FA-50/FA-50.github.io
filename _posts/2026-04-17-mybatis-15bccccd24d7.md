---
title: MyBatis 개요
date: 2026-04-17 17:19:44 +0900
categories:
- MyBatis / JPA
tags: []
permalink: /posts/mybatis-15bccccd24d7/
math: true
render_with_liquid: false
velog_id: 2f5ad9bc-7228-48e2-a124-cbb2d046f362
last_modified_at: 2026-12-15 21:49:15 +0900
fa50_velog: true
fa50_links: {"MyBatis-Connection-Pool에서-SqlSession을-생성하여-반환하는-Connector-클래스-정의": "/posts/mybatis-connection-pool--sqlsession------connector-b4bdd8e60f8e/", "MyBatis-HikariCP를-사용하도록-설정하기": "/posts/mybatis-hikaricp-ba4455d91a62/", "SQL-DML-TCL": "/posts/sql-dml-tcl-cae301963ae5/"}
---
    
> **`MyBatis`**
  。`SQL`을 통해 `DB 상호작용` 시 자동으로 `객체`로 `매핑`하는 `SQL Mapper` 역할의 `프레임워크`
  ▶ 이전 버전은 `iBatis`라고 한다.
  <span>
 。`MyBatis`를 통해 `SQL`과 `JAVA 코드`와 독립되어 분리되어있으므로, `SQL`을 따로 관리가능
  <SPAN>
    。`CRUD 과정`을 `IoC`를 통해 `개발자`가 아닌, `MyBatis Framework`가 수행
  <SPAN>
 。`단일 책임 원칙`에 따라서 `DAO 역할`만 수행하며, `DB Connection`은 `사용자`가 직접 정의해야한다.
    <span>
      。`MyBatis`는 기본적으로 `DBMS`에 대해 `Auto Commit`이 `비활성화`된 상태.
     ▶ `SqlSession객체.commit()`을 통해 일일이 `Commit`을 수행
      <span>
        。[Mybatis 설정](https://mybatis.org/mybatis-3/ko/configuration.html?utm_source=chatgpt.com)
      <br>
 >- **`SQL Mapper`**
    。`SQL`을 통한 `데이터 조회` 시 해당 `데이터`를 `객체`와 `매핑`하는 용도의 도구
  
        
 > **`MyBatis 설정` 시 주의사항**
  >- **`Mapper.xml 파일`은 `resources 이하 디렉토리`에서 반드시 `매핑`되는 `Mapper 인터페이스`와 동일한 `디렉토리명.파일명`으로 등록해야한다.**
ex ) `src/main/java/mapper/TestMapper.Interface`인 경우 `src/main/resources/mapper/TestMapper.xml`로 설정      
        
 >![](../images/8991ab7d5c538d3e138466cd31434a9da6fe91acc2dbd95cbf43841045ac48c9.png)
。 `MyBatis`의 `설정파일`은 반드시 `<configuration>`, `<environments>`, `<environment>`, `<transactionManager>` , `<dataSource> 태그`를 가져야한다.
        <span>
  。각 `태그`는 `Java`에서 `Java Bean`으로 가질 수 있다.
          <br>
  >- **`<configuration>`**
  。`Java Bean 생성`
  >```java
Configuration configuration = new Configuration(Environment객체);
  >```
  **`Configuration객체.getEnvironment()`**
      。`MyBatis 전역설정파일`의 `<Environment> 태그`를 `자바 객체`로서 가져오는 `메서드`
          <SPAN>
   **`Configuration객체.setMapUnderscoreToCamelCase(Boolean)`**
     。`Java`의 `camelCase`를 자동으로 `DBMS`의 `snake_case`로 변환하는 `메서드`
            <span>
    **`Configuration객체.addMapper("디렉토리" or "디렉토리.인터페이스명")`**
     。참조할 `Mapper 인터페이스`를 지정하는 `메서드` 
              ▶ `디렉토리` 내 여러 `Mapper 인터페이스` 등록 시 `인터페이스`들을 저장중인 `디렉토리`를 설정
              <span>
       。 `<mappers> -> <package> 태그` 역할과 유사
          <br>
 >- **`<environment>`**
  。`Java Bean 생성`
  >```java
Environment environment = new Environment(
			"환경ID",
			TransactionFactory객체,
			DataSource객체
		);
  >```
   **`Environment객체.getDataSource()`**
      。`MyBatis 전역설정파일`의 `<DataSource> 태그`를 `자바 객체`로서 가져오는 `메서드`
          <br>
 >- **`<dataSource type="POOLED">`** :  
           。`<property>`를 통해 `DB 접속정보`를 정의하는 `태그`
   ▶ `MyBatis`는 `사용자`가 `DB Connection`을 따로 설정해야하므로, `<dataSource>`를 통해 `DB 접속정보` 정의      
   。`type="UNPOOLED"` : `Connection Pool`이 없는 경우 선언
             <span>
   。`type="POOLED"` : `MyBatis`에 구현된 `Connection Pool`을 사용하도록 선언
   ▶ `POOLED` 설정 시 `MyBatis`는 기본적으로 제공하는 `PooledDataSource`로 제공 
               <span>
   。`type="설정클래스명"` : 해당 `설정 클래스`에서 반환하는 `DataSource객체`를 `Connection Pool`로 지정
▶ `HikariCP`를 지원하지 않으므로, [다른 방법으로 `HikariCP`를 사용하도록 직접 설정해야함](https://velog.io/@wjdtn747/MyBatis-HikariCP%EB%A5%BC-%EC%82%AC%EC%9A%A9%ED%95%98%EB%8F%84%EB%A1%9D-%EC%84%A4%EC%A0%95%ED%95%98%EA%B8%B0)
          <span>
 。`Java Bean 생성`
>```java
private static final String DRIVER = "com.mysql.cj.jdbc.Driver";
    private static final String URL = "jdbc:mysql://localhost:3304/mybatis_shop";
	private static final String USER = "root";
	private static final String PASSWORD = "wjd747";
PooledDataSource pooledDataSource = new PooledDataSource();
		pooledDataSource.setDriver(DRIVER);
		pooledDataSource.setUrl(URL);
		pooledDataSource.setUsername(USER);
		pooledDataSource.setPassword(PASSWORD);
 >```     
   >- **`<transactionManager>`** : 
     。 `DB`에서 발생하는 `트랜잭션`을 `IoC 역할`로서 관리하는 역할을 수행.
   ▶ `type="JDBC"` : `JDBC`를 통해 발생하는 `트랜잭션`을 관리
                 <span>
         。`Java Bean` 생성 
 >```java
JdbcTransactionFactory jdbcTransactionFactory = new JdbcTransactionFactory();
 >```
   >- **`<mappers>`**
        。`MyBatis 전역설정파일`에서 활용할 `Mapper`를 등록하는 `Mapper Registry` 역할의 `태그`
        ▶ `MyBatis`는 기본적으로 어떤 `Mapper`를 사용할 건지 자동으로 `식별`하지 못하므로, 특정 `Mapper 파일`를 사용하도록 등록해야함.
     >> **`Mapper`를 등록하는 방법**
      >>- **`<mapper resource="Mapper.xml파일경로"> 태그`를 통해 `Mapper`를 직접 등록**
             。`src/main/resources` 기준 `절대경로`로서 사용할 `Mapper 파일`의 `경로`를 직접 설정
      >>```xml
      <mappers>
        <mapper resource="mapper/TestMapper.xml"/>
    </mappers>
      >>```
     >>- **`<package name="디렉토리 경로"> 태그`를 통해 `인터페이스`를 등록**
        。`<package name="인터페이스 디렉토리 경로">` 설정 시 해당 `패키지` 내 모든 `Mapper 인터페이스`를 자동으로 검색 및 등록
             <span>
        。`src/main/java` 기준 `절대경로`로서 `인터페이스`가 위치한 `패키지 경로`를 설정
ex ) `com.uos.mybatis.s1 = src/main/java/com/uos/mybatis/s1`
     >>```xml
 <mappers>
<!--        package 태그는 반드시 name 속성을 포함      -->
<!--        src/main/java를 기준으로 인터페이스가 위치한 패키지명을 입력-->
        <package name = "com.uos.mybatis.s1"/>
    </mappers>
     >>```  
        
        
        
        
> **`<mapper namespace="그룹명">` or `<mapper namespace="패키지명.인터페이스명">`**
      。`Mapper.xml 파일` 내에서 `SQL매핑태그`들을 묶는 역할을 수행하는 `태그`
     ▶ 주로 `SQL Query`와 `Java Interface`를 `Mapping`하는 역할을 수행
               <span>
 。 내부에 `CRUD`와 `Parameter Binding` 기능이 포함된 `태그`( `select / insert / update / delete` )를 구현하여 `DB Query`를 작성 
                 <span>
   。`namespace="패키지명.인터페이스명"` : `src/main/java`를 기준으로 `절대경로`로서  연결할 `Mapper 인터페이스`를 지정
▶ 지정 시 `MyBatis`가 `Mapper 인터페이스`를 자동으로 `스캔`하여 식별
               <BR>              
   > **`<mapper> 내 SQL매핑태그` 종류**
     >- **`<select>`** : 조회
  。`SELECT SQL문`을 `매핑`하는 `태그`
     <br>
       >- **`<insert>`**
  。`INSERT SQL문`을 `매핑`하는 `태그`
                 <br>
     >- **`<update>`**
  。`UPDATE SQL문`을 `매핑`하는 `태그`
                 <br>
      >- **`<delete>`**
  。`DELETE SQL문`을 `매핑`하는 `태그`
    >> **`SQL매핑태그` 속성**
       >>- **`id="식별자" / id="인터페이스 추상메서드명"`** : 
                 。각 `SQL Query`를 식별하는 `식별자 속성`
                 ▶ 반드시 겹치면 안되고, 유일하게 `식별` 가능해야한다.
                   <SPAN>
    。`SqlSession객체.selectOne()` 사용 시 `namespace명.id명`을 통해 `식별` 됨
                 <span>
           。`인터페이스 방식` 사용 시 `id="인터페이스 추상메서드명"`으로 지정
    ▶ 설정 시 `인터페이스 추상메서드`와 `SQL매핑태그`는 서로 바인딩되어 연동되므로, `추상메서드` 호출 시 `SQL매핑태그`에 정의된 `SQL문`이 실행
                 <br>
    >>- **`resultType="반환타입"`** : 
           。`<select>` 실행 시 `반환 Type`을 지정하는 `속성`
                   <SPAN>
           。`자바 클래스`로 `반환 Type` 지정 시 [TypeAliasRegistry](https://velog.io/@wjdtn747/MyBatis-Connection-Pool%EC%97%90%EC%84%9C-SqlSession%EC%9D%84-%EC%83%9D%EC%84%B1%ED%95%98%EC%97%AC-%EB%B0%98%ED%99%98%ED%95%98%EB%8A%94-Connector-%ED%81%B4%EB%9E%98%EC%8A%A4-%EC%A0%95%EC%9D%98)를 통해 해당 `자바 클래스`가 저장된 `패키지 경로`로 설정하여  `SQL매핑태그`의 `Return Type`으로서 정의할 수 있도록 설정
        
        
        
        
  > **`SqlSessionFactory`**
    。`MyBatis`의 `DB 접속정보`를 포함한 전체 `설정 정보`와 `실행 환경`을 내부에 포함하고 있는 `컨테이너 객체`
       ▶ `디자인패턴 : 팩토리 패턴`으로 구현되어 주로 `SqlSession 객체`를 생성하는 용도로 사용
  >```java
 // 전역설정파일.xml 을 통해 생성 시
 new SqlSessionFactoryBuilder.build(InputStream객체); 
 // 전역설정을 Java Bean에서 수행하여 Configuration 객체를 정의해서 생성 시
 new SqlSessionFactoryBuilder.build(Configuration객체); 
 >```
   ▶ `SqlSessionFactoryBuilder`는 `디자인패턴 : 빌더 패턴`을 통해 구현
          <br>
   >- **`SqlSessionFactory객체.openSession()`**
       。`SqlSession 객체`를 생성하는 `메서드`
                 <span>
    。`openSession(true)` : `Auto Commit`이 `활성화`된 `SqlSession 객체`를 생성   
       <br>
   >- **`SqlSessionFactory객체.getConfiguration()`**
      。`MyBatis 전역설정파일`의 `<Configuration> 태그`를 `자바 객체`로서 가져오는 `메서드`
   
                 
                   
                   
> **`SqlSession`**
        。`MyBatis`에서 `DAO 역할`을 수행하는 `객체`
         ▶ `PreparedStatement`와 유사
                   <span>
       。`SqlSessionFactory객체.openSession()`에 의해 `MyBatis 전역설정파일`의 설정을 기반으로 생성
         ▶ `openSession(true)`를 통해 생성된 경우 `Auto Commit`이 `활성화`됨
                   <SPAN>
         。 내부에 `MyBatis 전역설정파일`에 포함된 `DB 접속정보`를 기반으로 자동으로 `DB Connection`을 생성 및 포함하므로, `try ~ with문`을 통해 `SqlSession 객체`를 종료해야함.
                   <span>
          。`Thread Safe` 하지 않은 특징이 존재하므로, `Thread Pool`을 통한 `병렬 작업`은 가급적 지양하는게 좋다.
    ▶ `SqlSession`은 `스레드` 당 `SqlSession 객체`를 단 한개만 생성하여 작업
            <br>
     >- **`SqlSession객체.getMapper(Mapper인터페이스.class)`**
      。`클래스리터럴`을 통해 `Mapper 인터페이스`의 `클래스 타입`을 정의한 `인터페이스 구현체`를 생성
▶ `구현체`에 포함된 `메타데이터`를 이용하여 `인터페이스`의 `추상 메서드`를 사용하도록 설정
                     <SPAN>
。`Mapper 인터페이스 구현체`의 `인스턴스 메서드` 호출 시 `Mapper.xml파일`에서 `바인딩`된 `SQL태그`의 `SQL문`을 자동 실행하도록 설정됨
>```java
SqlSession sqlSession = build.openSession();
// Mapper Interface 구현체 생성
TestMapper mapper = sqlSession.getMapper(TestMapper.class); 
// 추상메서드 호출 시 바인딩된 SQL매핑태그를 자동실행 
Integer test = mapper.test(); 
sqlSession.close();
>```
     >- **`SqlSession객체.commit() / SqlSession객체.rollback()`**
             。[Commit / Rollback](https://velog.io/@wjdtn747/SQL-DML-TCL)을 수행
              ▶ `MyBatis`는 `Auto Commit`이 기본적으로 `비활성화`되어 있으므로 다음 `메서드`를 활용
             <span>
            。 `SqlSessionFactory객체.openSession(true)`를 설정 시 `Auto Commit`을 `활성화` 시킬 수 있다.
        
        
        
        
        
        
        
        
        
        
        
        
 > **`Mybatis 의존성` 정의**
        。`build.gradle 설정파일`에 정의
     ▶ [Mybatis](https://mvnrepository.com/artifact/org.mybatis/mybatis)
  >```gradle
  // Source: https://mvnrepository.com/artifact/org.mybatis/mybatis
implementation 'org.mybatis:mybatis:3.5.19'
  >```
        
        
  > **`MyBatis 전역 설정 파일` 정의**
   。`DB`와 `Mapping`되는 `명세`를 정의하는 `파일`
        ▶ `MyBatis 관련 객체` 생성 시 해당 `파일`의 설정을 기반으로 생성
        <SPAN>
   。[Mybatis 공식문서](https://mybatis.org/mybatis-3/ko/configuration.html?utm_source=chatgpt.com) 참고
        <span>
     。`src - main - resources` 아래 `mybatis-config.xml`를 생성하여 설정
  >```xml
  <?xml version="1.0" encoding="UTF-8" ?>
<!DOCTYPE configuration
        PUBLIC "-//mybatis.org//DTD Config 3.0//EN"
        "http://mybatis.org/dtd/mybatis-3-config.dtd">
<configuration>
    <environments default="exp1">
        <environment id="exp1">
            <!--   Transaction Manager   :  IoC 역할 수행  -->
            <transactionManager type="JDBC"/>
            <!--  dataSource  -->
            <dataSource type="POOLED">
                <!--    접속정보 정의   -->
                <property name = "driver" value="com.mysql.cj.jdbc.Driver"/> <!-- 자기 닫힘 태그 -->
                <property name = "url" value="jdbc:mysql://localhost:3304/practice_db"/> <!-- 자기 닫힘 태그 -->
                <property name = "username" value="kf16"/> <!-- 자기 닫힘 태그 -->
                <property name = "password" value="wjd747"/> <!-- 자기 닫힘 태그 -->
            </dataSource>
        </environment>
    </environments>
    <!-- Mapper Repository -->
  	<mappers>
<!--        각 도메인별 TestMapper 데이터를 수동 정의 -->
        <mapper resource="mapper/TestMapper.xml"/>
    </mappers>
</configuration>
  >```
  ▶

             
             
             
             
             
             
 > **`MyBatis Mapper 파일` 정의**       
     。실제 실행할 `SQL 규칙`을 작성
             <br>
>- **`metadata` 및 `<mapper>` 정의**  
>```xml
<?xml version="1.0" encoding="UTF-8" ?>
<!DOCTYPE mapper
        PUBLIC "-//mybatis.org//DTD Mapper 3.0//EN"
        "http://mybatis.org/dtd/mybatis-3-mapper.dtd">
<mapper namespace="test">
    <select id="test" resultType="int">
        -- SQL 구문 입력
        SELECT 1
    </select>
</mapper>
>```
。`<select>` 식별 시 `test.test`로 식별.
  ▶ `sqlSession.selectOne("test.test");`     
               
  
                 
                 
                 

> **`Java 코드` 작성**
   。`MyBatis 전역설정파일` ( = `mybatis-config.xml` )의 `패키지.파일명`를 전달하여 `InputStream` 생성 -> `SqlSessionFactory 객체` 생성 -> `SqlSession 객체` 생성 
>```java
public class SessionFactory {
	public static void main(String[] args) throws IOException {
        // MyBatis 전역설정 XML파일에 대한 src/main/resources 기준 절대경로의 파일명을 지정
		String xmlFilerDir = "mybatis-config.xml";
        // 전역설정파일을 기반으로 InputStream으로 변환
		InputStream inputStream = Resources.getResourceAsStream(xmlFilerDir);
        // SqlSessionFactory 객체 생성
		SqlSessionFactory sqlSessionFactory = new SqlSessionFactoryBuilder().build(inputStream);
        // SqlSession 객체 생성 : 내부에 Connection을 포함하므로 반드시 close
		try(
			SqlSession sqlSession = sqlSessionFactory.openSession();
			){
            // 전역설정파일 내 <dataSource> 태그 정보를 자바객체로 가져옴
			DataSource dataSource  = sqlSession.getConfiguration()
				.getEnvironment()
				.getDataSource();
			System.out.println("DataSource Class :" + dataSource.getClass().getName());
            // 전역설정파일의 <mappers>로 등록된 Mapper 파일(mapper/TestMapper.xml)에 정의된 SQL태그를 호출
            // Mapper파일 내 "namespace명.id명"으로 SQL태그를 식별 및 실행
			Integer i = sqlSession.selectOne("test.test");
			System.out.println("result : " + i);
		} catch ( Exception e ) {
			e.printStackTrace();
		}
	}
}
>```
。`DataSource Class : org.apache.ibatis.datasource.pooled.PooledDataSource` 출력
   ▶ `전역설정파일`의 `<dataSource type="POOLED">`로 설정되어있으므로, `MyBatis`의 `Connection Pool`(= `PooledDataSource`)를 사용하여 `SqlSession 객체`를 생성하도록 설정

                 
                 
