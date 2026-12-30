---
title: 'AWS - EC2 ( ENI , Elastic IP ) '
date: 2025-12-16 13:33:22 +0900
categories:
- 클라우드 / AWS
tags: []
permalink: /posts/aws-ec2-eni-elastic-ip-ab2dfa78cf49/
math: true
render_with_liquid: false
velog_id: c9120e8f-9c49-44ff-9d82-c5ac523e7dab
last_modified_at: 2026-11-09 05:11:21 +0900
image:
  path: /assets/images/velog/292940b60c7e3f0a3dad1b8b90475b89b5b746d7a14172cefc907caac67e3296.png
fa50_velog: true
fa50_links: {"컴퓨터네트워크-네트워크-계층": "/posts/velog-438af2e0e633/", "컴퓨터네트워크-데이터링크-계층": "/posts/velog-7233ff631dd3/"}
---
> **`ENI` ( Elastic Network Interface)** [데이터링크계층 - Network Interface](https://velog.io/@wjdtn747/%EC%BB%B4%ED%93%A8%ED%84%B0%EB%84%A4%ED%8A%B8%EC%9B%8C%ED%81%AC-%EB%8D%B0%EC%9D%B4%ED%84%B0%EB%A7%81%ED%81%AC-%EA%B3%84%EC%B8%B5)
。`EC2 인스턴스`의 `가상 NIC`이자 `VPC`의 `논리적 구성요소`
▶ `ENI`를 통해 `EC2 인스턴스`가 `네트워크`로부터 식별되어 `액세스`가 가능
▶ `NIC`로서 `IP 주소`와 `Mac 주소`를 포함
<SPAN>
  。`AZ` 단위로 적용 가능하며 다른 `AZ`에서 생성된 `ENI`를 활용할 수 없음.
  <SPAN>
  。`ENI` 생성 시 `기본값`으로 `AZ`의 `Private Network` 내부에만 통신가능한 `Private IP 주소`와 `Private DNS`가 생성
    ▶ `Elastic IP`를 추가 정의하여 `Public IP 주소`와 연동해서 활용
![](../images/1d544857535d8063751ceb9c41ed356bcb4c938cd6a2f7672a89daac4c5cd48c.png)
。`EC2 인스턴스` 생성 시 함께 `Public IP 주소`, `Private IP 주소`, `Private DNS`를 보유한 `Primary ENI`(`Eth0`)가 생성
    ▶ `EC2 인스턴스` 삭제 시 해당 `ENI`도 함께 삭제
  <SPAN>
 。단일 `EC2 인스턴스`에  여러 `ENI`를 연동하여 `Private IP 주소 + Elatic IP` 또는 `Public IP 주소`를 추가 가능
    <BR>
    >- **`ENI`의 `장애대응`**
。`ENI`는 `단일 인스턴스`에 종속된게 아닌 이동 가능한 `네트워크 인터페이스`
  ▶ **장애가 발생한 `EC2 인스턴스`의 `ENI`를 다른 `인스턴스`에 적용하여 `장애 대응`이 가능**
![](../images/3f1ef6b1685a91dd95ae330161b413a1ca742ab0b05d7dcc229d9d8d9ae06393.png)
    ▶ 다른 `EC2 인스턴스`에 장애가 발생한 `인스턴스`의 `ENI`를 적용하여 `장애 대응`에도 효과적으로 대응할 수 있음.
    
    
    
 > **`ENI` 생성 및 `인스턴스` 적용**
  <BR>
>- **`AWS콘솔 - EC2 - 네트워크 인터페이스` 진입 후 `네트워크 인터페이스 생성`**
    ![](../images/62c2b1dd890e8fa3039b9933b80479860a1998d1e2e8d68d4c90d221c16633d5.png)
  。`서브넷` : `ENI`를 적용할 `EC2 인스턴스`가 위치한 `AZ`의 `서브넷`을 선택
    <SPAN>
 。`프라이빗 IPv4 주소` : `ENI`에 할당할 `Private IP주소` 설정
      <SPAN>
   。`보안그룹` : `ENI`의 `보안그룹`을 설정
        <SPAN >
     ▶  `ENI` 생성 시 기본적으로 `AZ`의 `Private Network` 내부에만 통신가능한 `Private IP 주소`와 `Private DNS`가 생성
      <BR>
   >- **생성한 `ENI`를 `EC2 인스턴스`와 연결**
![](../images/ad295855541d273a3237296fdd1c6cb00bd9259324613b9829ba9c87ef4977fc.png)
        ![](../images/5fb78ad520eba16f85764207eb818ac1d3e7b84d795357ed9e49bc46bd77cb57.png)
。 `EC2 인스턴스`에 생성된 `ENI`가 연동됨을 관측 가능
  ▶ 해당 방식으로 여러 `ENI`를 정의함으로써 여러 `Private IP 주소 + Elatic IP` 또는 `Public IP 주소`를 추가 가능
    
  
  >[IPv4](https://velog.io/@wjdtn747/%EC%BB%B4%ED%93%A8%ED%84%B0%EB%84%A4%ED%8A%B8%EC%9B%8C%ED%81%AC-%EB%84%A4%ED%8A%B8%EC%9B%8C%ED%81%AC-%EA%B3%84%EC%B8%B5)
 >- **`Public IPv4 Address`** : 
    。`EC2 인스턴스`의 `ENI`에 할당된 공개 `IP 주소`
 ▶ 외부에서 해당 `IP주소`를 통해 `EC2 인스턴스`에 접근
  <SPAN>
  。`EC2 인스턴스`에 `서버 어플리케이션` 설치 시 `ENI`에 할당된 `Public IP Address`를 통해 해당 `서버 어플리케이션`에 `Access`가 가능.
    <span>
  。`AWS`는 `Public IPv4`에 시간당 `$0.0005`의 `요금 청구`
 ▶ `EC2 인스턴스` 임대 시 해당 `IPv4 주소 요금`까지 청구
  <br>
  >- **`Private IPv4 Address`** : 
    。`EC2 인스턴스`의 `ENI`에 할당되어 `EC2 인스턴스`의 `AZ`의 `Private Network` 내에서만 사용가능한 `IP Address`
      ▶ `인스턴스`의 `Private IPv4`는 `Public IPv4`와 달리 고정되어 재실행 시에도 변화하지 않음.
    
    
    
    
    
    
    
 > **`Elastic IP`**
    。특정 `EC2 인스턴스`에게 계정에 종속된 `고정된 Public IPv4 Address`를 제공하는 서비스
    ▶ ** `EC2 인스턴스`의 `Private IPv4 Address`를 연동하여 `인스턴스`를 `재시작`하더라도 변경되지 않는 계정에 종속된 `고정된 IP주소`를 제공**
    <SPAN>
   。`리전 단위`로 하나의 `인스턴스`에만 적용 가능하며, 계정 당 `Elastic IP`를 약 5개만 사용 가능
      ▶ 다른 `리전`으로 전환이 불가능
    <SPAN>
    。`EC2` 이외의 `AWS 서비스` ( `NLB` 등 )에도 사용가능
  <SPAN>
    。`Elastic IP`를 보유하기만해도 비용 발생
    ▶ `EC2 인스턴스`에 연결하지 않아도 요금이 청구되므로 삭제하는게 좋다.
  
    
    
> **`Elastic IP` 정의 및 설정**
 。`AWS 콘솔 - EC2` 접속 및 `EC2 인스턴스` `프로비저닝` 후 좌측 컨트롤패널의 `네트워크 및 보안 - 탄력적 IP`에 접근 후 `탄력적 IP 할당` 설정
    ![](../images/292940b60c7e3f0a3dad1b8b90475b89b5b746d7a14172cefc907caac67e3296.png)
![](../images/264e3d1f7ad2a496efabbcc1737a3a69b8f29751fcc2f9f64d1deb03031bd73f.png)
>- **생성된 `Elastic IP`를 `EC2 인스턴스`에 연결**
    ![](../images/27ed8df962eece0488bc8524c4fca17bc9db625a1311c00973483a94654ed85a.png)
![](../images/4fce794cc76f18d4cc5d1920b7f3f7ab05baa1426092e7d6b2779dbd8f2f0488.png)
![](../images/9d5d1904bb3ab836c43c66eb8e48d2cb1b44632c01c6439f4997b8c9dee2e86f.png)
。 이후 해당 `EC2 인스턴스`의 `ENI`의 `Public IPv4 Address`가 `Elastic IP`로 설정됨을 확인가능
    ▶ `EC2 인스턴스`를 중지 후 재실행하더라도 `Public IPv4 Address`는 해당 `Elastic IP`로 고정.
    <BR>
    >- **`EC2 인스턴스` 종료 및 `Elastic IP` 삭제**
    。`Elastic IP`는 보유하기만해도 비용 발생하므로 삭제.
      ▶ `탄력적 IP 주소 연결 해제 - 탄력적 IP 주소 릴리스`