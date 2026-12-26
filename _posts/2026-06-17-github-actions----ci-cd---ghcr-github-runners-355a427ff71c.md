---
title: 'Github Actions를 활용한 CI / CD 구현 ( GHCR / Github Runners ) '
date: 2026-06-17 09:31:25 +0900
categories:
- Spring 배포
tags: []
permalink: /posts/github-actions----ci-cd---ghcr-github-runners-355a427ff71c/
math: true
render_with_liquid: false
velog_id: 9dc21c87-cfad-4e1b-a74b-5b76ecf305d2
last_modified_at: 2026-12-16 10:28:16 +0900
image:
  path: /assets/images/velog/ba82d787e0185cf764eb5b02675225e1c57a5aaebf7a8074f2d9edfcd2e40c74.png
---

> **`Private Registry`를 사용하는 이유?**  
> 。`도커이미지`의 `JAR 파일` 내부에는 `application.yml`이 포함되어 남이 조회할 수 있으므로 위험성이 존재.  
> ▶ `application.yml`에 민감한 정보가 존재하는 경우 해당 `JAR파일`을 가진 `도커이미지`를 `Private Registry`로 저장해야한다.
>
> 。`Docker hub`을 사용하는 경우 `Private Registry` 사용 시 `비용 지불` 발생  
> ▶ `GHCR`을 사용

> **`GHCR` ( Github Container Registry )**  
> 。`도커이미지`를 저장하고 `배포`하는 `Github`의 `컨테이너 레지스트리 서비스`  
> ▶ `Job1 - Step 7`을 통해 `이미지 푸시` 시 해당 `GHCR Registry`로 `push`
>
> > **`GHCR 이미지 push / pull`**
> >
> > **`docker push ghcr.io/깃허브사용자명/my-app:latest`**
> >
> > **`docker pull ghcr.io/깃허브사용자명/my-app:latest`**

> **`테스트 시점`** :  
> 。`feature -> dev`로 `Pull Request`를 수행하는 시점

> **`Pull Request` 수행 시 `테스트`를 수행하므로, `H2 DB`를 구동하는 `테스트 용도`의 `application.yml`을 `src/test/resources`에서 생성**
>
> ```yml
> spring:
>   sql:
>     init:
>       mode: never
>   h2:
>     console:
>       enabled: true
>   datasource:
>     url: jdbc:h2:mem:testdb;MODE=MySQL;NON_KEYWORDS=USER;DATABASE_TO_LOWER=TRUE;DB_CLOSE_DELAY=-1;DB_CLOSE_ON_EXIT=FALSE
>     username: sa
>     password:
>     driver-class-name: org.h2.Driver
> ```
>
> ▶ `테스트 구동` 시 `테스트 환경`은 독립되어있으므로 `application.yml`을 `src/test/resources` 내에서 정의

> **`Pull Request` 시 `CI` 구현** :  
> 。특정 `브랜치`에 `Pull Request` 수행 시 `gradle`에 의해 `테스트`가 수행되도록 `Job`을 정의
>
> 。원래 `CI`의 경우 `테스트 ~ 도커이미지 Push`까지 수행하지만 `dev`에 대해 `Pull Request`를 수행하는 경우 `테스트`를 수행하도록 설정하여 `dev 브랜치`에 대해 무결성을 보장
>
> 。`Github Actions`의 `워커 인스턴스`에서 `CI`를 수행하므로, `gradle`과 `JAVA`를 `워커 인스턴스`에 설치해서 환경을 구성해야한다.
>
> ```yml
> name: test-setting.yml
> on:
>   pull_request:
>     branches:
>       - dev
>       - main
> jobs:
>   code-test: # Job
>     name: 코드 테스트
>     runs-on: ubuntu-latest # Worker Insatance에 OS 설정
>     steps:
>       - name: 브랜치의 소스코드 체크아웃 실행 # Step 1
>         uses: actions/checkout@v6
>       - name: 테스트용 JDK 설치 # Step 2
>         uses: actions/setup-java@v5
>         with:
>           distribution: 'temurin'
>           java-version: '25'
>       - name: gradlew 권한 설정 # Step 3
>         run: chmod +x ./gradlew
>       - name: 테스트 실행 # Step 4
>         run: ./gradlew test --no-daemon
> 		env:
>     	  SPRING_PROFILES_ACTIVE: test
> ```

> **`Step` 순서**

1. **`actions/checkout@v6`** : `Repository`의 `파일` 및 `소스코드`를 `워커 인스턴스`로 `checkout`

2. **`actions/setup-java`** : `JDK` 설치

  3. **`chmod +x ./gradlew`** : `테스트` 시 활용할 `gradlew`에 `실행 권한` 부여

4. **`./gradlew test --no-daemon`** : 
。`gradlew`에 의해 `컴파일`을 수행하면서 `테스트`를 실행
▶ `--no-daemon 옵션`을 통해 `테스트`를 빠르게 수행하도록 `Gradle Daemon`을 사용하지 않도록 설정. 

。`Test` 수행 시 `Test 프로필`로 동작하도록 설정하여 `application-test.yml`을 사용하도록 설정
 ▶ `환경변수`를 통해 `SPRING_PROFILES_ACTIVE: test`로 설정

> > **이후 `dev`로 `Pull Request`를 생성하는 경우 `Github Actions`가 동작하여 `테스트`를 자동으로 수행**  
> > 。`Workflow 파일`을 기반으로 `Github Actions`에 의해 동작
> >
> > ![](/assets/images/velog/ba82d787e0185cf764eb5b02675225e1c57a5aaebf7a8074f2d9edfcd2e40c74.png)
> >
> > ![](/assets/images/velog/0c3829e50d2554b2f8356c06aa29f24695ec534340ba55b1e3846624b43763da.png)
> >
> > ![](/assets/images/velog/69a3ffbe21cb364d1006aa9881265ae2ebbd30dab1268881924eb549b01d7b28.png)
>
> > **`Commit` 후 `Pull Request`를 수행 시 `Github Actions`에 의해 `gradlew`에 의해서 `테스트 수행` 후 실패하는 경우 `merge 차단`**
> >
> > ![](/assets/images/velog/87070be2b1765f5cda6f16d805f271277f1ed62763730f8e24e214a43b7c4860.png)
> >
> > ![](/assets/images/velog/427dedb8036f5e4c81c829a263d69e101e9634cb9c75dab3c7f577352b77509e.png)
> >
> > ▶ 해당 `Pull Request`는 `실패처리`되었으므로, 해당 `PR`에 대해서 `merge 작업`이 차단

> **`배포 시점`** : **`dev -> main`으로 `Merge`를 수행하는 시점**
>
> 。 `dev -> main`으로 `merge`를 수행하는 경우 `3-way-merge`에 의해 `push`가 발생  
> ▶ `Github Actions`에 의해 `push`에 의한 `트리거`가 작동하여 `배포 로직`이 정의된 `job`을 실행

> **`EC2 인스턴스`에서 `GHCR 로그인`**  
> 。사전에 `GHCR Registry`에 `도커이미지`를 `푸시`하는 경우, `인스턴스` 내에서 `GHCR 레지스트리`로 로그인을 수행해야함.
>
> 。`root 계정`인 경우
>
> ```
>  sudo docker login ghcr.io -u FA-50
> ```
>
> ▶ 이후 `깃허브`에서 발급한 `PAT` 입력
>
> > **`PAT`을 발급 시 `repo / write:packages`에 대한 `권한`을 허용**

> **`CI / CD` 구현 :**  
> 。**`main 브랜치`로 `push`하는 시점**에서 `CI / CD`를 수행하도록 `Workflow`의 `Job`을 구성  
> ▶ `Push = Merge`이므로 `Push`하는 시점이 `Merge`하는 시점
>
> ```yml
> name: Build and Release Docker Image
> on:
>   push:
>     branches:
>       - main
> ```
>
> 。`Workflow 파일`에 `RELEASE / DEPLOYMENT`로 2개의 `FLOW`를 수행하도록 구성  
> ▶ `CI` : `RELEASE`를 수행 /  `CD` : `DEPLOYMENT`를 수행
>
> > **`RELEASE`**  
> > 。`산출물`을 공개하는 작업  
> > ▶ `Dockerfile`을 통해 `이미지 빌드` 후 `Docker Registry`( = `GHCR` )에 `Push`하는 단계까지가 `RELEASE`
>
> > **`DEPLOYMENT`** :  
> > 。기능구현이 완료된 `서버 어플리케이션`을 다른 사용자들이 `인터넷`을 통해 사용할 수 있도록 만드는 행위

> **`CI` 구현 : `RELEASE`**  
> 。**`도커 이미지 빌드` 및 `GHCR`에 `도커 이미지`를 `Push`**하는 순서를 `RELEASE 단계`로서 `Job`으로 정의
>
> 。이미 `Pull Request`에서 `CI`를 수행하므로 `테스트`를 통해 `무결성`이 확보된 시점에서, `Push`를 수행하여 `gradlew`에 의해 `빌드`를 수행하는 경우 `중복`으로 `테스트`를 수행하는 `단점`이 존재.  
> ▶ `gradlew`에 의해 `빌드`를 수행 시 `-x test 옵션`을 적용하여 `테스트 기능`을 차단하도록 설정.
>
> 。해당 `워크플로우`를 실행한 `사용자`가 해당 `Github Repository`에서 적합한 `권한`이 없는 경우, `Step 5 단계`에서 `푸시`를 실패하여 실행하지 못한다.

> **`RELEASE 계획`**  
> 。`RELEASE`를 수행하는 `Job` 내부에 `build` / `push`를 `Step`으로서 각각 수행하도록 구성  
> ▶ `build -> push`
>
> 1. **`Job 1` : `도커이미지 빌드` 및 `푸시`**  
> 。`env: REGISTRY: ghcr.io` : `yml파일` 내 여러 부분에서 사용되는 부분이므로, `환경변수`로 사용.
>
> ```yml
> env:
>   REGISTRY: ghcr.io
> jobs:
>   build-push-image: # Job 1
>     name: 도커이미지 빌드 및 푸시
> 	# OS 설정
>     runs-on: ubuntu-latest
>     permissions:
>       contents: read
>       packages: write
>       attestations: write
>       id-token: write
>     steps:
>       # Step 1
>       - name: Repository로부터 Worker Instance로 파일을 checkout
>         uses: actions/checkout@v6
>       # Step 2
>       - name: gradlew 권한 설정
>         run: chmod +x ./gradlew
>       # Step 3
>       - name: JDK 설정
>         uses: actions/setup-java@v5
>         with:
>           distribution: 'temurin'
>           java-version: '25'
>       # Step 4
>       - name: Gradle을 통한 JAR파일 빌드
>         run: ./gradlew build -x test
>       # Step 5
>       - name: 레지스트리 ( GHCR ) 로그인
>         uses: docker/login-action@v4
>         with:
>           registry: ${{ env.REGISTRY }}
>           username: ${{ github.actor }}
>           password: ${{ secrets.GITHUB_TOKEN }}
>       # Step 6
>       - name: 메타데이터 추출
>         uses: docker/metadata-action@v6
>         id: meta
>         with:
>           images: ${{env.REGISTRY}}/${{github.repository}}
>           tags: |
>             type=sha
>             type=raw,value=latest
>       # Step 7
>       - name: 빌드 및 이미지 푸시 수행 ( Step 6의 태깅을 기반으로 도커이미지에 태깅 적용 )
>         uses: docker/build-push-action@v7
>         with:
>           context: .
>           push: true
>           # Step 6의 with에 정의한 산출물 : tags로서 설정 
>           tags: ${{ steps.meta.outputs.tags }}
> ```

> **`runs-on`** :  
> 。해당 `깃허브 워크플로우`를 실행하는 `Github Worker Instance`를 `ubuntu 환경`으로서 실행하도록 설정
>
> **`Permissions`** :  
> 。`로그인`한 `계정`의 `PAT Token`에 `권한`이 없을 수 있으므로, `쓰기 권한`을 설정.
>
> > **`Job1 - Step 1.` : `Github Repository`로부터 `Worker 인스턴스`에 `파일`을 `Checkout`**하도록 설정  
> > [actions/checkout](/posts/github-actions-55fcacf3e5d0/)
>
> > **`Job1 - Step 2.` : `Gradlew`의 `쓰기 권한` 설정**  
> > 。`테스트` 시 활용할 `gradlew`에 `실행 권한` 부여
>
> > **`Job1 - Step 3.` : `JDK` 설정**  
> > 。설정된 `Gradlew`과 `JDK`는 `빌드 시점`에서 활용
>
> > **`Job1 - Step 4.` : `JAR파일 빌드` 수행**  
> > 。`Gradlew`를 기반으로 `JAR파일`을 `빌드`
> >
> > 。 `Pull Request 시점`에서 이미 `Test`가 수행되었으므로, 중복으로 `Test 검증`을 수행하는 것을 막고자 `-x test 옵션` 설정
>
> > **`Job1 - Step 5.` : `도커 레지스트리`( = `GHCR` ) 로그인**  
> > 。`도커 레지스트리`에 `도커 이미지`를 `Push`하기 위해 `로그인`을 수행  
> > ▶ `docker/login-action@v4`의 `후크`를 사용

> **`docker/login-action`**  
> 。`Github Actions` 내에서 `Docker Registry`( `Docker Hub`, `GHCR`, `ECR` 등 )에 `로그인`을 수행하도록 하는 `Hook`
>
> 。`with:` 의 `registry`에서 참조할 `레지스트리`를 설정
>
> 。만약, 해당 `워크플로우`를 실행한 `사용자`가 해당 `Github Repository`에서 적합한 `권한`이 없는 경우, `해당 단계`에서 `푸시`를 실패하여 실행하지 못한다.
>
> ```yml
> - name: 레지스트리 ( GHCR ) 로그인
>   uses: docker/login-action@v4
>   with:
>   registry: ${{ env.REGISTRY }}
>   username: ${{ github.actor }}
>   password: ${{ secrets.GITHUB_TOKEN }}
> ```
>
> ▶ `env.REGISTRY`는 상단의 `env: REGISTRY`로 등록한 `ghcr.io`이 제공되어 설정  
> -
>
> > **`${{ github.actor }}`**  
> > 。`Workflow`를 실행시킨 `Github 사용자` 이름
> >
> > ex ) `Github Repository`에서 `Push`를 수행하여 `Workflow` 발생 시 `실행자명` : `wjdtn747`인 경우, `${{ github.actor }} = wjdtn747`로 제공.
>
> > **`${{ secrets.GITHUB_TOKEN }}`**  
> > 。`Github Actions` 실행 시 자동으로 발급되는 `임시 토큰`  
> > ▶ `Workflow` 종료 시 자동으로 `만료`
> >
> > 。사용자가 직접 자신의 `토큰`을 `Github Secrets`에 직접 등록하지 않아도, `워크플로우` 실행 시 ``${{ secrets.GITHUB_TOKEN }}``에 자동으로 `임시 토큰`을 입력.
>
> > **`Job1 - Step 6.`**  
> > 。생성될 `도커이미지`의 `태깅`을 위한 `메타데이터`를 추출하는 `Step`  
> > ▶ [metadata-action](https://github.com/docker/metadata-action) : `깃허브 Repository 정보`를 기반으로 `도커이미지`의 `이름  / 태깅 / 라벨링`을 수행하는 `후크`
> >
> > 。`자동 태깅` 적용 시 다음 [링크](/posts/github-actions-2f7cde7451f3/)에서 정의
> >
> > 。`id 속성`을 정의하여 다른 `Step`에서 `식별`되어 `태깅 데이터`를 가져가도록 설정  
> > ▶ `${{ steps.meta.outputs.tags }}`
> >
> > ```yml
> >   - name: 메타데이터 추출
> >     uses: docker/metadata-action@v6
> >     # 식별용 식별자
> >     id: meta
> >     with:
> >       images: ${{env.REGISTRY}}/${{github.repository}}
> >       tags: |
> >         type=sha
> >         type=raw,value=latest
> > ```

> > **`with: images`** : `${{ env.REGISTRY }}/${{ github.repository }}` :  
> > ▶ `tags`에 `ghcr.io/FA-50/ci-cd-test-2`로 제공
>
> > **`with: tags`**  
> > 。2개의 `type`에 해당하는 `태깅`을 가진 `도커이미지`가 각각 생성됨  
> > ex ) `Repository : FA-50/ci-cd-test-2`, `Commit : cc5e9b95a1234`인 경우,  
> > ▶ `ghcr.io/FA-50/ci-cd-test-2:latest` ,  
> > `ghcr.io/fa-50/ci-cd-test-2:sha-cc5e9b9`의 2개의 `도커 이미지`가 생성.
>
> > **`docker/metadata-action`의 `tags`**  
> > 。`Docker 이미지`에 어떤 `태그`를 `태깅`할 지 정의하는 설정
> >
> > > **`type=sha`**  
> > > 。현재 `Commit`의 `SHA`를 이용해서 `태그`를 생성  
> > > ▶ 배포된 `도커이미지`가 어떤 `Commit`인지 `태그명`으로 추적가능.
> > >
> > > ex ) `Commit Hash` : `cc5e9b95d123456789`인 경우,
  `sha-cc5e9b9`가 생성
▶  `image 속성`과 조합되어 `ghcr.io/fa-50/shooong-backend:sha-cc5e9b9`가 생성.

> > > **`type=raw,value=문자열`**  
> > > 。`문자열`을 그대로 `태깅`으로서 사용하도록 설정하는 속성
> > >
> > > 。`value`에 [`자동태깅`을 정의한 `Job`](/posts/github-actions-2f7cde7451f3/)의 `Output`을 정의하여 활용  
> > > ex ) `type=raw,value=${{needs.tagging.outputs.tag_name}}`
> > >
> > > ex ) ``type=raw,value=latest``인 경우, `image 속성`과 조합되어 `ghcr.io/fa-50/ci-cd-test-2:latest`가 생성

> > > **`${{ github.repository }}`**  
> > > 。현재 `워크플로우`를 실행 중인 `계정명/Repository명`으로 제공  
> > > ex )  
> > > 현재 `Github Repository 명` : `https://github.com/FA-50/ci-cd-test-2`인 경우,  
> > > ▶ `${{ github.repository }} = FA-50/ci-cd-test-2`가 반영됨.
>
> > **`Job1 - Step 7.`**  
> > 。`레포지토리`에서 `Github Workflow`로 `checkout`한 `Dockerfile`을 실행해서 `이미지 빌드`를 수행 및 `Docker Registry`( = `ghcr`)로 `이미지 푸시`를 수행  
> > ▶ `Step 6`의 `Output`을 기반으로 `이미지 태깅`을 적용
> >
> > ```yml
> > - name: 빌드 및 이미지 푸시 수행
> >   uses: docker/build-push-action@v7
> >   with:
> >   	file: ./Dockerfile
> >     context: .
> >     push: true
> >     # Step 6의 with에 정의한 산출물 : tags로서 설정 
> >     tags: ${{ steps.meta.outputs.tags }}
> > ```

> > **`context` : `빌드 경로`**  
> > ▶ `context: .` -> `docker build .`로서 현재 `Worker Instance 디렉토리`에서 `빌드` 및 `푸시`를 수행
>
> > **`file`** :  
> > 。`이미지 빌드`에 활용할 `Worker Instance` 내 `Dcokerfile 위치`를 지정  
> > ▶ `file: .`인 경우, `docker build -f ./Dockerfile`
>
> > **`push`**  
> > 。`이미지 Registry`에 `도커이미지 업로드` 여부를 지정
>
> > **`tags`**  
> > 。`빌드`할 `도커이미지`에 `태깅`을 적용  
> > ▶ `tags: ${{ steps.meta.outputs.tags }}`을 지정 시 해당 `스텝`에서 도출된 `산출물`을 기반으로 `태깅`을 적용

> **`Github Runners` : `self hosted`**  
> 。`Github Actions`에서 `Workflow`의 `Job`을 실제로 실행하는 `Github Worker Instance`
>
> 。`Public`이 아닌, `Private Repository`를 기반으로 동작할 수 있음.  
> ▶ 기본적으로 `Private Repository`를 기반으로 동작하므로, 보안적으로 안전.
>
> 。`CI/CD`를 구성하는 경우 해당 `Worker 인스턴스`에 `runs-on`을 통해 `OS`를 구성하고, `uses:`를 통해 `모듈`을 구성
>
> 。`EC2 인스턴스`에 `Github Runners`를 설치하여 `Github Worker 인스턴스`와 `EC2 인스턴스`를 `연동`  
> ▶ 이후 `workflow 파일`대로 실행
>
> > **`Github Runners`가 아닌, 기존 방식의 문제점**  
> > 。기존 방식 : `AWS Key`를 통해 `워커 스레드` ( = `인스턴스` )가 `EC2 인스턴스` 접속 시 `AWS IAM`의 `계정`의 `Key Pair`를 필요로함.  
> > ▶ `AWS 계정` 생성 및 `Key`를 관리해야하는 단점이 존재하므로, `Github Runners`를 통한 `연동 방식`이 유용.

> **`CD 구현` : `Deployment`**  
> 。`EC2 인스턴스`에 `Github Runners`를 설치하여 `Github 인스턴스`와 `EC2 인스턴스`를 `연동`하여 `명령어`를 전달하도록 설정.  
> ▶ `Push`가 발생할 때 마다 `CI`가 수행된 이후 정의된 `명령어`를 전달하여 `EC2 인스턴스` 내 `CD 로직`이 정의된 `셸스크립트`를 실행하도록 설정
>
> > **`Spring 프로젝트`에서 `application-prod.yml` 설정**  
> > 。`EC2 인스턴스` 내 실행 시 `운영환경`이므로, `.env.production`를 `import` 하도록 설정  
> > ▶ `도커이미지 빌드` 시 `프로필 : production`으로 실행하도록 설정
> >
> > ```yml
> > spring:
> >   datasource:
> >     url: ${DB_URL}
> >     username: ${DB_USERNAME}
> >     password: ${DB_PASSWORD}
> >     driver-class-name: com.mysql.cj.jdbc.Driver
> >   config:
> >     import: optional:file:.env.production[.properties]
> >   application:
> >     name: shooong-backend
> >   jpa:
> >     hibernate:
> >       ddl-auto: create-drop
> > custom:
> >   BASE_URL: ${BASE_URL}
> >   appkey: ${BASE_64_KEY}
> >   validations:
> >     access: ${ACCESSTOKENTIME}
> >     refresh: ${REFRESHTOKENTIME}
> > ```

> > **`Spring 프로젝트`에 `운영환경`을 구동하는 `Dockerfile` 생성**  
> > 。`멀티스테이지빌드`를 통해 `JAR파일 빌드`를 수행
> >
> > ```java
> > # 빌드 이미지 생성단계
> > FROM gradle:9.5.1-jdk25 AS build
> > WORKDIR /home/app
> > COPY --chown=gradle:gradle . /home/app
> > RUN chmod +x ./gradlew && ./gradlew build -x test
> > # -------------------------
> > # Build 단계에서 생성된 JAR을 이용
> > FROM eclipse-temurin:25-jre
> > VOLUME /tmp
> > EXPOSE 8080
> > COPY --from=build /home/app/build/libs/*.jar /app.jar
> > ENTRYPOINT ["sh", "-c", "java -Dspring.profiles.default=prod -jar /app.jar"]
> > ```
> >
> > 。 `1차 스테이지`를 통해 `build/libs` 내부 `빌드`된 모든 `JAR 파일`들을 `2차 스테이지`에서 생성될 `도커이미지` 내 `app.jar`로서 복사 및 `도커 컨테이너` 실행 시점에서 `java -jar /app.jar`이 실행되어 `어플리케이션` 실행.
> >
> > 。`도커 컨테이너` 실행 시 `-Dspring.profiles.default=prod`를 설정하여 `프로필 : 운영환경`으로 실행하도록 수행
>
> > **`EC2 인스턴스` 내 `도커` 설치**  
> > [우분투 환경에서 도커 설치](/posts/ubuntu---docker-d346cfecc791/)
>
> > **`Workflow 파일`에서 `Github Runners`를 통해 `EC2 인스턴스`에 `명령`을 전달하는 `Job`을 정의**  
> > 。`EC2 인스턴스` 내 `docker-compose.yml`을 종료 후 `이미지` 업데이트 및 다시 사용하도록 설정
> >
> > ```yml
> > deploy:
> >   runs-on: self-hosted
> >   needs: build-push-image
> >   steps:
> >     - name: 배포
> >       run: |
> >         cd /home/ubuntu
> >         sudo docker compose down
> >         sudo docker compose pull
> >         sudo docker compose up -d
> > ```

> **`runs-on: self-hosted`** : `Github`에서 제공하는 `Worker Instance`가 아닌, `사용자`의 `Github Runners Host 환경`에서 `Job`을 실행하도록 설정.  
> ▶ `EC2 인스턴스` 내 `Github Runners`에서 해당 `명령`을 실행하여 `셸스크립트`를 실행하도록 설정
>
> > **`docker-compose.yml` 정의**  
> > 。`cd /home/ubuntu`를 통해 `경로` 이동 후 `vim docker-compose.yml`을 통해 `YML파일` 생성
> >
> > 。`운영 환경`이므로, `.env.production 파일`을 `환경변수`로서 참고하도록 설정
> >
> > 。[Nginx Proxy Manager](/posts/route-53-11718daf6667/) 관련
> >
> > ```yml
> > name: demo
> > services:
> >   lb:
> >     image: jc21/nginx-proxy-manager:latest
> >     container_name: nginx
> >     ports:
> >       - "80:80"
> >       - "443:443"
> >       - "81:81"
> >     volumes:
> >       - lb_data:/data
> >       - lb_data:/etc/letsencrypt
> >     networks:
> >       - blognetwork
> >   backend:
> >     image: ghcr.io/fa-50/blog-practice:latest
> >     container_name: blog-backend
> >     depends_on:
> >       - db
> >     env_file:
> >       - .env.production
> >     networks:
> >       - blognetwork
> >   db:
> >     image: mysql:latest
> >     container_name: blog-mysql
> >     volumes:
> >       - mysql_data:/var/lib/mysql
> >     env_file:
> >       - .env.production
> >     networks:
> >       - blognetwork
> > volumes:
> >   mysql_data:
> >   lb_data:
> > networks:
> >   blognetwork:
> >     driver: bridge
> > ```
> >
> > 。이떄, `테스트`를 수행하는 경우, `docker compose down -v`를 통해 `테스트`를 수행해야 `Volume`으로 인한 에러 발생을 막을 수 있다.
>
> > **`.env 파일` 정의**  
> > 。`docker-compose.yml`이 있는 `디렉토리`에 `.env.production 파일` 생성
> >
> > ```yml
> > # 어플리케이션 DB설정
> > DB_URL=jdbc:mysql://db:3306/abcd
> > DB_USERNAME=root
> > DB_PASSWORD=wjd747
> > TEST_DB_URL=jdbc:h2:mem:testdb;MODE=MySQL;NON_KEYWORDS=USER;DATABASE_TO_LOWER=TRUE;DB_CLOSE_DELAY=-1;DB_CLOSE_ON_EXIT=FALSE
> > #
> > # 구글 OAuth
> > GOOGLE_CLIENT_ID=키명
> > GOOGLE_CLIENT_SECRET.KEY=키명
> > #
> > # 네이버 OAuth
> > NAVER_CLIENT_ID=키명
> > NAVER_CLIENT_SECRET_KEY=키명
> > #
> > # JWT Secret Key
> > BASE_URL=http://localhost:3000
> > BASE_64_UUID_KEY=키명
> > ACCESS_TOKEN_TIME=900000
> > REFRESH_TOKEN_TIME=604800000
> > #
> > # s3
> > S3_BUCKET_NAME=teaback-assetbox
> > S3_ACCESS_KEY=키명
> > S3_SECRET_KEY=키명
> > S3_REGION=ap-northeast-2
> > #
> > # Redis
> > REDIS_HOST=redis
> > REDIS_PORT=6379
> > #
> > # MySQL
> > MYSQL_DATABASE=abcd
> > MYSQL_ROOT_PASSWORD=wjd747
> > ```
> >
> > ▶ `Spring 프로젝트` 내 `application.yml`과 `MySQL 컨테이너`에서 필요한 `환경변수`를 정의
> >
> > 。`서비스 URL` 기입 시 `루프백 IP` 대신 `컨테이너명`으로 등록
>
> > **`Github Repository`에서 `Github Runners` 생성**  
> > 。`Git Repository -> Settings -> Actions -> Runners`에서 `new self-hosted runner` 선택
> >
> > ![](/assets/images/velog/0ae8ba3f569892a392be622e77827c07294a41522ddc7ede52e85cd68f105aa5.png)
> >
> > 。`EC2 인스턴스` 상에서 동작하므로, `Linux OS`로 `이미지`를 설정.
> >
> > ![](/assets/images/velog/df2f5c2c3ae41512e475f1ec487ae3ba25f50e5ccb724bc126b26d6b4d07d312.png)
> >
> > 。`EC2 인스턴스` 내에서 해당 `Github Runners` `코드`를 실행하여 `Github Runners`가 동작하도록 설정
> >
> > ![](/assets/images/velog/388a1ae782d78fc34955404ac9bb4f0f578667f596fb458e7750c14551572357.png)
> >
> > ![](/assets/images/velog/defe7cd6333bad2e9e96a6806ca9cb325f29041247c8e3e7e543af21279640b4.png)
> >
> > ![](/assets/images/velog/f6d9bc713c9a27d90a09e4509f110078503cd9310918b30ed9eccb5ef2ea5bea.png)
> >
> > ▶ `코드 입력` 시 다음처럼 `Github Runners`가 `EC2 인스턴스` 내에서 동작하여 `Github Workflow`에서부터의 `동작`을 `Listening`하도록 설정됨.
> >
> > ![](/assets/images/velog/e5d18f1b5cc67c05a5ce90eff1521fa0aa33c48d8195216775655676cdf3d9d1.png)
> >
> > ▶ 이때, `Github Runners`가 생성됨을 확인 가능
> >
> > 。`해당 계정`에서 `홈디렉터리`에 생성된 `홈디렉터리/actions-runner` 내 `run.sh`를 실행해서 `Github Runners` 실행
>
> > **`dev` -> `main`으로 `브랜치 머지` 수행**
> >
> > ![](/assets/images/velog/cd2698c00c5454802178ae27ba789426a98b8802047a17e455a8b5fdd95ad2ff.png)
> >
> > ▶ [자동 태깅](/posts/github-actions-2f7cde7451f3/)을 적용했으므로, 3개의 `Job`으로 구성
> >
> > ![](/assets/images/velog/21a1ceda1249c714b8233e6b4a0824d05d324cef3cdd3748dbe1b12ee3b1532e.png)
> >
> > ![](/assets/images/velog/f6b479200a34ca4f3a7c74217bc488fc6bb09894f3b0f6d39e393ba9be228819.png)

> **`Workflow 파일` 결과본**  
> 。`태깅 - 이미지 빌드 및 푸시 - 배포`의 3가지 `Job`으로 구성
>
> ```yml
> name: build and release docker image
> on:
>   push:
>     branches:
>       - main
> env:
>   REGISTRY: ghcr.io
> jobs:
>   tagging:
>     name: 태깅 수행
>     runs-on: ubuntu-latest
>     permissions:
>       contents: write
>     outputs:
>       tag_name: ${{ steps.tag_version.outputs.new_version }}
>     steps:
>       - uses: actions/checkout@v6
>       - name: 버저닝 및 태깅
>         id: tag_version
>         uses: mathieudutour/github-tag-action@v6.2
>         with:
>           github_token: ${{ secrets.GITHUB_TOKEN }}
>       - name: Release
>         uses: ncipollo/release-action@v1
>         with:
>           tag: ${{ steps.tag_version.outputs.new_tag }}
>           name: ${{ steps.tag_version.outputs.new_tag }}
>           body: ${{ steps.tag_version.outputs.changelog }}
>   build-push-image: # Job 1
>     name: 도커이미지 빌드 및 푸시
>     runs-on: ubuntu-latest
>     needs: tagging
>     permissions:
>       contents: read
>       packages: write
>       attestations: write
>       id-token: write
>     steps:
>       # Step 1
>       - name: Repository로부터 Worker Instance로 파일을 checkout
>         uses: actions/checkout@v6
>       # Step 2
>       - name: gradlew 권한 설정
>         run: chmod +x ./gradlew
>       # Step 3
>       - name: JDK 설정
>         uses: actions/setup-java@v5
>         with:
>           distribution: 'temurin'
>           java-version: '25'
>       # Step 4
>       - name: Gradle을 통한 JAR파일 빌드
>         run: ./gradlew build -x test
>       # Step 5
>       - name: 레지스트리 ( GHCR ) 로그인
>         uses: docker/login-action@v4
>         with:
>           registry: ${{ env.REGISTRY }}
>           username: ${{ github.actor }}
>           password: ${{ secrets.GITHUB_TOKEN }}
>       # Step 6
>       - name: 메타데이터 추출
>         uses: docker/metadata-action@v6
>         id: meta
>         with:
>           images: ${{ env.REGISTRY }}/${{ github.repository }}
>           tags: |
>             type=raw,value=${{ needs.tagging.outputs.tag_name }}
>             type=raw,value=latest
>       # Step 7
>       - name: 빌드 및 이미지 푸시 수행 ( Step 6의 태깅을 기반으로 도커이미지에 태깅 적용 )
>         uses: docker/build-push-action@v7
>         with:
>           context: .
>           push: true
>           # Step 6의 with에 정의한 산출물 : tags로서 설정
>           tags: ${{ steps.meta.outputs.tags }}
>   deploy:
>     runs-on: self-hosted
>     needs: build-push-image
>     steps:
>       - name: 배포
>         run: |
>           cd /home/ubuntu
>           sudo docker compose down
>           sudo docker compose pull
>           sudo docker compose up -d
> ```
