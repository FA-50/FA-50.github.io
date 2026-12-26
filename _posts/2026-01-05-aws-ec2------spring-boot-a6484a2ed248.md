---
title: AWS - EC2를 통해 간단하게 Spring Boot 서버 배포하기
date: 2026-01-05 13:35:30 +0900
categories:
- 클라우드 / AWS
tags: []
permalink: /posts/aws-ec2------spring-boot-a6484a2ed248/
math: true
render_with_liquid: false
velog_id: 532976c5-b246-4009-a964-15bc2efcd842
last_modified_at: 2026-12-11 03:17:05 +0900
image:
  path: /assets/images/velog/095c11d5d374cc6e4aca8514ea47a3aad15834683b30d8a948c9d5853755a925.png
---

[EC2 배포](/posts/aws-ec2-d75798c6097d/)

> **`EC2 인스턴스` 내에서 `Spring 프로젝트`를 `빌드` 및 `구동`하는 방식**
>
> > **`Amazon Linux AMI`를 통해 구축한 `EC2`에서 `git`, `JDK` 설치**  
> > 。`yum list java*`를 통해 설치가능한 `JDK`를 확인가능
> >
> > ![](/assets/images/velog/86773da887abe4e1232bd5f24a03dffb0fc8878fb036165020d91f860ba0ebe3.png)
> >
> > ```
> > sudo yum update
> > sudo yum install git
> > sudo yum install java-17-amazon-corretto-devel
> > java -version
> > ```
> >
> > ![](/assets/images/velog/095c11d5d374cc6e4aca8514ea47a3aad15834683b30d8a948c9d5853755a925.png)
>
> > **`GitHub`에서 `Spring Boot 프로젝트` `git clone`**
> >
> > ```
> > git clone https://github.com/JSCODE-EDU/ec2-spring-boot-sample.git
> > cd ec2-spring-boot-sample/src/main/resources
> > ```

> > **`application.yml` 생성**  
> > 。해당 파일은 `.gitignore`에 의해 포함이 되지 않았으므로 직접 `src/main/resources` 경로에서 생성
> >
> > ```
> > vim application.yml
> > ```
> >
> > ```
> > server:
> >   port: 80
> > ```

> > **`서버 실행`**  
> > 。`./gradlew clean build`를 통해 기존 `빌드파일`을 삭제 후 새로운 `JAR`을 `빌드`  
> > ▶ `./gradlew build`는 그냥 `빌드`만 수행하므로 이전 `빌드파일`은 삭제하지 않는다.
> >
> > 。`sudo java -jar ec2-spring-boot-sample-0.0.1-SNAPSHOT.jar`를 통해 `jar파일`을 실행하여 `스프링 서버`를 구동
> >
> > ```
> > cd ~/ec2-spring-boot-sample
> > ./gradlew clean build # 기존 빌드된 파일을 삭제하고 새롭게 JAR로 빌드
> > cd ~/ec2-spring-boot-sample/build/libs
> > sudo java -jar ec2-spring-boot-sample-0.0.1-SNAPSHOT.jar # jar 실행
> > ```
> >
> > ![](/assets/images/velog/e806457c553c10d8998cdffd4a328c0debfa794313a9134abb5674800377bcb3.png)
> >
> > 。이후 `EC2 인스턴스`의 `public IPv4 주소`로 접속 시 해당 `스프링 서버`로 접속됨을 확인 가능
> >
> > ![](/assets/images/velog/cd3fd2031c02765e3bc047c01ee01651c2d05f2ccdf0298140deb804036c068c.png)
