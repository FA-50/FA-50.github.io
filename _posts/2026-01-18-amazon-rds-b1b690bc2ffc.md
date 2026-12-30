---
title: AWS - RDS
date: 2026-01-18 17:02:42 +0900
categories:
- 클라우드 / AWS
tags: []
permalink: /posts/amazon-rds-b1b690bc2ffc/
math: true
render_with_liquid: false
velog_id: ac46cfb0-97b9-4b8b-a740-3a86057d968a
last_modified_at: 2026-11-09 22:19:24 +0900
image:
  path: /assets/images/velog/4b577778eaa13e8893ab9208cf66f0c6e61c9a9413f8dc6539cd71ee1adc3d00.png
fa50_velog: true
fa50_links: {"AWS-VPC": "/posts/aws-vpc-70fd5ac9a3ac/", "성능-개선-방식": "/posts/velog-37984da16f6e/"}
---
> **`Amazon RDS` ( Relational Database Service )**
。`AWS`에서 `RDBMS`를 `EC2 인스턴스` 상에서 설치하여 제공하는 `PaaS 서비스`로서 `어플리케이션`에 활용하도록 자동화된 `빠른 성능, 고가용성, 암호화, 확장, 자동백업`을 제공
▶ `EC2`에서 `DB`를 설치하는 방식에 비해 `DB 관련 설정`을 자동으로 제공
<SPAN>
  。`클라우드 환경`에서 `RDBMS`를 쉽게 `설정 / 운영 / 확장` 할 수 있는 서비스.  
▶ `MySQL`, `PostgreSQL` 등 여러 `DB 엔진`을 지원
<SPAN>
 。`사용자`는 `RDS`로 직접 로그인이 불가능하므로 `DB SW 패치`, `관리` 등은 `AWS`의 역할임.
    ▶ `EC2`에서 `DB`를 설치하는 방식과 가장 큰 차이
  <SPAN>
  。`Public IPv4`를 부여하지 않는 경우 외부에서 접근이 불가능하므로 `Public IPv4`를 부여하여 `인터넷`에서 `DNS`를 통해 접근가능.
<SPAN>
。`DB 자동 백업` / `DB Snapshot` / `자동 SW 버전 패치` / `다중 AZ 배포` 등을 지원
    <SPAN>
   。`서브넷`과 `보안그룹`을 지정하여 `프로비전`을 해야한다
      <span>
   。**`RDS`의 중지는 가능하지만 약 7일 후에 자동으로 재 시작.**
    <br>
 >- **`RDS`는 `EC2 인스턴스`를 기반**
    。 `EC2 인스턴스`를 활용하므로 `Serverless`가 아니며 `VPC`내에서 `DB 서버`로서 구동
  ▶ `EC2 인스턴스` 기반으로 `Instance Family` 등도 지정하여 `프로비전` 할 필요가 존재.
          <SPAN>
 。`저장공간`은 `EBS`를 활용하므로`EBS type`을 지정해야한다.
        <SPAN>
     。`스냅샷`을 생성하여 `RDS`의 `백업`이 가능
<BR>
>- **`RDS`는 [Private Subnet](https://velog.io/@wjdtn747/AWS-VPC) 내부에 위치하도록 설정**
 。`외부`로부터 접근은 차단 및 동일 `VPC` 내부의 `어플리케이션 서버` 역할의 `EC2`에서만 접근하도록 설정
          
          






          
          
> **`RDS`의 `아키텍처`**
   ![](../images/c5cd0d4092cbaada72d1cccdb95ce30948b3feeccf9a8fda1ac2c760002e0950.png)
  。`VPC` 내에서 주 용도로 사용할 **`Primary RDS`와 `읽기전용` 용도의 `StandBy RDS`**를  각각의 `AZ`에 구성
       ▶ `Primary RDS`에 문제가 발생하는 경우 `Multi AZ`을 통해 `DNS`를 `StandBy RDS`로 변경     
       <SPAN>
   。개발자에 의한 `Standby RDS`는 접근이 불가능
         <BR>
>- **`RDS Multi AZ`**
  。2개 이상의 `AZ`에 걸쳐서 각각 `RDS`를 구축 및 `Primary RDS`와 별개의 `StandBy RDS`를 자동으로 `동기화`   
       ▶ **`RDS`의 안정성을 향상시키기 위한 용도**
![](../images/d5e36a7caa5ec5de5156ceaebd6fbce74705e080533445a60d08a84232626f42.png)
 ▶ `Primary RDS`에 장애 발생 시 자동으로 `Standby RDS`로 `DNS`를 변경
   <br>
>- **`읽기 전용 복제본`**
         。해당 `RDS DB`의 `읽기 전용 복제본`( = `StandBy RDS` )을 생성하여 `쓰기 작업`은 `Primary RDS`에서 수행하고 `읽기 작업`은 `StandBy RDS`에서 수행하도록 `부하`
         ▶ **`RDS 성능`을 향상시키기 위한 용도** [DB 읽기/쓰기 분리](https://velog.io/@wjdtn747/%EC%84%B1%EB%8A%A5-%EA%B0%9C%EC%84%A0-%EB%B0%A9%EC%8B%9D)
   ![](../images/1d9926a1b82b825a5d7be7311cd2c38325e571020ff8ca3b439d1dbe0a385122.png)
      。`Primary RDS`에 장애 발생 시 `StandBy RDS`으로 수동으로 `DNS`를 전환해야하는 단점이 존재.
   ▶ 해당 `안정성` 목적으로 사용 시 `RDS Multi AZ` 사용
      
           
           
 >- **`RDS Multi Region`**
  。다른 `Region`에 `비동기 복제`를 통해 통해 지속적으로 동기화하는 `DB 클러스터` 생성
 ▶ 주로 국가 간 서비스를 수행하는 경우 해당 국가에서의 `Latency`를 감소시키는 용도로 해당 국가의 `Region`에 동일한 `DB 클러스터`를 생성하여 감소     
   <br>
 >- **`DB Subnet Group`**
 。`RDS`가 `프로비전`되는 `서브넷`을 묶은 그룹
 <span>
  。외부에서 접근을 허용하기 위해서 `Public Subnet`으로 구성해야한다.
  ▶ 단 실무에서는 보안적인 이유로 `Private Subnet`을 사용
           <span>
  。`고가용성`의 이유로 최소 2개 이상의 동일 `Region`의 `Subnet`을 필요로한다. 
          <br>
  >- **`Parameter Group`**
。`RDS`를 `환경` ( = `dev`, `prod`, ... ) 에 따라서 정의된 `DB의 Parameter 설정`으로 설정하는 용도
   ▶ 동일한 `DB Parameter 설정`을 가지는 여러 `RDS`를 쉽게 가질 수 있다
    ![](../images/a542c0798fe6e8e826cbe894f45f3303c9a5ca5c3ac7de101051ea91ec3c8254.png)

           
           
          
> **`RDS`의 인증방법**
  >- **`유저/패스워드` 방식**
          <br>
  >- **`IAM`을 통한 `DB 인증` 방식**
         。`DB`를 `IAM User`의 `자격증명 / 역할`을 통해 관리가능
          
          
> **`RDS`에서 제공하는 `DB 엔진`**
    。`MS SQL Server`
   。`Oracle` / `Oracle OLAP`
     ▶ 위 `DB`들은 `오픈소스`가 아니므로 추가로 `라이선스 비용`을 부과
          <span>
。`MySQL Server`
。`PostgreSQL`
。`MariaDB`
 。`IBM DB2`
。`Amazon Aurora`
   ▶ `Amazon Aurora`는 `MySQL`과 `PostgreSQL`과 호환되므로 `Amazon Aurora`를 사용하는걸 권고
          
          
          
          
>**`Amazon Aurora`**
       。`AWS`에서 `클라우드 환경`에서 가장 효율적으로 사용할 수 있도록 구축한 `Serverless` `DB Engine`
   ▶ `RDS`와 달리 `EC2 인스턴스`등을 기반으로하는 `서버`를 필요로하지 않는다.
       <span>
 。`Amazon Aurora`는 `MySQL`과 `PostgreSQL`과 호환되므로 `Amazon Aurora`를 사용하는걸 권고