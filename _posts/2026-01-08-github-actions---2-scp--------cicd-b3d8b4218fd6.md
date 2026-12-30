---
title: GitHub Actions 실습 2 - SCP를 활용한 배포 및 CI/CD 적용
date: 2026-01-08 13:52:24 +0900
categories:
- CI / CD , Github Actions
tags: []
permalink: /posts/github-actions---2-scp--------cicd-b3d8b4218fd6/
math: true
render_with_liquid: false
velog_id: 52d94185-48fb-4eae-b141-f297d1f967db
last_modified_at: 2026-12-02 10:43:45 +0900
image:
  path: /assets/images/velog/2134cbff3e27c970424015e1e719552120f455081fc78476cd22aef2a5945be4.png
fa50_velog: true
fa50_links: {"GitHub-Actions-실습-기초-Spring-프로젝트-적용": "/posts/github-actions-----spring-f92d0b22f104/", "Github-Actions-라이브러": "/posts/github-actions-55fcacf3e5d0/"}
---

> **해당 방식의 특징**  
。현업에서 `초기 서비스`를 구축 시 `프로젝트`에서 사용하는 간단한 방식
▶ 현업에서는 초기 서비스 구현 시 `대규모 서비스`에 적합한 구조로 `오버 엔지니어링`하지 않으므로 간단하게 구현
  <br>
>- **원리**
  ![](../images/2134cbff3e27c970424015e1e719552120f455081fc78476cd22aef2a5945be4.png)
  。[이전 방식](https://velog.io/@wjdtn747/GitHub-Actions-%EC%8B%A4%EC%8A%B5-%EA%B8%B0%EC%B4%88-Spring-%ED%94%84%EB%A1%9C%EC%A0%9D%ED%8A%B8-%EC%A0%81%EC%9A%A9)에서 `EC2 인스턴스` 내에서 `프로젝트`의 `빌드`와 `테스트`를 수행함과 다르게 `Github Actions` 이내에서 `빌드`와 `테스트` 과정을 모두 수행
  <BR>
>- **장점**
。`빌드 / 테스트 작업`을 `Github Actions`에서 수행하므로 `EC2 인스턴스` `운영` 중인 `서버`의 성능에 영향을 거의 주지 않는다.
  <SPAN>
 。`CI/CD Tool`로 `Github Actions`만 사용
  ▶  `인프라 구조`가 복잡하지 않고 간단하다. 
<BR>
  >- **단점**
  。 `무중단 배포`를 구현하거나 `MSA` 등으로 인해 여러 `EC2 인스턴스`에 `배포`를 해야 하는 상황이라면, 직접 `Github Actions`에 `스크립트`를 작성해서 구현해야하므로 `개발자`의 부담이 크다.
  

  
  
> **`Github Actions` 설정**
>```yml
name: Deploy To EC2
on:
  push:
    branches:
      - main
jobs:
  Deploy1:
    runs-on: ubuntu-latest
>```
  。`ubuntu 환경`에서 `main 브랜치`로 `push`할때마다 해당 `job`의 `step`을 실행
  <br>
>**`GitHub Actions` 내부에서 `프로젝트 빌드`에 필요한 환경을 구축 후 `빌드 / 테스트` 수행하는 `워크플로우 스텝` 작성**
  [깃허브 액션 라이브러리](https://velog.io/@wjdtn747/Github-Actions-%EB%9D%BC%EC%9D%B4%EB%B8%8C%EB%9F%AC)
  <br>
>。`actions/checkout` :  `Github Repository`에 존재하는 `파일`들을 가져오기
>```yml
      - name: 깃허브 레포지토리의 파일들을 불러오기
        uses: actions/checkout@v4
>```
。`actions/setup-java` : `Github Actions`에서 `자바 프로젝트` `빌드 & 테스트` 시 필요한 `JDK` 설정
>```yml
      - name: JDK 설치
        uses: actions/setup-java@v4
        with:
          distribution: temurin
          java-version: 17
>```
▶ `JDK 17` 설정
      <SPAN>
。`secrets변수`에 등록된 `application.yml 코드`를 기반으로 `Github Actions` 내 `application.yml 파일`을 생성
  >```yml
      - name: Github Actions에서 application.yml 파일 생성
        run: echo "${{ secrets.APPLICATION_PROPERTIES }}" > ./src/main/resources/application.yml
>```
  。`Github Actions` 내부에서 `빌드` 및 `테스트` 후 `빌드`된 `JAR파일명` 변경 후 `SCP`를 통해 `EC2 인스턴스`로 `JAR파일`을 전송
     ▶ `github actions`의 `./gradlew`
에도 권한을 부여
  >```yml
      - name: gradle에 권한 부여 후 Github Actions에서 테스트 및 빌드 수행
        run: |
          chmod +x ./gradlew
          ./gradlew clean build
      - name: 빌드된 JAR파일명 변경
        run: mv ./build/libs/*SNAPSHOT.jar ./project.jar
      - name: SCP를 통해 EC2 인스턴스로 빌드된 JAR파일 전송
        uses: appleboy/scp-action@v0.1.7
        with:
          host: ${{ secrets.EC2_HOST }}
          username: ${{ secrets.EC2_USERNAME }}
          key: ${{ secrets.EC2_PRIVATE_KEY }}
          source: project.jar
          target: /home/ec2-user/github-actions-practice/tobe
>```
▶ `with: source: 파일명` :  `Github Actions` 내부에서 `EC2 인스턴스` 내부로 전달할 파일명을 기재
▶ `with: target: /EC2내디렉토리/파일명` :  `source: 파일`을 통해 전달된 `파일`을 저장할 경로를 설정
   <span>
 。 **`워크플로우 파일`에 `appleboy/ssh-action 라이브러리` 를 통해 `SSH 원격접속` 후 `EC2 인스턴스` 내부에서 수행하는 `Step` 작성**
▶ 위에서 `appleboy/scp-action`를 통해 `Github Actions` 내부에서 `빌드`되어 `EC2 인스턴스` 내부로 전달된 `JAR파일`을 실행하여 `서버`를 구동
     >```yml
      - name: GitHub Actions에서 SSH를 통해 EC2 접속
        uses: appleboy/ssh-action@v1
        with:
          host: ${{ secrets.EC2_HOST }}
          username: ${{ secrets.EC2_USERNAME }}
          key: ${{ secrets.EC2_PRIVATE_KEY }}
          script_stop: true
          script: |
            sudo chown -R ec2-user /home/ec2-user/github-actions-practice || true
            rm -rf /home/ec2-user/github-actions-practice/current
     		mkdir /home/ec2-user/github-actions-practice/current/project.jar
            mv /home/ec2-user/github-actions-practice/tobe/project.jar /home/ec2-user/github-actions-practice/current/project.jar
            cd /home/ec2-user/github-actions-practice/current
            sudo fuser -k -n tcp 8080 || true
            nohup java -jar project.jar > ./output.log 2>&1 & 
            rm -rf /home/ec2-user/github-actions-practice/tobe
>```
  。 이전에 `/current`에 존재했던 `JAR파일`을 삭제 후 현재 `/tobe`로 전달된 `JAR파일`을 이동 후 실행
     
     
     
 >```yml
name: Deploy To EC2
on:
  push:
    branches:
      - main
jobs:
  Deploy1:
    runs-on: ubuntu-latest
    steps:
      - name: 깃허브 레포지토리의 파일 불러오기
        uses: actions/checkout@v4
      - name: 불러온 파일 조회
        run: |
          ls
          pwd
      - name: JDK 설치
        uses: actions/setup-java@v4
        with:
          distribution: temurin
          java-version: 17
      - name: Github Actions에서 application.yml 파일 생성
        run: echo "${{ secrets.APPLICATION_PROPERTIES }}" > ./src/main/resources/application.yml
      - name: gradle에 권한 부여 후 Github Actions에서 테스트 및 빌드 수행
        run: |
          chmod +x ./gradlew
          ./gradlew clean build
      - name: 빌드된 JAR파일명 변경
        run: mv ./build/libs/*SNAPSHOT.jar ./project.jar
      - name: SCP를 통해 EC2 인스턴스로 빌드된 JAR파일 전송
        uses: appleboy/scp-action@v0.1.7
        with:
          host: ${{ secrets.EC2_HOST }}
          username: ${{ secrets.EC2_USERNAME }}
          key: ${{ secrets.EC2_PRIVATE_KEY }}
          source: project.jar
          target: /home/ec2-user/github-actions-practice/tobe
      - name: GitHub Actions에서 SSH를 통해 EC2 접속
        uses: appleboy/ssh-action@v1
        with:
          host: ${{ secrets.EC2_HOST }}
          username: ${{ secrets.EC2_USERNAME }}
          key: ${{ secrets.EC2_PRIVATE_KEY }}
          script_stop: true
          script: |
            sudo chown -R ec2-user /home/ec2-user/github-actions-practice || true
            rm -rf /home/ec2-user/github-actions-practice/current
            mkdir /home/ec2-user/github-actions-practice/current
            mv /home/ec2-user/github-actions-practice/tobe/project.jar /home/ec2-user/github-actions-practice/current/project.jar
            cd /home/ec2-user/github-actions-practice/current
            sudo fuser -k -n tcp 8080 || true
            nohup java -jar project.jar > ./output.log 2>&1 & 
            rm -rf /home/ec2-user/github-actions-practice/tobe
 >```
![](../images/f4693971f5d0e54cb49b72a6d461341f332a1871a5561a26ac00699086539184.png)
▶ 이후 `워크플로우`의 전체 `Step`이 정상적으로 수행됨을 확인.