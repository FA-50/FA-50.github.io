---
title: 'JAVA -  Java.sql : JDBC ( DB Connection 연결 )'
date: 2026-04-15 18:28:36 +0900
categories:
- 자바 ( JAVA )
tags: []
permalink: /posts/java-db-connection-----java-sql-jdbc-c12efe38b881/
math: true
render_with_liquid: false
velog_id: 3aa50dd1-895d-448e-b936-5f0072a2478d
last_modified_at: 2026-12-07 14:02:50 +0900
fa50_velog: true
fa50_links: {"Java-Error-Exception-Checked-Unchecked-Custom-Exception-예외-처리": "/posts/java-error-exception-checked-unchecked-custom-exception-14c2951e5675/", "TCP-연결-3-Way-4-Way-Hand-Shaking": "/posts/tcp---3-way-4-way-hand-shaking-bab281cd5e6f/", "트랜잭션-상태-DBMS-Commit-기능-해제": "/posts/dbms-commit-9f5adc3d967c/"}
---

> **`JDBC` ( Java Database Connector )** :
。`자바 어플리케이션`에서 `DB`와 통신할 수 있도록 연결하는 `API` 역할의 `인터페이스`
▶ `Java 어플리케이션`에서 `DB`에 접근하여 사용자가 작성한 `SQL`을 통해 `SELECT , INSERT , UPDATE , DELETE` 수행.
<SPAN>
  。`JDBC`는 `인덱스`가 `0`이 아닌, `1`부터 시작
  <span>
 。`인터페이스`를 정의하고 `의존성 역전`을 통해 `다형성`을 이용하여 다양한 `DBMS`에 대한 `구현체`를 `드라이버`로서 각각 구현
    ▶ `어플리케이션`의 `소스코드`를 수정하지 않아도 쉽게 `DBMS`를 교체 가능
    <span>
   。`DB Client`( = `Datagrip` 등 )은 `JDBC`를 이용하여 `DB`와 통신을 수행
  <span>
  。각 `DBMS`에 대한 `JDBC 구현체`를 `드라이버`라고 한다.
    
    
> **`JDBC` 기능 사용 시 `커서` 기능을 사용하는 `자원`을 모두 해제해야한다.**
    <SPAN>
> **`ResultSet`, `ConnectionPool`, `PreparedStatement`, `Statement`, `Connection`**
      <SPAN>
 。`DB 커서`를 사용하는 `클래스`들로서 `자원소모`가 매우 크므로, `클래스객체` 생성 시 `객체.close()`를 통해 반드시 닫아야한다.
  ▶ `언어`에서 자동으로 닫는게 지원하더라도 명시적으로 작성하는게 좋다.
    <span>
 。`Connection -> PreparedStatement -> ResultSet` 순으로 생성 시 작업 후 **반드시 역순으로 `자원 해제`**
      >```java
		try (Connection conn = ConnectionUtil
			.ConnectionDriver
			.getConnection(
				ConnectionUtil
					.DatabaseType.MySql
			)
		){
			Statement stmt = conn.createStatement();
			// SQL 문을 실행
			stmt.execute(memberTableDdl);
			stmt.execute(productTableDdl);
//
			// Statement 를 반드시 닫아야한다.
			stmt.close();
		} catch ( Exception e ){
			e.printStackTrace();
		}
  >``` 
   。`Statement객체 -> Connection 객체` 순으로 `종료`
      ▶ `Connection객체`는 `try ~ with문`에 의해 종료
    
    
 > **`java.sql`**
    。`Java`에서 `DB`와 연결하고 `SQL`을 실행하기 위한 `JAVA API`(= `JDBC`)를 제공하는 `표준 패키지`
    ▶ `DB Connection` / `SQL 실행` 등의 기능을 제공
      <span>
    。`Connection` / `DriverManager` / `Statement` / `PreparedStatement` / `ResultSet` 등이 존재 
        
        

   > **`Connection`** : `java.sql.Connection`
    。`DAO 역할`을 수행하는 `DB 연결객체`
        <span>
    。 `DriverManager.getConnection()`에 의해 즉석에서 생성되어 제공되거나, `Coonection Pool`에서 `유휴 상태`로 저장 및 제공됨
        <br>
    >- **`Connection객체.setAutoCommit( Boolean )`**
          。연결된 `DBMS`의 [Auto Commit](https://velog.io/@wjdtn747/%ED%8A%B8%EB%9E%9C%EC%9E%AD%EC%85%98-%EC%83%81%ED%83%9C-DBMS-Commit-%EA%B8%B0%EB%8A%A5-%ED%95%B4%EC%A0%9C) 기능을 종료(`false`) / 시작(`true`)하는 `메서드`
▶  `트랜잭션`이 종료 된 경우 다른 사용자를 위해 `AutoCommit` 기능을 재시작하여 기본값으로 설정
          
          
   > **`DriverManager`**
     。`TCP 연결`을 통한 `DB Connection 객체` 생성 시 사용되는 `클래스`
    ▶ **`DriverManager.getConnection(DB URL, DB계정명, DB비밀번호)`** : `Connection 객체`를 생성하는 `메서드`
     <SPAN>
     。`DB Connection`을 즉석에서 생성 시 [TCP 3-way Transaction](https://velog.io/@wjdtn747/TCP-%EC%97%B0%EA%B2%B0-3-Way-4-Way-Hand-Shaking)에 의해 `연결`되어 생성되므로 `시간`이 많이 소요
       ▶ [Connection Pool](https://velog.io/@wjdtn747/Connection-Pool-Hikari-Connection-Pool)을 통해 사전에 `DB Connection`을 생성 및 `유휴 상태`로 준비하여 제공하는 방식을 많이 사용. 
 >```java
DriverManager.getConnection(
     "jdbc:mysql://localhost:3306/,
     "wjdtn747",
     "wjd747"
);
     >```
       
       
       
> **`Statement / PreparedStatement`**
   >```java
PreparedStatement pstmt = conn.prepareStatement("SQL문"); 
     >```
。`Connection객체`를 활용하여 `SQL`을 실행하는 `DAO 객체`
     ▶ `Statement`와 `PreparedStatement`의 차이는 `SQL Injection` 방지 용도의 `컴파일 수행 여부` 차이
       <span>
 。 초기 `Statement`가 등장했으나, `SQL Injection`으로 인한 `보안위협`을 방지하고자 `PreparedStatement`가 도출
▶ `PreparedStatement` 사용 시 `SQL문`과 입력되는 `매개변수`를 분리하여 `DBMS`에게 전달함으로서 `SQL 인젝션`을 방지
<br>
  >- **`PreparedStatement`을 사용하는 이유?**
   。기존 `Statement`의 경우 `DBMS` 전달 시, `JAVA`에서 `SQL문`에 `매개변수`를 `포매팅`함으로써 하나의 `SQL구문`으로 완성되어 전달되면서 `SQL Injection`을 `검증`하지 못하는 단점이 존재.
       <span>
   。`SQL문`과 반영될 `매개변수`를 각각 `DBMS`에 분리해서 전달함으로써 `SQL Injection`을 방지
  ▶  `Binding Parameter = Placeholder`( `?` )로서 비워둔 상태로 정의한 `SQL문`을 통해 `PreparedStatement객체` 생성 후 , 이후 `pstmt.setString()`을 통해서 `매개변수`를 정의하면서 `바인딩`을 수행
         <SPAN>
   。실제로 `select * from 테이블 where id = ?`의 `SQL`을 `DBMS`에서 실행 시 `매개변수`를 입력하라고 도출
    
         
         
   >**`PreparedStatement`의 `메서드`**
     。 `WRITE` 시 사용 : `pstmt객체.execute()`, `pstmt객체.executeUpdate()`
    >。 `READ` 시 사용 : `pstmt객체.executeQuery()`
     。`매개변수 삽입` : `pstmt객체.setString()`
         <br>
  >- **`pstmt.setString(인덱스, "매개변수")`**
     。`PreparedStatement 객체 생성자`로 전달한 `SQL문`의 `?`에 `바인딩`할 `매개변수`를 정의
  >```java
	PreparedStatement pstmt = connection.prepareStatement(
				"""
				SELECT *
				FROM `members`
				WHERE email = ? 
				AND password = ?;	
			"""
			);
			pstmt.setString(1,"wjdtn747@naver.com");
			pstmt.setString(2,"123");
  >```
 >- **`pstmt.executeQuery()`** : 
   。`preparedStatement 객체`의 `SQL문 : SELECT`를 통한 `조회 결과`를 `ResultSet객체`로 반환
  >```java
ResultSet foundedResultsSet = pstmt.executeQuery();
  >```
  >- **`pstmt.execute()`**
       。`DDL / DML` 등의 `SQL` 실행 시 사용하는 가장 `범용적인` `SQL문` 실행 `메서드`
       ▶ 결과가 `ResultSet`이면 `true`, 아닌 경우 `false`로 반환
 >```java
 boolean executeResult = pstmt.execute(); // boolean 반환 성공 & 실패 여부
			if (!executeResult) {
				int affectedRowCounter = stmt.getUpdateCount();
				System.out.println("affected : " + affectedRowCounter);
			}
 >```
 >- **`pstmt.executeUpate()`**
       。`INSERT / UPDATE / DELETE` 등의 `DML` 수행 시 사용하는 `SQL문` 실행 `메서드`
       ▶ 영향 받은 `행의 수`를 `int`로서 반환
 >```java
int affectedRowCount = pstmt.executeUpdate();
 >```
         
         
         
 > **`ResultSet`**
     。`PreparedStatement`를 통해 `DB`에서 `조회`한 `결과`를 저장하는 `객체`
   ▶ `DB 서버`와 연결된 상태에서 `조회 데이터`를 한 `Record` 씩 읽어오는 `커서 기반 인터페이스`
       <span>
   。`PreparedStatement객체.executeQuery();` 을 통해 생성
         <SPAN>
    。`ResultSet객체.close()`를 수행 시 해당 `ResultSet객체`에 대한 `Connection`이 종료되었으므로 다시 조회가 불가능.
  >```java
ResultSet rs = pstmt.executeQuery();
while(rs.next()) {
    System.out.println(rs.getString("name"));
}
  >```
   。`ResultSet객체`의 `getter 메서드`로 `필드명 / 인덱스`를 통해 조회된 `데이터`를 확인할 수 있음.
         <br>
>- **`RS객체.next()`**
  。`조회결과`를 포함하는 `ResultSet 객체`에서 `커서`를 통해 다음 `데이터 행` 존재 여부를 검사 후 `Boolean`을 반환
         <SPAN>
    `단건조회` : `if(RS객체.next())`
    `다건조회` : `while(RS객체.next())`
         ▶ `데이터 행 순회` 시 사용
         <br>
>- **`RS객체.get메서드("컬럼명")`**
。`ResultSet 객체`에서 `컬럼명`에 해당하는 `데이터`를 반환하는 `메서드`
           <span>
 。`ResultSet 객체`에서 `데이터`를 조회 시 `Object Type`으로 가져오는 특징이 존재
   ▶ `getInt() / getString() / getLong() / ...` 등의 `Data Type`의 `메서드`를 활용하여  `Type Casting`을 수행
 >```java
 while(resultSet.next()){
				// 컬럼명으로 해당 행의 데이터 조회
				long id = resultSet.getLong("id");
				String name = resultSet.getString("name");
				int price = resultSet.getInt("price");
				int stock = resultSet.getInt("stock");
				System.out.println("%d / %s / %d / %d".formatted(id,name,price,stock));
			}
			resultSet.close();
 >```

         
         
     
> **`JDBC`를 통해 `MySQL`의 `DB Connection 객체` 생성하기**
  >- **`SQL`을 통해 `DBMS 초기화`**
>```sql
# DB 생성
DROP DATABASE IF EXISTS jdbc_shop;
CREATE DATABASE jdbc_shop;
# 유저생성
drop user if exists `kf16`;
CREATE USER `kf16`@`%`
IDENTIFIED BY 'wjd747';
# 권한부여
GRANT
    ALL PRIVILEGES
ON
    *.*
TO
    `kf16`@`%`;
FLUSH PRIVILEGES;
>```
  >- **`MySQL` `의존성` 정의**
     。[MavenRepository](https://mvnrepository.com/)에서 `주소`를 확인 후 `build.gradle`에 `의존성 정의`
    >```java
implementation 'com.mysql:mysql-connector-j:9.6.0'
>```
 >- **`JAVA`에서 `MySQL`과 `DB Connection` 정의**
     。`jdbc:mysql://localhost:3306/jdbc_shop` : `MySQL DB` 내 `DB : jdbc_shop` 정의
     <SPAN>
     。[try ~ with](https://velog.io/@wjdtn747/Java-Error-Exception-Checked-Unchecked-Custom-Exception-%EC%98%88%EC%99%B8-%EC%B2%98%EB%A6%AC)문을 통해 `Connection 객체` 자동 `자원해제`하도록 설정
       ▶ 추가적으로 `Connection.close()`를 정의할 필요가 없음.
>```java
		final String PORT = "3306";
		final String URL =  "jdbc:mysql://localhost:%s/jdbc_shop".formatted(PORT); // MySQL 내부 jdbc_shop DB에 연결
		final String USER = "kf16";
		final String PASSWORD = "wjd747";
		try(
			Connection connection = DriverManager.getConnection(URL, USER, PASSWORD);
			){
			System.out.printf("Drivername %s", connection.getMetaData().getDriverName());
			System.out.println();
			System.out.printf("used url", connection.getMetaData().getURL());
		}catch(Exception e){
			System.out.println("DB Connection Failed");
		}
>```     
>- **`DB Connection 객체`의 생성 용도의 `Util 클래스` 정의**
      。다양한 `DBMS`를 `추상화` 함으로써 `코드 수정` 없이 `DB 교체`가 가능하도록 설계
       <span>
    。`abstract class`를 통해 `객체 생성` 차단.
       ▶ `인터페이스`로 대체 가능
       <span>
。`H2 DB`, `MySQL`에 대해서 `Connection` 생성 시 필요한 `파라미터`( = `URL`, `USER`, `PASSWORD` )를 `Enum`을 통해 `상수`로 관리
         <span>
   。`정적 중첩 클래스`를 통해 입력된 `Enum Type`에 따른 `DBMS`에 해당하는 `Connection 객체`를 반환
           ▶ `Boiler plate Code` 최소화
>```java
public abstract class ConnectionUtil {
	public enum DatabaseType {
		H2("jdbc:h2:mem:test_db", "sa", ""),
		MySql("jdbc:mysql://localhost:3306/jdbc_shop", "kf16", "wjd747");
		private final String URL;
		private final String USER;
		private final String PASSWORD;
		DatabaseType(String URL, String USER, String PASSWORD) {
			this.URL = URL;
			this.USER = USER;
			this.PASSWORD = PASSWORD;
		}
	}
	public static abstract class ConnectionDriver{
		public static Connection getConnection(DatabaseType databaseType) throws SQLException {
			try {
				return DriverManager.getConnection(
					databaseType.URL,
					databaseType.USER,
					databaseType.PASSWORD);
			}catch(Exception e){
				throw new RuntimeException(e);
			}
		}
	}
}
>``` 
>```java
		try (Connection mysqlConnection = ConnectionUtil
			.ConnectionDriver
			.getConnection(
			ConnectionUtil.DatabaseType.MySql
				)
		){
			System.out.printf("Drivername %s", mysqlConnection.getMetaData().getDriverName());
		} catch (Exception e){
			throw new RuntimeException(e);
		}
>```
▶ 다음처럼 `try ~ with 문`을 통해 필요한 `DBMS`의 `Enum`을 전달하여 알맞은 `DB Connection`을 반환받을 수 있음.
           
         