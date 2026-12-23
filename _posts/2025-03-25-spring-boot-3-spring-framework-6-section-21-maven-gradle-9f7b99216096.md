---
title: 'Spring Boot 3 & Spring Framework 6 - Section 21 : Maven , Gradle'
date: 2025-03-25 11:42:32 +0900
categories:
- Udemy학습-Spring & React
tags: []
permalink: /posts/spring-boot-3-spring-framework-6-section-21-maven-gradle-9f7b99216096/
math: true
render_with_liquid: false
velog_id: fc23cbea-9136-4dc6-ac65-82a401c1978f
last_modified_at: 2026-12-19 18:21:07 +0900
image:
  path: /assets/images/velog/9bff14ba70cfb0fbbeb0f7a8dbaa4f0caa2527c354e857aa666dfbecfdf44b5f.png
---

>**Spring Project 자원관리도구**
- **Build Tool(빌드도구)** : 
。`소스코드`의 `빌드 과정`을 자동으로 처리해주는 `프로그램`
  ▶ 개발자의 Source code를 실행 가능한 Application으로 구축해주는 역할을 수행.
  ▶ 각 개발언어에 맞는 `Project`를 build 및 `Dependency`를 관리. 
  <span>
  。필요한 외부 `라이브러리`를 자동 추가 및 관리.
>>- **Maven** : `XML` Script 기반으로 `pom.xml`을 이용해 자동으로 library 와 dependency를 관리.
。**`Maven clean` , `install`**
view - Tool Windows - Maven - 프로젝트명 - Lifecycle - clean 우클릭 - Run Maven Build
      <br>
>>- **Gradle** : 
。`Maven` 이후 출시한 `Java` , `Kotlin` , `Android`의 `Project Build Tool`로서 `build.gradle`에 script를 작성하여 dependency를 관리.
 ▶ `groovy 언어`를 사용하여 `설정`을 수행하며 유연하게 `빌드 스크립트` ( `build.gradle` )를 작성

> **Build Tool을 사용하는 이유?**
。개발자가 어플리케이션 개발을 위해 새 프로젝트를 생성 시 매번 공통적으로 사용하는 다양한 `Spring MVC`, `Spring Web`, `Hibernate`등의 Dependency를 추가, 삭제등의 관리 및 `Versioning`을 수행하여 쉽게 최신버전의 Dependency를 Project에 적용할 수 있도록 설정.
<span>
。어플리케이션을 Server로 Production을 수행하기위해 Project를 `.JAR`, `.WAR`, `Docker Image`의 파일로 Build하는 역할을 수행.
  ▶ `Tomcat`, `Jetty`는 `Web Server`에서 Application을 Local환경에서 실행.
  <span>
。`Unit Test` 실행

> **Apache Maven Project** :
。`POM`(Project Object Model) 개념을 기반으로 `pom.xml`를 통한 `Java Project`의 Build 자동화 및  Project 관리를 수행하는 `Build Tool`
▶ `Project`의 `Compile` , `Test` , `Production` , `Documentation` 자동화 및 `Dependency` 관리에 강력한 기능을 제공
▶ 전통적인 `Java Project`에서 많이 활용되며, 현재는 `Gradle`을 사용하여 Android 또는 최신 Java Project를 Build.
<br>
>- **`Project Object Model(POM)` : `pom.xml` **
  。`Maven Project`의 핵심구성파일로서, `Project`의 `Dependency` , `Build` , `Plugins` 설정을 정의하여 프로젝트를 구성하고 관리하는 `XML`파일.
▶ Project의 `build`, 실행, `Test`, `Packaging`을 통합관리.
<br>
>- **`pom.xml`의 Dependency 원리**
。 선행적으로 `spring-boot-starter-web`를 예로 들때,  `org.springframework.boot`팀이 `spring-boot-starter-web`의 이름의 Project를 JAR파일로서 생성하여 `Maven Central Repository`에 게시.
  ▶ 해당 Project는 여러 `Version`을 가진다.
>```xml
<dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-web</artifactId>
</dependency>
>```
>-  `pom.xml`에 `groupId`와 `artifactId`, `version`을 정의함으로써 **자동으로 `Maven Central Repository`에서 게시되어 보관하는 특정 `Version`의 `Project`의 JAR파일을 현재 Project의 `Local Repository`에 자동으로 참조 및 다운로드하여 설치하여 `Local Repository`에 저장된 `JAR`파일을 현재 Project에서 활용.**
    <span>
。임의로 `Spring Project`를 생성 및 `.JAR`로 배포하여  `Maven Central Repository`에 게시하는 경우, 다른 Project에서 단순히 `groupId`와 `artifactId`, `version`를 기입하는것만으로 게시된 `Project`를 Dependency로서 추가가능.
>> **`pom.xml`의 주요특징**
>>- **Project의 Metadata를 정의**
。Project의 `Metadata` ( 이름, version , `groupId` 등 )
<br>
>>- **`Dependency` 관리의 자동화**
。Project에서 필요한 `Framework` 또는 `Library`를 `pom.xml`에 정의 시 **`Maven`이 해당 `Library`를 자동으로 다운로드 및 관리를 수행**.
  ▶ `pom.xml`에서 정의된 dependency를 삭제하는 경우, 해당 Project 파일내에 존재하는 `External Libraries`의 저장된 dependency가 자동으로 삭제됨.
  <span>
  。특정 `Dependency`를 설치한 경우 해당 `Dependency`과 의존관계에 존재하는 **`Transitive Dependency`**도 추가로 설치.
    <span>
。 단순히 **`groupId`와 `artifactId`, `version`을 정의**하여 `Maven Central Repository`에서 Project에 Dependency을 참조 및 다운로드하여 설치가 가능.
      <span>
  。`Maven Dependency`는 `Spring Dependency`와 다르다.
        ▶ `Maven Dependency`는 `Project Build`에 관련된 의존성 , `Spring Dependency`는 `Java`의 `Class`에 관련된 의존성을 정의
>>>- **전이적 의존성 ( `Transitive Dependency` )**
      。직접적인 의존관계가 아니더라도 Library 또는 Package가 다른 Library를 통해 간접적으로 의존관계에 포함되는 경우를 의미.
      ▶ `Spring Web`을 `Maven`의 Dependency로서 정의한 경우, `Spring, Spring MVC, Jackson, Tomcat`등이 `Transitive Dependency`로서 자동으로 다운로드되어 설치.
>>- <BR>
      <br>
>>- **`Maven Life Cycle` 관리**
  。`mvn clean` , `mvn compile` , `mvn test` , `mvn package`등의 명령어를 제공하여 `Build Process`를 간소화.
  ▶ `Project`의 실행, Test , Packaging 전 과정을 체계적 관리.
  <br>
>>- **Project의 상속 ( `Inheritance` ) , 다중모듈( `Multi-Module` ), `Plug-in` 확장**
  。다양한 `plug-in`을 추가하여 기능을 확장
  `maven-surefire-plugin` : 테스트 자동화
`maven-compiler-plugin` : Compiler 설정.
>-  <br>
        <br>
>- **`Maven Project` Structure**
![](/assets/images/velog/9bff14ba70cfb0fbbeb0f7a8dbaa4f0caa2527c354e857aa666dfbecfdf44b5f.png)
 。대부분의 `Java Project`는 해당 `Maven Structure`를 따른다.
        ▶ `Project`간 일관성을 유지하여 다른 Project의 구성도 쉽고 익숙하게 확인가능. 
        <br>
        <br>
 >- **`Maven Central Repository`** [Maven Central Repository](https://repo1.maven.org/maven2/)
。`Maven`에서 공식적으로 제공하는 기본 원격저장소
        ▶ `Project`에서 `Dependency`를 정의할 경우, 해당 라이브러리를 `Maven Central Repository`에서 해당하는 `Project`의 `JAR`파일을 찾아서 자동으로 다운로드하는 기본저장소.
<span>
![](/assets/images/velog/56e573f34b9f132065f09f680edaaaa463b5fed73f1a1ec95203d27d381adb1d.png)
。`Maven Central Repository`에서 `spring-boot-starter-jdbc` dependency를 찾을 경우, 다음처럼 `Project`로서 여러 `Version`의 `Project`의 `JAR`파일들이 존재함을 확인 가능.
  ▶ `groupId` : `org.springframework.boot`에서 ``spring-boot-starter-jdbc`` Project를 찾아야한다.
  >> **`Maven Repository` 종류**
        >>- **로컬저장소 : `Local Repository`**
        。`~/m2/repository`에 위치한 개인저장소
  。현재 `Project`에 `Maven`을 통해 Dependency를 추가 시, `Maven Central Repository`에서 자동으로 다운로드한 해당 Dependency의 `JAR파일`을 저장. 
  <span>
        。 `mvn install` 명령어 실행 시 해당 저장소에 `Project`의 Package파일 ( `JAR`, `WAR` 등 )이 저장됨.
        <br>
        >>- **중앙저장소 : `Central Repository`**
        。`Maven`이 기본적으로 사용하는 공식 원격저장소
        。`Dependency`로 사용될 `Project`들을 `JAR`파일로 보관.
        ▶ Project에 dependency 추가 시 해당 저장소로부터 저장된 `Project`의 `JAR`파일을 Dependency로서 자동으로 다운로드 및 설치 
    <span>
      ▶ `Release Version`의 `JAR`은 `Maven Central Repository`에 존재하며, `Milestone Version`, ``Release Candidate Version``의 `JAR`은 `Spring Milestone Repository`에 존재.
        <br>
      >>- **원격저장소 : `Remote Repository`**
        。기업 또는 개인이 운영하는 별도의 원격저장소
        (ex. `Nexus` 등)
        ▶ `mvn deploy` 명령어 실행 시 해당 저장소에 `Project`의 Package파일 ( `JAR`, `WAR` 등 )이 저장됨.
      >-  <br>
        <br>
>- **`Maven` 기본 명령어**
    。`Build Process`를 간소화하여 `Project`의 `실행, Test , Packaging`의 전 과정을 체계적 관리
    ▶ `Life Cycle`을 효율적으로 관리한다.
    <span>
           。`Intellij`에서는 우측 Control Pane에서 `Maven`-`Execute Maven Goal`에 다음 명령어를 입력하여 수행 가능.
  ![](/assets/images/velog/ebb37bcad9f2ed2561a97bc80aef615928ffddf24c44df2373664472285ca99b.png)
  >>- **`mvn archetype:generate -DgroupId=com.example -DartifactId=myproject -DarchetypeArtifactId=maven-archetype-quickstart -DinteractiveMode=false
`**
        。프로젝트 생성
  <span>
。`groupId` : 프로젝트의 그룹 ( 도메인기반 )
    ▶ `Java`의 `Package`와 유사
    <span>
  。`artifactId` : 프로젝트 이름
  ▶ `Java`의 `Class` 이름과 유사
      <span>
  。`archetypeArtifactId` : 초기 Project Template 선택.
  <br>
  >>- **`mvn clean`**
。 `Project`를 `Build`하여 생성된 `target` 폴더와 해당 내부의 Project의 모든 `Build`의 결과를 삭제.
        <span>
    **`mvn clean compile`**
        ▶ `mvn clean` 수행 후 `mvn compile` 실행하여 Project를 Compile
  <br>
  >>- **`mvn compile`**
。`Java Project`를 `Install`할 필요없이, `Java SourceCode`만 Compile시 사용.
          <br>
    >>- **`mvn test-compile`**
          。`Java Source Code`, `Java Test Code` 모두 Compile.
![](/assets/images/velog/b19b76edbec05fa2927d3717256158129856d998baaeebcdf803b16de75bf366.png)
    <br>
  >>- **`mvn test`**
    。Project의 `JUnit` , `Mockito` 등의 Unit Test를 실행
          ▶ `Source Code`와 `Test Code`를 모두 Compile 한 후 `Test`를 수행.
    <br>
 >>- **`mvn package`**
    。프로젝트를 Packaging하여 `.jar` or `.war` 파일로서 생성
  <br>
  >>- **`mvn install`**
   。`Project`를 `JAR파일`로 생성하여 로컬Maven저장소(`~/.m2/repository/`)에 설치
   。**`mvn clean install`**
        ▶ `mvn clean` 수행 후 `mvn install` 실행하여 Project를 로컬Maven저장소로 저장.
>>> **`mvn install` 순서( LifeCycle )**
    >>>- `Java Source Code`( `src/main/java` ) Compile 
          >>>- `Java Test Code`( `src/test/java` ) Compile 
          >>>- `Unit Test` 실행 
          >>>- `JAR`파일 생성
          。`Spring Boot` 사용 시 `spring-boot-maven-plugin`을 활용해 `JAR`파일을 Repackaging.
          >>>- 생성된 `JAR`파일을 `Maven` 로컬저장소로 복사
>>- <br>
          <br >
    >>- **`mvn exec:java -Dexec.mainClass="com.example.Main"`**
        。프로젝트 실행
      <br>
   >>- **`mvn dependency:tree`** : 
        。`Project`의 모든 `Dependency`를 `Tree`구조로 출력하는 명령어.
        ▶ 직접 추가한 Dependency와 그에따른 `Transitive Dependency`도 한눈에 파악이 가능. 
        ![](/assets/images/velog/64935ecd35a315615fc641fbd69d2c340c3edfd3bb89d75ff7dbb11de8697fa1.png)
          <br>
>>- **`mvn help:effective-pom`** : 
          。현재 Project의 `Effective POM`을 출력.
          <br>
 >>- **`mvn --version`** : 
          。현재 사용되는 `Maven`의 버전, `home`폴더 경로, `Java Version` , `OS` 정보를 지시.
          ![](/assets/images/velog/51448924326395abb68e092a2b19d226440ee28a6ecd78c6023abe70220b6f85.png)
          <br>
  >>- **`mvn spring-boot:build-image`** : 
          。`Spring Boot Maven Plugin`을 활용하여 `Container`의 `image`를 build.

          
          
          
> **`Project Object Model(POM)` : `pom.xml` **
  。`Maven Project`의 핵심구성파일로서, `Project`의 `Dependency` , `Build` , `Plugins` 설정을 정의하여 프로젝트를 구성하고 관리하는 `XML`파일.
▶ Project의 `build`, 실행, `Test`, `Packaging`을 통합관리.
          <br>
>- **`Maven Parent POM`** 
    。여러 `Maven Proejct`에서 공통으로 사용하는 의존성을 상속 및 Versioning을 수행할 수 있도록 정의된 부모 Project의 `pom.xml`파일.
    ▶ `AOP`의 `Aspect`와 비슷한 역할을 수행하여 코드중복을 감소시킬 수 있다.
    <span>
 。추가적으로  다양한 `Java Version`과 `Plugin`을 제공.
  >>- **`spring-boot-starter-parent`**:
      。Spring boot Project에서 `Parent POM` 역할을 수행하는 `POM`.
      ▶ 해당 `Parent POM`을 정의하여 사용하는 경우, `Maven Dependency` , `Plugin` 등을 자동으로 관리 할 수 있음.
 >>```xml
<parent>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-parent</artifactId>
        <version>3.4.4</version>
        <relativePath/> <!-- lookup parent from repository -->
</parent>
>>```
      >>- **`spring-boot-dependencies`**
      。`spring-boot-starter-parent`의 상위 `POM`으로서 , 의존성관리기능을 수행.
      ▶ `spring-boot-starter-parent`을 통해 해당 기능을 가져와서 `Project`의 `Dependency`를 관리.
 >- <br>
      <br>
 >- **`Effective POM`** : 
      。`Maven`이 최종적으로 적용하는 `pom.xml` 파일의 내용을 보여주는 개념.
  ▶ `pom.xml`에 정의된 `parent POM` , `plugin` 등을 포함하여 실제 적용되는 `POM`을 확인가능.
      <SPAN>
    。`mvn help:effective-pom` 명령어를 실행하여 현재 Project의 `Effective POM`을 출력.
        ▶ `pom.xml`에 정의되지않은 정보도 포함됨.
        
   >- **`Maven Build Life Cycle`**
        。`Maven`은 일련의 단계 ( `Phases` )로 구성된 `Build Lifecycle`을 정의하여 `Project`를 `Compile`, `Test` , `Packaging` , `Production` 할 수 있도록 한다.
        <span>
        。`Maven` 명령어가 실행될 경우, `Maven Build Life Cycle`이 자동 실행.
          ▶ `mvn clean , mvn compile , mvn test , mvn package`등의 명령어를 제공하여 `Build Process`를 간소화하여 `Project`의 `실행, Test , Packaging` 전 과정을 체계적 관리.
        >> **`Maven`의 주요 Build `Life Cycle`**
        >>- **`Default LifeCycle`** : 
        。**`Maven`의 가장 핵심의 `Lifecycle`** 
        。**Project의 `Compile`-`Test`-`Packaging`-`Production`하는 전체 과정.**
          ▶ 해당 Lifecycle은 총 23개의 `Phase`로 구성되지만 `핵심Phase`는 다음과 같음.
          >>> **`Default Lifecycle`의 `핵심Phase`**
          >>>- **`validate`**
          。`Project`가 문제없이 올바르게 구성되었는지 검증
          <BR>
          >>>- **`compile`**
            。Java 소스코드를 Compile.
          <br>
            >>>- **`Integration Test`**
            。`Unit Test`를 실행.
            ▶ `src/test/java` 활용
          <br>
            >>>- **`package`**
            。`JAR` , `WAR` 파일로 Packaging.
          <br>
            >>>- **`verify`**
            。Packaging된 파일이 유효한지 확인
          <br>
            >>>- **`install`**
            。Project를 `JAR파일`로서 `Local Repository`(`~/.m2/repository`)에 설치
            <br>
            >>>- **`deploy`**
            。Project를 `JAR파일`로서 `Remote Repository`( `Nexus` 등 )에 배포
         >>- <br>
        <br>
        >>- **`clean lifecycle`** : 
        。`Build` 전 기존 생성된 파일 제거.
        <br>
       >>- **`site lifecycle`** : 
        。`Project`의 문서( site ) 생성
            
 >**JAR( `.jar` : Java ARchive)** : 
。여러 개의 Java Class 파일, 메타 데이터, Resource 파일 등을 하나의 파일로 묶은 Archive 파일.
。필요한 기본적인 dependency들을 전부 구성하여 간편하게 사용가능하게하는 **Starter Project** 역할 수행.
> ![](/assets/images/velog/97e2d40077d22f840d3e8ff4c8c1776bbcfa116805ba76ab7c43117fcac84577.png)
      >>- **Spring JAR파일 `Version Schema`**     
            <span>
            **`MajorVersion번호.MinorVersion번호.PatchVersion번호.MODIFIER`**
            。`Modifier`은 Option으로 기입.
            ▶ 보통 `RELEASE` Version의 경우 기입하지 않는다.
            <span>
              。**`SNAPSHOT` Version의 사용은 반드시 지양해야하며, `Production` 환경에서는 `RELEASE` Version만을 사용해야한다.**
            ![](/assets/images/velog/56e573f34b9f132065f09f680edaaaa463b5fed73f1a1ec95203d27d381adb1d.png)
            。**`Major Version Update`** : `Version Upgrade` 시 작업량이 많을 경우.
            ex ) `10.0.0` -> `11.0.0` 
            <span>
            。**`Minor Version Update`** : `Version Upgrade` 시 작업량이 미미하게 적을 경우.
              ex ) `10.1.0` -> `10.2.0` 
              <span>
             。**`Patch Version Update`** : `Version Upgrade` 시 작업량이 거의 없을 경우
              ex ) `10.5.4` -> `10.5.5` 
                <span>
             。**`Modifier`** : 
                  。`Release Version`( `1.0.0.RELEASE` or `1.0.0`) 
                  。`Release Candidate Version`( ``1.0.0-RC1`` )
                  。`Milestone Version`(``1.0.0-M1``)
                  。`Snapshot Version`(``1.0.0-SNAPSHOT``) 등의 여부를 지시.
                  ▶ `Release Version`의 `JAR`은 `Maven Central Repository`에 존재하며, `Milestone Version`, ``Release Candidate Version``의 `JAR`은 `Spring Milestone Repository`에 존재.