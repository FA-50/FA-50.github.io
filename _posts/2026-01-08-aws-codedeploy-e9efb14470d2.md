---
title: AWS CodeDeploy
date: 2026-01-08 17:35:08 +0900
categories:
- 클라우드 / AWS
tags: []
permalink: /posts/aws-codedeploy-e9efb14470d2/
math: true
render_with_liquid: false
velog_id: fb82939d-4735-4e3f-b120-e0c0727d59b0
last_modified_at: 2026-11-09 05:42:52 +0900
---

> **`AWS CodeDeploy`**
。`Amazon EC2`, `AWS Lambda` 등 다양한 **복수의 `VM`에서 `어플리케이션 배포`를 `자동화` 및 `무중단 배포`를 가능하게하는 `서비스`**
▶  수동으로 `EC2 인스턴스`의 `서버`에 접속해서 `배포`를 할 필요 없이 `AWS CodeDeploy`를 통해 `CD`를 구현하여 `배포`를 `자동화` 및 `무중단 배포`
 <span>
 。`CodeDeploy Agent`를 활용
    ▶ 사전에 `Outbound 443`이 열려있어야하며, `CodeDeploy 서비스`로 접근이 가능해야함.
<SPAN>
 。`S3`, `Github`, `Bitbucket` 등의 `Source`로부터 `배포`를 받아서 `EC2 인스턴스`에 `배포`를 대리로 수행
  ▶ `Github Actions`를 통한 `CI/CD` 구현시에서 주로 활용
       <BR>
 >- **`CodeDeploy` 구성**
         <span>
   **`Application`** : 
         。`CodeDeploy`의 구분단위
      ▶ `EC2 / On-Premise`, `Lmabda`, `ECS` 등의 `플랫폼`을 지원 
         <span>
   **`배포 그룹`** : 
           。`배포 대상`을 묶은 `그룹`
     ▶ `Application`( ex. `EC2 / On-Premise 어플리케이션` )의 종류에 따라 다른 구성을 적용하는 용도
    <span>
     。`그룹` 별로 별도로 `트리거`, `롤백` 등의 설정가능
   <br>
>- **`CodeDeploy`의 롤백**
  。`배포`에 실패하거나 `사용자`에 의한 `롤백` 기능 존재
      <span>
 **`자동 롤백`** : `CloudWatch Alarm`으로 `트리거`되어 특정 `임계치`가 넘는 경우 이전 버전으로 `롤백`
       <span>
 **`수동 롤백`** : 수동으로 `롤백`
         
         
      
   > **`AppSpec.yml`**
       。`CodeDeploy`에서 수행할 내용을 정의하는 `yml문서`
       ▶ `배포 방식`, 각 `Stage` 별 수행내용 정의
    
  > **`AWS CodeDeploy`의 `무중단 배포 전략`**
。`무중단배포` : `downtime`이 없음.
<span>
       。`In-Place`, `Rolling`, `Blue/Green`, `Canary`
       <span>
   。`EC2 인스턴스` / `On-Premise 방식` :
         `In-Place`, `Blue Green`
         <span>
  。`ECS` / `Lambda` : 
         `Canary`, `Blue Green`
       <br>
>- **`In-Place , Rolling 배포방식`**
 。`컴퓨팅 자원`의 업데이트 비율에 따라 `All-At-Once`, `Half-At-A-Time`, `One-At-A-Time`가 존재.
>>- **`In-Place 배포방식`** :
  ![](/assets/images/velog/4ff1807f5b7b6cb50c42a84658629b41b22fe2cdc212902a80c5453cfe01edec.png)
    。`인프라` 교체없이 기존 `인프라`에 `배포`된 `SW`를 `업데이트`하여 `프로비저닝`
       ▶ 기존 배포중인 `EC2`에 새로운 `SW`를 업데이트하여 다시 `배포`
       <span>
   。기존의 `인프라`를 그대로 재활용하므로 빠른 특징이 존재
    <br>
>>- **`Rolling 배포방식`**
    ![](/assets/images/velog/d1293cafec1f174afde485881001b1177a7002d96a2b35da1bc2c9b2fdb666b7.png)
    。점진적으로 기존 `인프라`를 제거 및 새로운 `인프라`로 업데이트된 `SW`를 추가하여 교체하면서 `프로비저닝`하는 방식
   ▶ 배포중인 기존 `EC2`를 삭제 및 새로운 `EC2`에 `SW`를 업데이트하여 `배포`
>- <br>
<br>
 >- **`Blue / Green 배포 방식`**
    ![](/assets/images/velog/f76716b4f613c63cd1f56a2fe2a4a25bdb5de1c63aa47e33747abd8396136f68.png)
 ![](/assets/images/velog/6f570b0c0680791e8ecf383bc906156dca4f022f05a0cadf590890c22f3279df.png)
 。기존 단위 `클러스터`( = `Blue` ) 내 `컴퓨팅자원`들을 완전히 별도의 새로운 `클러스터` ( `Green` )로 한번에 `프로비전` 및 `트래픽`을 교체하는 방식
         <span>
    。`Green`을 충분히 `테스트`할 수 있으며 `Green`에 문제 발생 시 `Blue`로 `Rollback`도 안정적으로 수행가능
           <span>
  。`트래픽` 중단을 최소화 할 수 있음.
         <span>
     。동시에 `Blue`와 `Green`의 `인프라`를 모두 유지하므로 비용이 많이 발생하는 단점이 존재
        <br>
   >- **`Canary 배포 방식`**
。`Blue/Green 배포`에서 일정비율로 `트래픽 전환`을 수행하면서 `클러스터`를 점진적으로 교체하는 방식
           ▶ 일정 비율의 `트래픽`을 점진적으로 전환하면서 `에러` 발생 시 다시 초기상태로 `Rollback`하여 `안정성` 향상
           <span>
    `X-Percent-Every-N-Minute` : 분당 몇퍼센트 비율로 교체
         <span>
   。`Green`으로 한번에 `트래픽`을 전환하는 `Blue/Green 배포` 방식보다 안정적이나 `배포`에 오랜 시간이 소요되는 단점이 존재
         