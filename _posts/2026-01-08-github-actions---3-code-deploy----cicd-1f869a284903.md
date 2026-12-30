---
title: GitHub Actions 실습 3 - Code Deploy를 활용한 CI/CD 적용
date: 2026-01-08 17:35:16 +0900
categories:
- CI / CD , Github Actions
tags: []
permalink: /posts/github-actions---3-code-deploy----cicd-1f869a284903/
math: true
render_with_liquid: false
velog_id: 6f9b50bd-6676-472f-9be9-e0f2eb5f9c3a
last_modified_at: 2026-11-11 21:59:26 +0900
image:
  path: /assets/images/velog/883f832734fc55574eff906f75b6796b5c842ab7d60512ba2ced0dd96c368296.png
fa50_velog: true
fa50_links: {"AWS-CodeDeploy": "/posts/aws-codedeploy-e9efb14470d2/"}
---
> **`AWS CodeDeploy`를 활용한 방식의 특징**
。복수의 `서버`에 대해 `무중단 배포`를 포함한 `CI/CD`를 구축 시 손쉽게 적용 가능
▶ `서버`가 여러 대 이더라도 `AWS CodeDeploy`에 의해 복수의 `EC2 인스턴스`에 손쉽게 `무중단 배포` 및 `자동 배포`를 적용 가능
  <br>
>- **원리**
![](../images/a9902ce0f947643158343898f04826a7290df3f2c2ad65cc36eb26b1ddd77ea5.png)
1. `개발자`가 작성한 `소스코드`를 `원격 레포지토리`에 `Git push` 
<br>
 2. `Github Actions`에서 `push`를 감지하여 `워크플로우`를 통해 `빌드` 및 `테스트`를 수행 후 `AWS S3`에 `빌드 파일`을 전달
 <BR>
 3. `Github Actions`에서 [AWS CodeDeploy](https://velog.io/@wjdtn747/AWS-CodeDeploy)에 `배포`를 명령 
  <br>
 4. `AWS CodeDeploy`에서 `EC2 인스턴스`로  하여금 `AWS S3`의 `빌드 파일`을 다운로드 후 `배포`를 수행하도록 명령
 <BR>
  5. `CodeDeploy`의 명령대로 `EC2 인스턴스`에서 `AWS S3`의 `빌드 파일`을 다운로드 후 `배포`를 수행
  <BR>
>- **장점**
。`빌드 / 테스트 작업`을 `Github Actions`에서 수행하므로 `EC2 인스턴스` `운영` 중인 `서버`의 성능에 영향을 거의 주지 않으며 동시에 복수의 `EC2 인스턴스`에 대해 동시에 `CD` 적용 가능 
<BR>
  >- **단점**
  。`CodeDeploy`를 적용하면서 `인프라 구조`가 복잡해지면서 `관리 비용, 유지보수 비용, 난이도, 트러블 슈팅 어려움, 복잡도`가 증가
  
  
  
 > **`CodeDeploy 세팅` 및 `IAM` 설정**
 <BR>
 >- **`IAM 권한` 설정**
   。`CodeDeploy`에서 `EC2 인스턴스`, `ECS` 등으로 접근 시 사전에 `권한`을 할당해야한다.
<SPAN>
  。 `IAM -> 역할 생성`에서 `사용사례`에 `CodeDeploy`를 설정 및 `권한 추가`에서 권한설정 후 역할 생성
  ![](../images/883f832734fc55574eff906f75b6796b5c842ab7d60512ba2ced0dd96c368296.png)
  ![](../images/43e34bb9db3929581abb26906d7a759eaa7becc668c5c0b30b787365c4c9c2b5.png)
<br>
>- **`CodeDeploy` 설정**
25년 7월 이후로 `프리티어`에서 `Code Deploy` 사용이 안됨.