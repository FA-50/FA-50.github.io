---
title: Github Action 개요
date: 2025-12-04 00:12:19 +0900
categories:
- CI / CD , Github Actions
tags: []
permalink: /posts/ci-github-action-4f8857e3c8ba/
math: true
render_with_liquid: false
velog_id: 0672664d-67a7-49b9-87ec-d095542f89a2
last_modified_at: 2026-12-19 17:20:47 +0900
image:
  path: /assets/images/velog/4582e30b4fe2f0376b307b26ab3cc690aaac19e9cbdf7a33a6723fbb28b5b156.png
---

 > **`깃허브 액션` ( Github Actions )**
。`Github Repository` 내에서 발생하는 모든 `이벤트`를 활용해서 작업할 수 있게 하는 `서비스 플랫폼`
▶  `빌드, 테스트, 배포`에 대한 로직을 정의한 `CI/CD 파이프라인`을 구축하여 `CI / CD 로직`을 실행 가능
  <SPAN>
  。`Github`에 내장된 서비스로서 `Jenkins`와 달리 별도로 `CI 서버`를 구축할 필요가 없는 장점이 존재.
  ▶ 따로 `클라우드` 상에 `CI 서버`를 배포할 필요가 없다.
  <SPAN>
  。`Workflow 단위`를 정의하는 `yml파일` ( `.github/workflows/*.yml` )에서 정의된 설정을 기준으로 `워크플로우`가 동작
    ▶  `워크플로우 파일` 내 `on: 이벤트`를 `트리거` 삼아서 자동으로 `로직` 실행 
<span>
。`Github Actions`는 `비동기`로 동작
▶ `needs 속성`을 통해 선행적으로 실행할 `job`을 설정 가능
<span>
。`Github Actions`는 `Github Runners`를 기반으로 동작하므로, 한번한 `작업`인 경우 `캐싱`해서 빠르게 처리.
<br>
>- **`파이프라인`**
。어떤 `프로그램 기능`이 `파이프라인`처럼 연결되있는 것
  ▶ `CI / CD Pipeline`에서는각 `작업`이 `파이프`로서 기능하여 유기적으로 연결됨 
<br>
    >- **공식문서**
[GitHub Actions 설명서](https://docs.github.com/ko/actions)
    

> **`Github Runners` : `self hosted`** []()
。`Github Actions`에서 `Workflow`의 `Job`을 실제로 실행하는 `Github Worker Instance`
<span>
。`Public`이 아닌, `Private Registry`를 기반으로 동작할 수 있음.
▶ 보안적으로 안전.
<span>
。`CI/CD`를 구성하는 경우 해당 `Worker 인스턴스`에 `runs-on`을 통해 `OS`를 구성하고, `uses:`를 통해 `모듈`을 구성
<span>
。`EC2 인스턴스` 내부에 `Github Runners`를 설치하여 `연동`
▶ 이후 `workflow 파일`대로 실행
<br>
>- **`Github Runners`를 통해 `EC2 인스턴스`에 `명령`을 전달**
>```yml
name: deployment-workflow.yml
on:
  push:
    branches:
      - main
jobs:
  deploy:
    runs-on: self-hosted
    steps:
    - name: Hello, World!
      run: |
        echo "Hello, World" >> hello.log
>```
> **`홈디렉토리/actions-runners`에서 `nohup ./run.sh &`을 통해 `Github Runners` 실행**
。 이후 `main 브랜치`에 `push`를 수행하는 경우 다음처럼 `Github Runners`에 의해 `github runners 디렉토리` 내에 설치됨.
![](/assets/images/velog/818a75e177702f40d6a39193c33a6e55133b559a2b892cf7867a5d8ddf5dc47b.png)
▶ 연결된 것을 확인 가능
  
  
  > **`Github Actions` 동작시점**
  <br>
>- **`이벤트`** 
。`Github`는 `원격 레포지토리` 상에서 발생하는 모든 행위 ( `Push`, `Merge`, `PR`, `Release` , ... )를 모두 `이벤트`로 간주한다.
▶ `Github`은 `브랜치` 별 `이벤트 발생`을 `브랜치 별`로 구분할 수 있음.
  <br>
>- **`yml파일`에서 `Github`의 `이벤트 핸들러`를 사용 가능**
。`워크플로우 파일` 내 `on : 키워드`를 통해 정의
>> **`Github Event 활용처`**
    。`Web Hook`, `CI / CD`
  ▶ `Web Hook`  : `이벤트` 발생 시 해당 `이벤트`정보를 `JSON 정보`로 `HTTP 프로토콜`을 통해 특정 `URL`로 송신하는 행위
  ex ) `Slack`





   > **`Github Action`의 `CI / CD` 전체 흐름**
   ![](/assets/images/velog/862546f8776c9e43d0a3e1cc6e7000b395931d51af60dd8e6d549eedf45b23d6.png)
    > 1. **`로컬`에서 `소스코드` 작성 및 `git commit` 후 `Github`의 `원격브랜치`로 `git push`**
    <SPAN>
    > 2. **`Push`를 감지할 경우 `Github Actions`에 작성한 `CI/CD 로직`을 수행**
    。`Github Actions`의 `workflow 파일`에  **`빌드`( Build ) -> `테스트`( Test  ) -> `서버 배포` ( Deploy )**를 수행하는 `로직`을 작성
      ▶ `Git Repository`에서 `git push`를 감지하는 경우 자동으로 `workflow`에 정의된 `CI / CD 로직`을 실행.
      <span>
     ▶ `git push`를 감지한 경우 자동으로 `빌드` 및 `빌드`가 완료된 경우 사전에 구비된 `테스트 코드`가 존재 시 `테스트`를 수행
      <span>
      3. **`서버`에 `배포`된 최신 코드로 서버 재실행**
    
        
        
        
        
        
 > **`Github Actions` 사용 원리**
        <br>
> 1. **`프로젝트`에 `.github/workflows` 디렉토리 생성 및 디렉토리 내 `yml파일` 생성**
        。`Github Actions`를 사용하기 위해 해당 `디렉토리 구조`로 구성.
        ▶ 철자가 틀리면 안된다.
        <span>
       。해당 `프로젝트`는 `GitHub Repository`에 사전에 연동된 상태이어야함. 
        <span>
   。`.github/workflows` 내부에 `workflow`를 작성할 `yml파일`을 생성 및 로직 작성
          ▶ 파일명은 자유.
   ▶ 해당 파일을 `commit`한 후 `원격 레포지토리`에 `push`하는 경우 `Github Actions`에 의해 자동으로 식별되어 해당 `Workflows` 내용대로 실행.
  >```yml
name: Github Actions 실행
on:
  push:
    branches:
      - main
jobs:
  my-deploy-job:
    runs-on: ubuntu-latest
    steps:
      - name: Hello world
        run: echo "Hello World"
  >```
>2. **`yml파일`의 `on`에 정의된 `브랜치`로 `push`를 수행 후 `GitHub 레포지토리` 접속 및 `Actions` 탭에서 확인**
    。`Git Repository`의 해당 `브랜치`로 `push`를 수행하는 경우 자동 감지하여 해당 `Workflow`에 정의된 `job`을 자동으로 실행.
![](/assets/images/velog/d869f763b83ea86fbec25613b989b6e0404a9bdf34ff6a107eb759662dd275e3.png)
           。`name: Github Actions 실행`으로 작성 시 `GitHub`의 `Actions` 탭에서 좌측 `Control Pane`에서 `All workflows` 아래 `.github/workflows/` 아래 정의된 `Workflow`들을 식별가능
![](/assets/images/velog/640d5c7551f59603b86a66def2d385b6c2450d4346eebb22545c5cb38fd59a2a.png)
。해당 `Workflow 파일`에서 정의된 좌측 `Control pane`의 특정 `job` ( `my-deploy-job` ) 아래 정의된 `step`들의 실행기록을 각각 확인가능.
<br>
>3. **추가로 해당 `main 브랜치`로 `push` 수행**
  ![](/assets/images/velog/d4b118300e0c0674513bb547c1db7d115de2a0d88670b930f1e81b4a9d27ec5e.png)
  。`push`에 포함된 `Commit`에 대해 정의된 `job`을 수행
    
    
    

      
      

   