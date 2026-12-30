---
title: AWS - IAM ( User / Group / Role ) / AWS 정책
date: 2025-12-15 13:52:13 +0900
categories:
- 클라우드 / AWS
tags: []
permalink: /posts/aws-iam-d8fabb04cdc2/
math: true
render_with_liquid: false
velog_id: e2f33e5d-3d0a-4074-b784-9937457f32f4
last_modified_at: 2026-11-09 05:18:31 +0900
image:
  path: /assets/images/velog/7fbfd3e6e54e792e50f63098eedb9d3bdc5e53a93a715050c16cf2d5da519156.png
fa50_velog: true
fa50_links: {"AWS-계정-IAM": "/posts/aws---iam-7c789a7d08ff/", "AWS-실습-EC2에-권한-부여하기": "/posts/aws---ec2-ae6f45439a6a/", "Security-관련-기초": "/posts/security-49ec4af2b80f/"}
---
  > **`IAM` ( Identity and Access Management )**
 。`AWS`의 보안 및 관리를 담당하는 `글로벌 서비스`
 ▶ `AWS 서비스`와 `AWS 계정`에 할당된  `Resource`에 대한 `Access`를 관리하기 위한 기능
 ▶ `글로벌 서비스`이므로 전 `리전`에 대해서 적용 가능
 <BR>
  >- **`IAM` 주요 기능**
 。`AWS 계정` 관리 및 `Resource` / `AWS 서비스`에 대한 `권한` 제어
  ▶ 해당 `IAM User 계정`에 대해 `AWS 자원`에 대한 `Access`를 허용 및 거부 여부를 설정
  <SPAN>
  。`IAM User`, `Group` 생성 및 관리
    <span>
    。`계정 보안`을 담당
      ▶ `MFA`, `패스워드 정책` 등
   <BR>
  >- **`IAM 권한 검증 과정`**
  。`AWS 서비스` / `AWS Resource`를 사용 시 `IAM User`에 대해 다음 `검증 절차`를 수행
     <span>
     ex ) 특정 `IAM User 계정`이 `AWS EC2`를 사용하는 경우
<PSAN>
     1. 해당 **`IAM User 계정`에 `EC2`를 사용할 수 있는 `정책`이 부여**되어있는지 검증
       <SPAN>
     2. 해당 **`IAM User 계정`이 속한 `그룹`에 `EC2`를 이용할 수 있는 `정책`이 부여**되어있는지 검증
      
      
      
      
   > **`IAM` 구성**
    >- **`IAM User`**
      。실제 `AWS`를 사용하는 `개별 사용자`
         <span>
      。임의의 `IAM User`는 여러 `그룹`에 소속될 수 있다.
      <BR>
     >- **`Group`**
        。`IAM User`의 집합 개념
        ▶ 오직 `IAM User`만 포함가능하며 다른 `Group`을 포함할 수 없다.
        <SPAN>
        。`그룹`에 `정책`을 부여하는 경우 `그룹`에 속한 `IAM User`는 `그룹`에 부여된 `정책`의 `권한`을 상속받아서 사용가능
        ▶ `Linux`의 `user, group`과 유사
          <br>
     >- **`IAM Role`**
     。`AWS 인스턴스`에게 `AWS 서비스`를 사용할 수 있도록 일련의 `AWS 권한`를 정의하는 `임시 권한 집합`
▶ **`EC2 인스턴스`, `AWS Lambda` 등의 `인스턴스`에 적용하여 [권한부여](https://velog.io/@wjdtn747/AWS-%EC%8B%A4%EC%8A%B5-EC2%EC%97%90-%EA%B6%8C%ED%95%9C-%EB%B6%80%EC%97%AC%ED%95%98%EA%B8%B0)**
<span>
。`EC2 인스턴스`가 `RDS` 또는 `S3 버킷`에 접근할 수 있도록 `적절한 권한`이 부여된 `IAM Role`을 부여.
              ![](../images/458916b118b4e8ae452f9ae1ba196cdab02319c2727286876f6c542106452bb7.png)
          <span>
   。적용된 `EC2 인스턴스`가 실행중이더라도 동적으로 `IAM Role`에게 `권한`을 인가 or 제거가 가능
  ▶ 실행중인 `EC2 인스턴스`는 해당 설정이 동적으로 적용
              <SPAN>
    。**`권한`을 가진 `IAM Role`을 `EC2 인스턴스`에 설정하는 경우 `EC2 인스턴스` 내부의 `어플리케이션`도 동일하게 `권한`을 부여**
  ▶ `EC2 인스턴스` 내부 `어플리케이션`에서 `AWS 서비스`에 접근하여 해당 `권한`을 사용가능

              
              
> **`정책` ( Policy )**
     。`IAM User`, `Group`, `IAM Role`들이 수행 할 수 있는 `AWS 서비스`에 대한 특정 `권한`과 `조건`을 정의한 `JSON 문서`
<SPAN>
。`IAM User` 또는 `IAM Role`이 수행할 수 있는 `작업` 또는 `자원`에 `정책`을 지정 
   ▶ 해당 `Policy`를 통해 `AWS 서비스`에 `요청`을 수행할 `권한`을 획득
 ![](../images/1203e10cb79efe5fc57e23e0759fb52e315c4d3826cafb1f6fd454ffbcf22e40.png)
 。`정책`을 적용 시 `그룹`에 부여하여 해당 `그룹 내` `IAM User`에게 `상속`하게 하거나, 직접 `정책`을 `IAM User`에게 적용하는 `inline` 방식 존재
          <span>
          。 `권한` 설정 시 [최소 권한의 원칙](https://velog.io/@wjdtn747/Security-%EA%B4%80%EB%A0%A8-%EA%B8%B0%EC%B4%88)을 적용
            ▶ `사용자`가 필요 이상의 `권한`을 가지지않도록 방지 
            <br>
       > **`Policy`를 정의한 `JSON 문서` 구성**
            。다음 구성을 조합하여 각 `주체`가 수행가능한 `권한 내용`을 자세하게 정의
            <span>
            。각각의 `Statement` 내 `Sid` / `Action` / `Principal` / `Effect` / `Resource` / `Condition`을 지정
            ![](../images/eecc93c525283b333353dc4f09be706daee6d26ba4eac08af127cd9a575f9d9a.png)
      > **`Statement` 구성요소**
![](../images/c76b0c0e7cbf39b99e87fe6e9fcb052476bd9379d20e294959dfe8115ecbbcaa.png)
    >- **`Sid`** : 해당 `Statement`의 `식별자`
              <br>
     >- **`Action`** :
            。 `AWS 자원`에 대해 수행할 `기능`을 정의
            ex ) `"Acition" : [s3:"ListBucket"]` : `s3 서비스`에서 `Bucket`들을 나열할 수 있는 행동
            <br>
    >- **`Principal`** : 
           。해당 `Statement`의 `Policy`를 적용할 `IAM User / Group / IAM Role`을 정의
              ex ) `"Principal" : { "arn:aws:iam::123456789012:root" }` : 해당 `IAM User`에 대해 `Policy`를 지정
            <br>
      >- **`Effect`** : 
            ▶ `AWS 자원`에 대한 `Action`의 `허용`( `"Allow"` ) / `거부`( `"Deny"` )를 설정
           ex ) `"Effect" : "Allow"` : 허용
            <br>
       >- **`Resource`** : 
          、 `Action`이 적용될 `AWS 자원`을 설정
       ex ) `"Resource" : ["arn:자원명"]` : 해당 `ARN`에 해당하는 `AWS Resource`에 대해서
            <br>
     >- **`Condition`** : 
      。`정책`이 적용되는 `조건`
   ▶ `IP주소` / `시간대` / ... 등 에 대해서 조건을 설정 가능
    <br>
> **`Policy : AdministratorAccess`의 경우**
              ![](../images/4a4e6e850161e7ad8676376b5c9e0d1c911022e60a7adf751eabf06bfe2a6fe3.png)
▶ 모든 `자원`( = `*` )에 대해 모든 `행동` ( = `*`)을 허용
              
              
> **`AWS IAM` 사용 주의사항**
 >- **`최소권한의 법칙`을 통해 단순 `AWS 서비스` 사용 시 [Root User](https://velog.io/@wjdtn747/AWS-%EA%B3%84%EC%A0%95-IAM) 대신 `IAM User`를 생성하여 사용**
     。 `root user`의 사용은 반드시 지양해야하며, `admin` 역할의 `IAM User`를 생성하여 활용해야한다.
      <BR>
    >- **`물리적 사용자` 당 오직 하나의 `IAM User 계정`를 생성하여 사용**
  。새로운 `개발자` 발생 시 해당하는 `IAM User 계정`을 생성하여 제공
        ▶ 한 `개발자`에 다수의 `IAM User 계정`을 할당하지 않도록 설정
        <br>
  >- **`AWS 권한`을 `그룹 수준`으로 관리**
        。`IAM User`들이 소속된 `IAM Group`의 `정책`을 변경하여 `보안`을 `그룹 수준`으로 관리