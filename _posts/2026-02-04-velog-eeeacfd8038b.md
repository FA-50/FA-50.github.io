---
title: 클라우드 모니터링 실습
date: 2026-02-04 14:50:07 +0900
categories:
- 백엔드 성능 개선 관련 지식
tags: []
permalink: /posts/velog-eeeacfd8038b/
math: true
render_with_liquid: false
velog_id: 9fc34470-7a8b-4687-b169-461f94df211a
last_modified_at: 2026-04-28 20:44:03 +0900
image:
  path: /assets/images/velog/00a5500c2e5dba9b4e12f8a99718fe7e4a7a61c4c1b392b33c91cc9bfa6758a9.png
fa50_velog: true
fa50_links: {"AWS-CloudWatch": "/posts/aws-cloudwatch-e2a8587d2685/", "AWS-Terraform-개요-및-설정": "/posts/aws-terraform-ce4fee47c1da/", "GitHub-Actions-내-노출되면-안되는-민감한값을-변수로-지정하여-활": "/posts/github-actions-5f0fc046da3d/"}
---
> **전체 `아키텍처`**
![](../images/00a5500c2e5dba9b4e12f8a99718fe7e4a7a61c4c1b392b33c91cc9bfa6758a9.png)
> **`클라우드 모니터링`**
   。각 구동중인 `AWS 인스턴스`의 사용량을 `AWS CloudWatch`를 통해 `모니터링`을 수행
   <SPAN>
 。`인스턴스`의 성능이 부족해도 `고성능 인스턴스` ( = `t3.xlarge` )를 선택하여 `부하테스트`가 가능
  ▶ `t3.medium`에서는 `부하`를 감당하지 못하였으나, `t3.xlarge`에서는 `CPU Usage`가 안정적으로 유지되는 분석이 가능
  <span>
   。실제 `운영 환경`과 최대한 유사한 `환경`에서 `테스트`가 가능
    
    
 >**`연습용 프로젝트`**
`git clone https://github.com/FA-50/backend-pass-portfolio.git`
▶ `윈도우` 내 설치 후 `Docker Desktop` 실행
>- **`프로젝트` 내 진입 후 다음 작업 수행**
    。`프로젝트 디렉터리`에서 `gradle.properties` 생성 및 다음 코드를 작성 후 `빌드` 수행
 >```
vi gradle.properties
systemProp.org.gradle.internal.http.connectionTimeout=60000
systemProp.org.gradle.internal.http.socketTimeout=60000
./gradlew clean build
 >```
    
 > **`Terraform`을 통해 `AWS 인프라` 배포 수행하기**
    [Terraform](https://velog.io/@wjdtn747/AWS-Terraform-%EA%B0%9C%EC%9A%94-%EB%B0%8F-%EC%84%A4%EC%A0%95)
    
    
 > **`EC2 인스턴스`에 설치될 `어플리케이션`을 `Github Actions`를 통해 `도커`, `AWS ECR`을 활용하여 [CI/CD](https://velog.io/@wjdtn747/Github-Actions-%EC%BB%A8%ED%85%8C%EC%9D%B4%EB%84%88-%EA%B8%B0%EB%B0%98-CICD-%EA%B5%AC%EC%B6%95%EB%B0%A9%EB%B2%95-Amazon-ECR) 구축하기**
    >- **[secret 변수 지정](https://velog.io/@wjdtn747/GitHub-Actions-%EB%82%B4-%EB%85%B8%EC%B6%9C%EB%90%98%EB%A9%B4-%EC%95%88%EB%90%98%EB%8A%94-%EB%AF%BC%EA%B0%90%ED%95%9C%EA%B0%92%EC%9D%84-%EB%B3%80%EC%88%98%EB%A1%9C-%EC%A7%80%EC%A0%95%ED%95%98%EC%97%AC-%ED%99%9C)**
    。`Workflow파일`에서 사용될 `secret변수`를 등록
    <span>
。이때, `AWS 인프라` 종료 후 재구동 시 `Secret 변수`에 등록한 `EC2_INSTANCE_ID, RDS_ENDPOINT` 의 `값`들이 변경되므로 재실행이 필요.
![](../images/a3c79cae296ca812fa40f8b5277a61deb957ad835394bd8cbab5b7834cfc303f.png)
 ▶ **`AWS_ACCESS_KEY_ID`** : `IAM User Access Key ID`
▶ **`AWS_SECRET_ACCESS_KEY`** : `IAM User Secret Access Key`
      <span>
 ▶ **`EC2_INSTANCE_ID`** : `배포`할 `EC2 인스턴스 ID`
     `Terraform`에 의해 생성한 `EC2 인스턴스 ID`를 입력 
        ex) `i-0730ddfa54b4b3204` 
        <span>
 ▶ **`RDS_ENDPOINT`** : `RDS`의 `Endpoint`
 ▶ **`RDS_PASSWORD`** : `RDS`의 `PASSWORD`
          `Terraform`에 의해 생성한 `RDS Endpoint`와 `Password`를 입력 
          ex) `portfolio-db.cfemwayyegck.ap-northeast-2.rds.amazonaws.com:3306`, `your-actual-password` 
    <br>
  >- **`workflow 파일` 작성**
 。`개발자`가 `Github`으로 `push`를 수행 시 `Github Actions`에서 변경사항을 감지 후 `도커이미지 빌드` 후 `AWS ECR`에 `도커이미지 업로드` 후 `AWS EC2`에서 `pull` 받아서 `도커 컨테이너` 실행
>```yml
name: Deploy to AWS
#
on:
  push:
    branches: [ main ] # 코드가 main 브랜치에 푸시될 때 이 Workflow가 실행됨
#
env:
  AWS_REGION: ap-northeast-2 # AWS 리전 (서울 리전)
  ECR_REPOSITORY: backend-portfolio # ECR에 저장할 Docker 이미지의 저장소 이름
#
jobs:
  deploy:
    runs-on: ubuntu-latest # GitHub Actions가 실행될 환경 (Ubuntu 최신 버전)
#
    steps:
    - uses: actions/checkout@v2 # 현재 저장소의 코드를 가져옴
#
    - name: Set up JDK 17
      uses: actions/setup-java@v2
      with:
        java-version: '17' # JDK 17을 사용
        distribution: 'adopt' # AdoptOpenJDK 배포판 사용
#
    - name: Build with Gradle
      run: ./gradlew build # Gradle을 사용하여 프로젝트 빌드
#
    - name: Configure AWS credentials
      uses: aws-actions/configure-aws-credentials@v1
      with:
        aws-access-key-id: ${{ secrets.AWS_ACCESS_KEY_ID }} # GitHub Secrets에 저장된 AWS 액세스 키 사용
        aws-secret-access-key: ${{ secrets.AWS_SECRET_ACCESS_KEY }} # GitHub Secrets에 저장된 AWS 시크릿 키 사용
        aws-region: ${{ env.AWS_REGION }} # AWS 리전 설정
#
    - name: Login to Amazon ECR
      id: login-ecr
      uses: aws-actions/amazon-ecr-login@v1 # AWS ECR에 로그인
#
    - name: Build and push Docker image
      env:
        ECR_REGISTRY: ${{ steps.login-ecr.outputs.registry }} # AWS ECR 레지스트리 주소
      run: |
        docker build -t $ECR_REGISTRY/$ECR_REPOSITORY:${{ github.sha }} . # Docker 이미지 빌드
        docker push $ECR_REGISTRY/$ECR_REPOSITORY:${{ github.sha }} # 빌드된 이미지를 AWS ECR에 업로드
#
    - name: Deploy to EC2 using SSM
      env:
        REGISTRY: ${{ steps.login-ecr.outputs.registry }} # AWS ECR 레지스트리 주소
      run: |
        aws ssm send-command \ # AWS Systems Manager(SSM)를 사용해 EC2에서 명령어 실행
          --instance-ids ${{ secrets.EC2_INSTANCE_ID }} \ # 대상 EC2 인스턴스 ID
          --document-name "AWS-RunShellScript" \ # EC2에서 실행할 명령어를 지정하는 AWS 문서
          --parameters '{
            "commands": [
              "docker stop portfolio-app || true", # 기존 실행 중인 컨테이너 중지 (없으면 무시)
              "docker rm portfolio-app || true", # 기존 컨테이너 삭제 (없으면 무시)
              "aws ecr get-login-password --region ap-northeast-2 | docker login --username AWS --password-stdin ${{ steps.login-ecr.outputs.registry }}", # ECR 로그인
              "docker run -d --name portfolio-app -p 8080:8080 \ # 새로운 컨테이너 실행
                -e JAVA_OPTS=-Xmx256m \ # JVM 메모리 옵션 설정 (최대 256MB)
                -e SPRING_DATASOURCE_URL=jdbc:mysql://${{ secrets.RDS_ENDPOINT }}/portfolio?useSSL=false\\&serverTimezone=Asia/Seoul\\&allowPublicKeyRetrieval=true \ # DB 연결 설정
                -e SPRING_DATASOURCE_PASSWORD=${{ secrets.RDS_PASSWORD }} \ # DB 비밀번호 설정
                '$REGISTRY'/'$ECR_REPOSITORY':'$GITHUB_SHA'"
            ]
          }'
>```
 **`Docker 이미지 빌드` 및` AWS ECR에 업로드`**
 。`AWS ECR`에 로그인 후 `도커이미지`를 `빌드`하고, 현재 `GitHub 커밋 SHA값`을 `이미지 태그`로 추가하여 `ECR`에 업로드
    <span>
  **`EC2`에서 새로운 `도커 컨테이너` 실행**
。 `AWS Systems Manager` (`SSM`)을 이용해 `EC2`에서 `도커 컨테이너`를 실행
。`기존 컨테이너`를 `중지`하고 `삭제`한 후, 새로운 `컨테이너`를 실행합니다.
。 실행 시 `환경 변수`(`SPRING_DATASOURCE_URL, SPRING_DATASOURCE_PASSWORD` 등)를 함께 설정
  >- **`브랜치`에 `push`한 이후 `workflow` 수행**![](../images/e88959c71460239d677454f2b7a6dc59e62412cc6e211c803d5938a191f2733c.png)

 >[AWS CloudWatch를 통해 모니터링](https://velog.io/@wjdtn747/AWS-CloudWatch)
      
