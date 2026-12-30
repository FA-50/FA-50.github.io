---
title: GitHub Actions 실습 기초 - Spring 프로젝트 배포 및 기초 CI/CD 적용
date: 2026-01-04 20:20:55 +0900
categories:
- CI / CD , Github Actions
tags: []
permalink: /posts/github-actions-----spring-f92d0b22f104/
math: true
render_with_liquid: false
velog_id: d46713f3-4e49-43ee-ba06-b8358029d75d
last_modified_at: 2026-06-14 16:54:02 +0900
image:
  path: /assets/images/velog/f5dfccabce4a83519dcca3f35df87918fb02c84abfa68940942d2b419fbc06dd.png
fa50_velog: true
fa50_links: {"GitHub-Actions-내-노출되면-안되는-민감한값을-변수로-지정하여-활": "/posts/github-actions-5f0fc046da3d/", "Github-Actions-.gitignore에-정의된-스크립트파일을-CICD로-관리": "/posts/github-actions--gitignore------cicd-01d7bca26516/"}
---

> **해당 방식의 특징**  
。`개인 프로젝트`에서 `CI/CD`를 간단하게 적용 시 사용하는 방법
<SPAN>
  。`Github 계정정보`가 해당 `EC2`에 저장되므로 `개인 프로젝트`에서만 사용하는게 좋음.
  <br>
>- **원리**
  。개발자에 의한 `git push`를 감지한 경우 `GitHub Actions`가 `EC2 인스턴스`로 `SSH`를 통해 `원격접속`하여 `EC2 인스턴스` 내부에서 `Git Repository`로부터 `git pull`을 수행 후 `재빌드` 수행 및 `서버 재구동`
  ![](../images/5cb0bdd4cb323996c0928bbf16da91829f04f94654d60e0ce233bf21fa26a56d.png)
  <BR>
>- **장점**
。`git pull`을 활용해서 개발자에 의해 변경된 부분의 코드에 대해서만 업데이트 하기 때문에 `CI/CD` 속도가 빠름
▶ 대부분의 `CI/CD`는 전체 `프로젝트` 단위로 교체를 수행
<SPAN>
 。`CI/CD Tool`로 `Github Actions`만 사용
  ▶  `인프라 구조`가 복잡하지 않고 간단하다. 
<BR>
  >- **단점**
  。 `EC2 인스턴스` 내부에서 `프로젝트`의 `빌드` 작업을 수행하므로 `EC2 인스턴스`의 `HW 성능`에 따라서 성능에 영향
  <SPAN>
    。`Github 계정정보`가 `EC2 인스턴스` 내부에 `.git-credentials 파일`에 저장되므로 보안상 문제가 존재하여 `개인프로젝트`에 사용만 권장

    
  > **`깃허브 액션` 적용**
  <br>
  >- **`스프링 프로젝트` 생성**
  。`컨트롤러` 작성 및 `Git Repository`에 등록
  [연습용 프로젝트](https://github.com/FA-50/Github-Actions-Practice)
  ![](../images/4582e30b4fe2f0376b307b26ab3cc690aaac19e9cbdf7a33a6723fbb28b5b156.png)
  <BR>
>- **`EC2 인스턴스` 생성**
    。`AMI : Amazon Linux`
    <SPAN>
    。`인스턴스 유형 : t3.small`
    ▶ `Spring 프로젝트`는 무거우므로 구동 중 `EC2`가 멈출 수 있으므로 `t3.small` 사용
      <SPAN>
    。`보안그룹` : `인바운드 보안규칙`에서 `22, 80, 8080` 허용
    ▶ `8080포트`는 `사용자 지정 TCP`로 지정
![](../images/e72b1dbb3c7ffd5d3a86215261d2d44f3d044b55acff273845d5543cedf16fb6.png)
    。`EBS` : `8GiB`
 <br>
 >- **`EC2 인스턴스`에서 `JDK`, `git` 등 설치**
  >```
sudo yum update
sudo yum install git
sudo yum install java-17-amazon-corretto-devel
java -version
  >```
![](../images/2999014551974ba57654ad57983bd9c4697457d604a7dd9ba1701951e0c55c7d.png)
<br>
>- **`EC2 인스턴스`에서 `Git 계정` 관련 `인증정보` 등록 및 `스프링 프로젝트`를 `git clone`**
  。`Private`인 `Git Repository`의 경우 `GitHub 계정`을 로그인해야함.
        ▶ `GitHub`의 `계정명`과 `Token`을 입력
        <SPAN>
 。이때, `GitHub`의 `PAT 토큰`은 반드시 `Tokens(classic)`에서 다음 설정으로 발급된 `토큰`으로 입력해야한다.
          ![](../images/057d466d1640da69563b30e476982ded0a2c2900da20cfff1e831575994ae000.png)
。이후 `EC2 인스턴스`에서 `GitHub 계정`에 `토큰`을 활용하여 로그인 및 `EC2 인스턴스`에 `인증정보`를 저장
           ▶ `인증정보` 등록 시 이후 `git` 관련 작업을 수행할 때 마다 일일이 `인증`을 수행하지 않아도됨.
          <span>
。`cd ~` 입력 후 `ls -a`를 통해 `숨김폴더` 확인 시 해당 `인증정보`가 `.git-credentials`라는 `파일`에 저장됨을 확인가능.
    ▶ 단. **해당 파일에 `토큰` 정보가 저장되므로 다른사람에 의해 확인이 가능하여 보안상의 문제점이 존재.**
 >```
git config --global credential.helper store 
   # `GitHub 계정`이 인증될 경우 해당 EC2 인스턴스에 인증정보를 저장
git clone https://github.com/FA-50/Github-Actions-Practice.git
  # 이후 GitHub 로그인 수행
 >```
![](../images/e7ad916d4d1a1945bbc1b731dec2f3bcfa015303c73136df8816c40edb0b95ff.png)
  。이후 `GitHub` 관련 작업을 수행할때마다 해당 `EC2 인스턴스`에 저장된 `인증정보`로 작업을 수행하여 `로그인`을 수행하지 않아도됨.
    ▶ **`CI/CD` 과정에서 필수적임.**
          <BR>
    >- **`스프링 프로젝트`를 `빌드`하기**
        。`빌드` 시 `gradlew`에 `권한`부여
   >```
cd Github-Actions-Practice
chmod +x gradlew # 권한부여
./gradlew clean build # 빌드
   >```
   >- **`빌드` 완료 후 `JAR 파일`을 실행하여 `Spring 서버` 구동**
        。`plain`이 아닌 `JAR 파일`을 실행
  >```
cd /home/ec2-user/Github-Actions-Practice/build/libs
nohup java -jar cicdproject2-0.0.1-SNAPSHOT.jar & 
        # 백그라운드에서 jar 구동
sudo lsof -i:8080 
        # 8080 포트에서 실행중인지 확인
  >```
 ▶ `&`는 `end` 
![](../images/6a9b991b71cc300a249d0f33aa0fb0a1bd3e0aae584037d09b50f6890ba50611.png)
![](../images/a91766071182343549689040cc1e089338f8e6d7706db132cac43104727f5c9b.png)
。 이후 해당 `EC2 IP주소:포트번호` 접속 시 해당 `포트번호`를 `점유`중인 `스프링 서버`에 접속됨을 확인가능
      <BR>
   >- **구동중인 `서버 어플리케이션` 종료**
 >```
sudo fuser -k -n tcp 8080 || true
 >```
`TCP 8080포트`에서 `프로세스`가 구동중인 경우에만 종료
      ▶ 구동중이지 않은 경우 성공처리하여 무시
   
        
 > **`GitHub Actions` 기능 추가**
>- **`스프링 프로젝트`에서 `Workflow yml 파일` 정의**
。`스프링 프로젝트` 내 `.github/workflows` 내 `Github Action`용 `yml파일` 정의
        <SPAN>
   개발자가 `main 브랜치`로 `push`를 하는 경우 구동중인 `EC2 인스턴스`에 `SSH`로 `원격접속`하여 `git pull` 후 다시 `재빌드` 및 기존 구동중인 `서버`를 종료 후 `재빌드`한 `JAR파일`을 통해 `서버`를 실행하도록 설정
        <span>
 。`Github Actions`에서 `EC2 인스턴스`에 `SSH`를 통해 `원격접속` 후 `EC2 인스턴스` 내부에서 `명령어`를 실행
 ▶ `appleboy/ssh-action@v1 라이브러리` 사용
          <span>
。**`./gradlew clean build`에서 `테스트 코드` 검증 후 기존 `빌드파일` 삭제 후 `재빌드` 수행**
 ▶ `개발자`가 `소스코드`를 작성 후 `git push`를 수행 시 `테스트 코드`를 통과하지 않을 경우 `재빌드`를 차단
          <span>
   。`run` 대신 `with: script`로 `명령어`를 입력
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
      - name: (스텝1) GitHub Actions에서 SSH를 통해 EC2 접속
        uses: appleboy/ssh-action@v1
        with:
          host: ${{ secrets.EC2_HOST }}
          username: ${{ secrets.EC2_USERNAME }}
          key: ${{ secrets.EC2_PRIVATE_KEY }}
          script_stop: true
          script: |
            sudo chown -R ec2-user /home/ec2-user/Github-Actions-Practice || true
            cd /home/ec2-user/Github-Actions-Practice
            git pull origin main
            ./gradlew clean build
            sudo fuser -k -n tcp 8080 || true
            nohup java -jar build/libs/*SNAPSHOT.jar > ./output.log 2>&1 & 
  >```
`sudo chown -R ec2-user /home/ec2-user/Github-Actions-Practice`
 ▶ `ec2-user` 에 `권한` 부여
            <span>
 `nohup java -jar /build/libs/*SNAPSHOT.jar > ./output.log 2>&1 &`
 ▶ `/build/libs/*SNAPSHOT.jar` : 해당 `디렉토리`에서 `SNAPSHOT`으로 끝나는 `JAR파일`에 대해서
          <span>
▶ `> ./output.log 2>&1 ` :  `표준출력` 
     `파일` 실행 시 발생하는 `로그`들을 `output.log`라는 이름으로 저장
            <SPAN>
 ▶ `&` : `end`
              <br>
>- **`appleboy/ssh-action 라이브러리` 를 통해 `SSH 원격접속` 후 `EC2 인스턴스` 내부에서 수행할 `명령어`를 정의**
   。 `SSH 원격접속` 시 필요한 `인증정보`를 `Git Repository - Actions`의 [secrets 변수](https://velog.io/@wjdtn747/GitHub-Actions-%EB%82%B4-%EB%85%B8%EC%B6%9C%EB%90%98%EB%A9%B4-%EC%95%88%EB%90%98%EB%8A%94-%EB%AF%BC%EA%B0%90%ED%95%9C%EA%B0%92%EC%9D%84-%EB%B3%80%EC%88%98%EB%A1%9C-%EC%A7%80%EC%A0%95%ED%95%98%EC%97%AC-%ED%99%9C)로 등록하여 저장
              <SPAN>
。`host` : `EC2 IP주소`
              <span>
。`username` : `EC2 User명` 
  ▶ ( ex. `Amazon Linux AMI` : `ec2-user` , `ubuntu` : `ubuntu`  )
              <span>
。`key` : `EC2 비밀키` ( `.pem` )
  ▶ `파일` 내 `-----BEGIN RSA PRIVATE KEY-----`, 
`-----END RSA PRIVATE KEY-----`를 포함하여 저장
 ![](../images/3a13f41f7212342cc41a0083b773d1854ba537c0c36681509e3fbf90f6a0171a.png)
                ▶ 등록된 `EC2 IP주소` 및 `인증정보`를 기반으로 `Github Actions`에 의해 `원격접속`을 수행
<br>
 >- **작성한 `yml파일`을 `Git Repository`로 `git push` 및 정의된 `워크플로우` 실행**
。 이후 `main 브랜치`에 `git push`를 수행 시 **자동으로 `EC2`로 `SSH`로 `원격접속`하여 정의된 `명령`을 자동으로 수행**
![](../images/efbd29642185ca8369a5ff1eacb44ffb2b6378f914ace0c3db02e4caf1ba30db.png)
<span>
。이후 `프로젝트`를 수정 후 `원격 Git 레포지토리`로 `git push`를 수행하는 경우 `GitHub Actions`에 의해 자동으로 `EC2 인스턴스` 내부로 `SSH 원격접속`하여 `git pull` 및 `프로젝트`를 `재빌드` 후 재실행
![](../images/c1af7bd7c4294fb4abc4215fc8f6912cb175f098c8c74a4c5bb616e8af9e3262.png)
▶ `컨트롤러` 수정 후 `원격 레포지포리`에 `git push`를 수행 시 `EC2 인스턴스` 내부 `프로젝트`도 자동으로 `git pull` 및 `재빌드` 
  <br>
>- **`.gitignore`에 등록된 `파일`을 대상으로 `CI/CD` 수행**
[Github Actions - .gitignore에 정의된 스크립트파일을 CI/CD로 관리](https://velog.io/@wjdtn747/Github-Actions-.gitignore%EC%97%90-%EC%A0%95%EC%9D%98%EB%90%9C-%EC%8A%A4%ED%81%AC%EB%A6%BD%ED%8A%B8%ED%8C%8C%EC%9D%BC%EC%9D%84-CICD%EB%A1%9C-%EA%B4%80%EB%A6%AC)
<br>
  >> **작성된 `테스트코드`의 `테스트`를 통과하지 못할 때 `CI/CD`를 수행하는 경우**
  ![](../images/e30a4879178251681a3adc051f386c501e4dbd5ead4a9ea3a33f05606103baef.png)
。`테스트코드`에서 `Exception`이 발생하도록 설정 후 `git push`를 수행하는 경우
  ![](../images/2545a64e4611d35da945010235c2a5bec09bedddfb61fc2898b0e65e9fe12a61.png)
  。`워크플로우.yml 파일` 내 정의된 **`./gradlew clean build`에서 `테스트 코드` 검증**
 ▶  `테스트 코드`를 통과하지 않을 경우 `재빌드`를 차단 및 기존 `빌드파일`을 재구동
  <span>
 。**`테스트`를 통과하지 못할 경우 `재빌드`를 차단하여 안정성 향상**
  
  
  
  

  
  