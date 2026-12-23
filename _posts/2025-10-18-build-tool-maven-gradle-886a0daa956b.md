---
title: Build Tool ( Maven, Gradle )
date: 2025-10-18 18:26:22 +0900
categories:
- Spring Boot
tags: []
permalink: /posts/build-tool-maven-gradle-886a0daa956b/
math: true
render_with_liquid: false
velog_id: 3c391d9c-62b9-42c0-b8a7-44279ef6e149
last_modified_at: 2026-12-09 01:16:27 +0900
image:
  path: /assets/images/velog/fdc8a720fe19c52b72b0fa713dbf2de1fbac72b9352a4ba75a507b4a1a368f95.png
---

> **`빌드 도구` ( Build Tool )** :
。`프로젝트`의 `빌드 / 의존성 관리 / 테스트 자동화 도구`
<SPAN>
    。개발자의 `소스코드`를 실행 가능한 `Application`으로 `빌드`하는 역할을 수행.
  ▶ 각 `프로그래밍 언어`에 맞는 `Project`를 `빌드` 및 `Dependency`를 관리
  
> **`Maven`** : 
。`XML Script` 기반으로 `pom.xml`을 이용해 자동으로 `library` 와 `dependency`를 관리.
<span>
。**`Maven clean` , `install`**
view - Tool Windows - Maven - 프로젝트명 - Lifecycle - clean 우클릭 - Run Maven Build

  > **`Gradle`** : 
。`프로젝트 전체`를 관리하는 `Maven` 이후 출시한 `Groovy` 기반 `Java` , `Kotlin` 등의 `빌드 자동화 도구`
  <span>
    。`build.gradle`를 통해 작성하여 `dependency`를 관리.
    <span>
   。`gradle`은 `작업`을 `task / job` ( `큰 단위 / 작은 단위` )로 구분하여 작업을 수행
      <span>
  。`컴파일 / 의존성 다운로드 / JAR파일 생성`의 역할을 수행
    <span>
  。`gradle`에 의해 `빌드`를 수행하는 경우 `src/test` 내 `테스트 파일`을 우선적으로 구동하여 `테스트`후 `src/main` 내 `.java`를 `패키징`하여 `빌드`
▶ `빌드파일`에서 `src/test`는 제외

      
  > **`IDE`를 통해 `Java 어플리케이션`을 구동하는 원리?**
  。`JAVA`의 `컴파일` 시 `gradle`에 의해 `javac`를 호출해서 전체 `.java`를 `.class`로 `컴파일`을 수행 후 실행
    ![](/assets/images/velog/fdc8a720fe19c52b72b0fa713dbf2de1fbac72b9352a4ba75a507b4a1a368f95.png)
    。 `build 디렉토리` 내 `.class 파일`로 `컴파일`되며 향후 `어플리케이션 실행` 시 해당 `파일`을 기반으로 실행됨
  ▶ `gradlew clean build`를 통해 제거가 가능하며, 제거 후 `실행` 시 다시 `컴파일`을 수행
      
    
> **`어플리케이션 실행` 시 `테스트파일`에 대해 `gradle`이 작성한 `테스트결과`를 확인하는 방법**
。`gradle`은 `빌드` 전 `src/test`의 `테스트 파일`의 구동을 선행적으로 수행
      ▶ 수행한 `테스트 결과`를 다음에 작성
      <span>
。`build - reports - tests - test - index.html`에서 `gradle`이 작성한 `테스트 결과`를 확인 가능      
  ![](/assets/images/velog/cd5b234560616423dac456ba210d8077c17c6df855ea54302fac89dfdc3c3b8e.png)
    ![](/assets/images/velog/01f11db120d4c2b5f5debca7f929e82fc95d4c01cb4b1945ace1f976d9e6fd07.png)

      
      
> **`gradlew`** : `gradle`에게 명령을 전달
      <BR>
   >- **`gradlew build war`** : `WAR파일` 빌드
        <BR>
 >- **`gradlew build clean`** : `빌드파일`을 삭제
    。 `gradle`은 `캐싱`을 통해 `빌드파일`을 재활용하여 실행하므로, `빌드파일`에 오류 발생 시 `빌드파일` 삭제 후 다시 생성 
      
    
    
>**`build.gradle`** : 
。`Gradle`을 사용하는 Project의 `Build Script 파일`로서 `dependency` , `Compile` , `Plug-in` , `Test`의 관리 및 설정이 가능.
  ▶ `Project`의 `build`, `test`, `production`을 자동화하는 역할을 수행.
  <SPAN>
 。`Groovy , Kotlin`으로 작성가능.
  ▶ `XML` 기반 `Build Script`에 비해 관리가 용이.
    
    
>![](/assets/images/velog/b2657e369c4a1d6b36998cee3c8f222449d1c832b1f9cb4cf5530a60520fc9f4.png)
> **`build.gradle 파일` 주요 구성요소**
      <br>
   >- **`plugins { id 'plugin이름'  }`** 
    。본 `프로젝트`에 활용한 `Gradle Plugin`을 정의하는 `코드 블록`
    <span>
    > **`Gradle Plugin` 종류**
    。`java` : java project 용
     。`java-library` : java library 용
     。`application` : 실행 가능한 Application
     。`kotlin` : Kotlin Project 용
     。`com.android.application` : Android App Project 용
      。`war` : `WAR 파일` 생성 시 선언 
    <br>
 >- **`group` , `version`** :
    。`Project`의 `그룹명`과 `Version`을 정의.
    ▶  `빌드 도구`에서 Packaging 시 활용하는 `메타데이터`
      <span>
   。`group = "패키지명"` : `도메인`을 거꾸로 기술하여 `그룹명`을 정의
        ▶ `com.회사명.프로젝트명.루트`
    <span>
   。`version = "버전명"` : `프로젝트`의 `버전`을 정의
   ▶ 이후 `JAR 빌드` 시 `JAR 파일명`에 반영됨
    <br>
 >- **`repositories {  }`**
    。`Project`에서 사용할 Dependency 저장소를 지정.
    ▶ 일반적으로 `Maven Central` ( `Maven` 중앙 저장소 : `mavenCentral()` ) , `JitPack` 등을 정의
    <br>
 >- **`dependencies { 스코프 '라이브러리 주소' }`**
    。`Project`에서 사용할 `외부 라이브러리`의 `의존성`을 정의.
 ▶  [MavenRepository](https://mvnrepository.com/)에서 필요한 `라이브러리`를 찾아서 정의
      <span>
   。`Maven Repository` : `Java 모듈 / 라이브러리`를 업로드 및 다운로드하는 저장소
      <span>
  。`의존성 라이브러리`는 `패키지` 내 `External Libraries`에 설치됨
 <span>
   **`Scope 키워드`**
    。`implementation` : `라이브러리`를 `Compile` + `Runtime`시 둘다 사용하도록 선언 
    。`complieOnly`  : `라이브러리`를  `Compile` 시에만 사용하도록 선언
    。`runtimeOnly` : `라이브러리`를 `Runtime` 시에만 사용하도록 선언
    。`testImplementation` : `라이브러리`를 `Test` 시에만 사용하도록 선언
    。`annotationProcessor` : `Annotation Processing` 용 `라이브러리` 사용 시 선언
    <br>
>- **`application { mainClass = '메인클래스' }`**
    。`Application`의 Main Class 지정 시 사용.
    ▶ 해당 설정을 지정 시 `gradle run` 명령어로 Application 실행이 가능.
  
      
> **`gradle 명령어`** 
      >- **`./gradlew test`** : 
。`src/test`에 존재하는 `테스트 코드`를 실행
<span>
**`./gradlew test --no-daemon`**
。`Gradle Daemon`을 사용하지 않고, `테스트`를 수행하도록 설정하여 `테스트 속도` 향상
<br>
>- **`./gradlew build`**
。`빌드`하여 `JAR 파일`을 생성
<span>
**`/gradlew build -x test`**
。`테스트` 없이 `JAR파일 빌드`를 수행
<BR>
>- **`./gradlew clean build`**
。`테스트코드`를 수행 및 통과한 경우 기존 `JAR 파일`을 삭제 후 `빌드`하여 `JAR파일`을 재생성
  
  
  > **`JAR` ( `.jar` : Java ARchive)** : 
。여러 개의 `Java Class 파일`, `메타 데이터`, `Resource 파일` 등을 하나의 `파일`로 `패키징`한 `Archive 파일`
<SPAN>
。`JAR 파일`은 `gradle build bootJar`을 통해 `build/libs` 내에서 설치됨.
        <SPAN>
。필요한 기본적인 `dependency`들을 전부 구성하여 추후 `이미지 빌드`시에도 매우 용이
> ![](/assets/images/velog/97e2d40077d22f840d3e8ff4c8c1776bbcfa116805ba76ab7c43117fcac84577.png)
<br>
      > **`JAR파일`의 명칭**
      ![](/assets/images/velog/f6f617049fbcb06c0eb99a42b04d608bfb18f8b91b94b2ca67519448fd69eb26.png)
。 `build/libs` 내 `JAR 파일` : `gradle`에 의해 실제 `빌드` 된 `JAR파일`
<SPAN>
。`JAR파일명`은 `build.gradle` 내 해당 블록을 통해 정의됨
▶ `{description}-{version}.jar`
ex ) `cicd-demo-0.0.1-SNAPSHOT.jar`
![](/assets/images/velog/c100a101d588654d9c8d8cdbb29adb70b0c7515d92f2829aea727e2c62fdc985.png)
▶ `description`의 경우 `yml파일`을 기반으로 설정됨
![](/assets/images/velog/3d00f2a1fa226c22f02b1d420561a5c55c747f479eb04e5106cbe5be2cd3d486.png)
▶ `project` 생성 시 설정한 `artifact명`이 `yml파일` 내 설정되고, 이를 `build.gradle`의 `description`에서 설정됨