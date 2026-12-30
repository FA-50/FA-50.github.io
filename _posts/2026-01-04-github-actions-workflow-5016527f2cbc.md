---
title: Github Actions  - Workflow
date: 2026-01-04 18:37:59 +0900
categories:
- CI / CD , Github Actions
tags: []
permalink: /posts/github-actions-workflow-5016527f2cbc/
math: true
render_with_liquid: false
velog_id: 4e431b9b-bcbd-4012-9d4c-38fb7a2b1118
last_modified_at: 2026-11-06 11:16:02 +0900
image:
  path: /assets/images/velog/06636f8459fbb4ff2bf18977c2bb411b3f3030563e1d109390e83f93227c16d8.png
fa50_velog: true
fa50_links: {"GitHub-Actions-내-노출되면-안되는-민감한값을-변수로-지정하여-활": "/posts/github-actions-5f0fc046da3d/"}
---

  > **`Workflow`**
 。**`개발자`에 의해 `PR` 또는 `브랜치` 별 `Push`의 `이벤트`가 발생한 경우 `빌드 / 테스트 / 배포`의 `파이프라인`을 자동 실행하는 `파이프라인 단위`**
 <span>
 。`Event(=on) -> Workflow   -> Jobs -> Steps` 순서로 구동
    <span>
  。`.github/workflows/{파일명}.yml`로 `workflow 파일`을 생성
  ▶ `.github`은 `숨김폴더`
      <span>
。단일 `workflow`는 1개 이상의 `job`으로 구성 
  <br>
  > **`Workflow 파일` 구성**
  。`.github/workflows`에 설정하는 `워크플로우 yml`은 3가지 `블록` ( `name`, `on`, `jobs` )로 구성
   ▶ `name` : `워크플로우 명칭`
    ▶ `on` : `job`이 실행될 `이벤트`
    ▶ `job` : `이벤트` 발생 시 실제 실행될 `명령`

        
        
  > **`name`**
  。`워크플로우 파일`( `.yml` )의 `Git Repository` 상 식별용 명칭을 지정
<span>
  。`name: Github Actions 실행`으로 작성 시 `GitHub`의 `Actions` 탭에서 좌측 `Control Pane`에서 `All workflows` 아래 `.github/workflows/` 아래 정의된 `Workflow`들을 식별가능
![](../images/06636f8459fbb4ff2bf18977c2bb411b3f3030563e1d109390e83f93227c16d8.png)


    
  > **`on`** [모든 이벤트 핸들러](https://docs.github.com/ko/actions/reference/workflows-and-actions/events-that-trigger-workflows)
    。`Workflow` 내 `jobs`가 동작될 `트리거` 역할의 `이벤트`( = `job`이 동작될 시점 )의 `이벤트 핸들러`를 설정
  ▶ 해당 `Workflow`가 정의된 `yml파일`이 추가된 `프로젝트`의 **`Github 원격 레포지토리`의 특정 `브랜치`에서 어떤 `동작` ( `PR`, `PUSH` 등 )이 발생했을 때** `job`을 실행할지를 `이벤트`에 정의 
<br>
  > **`Github Actions` 동작시점**
  <span>
> **`이벤트`** 
。`Github`는 `원격 레포지토리` 상에서 발생하는 모든 행위 ( `Push`, `Merge`, `PR`, `Release` , ... )를 모두 `이벤트`로 간주한다.
▶ `Github`은 `브랜치` 별 `이벤트 발생`을 `브랜치 별`로 구분할 수 있음.
  <span>
> **`yml파일`에서 `Github`의 `이벤트 핸들러`를 사용 가능**
。`워크플로우 파일` 내 `on : 키워드`를 통해 정의
    <br>
    >- **`on: pull_request: branches: -브랜치명1, ...`** : 
  。 `PR`이 발생할 경우 정의된 `job`을 실행
>```yml
on: 
  pull_request:
    branches: 
      - dev
      - main
>```
    >- **`on: push: branches: -브랜치명1, ...`** : 
     。 특정 `브랜치` 별 `push`가 발생할 경우 정의된 `job`을 실행
    >```yml
on:
  push :
    branches:
      - main
      - dev
    >```
▶ `main` or `dev` `브랜치`에 `push`가 발생한 경우 `yml파일` 내 `job`을 실행
      
  
  
  
  > **`jobs`**
  。`Github Action`의 `CI / CD 로직`을 실행하는 `작업 단위`( `job` )를 정의
▶ `파이프라인`의 `파이프`에 해당
  >```yml
  jobs:
  	job명칭1:
  		...
  	job명칭2:
  		...
  >```
  。단일 `Workflow`는 1개 이상의 `Job`으로 구성
  ▶ 단일 `job`은 1개 이상의 `step`으로 구성.
    <span>
。`프로세스 효율`을 위해 `병렬`로 동작하는 특징이 존재
▶ `Job`을 3개 만드는 경우 3개가 `병렬`로 동작
<span>
。`needs :`를 통한 `Job 간 의존`을 설정하여 `파이프라인`을 구축할 수 있음.
  ex ) `job 1`이 `job 2`를 의존하고, `job 2`를 `job 3`으로 의존하도록 구성해야 `1 -> 2 -> 3` 순서로 동작.
   <br>
  >- **`runs-on: 운영체제`**
  。`Github Action`의 `Worker Instance`에 구동될 `운영체제`를 설정
  >```yml
  jobs:
  	job명칭1:
      runs-on: ubuntu-latest
  >```
>- **`needs: `**
。`의존`할 `Job명`을 지정
▶ 정의한 `Job`이 모두 실행된 후 해당 `Job`이 실행됨.
<span>
。`Job`이 `병렬`로 동작하는 단점을 `needs`를 통해 `의존관계`를 설정하여 순서대로 동작하도록 설정
▶ `작업 간 의존`을 설정하여 `파이프라인`을 구축할 수 있음.
<br>
  >- **`steps: `**
    。각 개별 `job` 내 `로직`에 대한 `명령`을 실행하는 여러 `Step`들을 `Step 배열`로서 받아서 정의
      ▶  `job` 내부 `step`의 `실행순서`를 지정이 가능
  >```yml
  jobs:
  	job명칭1:
      runs-on: ubuntu-latest
      steps:
      	- name: Step명칭1
      	  run: 실행할 명령
        - name: Step명칭2
          run: |
        	실행할 명령1
        	실행할 명령2
        - name: Step명칭3
          run: 실행할 명령
          use: 불러올 라이브러리명
          with: 라이브러리에 필요한 입력값
        ...
  >```
>> **`Step`**
 。`job`을 실행하는 가장 `작은 단위`
      ▶ 단일 `job` 내에서 `명령`을 정의한 하나 이상의 `step`을 정의
<span>
。**`Job`과 달리, `순차적`으로 실행**되는 `세부 프로세스`로서, `Job`에 대한 `처리과정`을 의미.
▶  `Step`의 `처리결과`를 다음 `Step`의 `Input`으로 전달하면서 `파이프라인`을 구성
<br>
>>- **`name:`** : 단일 `job` 내 각 `Step`의 `명칭`을 지정
       <br>
>>- **`run:`** : 
        。`Step`이 실행할 `명령어`를 정의
        <span>
        。 `runs-on`에서 `ubuntu`를 정의한 경우 `리눅스 명령어`를 지정
          ▶ `github action`에 내장된 `명령어` ( `$GITHUB_SHA`, ... )도 실행가능
         ex ) `run: | echo "Hello World" echo $GITHUB_SHA`
        <span>
        。여러 `명령어`를 정의하는 경우 `| 명령어1 명령어2 ...`를 활용
          <span>
。`GitHub Repository`에 등록된 [비밀변수](https://velog.io/@wjdtn747/GitHub-Actions-%EB%82%B4-%EB%85%B8%EC%B6%9C%EB%90%98%EB%A9%B4-%EC%95%88%EB%90%98%EB%8A%94-%EB%AF%BC%EA%B0%90%ED%95%9C%EA%B0%92%EC%9D%84-%EB%B3%80%EC%88%98%EB%A1%9C-%EC%A7%80%EC%A0%95%ED%95%98%EC%97%AC-%ED%99%9C)를 사용 시 `${{secrets.비밀변수명}}`을 통해 호출하여 사용
        <br>
 >>- **`uses:`**
    。해당 `스텝`에서 사용할 `Github Actions Hook`를 기재
            <span>
    ex ) `uses: appleboy/ssh-actions@v1.0.3`
<BR>
>>- **`with:`**
。`변수`를 지정하는 `명령어`
▶ `uses:` 를 통해 불러온 `라이브러리`에 필요한 `입력값`을 `key:value` 형태로 `바인딩`
>>```java
steps:
- uses: actions/setup-java@v5
  with:
    distribution: 'temurin' # See 'Supported distributions' for available options
    java-version: '25'
- run: java HelloWorldApp.java
>>```
  
  
  
 >```yml
jobs:
  my-deploy-job:
    runs-on: ubuntu-latest
    steps:
      - name: Hello world 출력
        run: echo "Hello World"
      - name: 여러 명령어 작성
        run: |
          echo "Good"
          echo "Morning"
      - name: Actions 내장변수 출력
        run: |
          echo $GITHUB_SHA
          echo $GITHUB_REPOSITORY
      - name: 노출이 안되는 값
        run: |
          echo ${{secrets.MY_TOKEN}}
   >```
![](../images/a3ada5e71e66cbea00169dac9f520e0aea16121037df7a26c8a663769ab708ff.png)
。해당 `Workflow 파일`에서 정의된 좌측 `Control pane`의 특정 `job` ( `my-deploy-job` ) 아래 정의된 `step`들의 실행기록을 각각 확인가능.
            
          
          
          
>`GitHub Actions 내장 변수`
>- **`$GITHUB_SHA`**
    。`PUSH`한 `Commit`의 `Commit ID`를 포함하는 `내장변수`
          <br>
>- **`$GITHUB_REPOSITORY`**
   。현재 `Github Actions`가 수행된 `Git Repository 명칭`을 포함하는 `내장변수`