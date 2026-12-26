---
title: 'Github Actions : 컨테이너 기반 CI/CD 구축방법'
date: 2026-01-17 16:34:20 +0900
categories:
- CI / CD , Github Actions
tags: []
permalink: /posts/github-actions-----cicd-3d321bddec2f/
math: true
render_with_liquid: false
velog_id: 73ae8133-bdc0-4592-af2f-ac2d2d80af19
last_modified_at: 2026-07-18 18:26:00 +0900
---

> **해당 방식의 특징**  
> 。`Docker` 기반으로 서비스를 운영할 때, 가장 간단하게 구성할 수 있는 `인프라 구조`  
> ▶ `컨테이너` 기반으로 `인프라`를 구성하면서 복수의 `서버`를 가지지않는 `소규모 프로젝트`에서 사용
>
> > **단점**  
> > 。`무중단 배포`를 구현하거나 여러 `EC2 인스턴스`에 배포를 해야 하는 상황이라면, `개발자`가 직접 `Github Actions`에 각각 `workflow`를 작성해서 구현하는 번거로움 존재  
> > ▶ 복수의 `서버`에 대해서 `CD`를 구현 시 `AWS CodeDeploy` 사용

> **원리**
>
> ![](/assets/images/velog/bf8d4236f7522b82194e47a6e9236acc791ba367a7b805bbeb7a7b988cf5ee79.png)

1. `개발자`가 작성한 `소스코드`를 `원격 레포지토리`에 `Git push` 

2. `Github Actions`에서 `push`를 감지하여 `워크플로우`를 통해 `도커이미지` 생성 및 `ECR`에 전달하여 저장

 3. `워크플로우`를 통해 `Github Actions`에서 `EC2 인스턴스`로 `원격접속` 후 `ECR`로부터 `도커이미지`를 다운 및 `배포`를 수행하도록 명령
  。``Github Actions``로부터 `EC2 인스턴스`로 `SSH 접속` 후 `ECR`로부터 `docker image`를 `pull`한 후 `docker run`

  4. `EC2 인스턴스`에서 [ECR](/posts/aws-ecr-1f154611f306/)로 부터 `도커이미지` 다운로드 후 `배포`를 수행





> **`EC2 인스턴스`에 `Docker`, `Docker Compose` 설치**  
> 。`Amazon Linux`의 `레드햇 계열` `package manager : yum` 기반으로 설치 수행
>
> > **`도커` 설치**
> >
> > ```linux
> > sudo yum update -y   # 패키지 업데이트
> > sudo yum install docker -y   # 도커 설치
> > docker -v      # 도커버전 확인
> > sudo systemctl docker start    # 도커 실행
> > sudo systemctl enable docker   # EC2 인스턴스 부팅 시 자동실행하도록 설정
> > sudo usermod -aG docker ec2-user  # 도커 권한 설정
> > ```
> >
> > 。이후 `EC2 인스턴스` 재접속 후 `Docker` 사용
> >
> > ![](/assets/images/velog/2ff82752163a37fc4061094989006ecaf435ec26e6f39adb95300a9d2616250a.png)
>
> > **`도커 컴포즈` 설치**  
> > 。`GitHub Release`에서 `바이너리`를 다운로드 후 설치
> >
> > ```
> > sudo curl -L "https://github.com/docker/compose/releases/download/1.23.2/docker-compose-$(uname -s)-$(uname -m)" -o /usr/local/bin/docker-compose && \
> > sudo chmod +x /usr/local/bin/docker-compose && \
> > sudo ln -s /usr/local/bin/docker-compose /usr/bin/docker-compose
> > ```
> >
> > ![](/assets/images/velog/41086623b3c61c5ed605c714467c612ff07316e8862f23bdf294f261924ebce7.png)
>
> > **설치여부 확인**
> >
> > ```
> > docker -v
> > docker-compose version
> > systemctl status docker     # 실행확인
> > ```

> **`Github Actions`에 의해 `ECR`에 접근할 수 있도록 `IAM User 발급`**  
> 。`ECR`에 `Docker Image` 전달 시 `Github Actions`에서 `ECR Repository`에 대해 접근할 수 있는 `권한`을 설정해야함.  
> ▶ `Github Actions`에 의해 `S3`, `CodeDeploy`에 접근시에도 다음처럼 설정해야함.
>
> > **`IAM User` 생성**  
> > 。 `AWS Console -> 사용자 -> 사용자 생성`
> >
> > ![](/assets/images/velog/9aeef08aaa90371aa298ff1c40ff403594cdc4e79194f41015d53bc67d092cad.png)
>
> > **`권한 설정` 후 `계정 생성`**  
> > 。`직접 정책 연결`에서 `AmazonEC2ContainerRegistryFullAccess` 권한 추가
> >
> > ![](/assets/images/velog/d77784168036a267ced1f5256f76939bc875da56003d79c6ab625d934a91321e.png)
>
> > **생성한 `IAM User`를 기반으로 `Access Key` 발급**  
> > 。`AWS Console -> 사용자`에서 생성한 `IAM User` 선택 후 `보안 자격 증명 -> 액세스키`에서 `액세스키 만들기`
> >
> > ![](/assets/images/velog/ff040a1b3d69b7eb2a3a00650270f6d194fb0a64d057cf4c44fb5feade097708.png)
> >
> > 。`Github Actions`은 외부 `어플리케이션`이므로 `AWS 외부에서 실행되는 애플리케이션` 지정
> >
> > ![](/assets/images/velog/5e0f34cf307d7b8afc0f93cd1d7a345ec8dbb495456e0010f9c96a0a4129d424.png)
>
> > **발급된 `IAM User`의 `액세스 키`와 `비밀 액세스 키`를 `Github Actions`의 `secrets 변수`로 등록**
> >
> > ![](/assets/images/velog/550282cea5f81af3e588192ccf3b096d862e1864dcb12762fda163d4cb88f9e8.png)

> **`ECR` 설정**

> **`AWS Console -> ECR` 접속 후 `도커이미지`를 저장할 `레포지토리` 추가**  
> 。`Private`로 설정하는 경우 향후 `EC2 인스턴스`에서 해당 `ECR 레포지토리`로 접근 시 ``Amazon ECR Docker Credential Helper``를 통해 인증 후 접근
>
> ![](/assets/images/velog/ef8c783cfaca801bd7ec7162762bf367120003b1c79f2db9f7820cfcc6fc75b6.png)

> **`EC2 인스턴스` 설정**  
> 。`EC2 인스턴스`에서 `ECR Repository`에서 저장된 `도커 이미지`를 `docker pull` 해야하므로 `ECR`에 대한 `권한`이 등록된 `IAM Role`을 `EC2 인스턴스`에 할당
>
> > **`IAM Role` 생성**  
> > 。`IAM -> 역할 -> 역할 생성` 후 `역할`에서 `사용사례 : EC2` 설정 후 `AmazonEC2ContainerRegistryFullAccess 권한` 추가
> >
> > ![](/assets/images/velog/0cb02c6c0acb352041e48a7c7ef5a6c7d4d131a225a91494df2eef4e0506b2a7.png)
>
> > **`EC2 인스턴스`에 해당 `IAM Role` 등록**  
> > 。`사용사례 : EC2` 를 등록한 `IAM Role`만 조회됨.
> >
> > ![](/assets/images/velog/74eef2a40a120571da6b082a0c32d5506dafa8cf761e3fa57e683285c824bedd.png)

> **`CI/CD` 구축**
>
> > **기존 `EC2 인스턴스`에서 `8080 포트`로 실행중인 `서버` 종료**
> >
> > ```
> > lsof -i:8080
> > kill 포트번호
> > rm -rf 프로젝트명  # 기존 프로젝트 삭제
> > ```

> > **`Spring Project`에서 `Dockerfile` 생성**  
> > [Dockerfile](https://velog.io/@wjdtn747/Docker-%EB%8F%84%EC%BB%A4-%EC%9D%B4%EB%AF%B8%EC%A7%80-%EB%B9%8C%EB%93%9C-%EB%B0%8F-%EC%97%85%EB%A1%9C%EB%93%9C)
> >
> > ```
> > FROM eclipse-temurin:17-jdk-alpine
> > COPY ./build/libs/*SNAPSHOT.jar project.jar
> > ENTRYPOINT ["java", "-jar", "project.jar"]
> > ```
> >
> > ![](/assets/images/velog/583ca803f9ded3ff2db9cfdd3939c5ea857ef9664ce02ad5229c9a28af329405.png)
>
> > **`EC2 인스턴스`에서 `Private` 상태의 `ECR`에 접근할 수 있도록 권한 부여**  
> > 。`EC2 인스턴스`에서 `Amazon ECR Docker Credential Helper`를 설치 및 인증 후 `Private` 상태의 `ECR 레포지토리`에 접근
> >
> > 。 `Amazon ECR Docker Credential Helper` 설치 [문서](https://github.com/awslabs/amazon-ecr-credential-helper)
> >
> > ```
> > sudo yum update -y
> > sudo yum install amazon-ecr-credential-helper -y
> > ```
> >
> > 。 `홈 디렉터리` ( `~` )로 이동 후 `.docker/config.json` `파일` 생성 및 `코드` 입력  
> > ▶ [문서](https://github.com/awslabs/amazon-ecr-credential-helper) 내 다음 코드를 입력하도로 지시됨
> >
> > ```
> > cd ~
> > mkdir .docker
> > cd .docker
> > vim config.json
> > ```
> >
> > ```
> > {
> > 	"credsStore": "ecr-login"
> > }
> > ```
> >
> > ![](/assets/images/velog/5399a1ff48a472ef75c8ecd7c7d3a247e55b841b0ba997a40df689d9952c979b.png)
>
> > **`프로젝트` 내 `workflow 파일` 작성**  
> > 。`Github Actions`에서 `AWS ECR`의 `Repository`에 접근이 필요  
> > ▶ 사전에 `secrets변수`에 등록한 해당 `권한`의 `Role`을 지닌 **`IAM User`의 `액세스키`를 통해 `AWS 인증` 후 `ECR`에 로그인**하는 `step` 작성
> >
> > `AWS 인증 라이브러리` : ``aws-actions/configure-aws-credentials@v4``  
> > `ECR 로그인 라이브러리` : `aws-actions/amazon-ecr-login@v2`
> >
> > 。`Github Actions` 내 불러온 `프로젝트`의** `Dockerfile`을 기반으로 `도커 이미지 빌드` 후 `ECR Repository`에 `Docker push`하여 `ECR`에 전달**하는 `step` 작성

              [도커 이미지 빌드](https://velog.io/@wjdtn747/Docker-%EB%8F%84%EC%BB%A4-%EC%9D%B4%EB%AF%B8%EC%A7%80-%EB%B9%8C%EB%93%9C-%EB%B0%8F-%EC%97%85%EB%A1%9C%EB%93%9C)

   。이후 **`EC2 인스턴스`에 `SSH 원격접속` 후 기존 `도커 컨테이너` 실행 중단 및 삭제 후 `docker pull` 및 `docker run`**하도록하는 `step` 작성

```yml
name: Deploy To EC2
on:
  push:
    branches:
      - main
jobs:
  Deploy1:
    runs-on: ubuntu-latest
    steps:
      - name: Github Repository 내 파일 불러오기
        uses: actions/checkout@v4
        #
      - name: Actions 내 JDK 17 설치
        uses: actions/setup-java@v4
        with:
          distribution: temurin
          java-version: 17
          #
      - name: secrets 변수의 코드를 기반으로 application.yml 생성
        run: echo "${{ secrets.APPLICATION_PROPERTIES }}" > ./src/main/resources/application.yml
        #
      - name: gradlew 권한 부여 후 Github Actions 내부에서 프로젝트 테스트 및 빌드
        run: |
          chmod +x ./gradlew
          ./gradlew clean build
        #
      - name: Github Actions에서 AWS ECR에 접근할 수 있도록 AWS credentials 설정
        uses: aws-actions/configure-aws-credentials@v4
        with:
          aws-region: ap-northeast-2
          aws-access-key-id: ${{ secrets.AWS_ACCESS_KEY_ID }}
          aws-secret-access-key: ${{ secrets.AWS_SECRET_KEY_ID }}
        #
      - name: ECR에 로그인
        id: login-ecr
        uses: aws-actions/amazon-ecr-login@v2
        # 빌드한 JAR파일을 기반으로 도커이미지 빌드
        # 불러온 프로젝트 내 Dockerfile을 통해 빌드를 수행
      - name: 도커 이미지 빌드
        run: docker build -t github-actions-practice . -f Dockerfile
        #
      - name: 빌드된 이미지에 태그명 설정
        run: docker tag github-actions-practice ${{ steps.login-ecr.outputs.registry }}/github-actions-practice:latest
        #
      - name: ECR에 빌드된 Docker 이미지 Push
        run: docker push ${{ steps.login-ecr.outputs.registry }}/github-actions-practice:latest
        #?
      - name: SSH로 EC2에 접속 후 ECR로부터 docker pull 및 docker run
        uses: appleboy/ssh-action@v1.0.3
        with:
          host: ${{ secrets.EC2_HOST }}
          username: ${{ secrets.EC2_USERNAME }}
          key: ${{ secrets.EC2_PRIVATE_KEY }}
          script_stop: true
          script: |
            docker stop github-actions-practice || true
            docker rm github-actions-practice || true
            docker pull ${{ steps.login-ecr.outputs.registry }}/github-actions-practice:latest
            docker run -d -p 8080:8080 --name github-actions-practice ${{ steps.login-ecr.outputs.registry }}/github-actions-practice:latest
```

  。**`steps.스텝ID.outputs`** : 
         `스텝id`에 해당하는 `step` ( ex. `ECR에 로그인` )의 `결과 값`
 ▶ `aws-actions/amazon-ecr-login@v2`를 실행하는 `step`의 `outputs.registry`는 해당 `ECR 레포지토리`의 `주소값`을 return.
  ex ) `904583676849.dkr.ecr.ap-northeast-2.amazonaws.com`
![](/assets/images/velog/e36e6c9edb50848c54d49c00ce9230b2bd4f7332b8ff47f80a9b4a4324274a59.png)

> > **`git push` 및 결과 확인**
> >
> > ![](/assets/images/velog/b66debe1c7b19816aa72d081e649e2ad680d920cbd1c0376ce8981a81121991b.png)
> >
> > ![](/assets/images/velog/47732af78d77e559ef73b8f151c916ba39e32336196ab4ff19f83876c2ea3b78.png)
> >
> > ![](/assets/images/velog/7d2f6b3432b72e398cda2a1887dc223182a990b0c75a0b57b589ea44bf57ba70.png)
> >
> > 。정상적으로 구동됨을 확인가능