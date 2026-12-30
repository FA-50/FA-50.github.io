---
title: Docker - Dockerfile ( 멀티스테이지빌드 ),  도커 이미지 빌드 및 업로드
date: 2025-10-04 16:02:43 +0900
categories:
- 도커
tags: []
permalink: /posts/docker-dockerfile-fbd634366514/
math: true
render_with_liquid: false
velog_id: 6c0c60cb-e39b-4462-9a7b-e8313e99c5c7
last_modified_at: 2026-12-17 19:21:31 +0900
image:
  path: /assets/images/velog/590fe53ed419b307ae4722f52bc9d47c55fd63fdc36f8a0740f352db15c68048.png
fa50_velog: true
fa50_links: {"Docker-이미지-다운로드-및-실행": "/posts/docker-848416c11d8b/", "GitHub-깃허브-개요-및-연동": "/posts/github-5f821d2fc2f0/"}
---



> **`Dockerfile`** : 
            。`Docker Image`를 `빌드`하기 위한 `Configuration file`
          ▶ `도커 DSL`을 통해 `도커 이미지`를 생성
<SPAN>
。`DockerFile`을 `VCS`로서 여러명이 서로 동시에 `버전관리`를 수행 가능한 장점이 존재.
<SPAN>
。 `Dockerfile`은 `확장자`가 없음.
▶ `Dockerfile_별칭`을 통해 `디렉토리` 내 여러 `Dockerfile`을 정의하여 구별 가능.
<br>
>- **`도커 이미지`는 `OS 별 아키텍처`로 구분하여 `환경`을 조성 후 `빌드`를 수행**
。`Linux 환경`에서 `빌드`된 `도커 이미지`를 통해 `Mac 환경`에서 `컨테이너 빌드`가 불가능
▶ `컨테이너 빌드` 시 반드시 `OS 환경`이 동일한 `도커 이미지`를 통해서 `빌드`를 수행
<BR> 
>- **`Dockerfile 구조` : `선언형 구조`**
![](../images/4ea2212441c590b23ddb0f61337abb095c991fcb9296ae905dafa868e98f2ef3.png)
`파란색` : `명령어`
`검정색` : `인자`
  <span>
。`ARG JAR_FILE=build/libs/*.jar`
 ▶ `JAR_FILE`이라는 이름의 `변수` 생성 및 `build/libs/*.jar`이라는 `값`을 할당
    <span>
。`COPY ${JAR_FILE} app.jar` =  `COPY build/libs/*.jar arr.jar`
▶ `build/libs` 내 존재하는 모든 `JAR파일`을 `도커이미지` 내 `디렉토리`로 복사
  
  

  >**`Dockerfile` 지시문**
  。다음 단계로 `Docker Image`의 `빌드`가 수행
>```dockerfile
FROM openjdk:18.0-slim
LABEL Author-"wjdtn747@naver.com"
WORKDIR ./build/libs
COPY ./*SNAPSHOT.jar app.jar
EXPOSE 5000
ENTRYPOINT ["java","-jar","/app.jar"]
>```
>- **`FROM 베이스이미지명:태그`** : 
。`Base image`로 부터 하나의 `Image Layer`를 생성
▶ 예시는 `도커 허브`에서 `openjdk`라는 `Docker Repository`에서 `18.0-slim 태그`의 `도커이미지`를 `Base Image`로 설정
<span>
 。설정된 `이미지`를 기반으로 다음 `명령어`를 통한 작업을 수행
            <br>
>- **`LABEL:"저자명"`** 
。`저자`를 기재
<BR>
  >- **`USER 특정uid`**
  。해당 `이미지`로 `빌드`한 `도커컨테이너`의 실행 가능한 특정 `uid`를 지정하여 `유저 권한`부여 
 <BR>
>- **`WORKDIR /작업디렉토리경로`**
  。`작업디렉토리`를 명시
  ▶ 설정하지 않는 경우 `루트`에서 수행
<SPAN>
。정의한 `작업디렉토리`가 존재하지 않는 경우, 해당 `디렉토리`를 새롭게 생성
  <BR>
 >- **`RUN [명령어1, ... ]`**
    。`도커이미지 빌드` 시 실행하는 `명령어`를 정의
    ▶ 보통 `COPY`를 통해 `도커이미지` 내로 가져온 `프로젝트`에 필요한 `의존성`을 추가 설치하는 명령어를 실행
  ex ) `RUN npm install express`
    <span>
      。`RUN`은 `컨테이너 빌드` 시점에서 `명령어`가 수행된다면 `CMD` , `ENTRYPOINT`는 `컨테이너 run` 시점에서 `명령어` 수행
      <br>
  >- **`CMD [명령어1, ... ]`**
      。생성된 `도커 컨테이너`를 `실행` 시 실행하는 `명령어`를 정의
      ▶ `RUN`과 기능은 동일하나 실행되는 시점이 다르다.
<SPAN>
。`CMD`의 경우 `ENTRYPOINT`와 달리 `명령어 Overriding`이 가능
                <br>
>-  **`ENTRYPOINT [명령어1, ... ]`** :
      。`컨테이너 빌드` 시 실행할 기본 `명령어`를 설정
    ▶ `도커 이미지`를 통해 `컨테이너`를 생성 및 실행할 `명령어`를 지정.
      <span>
      。 설정된 `명령어`를 기반으로 `컨테이너 빌드`를 수행
▶ `CMD`와 달리 `명령어 Overriding`이 불가능
          <span>
   ex ) `ENTRYPOINT ["java","-jar","/JAR파일명.jar"]`
 。 `컨테이너 Run 시점`에서  `java -jar /JAR파일명.jar` 명령어를 실행하여 해당 `JAR 파일`을 자동실행하도록 설정
 ▶ `"java","-jar","/JAR파일명.jar"`를 `컨테이너`의 `ENTRYPOINT`로 등록 
            <br>
>- **`COPY 기존파일명 새로복사할파일명`**
。`HOST 환경 파일`을 `Image Layer`로 복사하는 `명령어`
▶  `프로젝트 파일`들을 특정이름의 동일한 `파일`로서 `Docker Image` 내부로 `복사`를 수행
    <SPAN>
 。`COPY ./*SNAPSHOT.jar app.jar`
    ▶ `Spring Boot Build` 시 `호스트 환경`의 `현재 디렉토리 상` 존재하는 `~SNAPSHOT.jar`의 `파일명`을 가진 `JAR파일`들을 생성될 `도커이미지 내부 디렉토리`로 복사 
      <span>
 。`COPY . .` : 전체를 복사
              <br>
>- **`VOLUME [ "/경로명" ]`** : 
        。`Host`의 `디렉토리`를 `Docker`에 연결
        ▶ `Commit` 없이 사용하며 주로 `로그 수집` , `데이터 저장` 용도로 활용
        <BR>
>- **`EXPOSE 포트번호`** : 
          。`Application`의 `포트번호`를 기입하여 `컨테이너 외부`에 노출할 `포트번호` 기입
        ▶ **해당 `포트번호`는 `도커 이미지` `빌드` 시 `Dockerfile`에서 `EXPOSE 명령어`에 의해 `도커`에 노출되도록 설정됨**
        <span>
         。`docker images 도커이미지명`으로 검색 시 다음처럼 설정된 `포트번호`가 노출되어 도출
          ![](../images/964027a41b48af8baafbdfc1c6bfd74418405ff7d30a229713f0c3f4190d116b.png)
<br>
  >- **`ENV 환경변수명=환경변수값`**
      。`환경변수`를 사전에 `Dockerfile`에 지정하여 `도커이미지` 빌드 시점에서 활용
          
          
          
          
          
  > **`멀티 스테이지 빌드`( Multi-Stage Build )**
   ![](../images/b782a979271d1eb18a492710d154e43e8eedc1f0e3290d715ce3bae7f4842805.png)
  。`도커이미지`를 만들면서 `빌드`에는 필요하지만 최종적으로 `배포`될 `도커이미지`에는 필요없는 환경을 제거할 수 있도록 단계( `Stage` )를 2개로 분할하여 `이미지`를 생성하는 방법 
    ▶ `빌드 용도 이미지`를 생성 후 이를 기반으로** `빌드 관련 파일시스템`이 삭제된 `배포 용도 이미지`를 생성**
          <span>
    。`JAVA`는 `JIT-Compiler` 기반 언어이므로 `컴파일` 후 `Application`을 `이미지` 내부로 전달하는데  `빌드` 시점의 `이미지`를 그대로 전달 시 불필요한 `파일 시스템`까지 추가로 전달하게 되는 단점이 존재.
    ▶ `빌드` 시점에서 생성되는 `JAR`을 제외한 가벼운 크기의 `도커이미지`를 추가 생성
>```yaml
# 빌드 이미지 생성단계
FROM gradle:9.5.1-jdk25 AS build
WORKDIR /home/app
COPY --chown=gradle:gradle . /home/app
RUN chmod +x ./gradlew && ./gradlew build -x test
# -------------------------
# Build 단계에서 생성된 JAR을 이용
FROM eclipse-temurin:25-jre
VOLUME /tmp
EXPOSE 8080
COPY --from=build /home/app/build/libs/*.jar /app.jar
ENTRYPOINT ["sh", "-c", "java -jar /app.jar"]
>```
 。각각 `gradle:7.6.0-jdk17`를 `Base Image`로 `도커이미지`를 빌드.
            <span>
 。`빌드단계`에서 생성된 `build`의 별칭( `FROM gradle:7.6.0-jdk17 AS build` )을 기반으로 `JAR파일`들을 생성
              <span>
 。 `실행단계`의 `COPY --from=build /home/app/build/libs/*.jar app.jar`를 통해 `빌드단계`에서 생성된 `JAR`들을 포함하는 `build`를 `JRE 환경`으로 복사 및 실행하여 최종 `도커이미지` 생성
                <span>
   。`컨테이너 실행 시점`에서 `sh -c java -jar /app.jar`을 통해 `shell script`에서  `java -jar /app.jar`를 `문자열`로 실행하여 해당 `JAR 파일`을 자동실행
            
        
        
> **`Spring Project`를 `도커이미지`로 빌드**
  <br>
  >- **`Spring Project`를 `Git Repository`에 업로드** [업로드방법](https://velog.io/@wjdtn747/GitHub-%EA%B9%83%ED%97%88%EB%B8%8C-%EA%B0%9C%EC%9A%94-%EB%B0%8F-%EC%97%B0%EB%8F%99)
  。해당 `프로젝트 폴더`에 다음 내용이 정의된 `Dockerfile`을 생성
  >```
FROM gradle:7.6.0-jdk17 AS build
WORKDIR /home/app
COPY --chown=gradle:gradle . /home/app
RUN chmod +x ./gradlew && ./gradlew build -x test
# -------------------------
# Build 단계에서 생성된 JAR을 이용
FROM openjdk:18.0-slim
VOLUME /tmp
EXPOSE 8080
COPY --from=build /home/app/build/libs/*.jar app.jar
ENTRYPOINT ["sh", "-c", "java -jar /app.jar"]
  >```
▶ `Local Machine 환경`에서 `JAR 파일`을 사전에 `빌드`하여 활용하지 않고도 `Docker Image`를 `빌드`할 수 있다.
![](../images/c060b13c647a5d987a37f7086c6ad3709d7e11d994b9c6d548918ffe7b04d99e.png)
>- 
  >> **`JAR`( `.jar` : Java ARchive)** :
。여러 개의 `Java Class 파일`, `메타 데이터`, `Resource 파일` 등을 하나의 파일로 묶은 `Archive 파일`
。필요한 기본적인 `dependency`들을 전부 구성하여 간편하게 사용가능하게하는 `Starter Project` 역할 수행
  >- <br>
<br>
>- **`VM` 내 `디렉토리`에서 해당 `프로젝트`를 `git clone`을 수행**
    [연습용 스프링 프로젝트](https://github.com/FA-50/Build-Practice)
    。`vagrant`를 통해 `우분투`로 진입 및 `docker`에 로그인 후 특정 `디렉토리`에서 `git clone 깃레포지토리주소`를 수행
    <span>
      。`sudo -i`를 통해 `root 권한`으로 변경
![](../images/5089681dbe129503c5a6481bbd782aa4f86b74ca3f86b5c0f73ecca210dd3b45.png)
▶ 해당 `경로`로 `프로젝트`의 `clone`이 생성.
      <br>
   >- **`도커 이미지` 빌드 수행**
      。`Git`에 의해 설치된 `VM` 내 `프로젝트`에서 해당 `Dockerfile`이 존재하는 `디렉토리`로 이동 후 다음 코드를 실행하여 `도커이미지`를 빌드
      <span>
      **`docker build -t 생성할도커이미지명 생성할경로 -f dockerfile명`**
        。 `dockerfile`의 `명령어`를 기반으로 `도커이미지 빌드`를 수행
     ex ) `docker build -t springproject:latest . -f Dockerfile`
![](../images/d3616fc9c6b5e031ca747ecb3ba9e9247a68b88850bae95937c42fd1e205bb49.png)
  ▶ `Dockerfile` 내 정의된 `명령어` 중 `file system`에 영향을 주는 `명령어`만 실행하며 `manifest파일`에 영향을 주는 `명령어` ( `LABEL` , `CMD` 등 )는 무시
![](../images/4f98bb770d20376a71c03722e6e8c2216cf470b1514b48d9bfeb66ebc5a4b47b.png)
▶ `도커 이미지`가 정상적으로 설치됨을 관측가능
        >>- **`-t 생성할도커레포지토리명:태그명`**
        。`빌드`될 `이미지`의 `Docker Repositort` 이름과 `태그명`을 지정
        <br>
    >>- ***`-f dockerfile명`**
        。사용할 `Dockerfile`을 지정
        <br>
    >>- **`.`**
        。현재 `디렉토리`를 `빌드 컨텍스트`로 지정
  >- <br>
        <br>
  >- **빌드된 `도커이미지` 테스트하기**
       <span>
   。`컨테이너`로 생성하여 실행하기.
         <span> 
         。 `Dockerfile`에서 `포트:8080`으로 설정했으므로 `컨테이너포트번호:8080` 지정
![](../images/6691d4cbdd45c38c5912b5c3bb9e2717b94098c9d4773abbc27a610816da189c.png)
  ▶ `docker inspect 도커이미지명` 조회 시 `8080 포트`가 노출됨을 확인가능
           <span>
   `docker run -d -p 80:8080 --name spring springproject:latest`
     ▶ `VM포트번호 : 80` , `SpringBoot포트번호 : 8080`이므로 `-p 80:8080` 설정하여 `컨테이너` `create` 및 `start`
  ![](../images/19a10f331fb709b7bd7f520e7fe99ad008508b2c49a8d8bcf2cc730c13517bc0.png)
![](../images/a74f22396fbbb61ead5ca9421e1a0fe9b187cdd92f8d23c65a2eade599f8533b.png)
             <span>
 。 **이후 `Host`를 통해 `로컬호스트:포트번호` 접속하여 작동되는지 확인**
               <span>
   ▶  **`127.0.0.1:8080/RequestMapping주소`로 웹브라우저로 접속하여 작동되는지 확인**
  ![](../images/b9e861981ba25de43566dbffe729ed699eaef6598e30c3c38b24294582873889.png)
                 <span>
`▶Local Host : 127.0.0.1:8080`
`▶ VM Host : 192.168.33.10:80`
`▶ Container : 172.17.0.2:8080`의 순서로 `포트포워딩`되어 `컨테이너`의 `Spring App`으로 접속. [컨테이너 네트워크 연결방식](https://velog.io/@wjdtn747/Docker-%EC%9D%B4%EB%AF%B8%EC%A7%80-%EB%8B%A4%EC%9A%B4%EB%A1%9C%EB%93%9C-%EB%B0%8F-%EC%8B%A4%ED%96%89)    
    >> **해당 `포트번호`는 `도커 이미지` `빌드` 시 `Dockerfile`에서 `EXPOSE 명령어`에 의해 `도커`에 노출되도록 설정됨**
    >>```
FROM openjdk:18.0-slim
VOLUME /tmp
EXPOSE 8080
COPY --from=build /home/app/build/libs/*.jar app.jar
ENTRYPOINT ["sh", "-c", "java -jar /app.jar"]
    >>```
 ▶ `docker inspect 도커이미지명` 수행 시 `"8080/tcp"`로 노출
>- <br>
               <br>
 >- **`docker history 도커이미지명`**
。`도커 이미지`의 `빌드과정`에 대한 `기록`을 확인가능.
![](../images/528d5611b2bfe45a91c4bdb1a83a3f8be284d3376eb2e909c5edfb1b06d336f8.png)

                   
> **빌드된 `도커이미지`를 `Docker Hub`로 업로드하기**
   。사전에 `도커이미지`를 업로드할 `Docker Hub` 계정의 로그인이 필요.
 [도커 로그인](https://velog.io/@wjdtn747/Docker-%EC%9D%B4%EB%AF%B8%EC%A7%80-%EB%8B%A4%EC%9A%B4%EB%A1%9C%EB%93%9C-%EB%B0%8F-%EC%8B%A4%ED%96%89)
     <br>
   >- **`도커이미지`를 `도커허브`에 업로드하기위해 `도커이미지명` 변경**    
                   <span>
。  **`docker tag 기존도커이미지명 변경할도커이미지명`**
        ▶ 기존 `도커 이미지`의 이름을 변경하여 복사
                     <span>
        。 `library`를 `도커 허브`로 설정하여 `업로드`를 수행하기 위해 `docker.io/계정명/도커레포지토리명:태그명`으로 변경을 수행
      ▶ 다음 양식대로 명명해야 `업로드`가 정상적으로 수행됨.
ex ) `docker tag springproject:latest docker.io/topofthehead/springproject:latest`    
![](../images/2d7ad9e737f1f16ef5ab10b81d197a9a5a8e2fba5e997174e21b41c71d64eda7.png)
▶ 새로운 명칭의 `도커이미지`로 복사됨을 확인 가능    
      <br>
 >- **`도커 허브`로 업로드를 수행**
                       <span>
       **`docker push 도커이미지명`**
                         <span>
。`도커`에 로그인한 `계정`을 통해 `도커 허브`에 해당 `도커 이미지`를 업로드
  ex )  `docker push docker.io/topofthehead/springproject:latest`
     ![](../images/08d4d278134131de029bec6e34b18a118bec4060519c37536fca43b8965fa1ce.png)
▶ `UFS`에 의해 이미 사전에 `업로드`된 `이미지 레이어`가 존재하므로 `업로드`하지 않고 `재활용`.   
  ![](../images/8ed782e6b6c7ea914aee6b028732083f416b528262fc1f153924f8892075d4a9.png)
▶ 이후 `도커허브 계정`에서 해당 `도커이미지`가 업로드됨을 확인가능
          
          
          
    
