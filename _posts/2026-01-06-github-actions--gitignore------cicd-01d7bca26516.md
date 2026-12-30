---
title: Github Actions -  .gitignore에 정의된 스크립트파일을 CI/CD로 관리
date: 2026-01-06 21:09:05 +0900
categories:
- CI / CD , Github Actions
tags: []
permalink: /posts/github-actions--gitignore------cicd-01d7bca26516/
math: true
render_with_liquid: false
velog_id: 7602d564-f8c7-4f71-8cc8-f9406953315a
last_modified_at: 2026-11-11 16:06:51 +0900
image:
  path: /assets/images/velog/340350f3183800248c50361a7f5b76fec994fa04378b8eea43e144d1c4eb87e4.png
fa50_velog: true
fa50_links: {"GitHub-Actions-내-노출되면-안되는-민감한값을-변수로-지정하여-활": "/posts/github-actions-5f0fc046da3d/"}
---
>**`secret 변수`를 `환경변수`로 설정하여 이후 `EC2 인스턴스` 내 `환경변수 코드`를 기반으로 `스크립트 파일`을 생성**
<span>
>。 일반적으로 `application.yml파일`은 `토큰값` 등 민감한 정보를 포함하므로 **`.gitignore`에 등록하여 `git`에 의한 `추적`을 차단하여 `Git Repository`에 등록하지 않는다.**
▶ `git pull`을 통한 `CI/CD`를 수행 시에도 `application.yml`은 `git`에 의해 추적되지않아서 `CI/CD`가 수행되지않음
<span>
。 **`application.yml`의 코드를 `Git Repository`의 [secrets 변수](https://velog.io/@wjdtn747/GitHub-Actions-%EB%82%B4-%EB%85%B8%EC%B6%9C%EB%90%98%EB%A9%B4-%EC%95%88%EB%90%98%EB%8A%94-%EB%AF%BC%EA%B0%90%ED%95%9C%EA%B0%92%EC%9D%84-%EB%B3%80%EC%88%98%EB%A1%9C-%EC%A7%80%EC%A0%95%ED%95%98%EC%97%AC-%ED%99%9C)로 등록** 및 `환경변수`로 설정하여 이후 해당 `EC2 인스턴스` 내에서 해당 `환경변수값`을 기반으로 `스크립트파일`을 생성하여 관리
▶ `application.yml 코드` 내 `토큰값`이 포함되어도 `secrets 변수값`에 등록 시 `외부`로 노출이 안되므로 안전.



  >- **`application.yml`에 기입된 코드를 `Github`의 `secret 변수`를 등록**
  。해당 `application.yml` 코드를 수정할 때마다 `secret 변수`도 수정
  ![](../images/340350f3183800248c50361a7f5b76fec994fa04378b8eea43e144d1c4eb87e4.png)
  ![](../images/b0a4ae4d7aef4a75f380484dda49f97007d742102f182903ebd0fa194af46c62.png)
  <br>
  >- **`워크플로우.yml 파일 작성`**
  。`secret 변수`를 `환경변수`로서 설정하여 `EC2 인스턴스` 내부에서 기존의 `application.yml`을 삭제 및  해당 `환경변수`에 등록된 코드를 기반으로 `application.yml`을 생성하도록 명령어 작성
>```yml
jobs:
  Deploy1:
    runs-on: ubuntu-latest
    steps:
      - name: (스텝1) GitHub Actions에서 SSH를 통해 EC2 접속
        uses: appleboy/ssh-action@v1
        env:
  # secrets 변수를 환경변수로 설정
          APPLICATION_PROPERTIES: ${{ secrets.APPLICATION_PROPERTIES }}
        with:
          host: ${{ secrets.EC2_HOST }}
          username: ${{ secrets.EC2_USERNAME }}
          key: ${{ secrets.EC2_PRIVATE_KEY }}
  # 환경변수 등록
          envs: APPLICATION_PROPERTIES
          script_stop: true
          script: |
            sudo chown -R ec2-user /home/ec2-user/Github-Actions-Practice || true
            cd /home/ec2-user/Github-Actions-Practice
            rm -rf src/main/resources/application.yml
            git pull origin main
  # 환경변수 값을 기반으로 application.yml 생성
            echo "$APPLICATION_PROPERTIES" > src/main/resources/application.yml
            ./gradlew clean build
            sudo fuser -k -n tcp 8080 || true
            nohup java -jar build/libs/*SNAPSHOT.jar > ./output.log 2>&1 & 
>```
  ![](../images/ff7436abff8ae2ba77c4dd6897c6c2c7d9e21ad7d68cd8bd509229cb7ab0d137.png)
▶ 이후 `git push`를 수행할 때 마다 `git repository`에 등록된 `secret 변수`의 `코드`를 기반으로 `프로젝트` 내 `application.yml 파일`이 생성