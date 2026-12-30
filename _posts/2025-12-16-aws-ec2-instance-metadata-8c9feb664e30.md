---
title: AWS - EC2 User Data ( Instance Metadata )
date: 2025-12-16 14:28:10 +0900
categories:
- 클라우드 / AWS
tags: []
permalink: /posts/aws-ec2-instance-metadata-8c9feb664e30/
math: true
render_with_liquid: false
velog_id: 5c87cbe5-4270-45a9-acb2-f9c0bfc28fa8
last_modified_at: 2026-11-15 04:36:31 +0900
image:
  path: /assets/images/velog/56af3109f19e6ed9cef6c3b7152f46a55f64bb1633ef813f2aa96b06e7097fec.png
fa50_velog: true
---
> **`EC2 User Data`**
。`EC2 인스턴스`의 최초 실행 또는 재부팅 시 지정한 `셸스크립트`( = `EC2 User Data Script` )를 실행하도록 하는 `부트스트랩` 역할의 `서비스`
▶ `EC2 인스턴스`가 새로 생성되어 `부팅` 시점에서 필요한 `설정`을 정의한 초기화 용도의 `User Data Script`를 실행
<SPAN>
 。주로 `초기 세팅` 목적으로 `EC2 인스턴스`의 `보안설정` / `외부 패키지 다운로드 및 설치` / `어플리케이션 실행` 등 `EC2 인스턴스` 실행 시 필요한 동작을 정의한 `코드`를 `스크립트`에 정의
  ▶ `Spring`에서 `H2 DB`의 `data.sql` 같은 느낌.
<SPAN>
  。`EC2 User Data Script`의 경우 `Root 계정`에서 실행되므로 모든 `스크립트 명령어`는 `sudo`로 실행
  <span>
。`Amazon EC2 Instance Metadata`를 통해 설정
<BR>
  >- **`User Data` 활용**
  。`EC2 인스턴스` 생성 시 `고급 세부 정보` 내 존재하며 `인스턴스`의 `생애주기` 중 오직 `부팅`시에 한번만 사용됨
![](../images/21f4c6fdf756239b82548e9da5123112afb94f2066b20f9dd858fcdd21e33c4d.png)
▶ `EC2 인스턴스` 생성 시 `AMI`를 `Amazon Linux`로 설정 후, 다음 `리눅스 코드`를 `User data`를 입력 시 `인스턴스` 생성과 동시에 해당 코드를 실행
  
  

> **`EC2 Instance Metadata`**
。`프로비저닝` 중인 `EC2 인스턴스`의 `속성` 및 `정보 데이터`를 제공
  ▶ `AMI ID`, `IP 주소`, `EBS 매핑정보`, `보안그룹 연동`, `IAM 연동` 등
  <span>
 。`EC2 Userdata`를 통해 각 `EC2 인스턴스` 별 설정을 수행 시 활용 
  <span>
  。`프로비저닝` 중인 `EC2 인스턴스`의 `메타데이터`는 `IMDS` ( Instance Metadata Service )로 조회가능
 <br>
  >- **`Instance MetaData Service`**
    。`요청` 시 `Amazon EC2 Instance Metadata` 정보를 `응답`하는 서비스
    <SPAN>
    。`Instance MetaData Service V1` :
      별도 `보안인증`이 없는 `요청 / 응답` 방식
    <SPAN>
    。`Instance MetaData Service V2` ( `Default` ) : 
      `토큰` 기반 인증을 수행하는 `세션` 방식
   ▶ 우선 `토큰`을 `발급` 받은 후 `EC2 인스턴스`의 `메타데이터`를 조회
      
      
      
      
      
      
      
      
      
      
      
      
      
      
      
      
      