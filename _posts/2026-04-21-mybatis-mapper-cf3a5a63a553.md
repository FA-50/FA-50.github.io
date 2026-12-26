---
title: MyBatis - Mapper 인터페이스 활용 ( @Select )
date: 2026-04-21 08:53:52 +0900
categories:
- MyBatis / JPA
tags: []
permalink: /posts/mybatis-mapper-cf3a5a63a553/
math: true
render_with_liquid: false
velog_id: 459e689f-2706-4925-890a-b451734b7afd
last_modified_at: 2026-11-09 05:50:57 +0900
---

> **기존 방식의 경우 `MyBatis`의 각 `도메인` 마다 `Mapper.xml 파일`을 정의하며, 이에 `전역설정파일`(= `mybatis-config.xml`)의 `<mappers>`에서 `<mapper>`로서 각각 추가적으로 정의했어야 했다.**  
> 。`도메인`을 추가 시 마다 `개발자`가 일일이 `전역설정파일`을 수정해야하는 단점이 존재  
> ▶ `인터페이스` 방식을 통해 해결이 가능

> **`Mapper 인터페이스` 정의**  
> 。`Mapper.xml파일`의 `SQL매핑태그`와 `바인딩`할 `추상메서드`를 정의
>
> 。`Mapper.xml 파일`의 `<mapper namespace="인터페이스명">` 등록 시 `MyBatis`에 의해 해당 `Mapper 인터페이스`를 자동으로 `스캔`하여 가져와서 등록
>
> 。`추상 메서드`의 경우 `<select id="test">`로 `id=추상메서드명` 지정 시 자동으로 바인딩
>
> ```java
> public interface TestMapper {
> 	Integer test();
> }
> ```
>
> > **`@Select("SELECT문")`**  
> > 。`Mapper.xml파일`의 `SQL매핑태그`를 따로 지정할 필요없이, `인터페이스 추상메서드`에 간단하게 선언하여 활용하는 방식  
> > ▶ `어노테이션`에 선언된 `SQL 쿼리`가 바로 실행됨
> >
> > 。단, `동적 쿼리`는 지원되지 않는 단점이 존재
> >
> > ```java
> > public interface TestMapperV3 {
> > 	@Select("select 1") 
> > 	Integer test();
> > }
> > ```

> **`Mapper.xml 파일` 정의**  
> 。`Mapper Interface`의 `추상메서드`와 `바인딩` 되어 실제 실행될 `SQL매핑태그`를 작성
>
> 。`<select>`의 `id="" 속성`은 `인터페이스 추상메서드 명`과 동일하게 설정  
> ▶ 설정 시 `인터페이스 추상메서드`와 `SQL매핑태그`는 서로 바인딩되어 연동되므로, `추상메서드` 호출 시 `SQL매핑태그`에 정의된 `SQL문`이 실행
>
> 。반드시 `Mapper 인터페이스`와 `미러링`되는 `resources 이하 디렉토리`에서 `Mapper 인터페이스`와 동일한 `파일명`으로 등록해야한다.  
> ex ) `java/mapper/TestMapper.Interface`인 경우 `resources/mapper/TestMapper.xml`로 설정
>
> 。`<mapper>`의 `namespace = "" 속성`은 `src/main/java` 기준 `절대경로`로 입력  
> ▶ 등록 시 `MyBatis`가 `Mapper 인터페이스`를 자동으로 `스캔`하여 식별
>
> ```xml
> <?xml version="1.0" encoding="UTF-8" ?>
> <!DOCTYPE mapper
>         PUBLIC "-//mybatis.org//DTD Mapper 3.0//EN"
>         "http://mybatis.org/dtd/mybatis-3-mapper.dtd">
> <mapper namespace="mapper.TestMapper">
>     <select id="test" resultType="int">
>         SELECT 1;
>     </select>
> </mapper>
> ```

> **`XML 전역 설정 파일` 정의**  
> 。`<mapper>` 내 `<package name="디렉토리 경로">`를 통해 `Mapper 인터페이스`가 위치한 `디렉토리 경로`를 설정  
> ▶ `src/main/java` 기준 `Mapper 인터페이스`가 위치한 `디렉토리 경로`를 입력  
> ex ) `mapper = src/main/java/mapper`
>
> ```xml
> <?xml version="1.0" encoding="UTF-8" ?>
> <!DOCTYPE configuration
>         PUBLIC "-//mybatis.org//DTD Config 3.0//EN"
>         "http://mybatis.org/dtd/mybatis-3-config.dtd">
> <configuration>
>     <environments default="exp1">
>         <environment id="exp1">
>             <transactionManager type="JDBC"/>
>             <dataSource type="POOLED">
>                 <property name = "driver" value="com.mysql.cj.jdbc.Driver"/>
>                 <property name = "url" value="jdbc:mysql://localhost:3304/mybatis_shop"/>
>                 <property name = "username" value="root"/>
>                 <property name = "password" value="wjd747"/>
>             </dataSource>
>         </environment>
>     </environments>
> <!--  Mapper Registry 정의  -->
>     <mappers>
> <!--    Package 태그는 반드시 name 속성을 포함 및 src/main/java 기준 Mapper 인터페이스가 위치한 패키지명 입력    -->
>         <package name="mapper"/>
>     </mappers>
> </configuration>
> ```

> **`인터페이스 구현체` 생성 및 `Query` 실행**  
> 。`SqlSession객체.getMapper(인터페이스.class);` : `클래스리터럴`을 통해 `Mapper 인터페이스`의 `클래스 타입`을 정의한 `인터페이스 구현체` 생성  
> ▶ 해당 `메타데이터`를 이용하여 `인터페이스`의 `추상 메서드`를 사용하도록 설정
>
> 。`추상메서드` 호출 시 `바인딩`된 `Mapper.xml 파일`의 `SQL매핑태그`의 `SQL문`이 자동 실행
>
> ```java
> public class SessionFactory {
> 	public static void main(String[] args) throws IOException {
> 		String xmlFileFir = "mybatis-config.xml";
> 		InputStream resourceAsStream = Resources.getResourceAsStream(xmlFileFir);
> 		SqlSessionFactory build = new SqlSessionFactoryBuilder().build(resourceAsStream);
> 		try(
> 			SqlSession sqlSession = build.openSession()
> 		){
> 			TestMapper mapper = sqlSession.getMapper(TestMapper.class);
> 			Integer test = mapper.test();
> 			System.out.println(test);
> 		}catch(Exception e){
> 			System.out.println(e.getMessage());
> 		}
> 	}
> }
> ```