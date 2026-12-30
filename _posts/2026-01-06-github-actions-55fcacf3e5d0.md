---
title: Github Actions Hook
date: 2026-01-06 17:30:49 +0900
categories:
- CI / CD , Github Actions
tags: []
permalink: /posts/github-actions-55fcacf3e5d0/
math: true
render_with_liquid: false
velog_id: 6c9ffa87-c18e-409a-b8a0-798f0307d04e
last_modified_at: 2026-11-19 18:56:27 +0900
image:
  path: /assets/images/velog/c328c50977c5db3472a24942e15d4b2e67954f1be423bbb0afd39b1e69732ef2.png
fa50_velog: true
fa50_links: {"GitHub-Actions-실습-기초-Spring-프로젝트-적용": "/posts/github-actions-----spring-f92d0b22f104/", "Github-Actions에서-도커이미지-자동-태깅-적용": "/posts/github-actions-2f7cde7451f3/"}
---

 > **`Github Actions Hook`**
。`개발자`가 미리 정의하여 활용하는 `모듈`
[깃허브 마켓플레이스](https://github.com/marketplace?type=actions)
<span>
**`actions/후크명@버전`**
  ex ) `uses: actions/checkout@v6`
<span>
。`워크플로우.yml 파일`에서 `jobs: Job명: steps: uses:`에 정의하여 해당 `Step`에서 정의한 `Hook`를 사용


> **`appleboy/ssh-action@v1`**
  [공식문서 - SSH 원격접속](https://github.com/marketplace/actions/ssh-remote-commands)
  [활용예시](https://velog.io/@wjdtn747/GitHub-Actions-%EC%8B%A4%EC%8A%B5-%EA%B8%B0%EC%B4%88-Spring-%ED%94%84%EB%A1%9C%EC%A0%9D%ED%8A%B8-%EC%A0%81%EC%9A%A9)
 。`Github Actions`의 `워크플로우` 내에서 다른 `서버`로 `SSH`를 통해 `원격접속`하여 `명령 실행`하는 과정을 간편하게하는 `라이브러리`
  ▶ `CI`를 통해 `빌드`가 끝난뒤 해당 `서버`로 `결과`를 복사하는 `자동 배포` 구현 시 주로 사용
            <span>
     。해당 `라이브러리`를 활용하여 `명령어`를 입력 시 `with: script: | 명령어1 ...`로 입력
>```yml
jobs:
  JOB명:
    name: Build
    runs-on: ubuntu-latest
    steps:
      - name: Execute remote SSH commands using password
        uses: appleboy/ssh-action@v1
        with:
          host: ${{ secrets.HOST }}
          username: ${{ secrets.USERNAME }}
          password: ${{ secrets.PASSWORD }}
          port: ${{ secrets.PORT }}
          script: whoami
>```
 
              
              
  > **`appleboy/scp-action`**              [공식문서 - SCP](https://github.com/marketplace/actions/scp-action)
  。`Github Actions`에서 주로 `EC2 인스턴스`로 `빌드 파일` 전송 시 사용

                
                
                
                
                
                
         
                
                
                
                

> **`깃허브 액션` 내부에서 `프로젝트 빌드` 시 필요한 `Hook`**
 >- **`actions/checkout`**
   。`Github Repository`에 저장되어 있는 `파일` 및 `소스코드`들을 `Github Worker 인스턴스`로 불러오는 `모듈`
              [공식문서](https://github.com/marketplace/actions/checkout)
 >```yml
      - name: 깃허브 레포지토리의 파일 불러오기
        uses: actions/checkout@v6
      - name: 불러온 파일 조회
        run: |
          ls
          pwd
 >```
  ![](../images/c328c50977c5db3472a24942e15d4b2e67954f1be423bbb0afd39b1e69732ef2.png)
▶ 해당 `Git Repository`( `Github-Actions-Practice` )의 `파일`들을 가져옴을 확인가능
<BR>    
   >- **`actions/setup-java`**
  。`Github Actions` 내에서 `자바 프로젝트`를 `빌드 / 테스트`하기 위해 추가하는 `라이브러리`
    [공식문서](https://github.com/marketplace/actions/setup-java-jdk)
<span>
。`with: 구문`에서 `distribution`을 필수로 지정해야한다.
>```yml
      - name: Actions 내 JDK 17 설치
        uses: actions/setup-java@v4
        with:
          distribution: temurin
          java-version: 17
>```
▶ `JAVA 버전`을 반드시 지정해야함.





> **`github-tag-action`**
。`Github Actions`에서 `Git 태그`를 자동으로 생성 및 반영하는 `Hook`
▶ `CI/CD`에서 `버전관리자동화`를 수행하는 경우 사용
<SPAN>
。`Github Image 배포` 시 `개발자`가 직접 `태깅`하는 과정을 `자동화`
<span>
。`Repository`의 정보를 참고하여 `태깅`을 수행하기 위해서 `개발자`의 `Github Token`을 요구.
[활용](https://velog.io/@wjdtn747/Github-Actions%EC%97%90%EC%84%9C-%EB%8F%84%EC%BB%A4%EC%9D%B4%EB%AF%B8%EC%A7%80-%EC%9E%90%EB%8F%99-%ED%83%9C%EA%B9%85-%EC%A0%81%EC%9A%A9)
>```yml
uses: mathieudutour/github-tag-action@v6.2
with:
  github_token: ${{ secrets.GITHUB_TOKEN }}
>```
> **`${{ secrets.GITHUB_TOKEN }}`**
。`Github Actions` 실행 시 자동으로 발급되는 `임시 토큰`
▶ `Workflow` 종료 시 자동으로 `만료`
<span>
。사용자가 직접 자신의 `토큰`을 `Github Secrets`에 직접 등록하지 않아도, `워크플로우` 실행 시 ``${{ secrets.GITHUB_TOKEN }}``에 자동으로 `임시 토큰`을 입력.





> ## 도커 관련 Github Actions Hook
。`docker/login-action` , `docker/metadata-action`, `docker/build-push-action`
  
> **`docker/login-action`**
。`Github Actions` 내에서 `Docker Registry`( `Docker Hub`, `GHCR`, `ECR` 등 )에 `로그인`을 수행하도록 하는 `Hook`
<span>
。`with:` 의 `registry`에서 참조할 `레지스트리`를 설정
<span>
。만약, 해당 `워크플로우`를 실행한 `사용자`가 해당 `Github Repository`에서 적합한 `권한`이 없는 경우, `해당 단계`에서 실행하지 못한다.
>```yml
- name: 레지스트리 ( GHCR ) 로그인
  uses: docker/login-action@v4
  with:
  registry: ghcr.io
  username: ${{ github.actor }}
  password: ${{ secrets.GITHUB_TOKEN }}
>```
> **`${{ github.actor }}`**
。`Workflow`를 실행시킨 `Github 사용자` 이름
<SPAN>
  ex ) `Github Repository`에서 `Push`를 수행하여 `Workflow` 발생 시 `실행자명` : `wjdtn747`인 경우, `${{ github.actor }} = wjdtn747`로 제공.
<br>
> **`${{ secrets.GITHUB_TOKEN }}`**
。`Github Actions` 실행 시 자동으로 발급되는 `임시 토큰`
▶ `Workflow` 종료 시 자동으로 `만료`
<span>
。사용자가 직접 자신의 `토큰`을 `Github Secrets`에 직접 등록하지 않아도, `워크플로우` 실행 시 ``${{ secrets.GITHUB_TOKEN }}``에 자동으로 `임시 토큰`을 입력.
  
  

> **`docker/metadata-action`**
。`도커 이미지`의 `이름 / 태그`를 자동으로 생성하는 `Github Hook`
  ▶ `개발자`가 직접 `태그`를 생성하지 않아도, `Github Repository 정보`를 기반으로 `태그`를 직접 생성
>```yml
  - name: 메타데이터 추출
    uses: docker/metadata-action@v6
    # 식별용 식별자
    id: meta
    with:
      images: ${{env.REGISTRY}}/${{github.repository}}
      tags: |
        type=sha
        type=raw,value=latest
>```
>- **`${{ github.repository }}`**
。현재 `워크플로우`를 실행 중인 `계정명/Repository명`으로 제공
ex ) 
현재 `Github Repository 명` : `https://github.com/FA-50/shooong-backend`인 경우, 
▶ `${{ github.repository }} = FA-50/shooong-backend`가 반영됨.
<br>
>- **`with: images`** : `${{ env.REGISTRY }}/${{ github.repository }}` : 
▶ `ghcr.io/FA-50/shooong-backend`로 제공됨
<br>
>- **`with: tags`**
。2개의 `type`에 해당하는 `태깅`을 가진 `도커이미지`가 각각 생성됨
  ex ) `Repository : FA-50/shooong-backend`, `Commit : cc5e9b95a1234`인 경우, 
▶ `ghcr.io/fa-50/shooong-backend:latest` , 
`ghcr.io/fa-50/shooong-backend:sha-cc5e9b9`의 2개의 `도커 이미지`가 생성.
>> **`docker/metadata-action`의 `tags`**
。`Docker 이미지`에 어떤 `태그`를 `태깅`할 지 정의하는 설정
<br>
>>- **`type=sha`**
。현재 `Commit`의 `SHA`를 이용해서 `태그`를 생성
▶ 배포된 `도커이미지`가 어떤 `Commit`인지 `태그명`으로 추적가능.
<span>
ex ) `Commit Hash` : `cc5e9b95d123456789`인 경우,
  `sha-cc5e9b9`가 생성
▶  `image 속성`과 조합되어 `ghcr.io/fa-50/shooong-backend:sha-cc5e9b9`가 생성.
<br>
>>- **`type=raw,value=문자열`**
。`문자열`을 그대로 `태깅`으로서 사용하도록 설정하는 속성
<span>
。`value`에 `태깅`을 정의한 `Job`의 `Output`을 정의하여 활용
ex ) `type=raw,value=${{needs.tagging.outputs.tag_name}}`
<span>
ex ) ``type=raw,value=latest``인 경우, `image 속성`과 조합되어 `ghcr.io/fa-50/shooong-backend:latest`가 생성




> **`docker/build-push-action`**
。`도커이미지`를 실제로 `빌드`하고 `도커 레지스트리`로 `Push`하는 `후크`
>```
docker build -t <생성된 태그> .
docker push <생성된 태그>
>```
▶ 내부에서 다음 `명령어`를 실행함으로써 `Push`를 수행.
>```yml
- name: 빌드 및 이미지 푸시 수행
  uses: docker/build-push-action@v7
  with:
  	file: .
    context: .
    push: true
    # Step 6의 with에 정의한 산출물 : tags로서 설정 
    tags: ${{ steps.meta.outputs.tags }}
>```
>- **`context` : `빌드 경로`**
▶ `context: .` -> `docker build .`로서 현재 `Worker Instance 디렉토리`에서 `빌드` 및 `푸시`를 수행
<br>
>- **`file`** : 
。`이미지 빌드`에 활용할 `Worker Instance` 내 `Dcokerfile 위치`를 지정
▶ `file: .`인 경우, `docker build -f ./Dockerfile`
<br>
>- **`push`**
。`도커 Registry`에 `도커이미지 업로드` 여부를 지정
<br>
>- **`tags`**
。`빌드`할 `도커이미지`에 `태깅`을 적용
▶ `tags: ${{ steps.meta.outputs.tags }}`을 지정 시 해당 `스텝`에서 도출된 `산출물`을 기반으로 `태깅`을 적용





















