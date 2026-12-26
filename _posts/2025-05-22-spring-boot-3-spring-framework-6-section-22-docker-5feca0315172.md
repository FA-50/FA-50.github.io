---
title: 'Spring Boot 3 & Spring Framework 6 - Section 22 : Docker'
date: 2025-05-22 13:52:29 +0900
categories:
- 도커
tags: []
permalink: /posts/spring-boot-3-spring-framework-6-section-22-docker-5feca0315172/
math: true
render_with_liquid: false
velog_id: a0f9ac2d-d688-4b9a-bcf3-767db354bcb1
last_modified_at: 2026-12-07 11:21:16 +0900
image:
  path: /assets/images/velog/c3073a7221277637eabd495dba0db4a8231e3dab3eb3206c0908ceb60b624c2b.png
---

> **로컬머신에서 구축된 JAR을 이용해 `Docker Image` Build 및 Container로서 실행하기**
>
> > **`Docker Desktop` 실행**  
> > 。`Docker Image`를 저장할 계정으로 로그인
>
> > **`Dockerfile` 생성**  
> > 。`Spring` Project 폴더 내부에 `Dockerfile` 생성 후 양식에 맞춰서 내용을 작성.
> >
> > ```
> > FROM openjdk:18.0-slim
> > COPY build/libs/*.jar app.jar
> > EXPOSE 7070
> > ENTRYPOINT ["java","-jar","/app.jar"]
> > ```

> > **JAR 파일 생성**  
> > 。`Intellij`의 `gradle` 환경에서는 우측 `Gradle` - `Execute Gradle Task` - `gradle bootJar`를 입력하여 JAR파일을 생성.
> >
> > ![](/assets/images/velog/9eabcba992e2577f9726a3f43c2235cc9821be41cca3d95038f79eda91fb95cd.png)
> >
> > ▶ 다음처럼 `JAR` 파일이 생성됨을 확인 가능.
>
> > **`Docker Image` Build 하기**  
> > 。명령프롬프트에서 해당 Spring Project의 `Dockerfile`이 존재하는 디렉토리로 변경 후 다음 구문을 입력.  
> > `docker build -t 임의의Repository이름:임의의태그명 .`
> >
> > ![](/assets/images/velog/bee275393efb63a215baa77108979cd3cb43bc50c3532ad6d6ba278e3f836c98.png)
> >
> > 。 생성된 `JAR`파일을 기반으로 위에서 정의한 명칭( `wjdtn/all4land:v1` )의 `Docker Image`를 생성
> >
> > ![](/assets/images/velog/1aca70e84c618533013bd07cd7dc0baaa54738d8b8b13d0ffb6f176a256cb1b2.png)
> >
> > ▶ `docker image list` 입력 시 해당 `Docker` 계정에 정의된 `Docker Image`의 목록이 등장.
>
> > **`docker-compose.yml`을 정의하여 `Docker`에 `Postgres` Image 생성하기**
> >
> > ```
> > version: "3.8"
> > services:
> >   postgres:
> >     image: postgres:15
> >     container_name: postgres-db
> >     ports:
> >       - "5432:5432"
> >     environment:
> >       POSTGRES_USER: postgres
> >       POSTGRES_PASSWORD: wjd747   
> >       POSTGRES_DB: WebProgramming
> >     volumes:
> >       - postgres-data:/var/lib/postgresql/data
> >     restart: always
> > volumes:
> >   postgres-data:
> > ```
> >
> > 。
>
> > **`Docker Image`를 Container로서 실행**  
> > 。`docker run -d -p 7070:7070 wjdtn/all4land:v1`를 입력하여 실행.
> >
> > ![](/assets/images/velog/1e5515a21832da0953e4c9004a3caaf03de2a0c2e215091ac34d52b3bdc50603.png)
> >
> > ▶ `docker container ls`로 실행중인 container 조회 시 확인 가능.
> >
> > 。해당 방식은 다른사람의 머신에서 실행 시 출력이 달라질 수 있으므로 비추천.  
> > ▶ 차후 방식을 통해 `Docker Image` 생성 시 `JAR`을 `Image`의 일부분으로 함께 생성되도록 설정.

> ** `Docker Image` Build 시 `JAR`을 포함하여 Build 후 Container로서 실행하기**
>
> > **`Docker Desktop` 실행**  
> > 。`Docker Image`를 저장할 계정으로 로그인
>
> > **`Dockerfile` 생성**  
> > 。`Spring` Project 폴더 내부에 `Dockerfile` 생성 후 양식에 맞춰서 내용을 작성.
> >
> > ```
> > # JAR Build 단계
> > FROM gradle:7.6.0-jdk17 AS build
> > WORKDIR /home/app
> > COPY --chown=gradle:gradle . /home/app
> > RUN ./gradlew build -x test
> > # -------------------------
> > # Build 단계에서 생성된 JAR을 이용
> > FROM openjdk:18.0-slim
> > VOLUME /tmp
> > EXPOSE 8080
> > COPY --from=build /home/app/build/libs/*.jar app.jar
> > ENTRYPOINT ["sh", "-c", "java -jar /app.jar"]  
> > ```
> >
> > ▶ `Local Machine` 환경에서 구축된 `JAR` 파일을 활용하지 않고도 `Docker Image`를 Build할 수 있다.
>
> > **`Docker Image` Build 하기**  
> > 。명령프롬프트에서 해당 Spring Project의 `Dockerfile`이 존재하는 디렉토리로 변경 후 다음 구문을 입력.  
> > `docker build -t 임의의Repository이름:임의의태그명 .`  
> > 。 즉석에서 JAR파일을 구축 후 명칭( wjdtn/all4land:v2 )의 Docker Image를 생성
> >
> > ![](/assets/images/velog/c3073a7221277637eabd495dba0db4a8231e3dab3eb3206c0908ceb60b624c2b.png)
