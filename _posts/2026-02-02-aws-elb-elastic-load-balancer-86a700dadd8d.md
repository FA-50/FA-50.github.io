---
title: AWS - ELB ( Elastic Load Balancer ), ( ALB, NLB, CLB, GLB )
date: 2026-02-02 15:59:44 +0900
categories:
- 클라우드 / AWS
tags: []
permalink: /posts/aws-elb-elastic-load-balancer-86a700dadd8d/
math: true
render_with_liquid: false
velog_id: 5ee267f0-f3e1-4c2f-ae96-0f0c5d04a85c
last_modified_at: 2026-12-21 14:55:29 +0900
image:
  path: /assets/images/velog/b38e1b832352987a47cf29af64178c2f44dae6a1c057221aaff72f0b3e63bae8.png
---

> **`ELB` ( Elastic Load Balancer )**
。둘 이상의 `가용영역`에서 `EC2 인스턴스`, `IP 주소` 등을 `대상`으로 등록하여 다수의 `네트워크 트래픽`을 `리디렉션`을 통해  `분산처리`하여 전달하는 `서비스`
▶ 주로 `부하 분산`을 목적으로 `고가용성`과 `장애내구성`을 확보하기위해 [AutoScailing Group](https://velog.io/@wjdtn747/AWS-AWS-AutoScailing) 와 함께 연동한 `아키텍처`를 구성해서 활용
<SPAN>
。`ELB`는 `AWS`에 의해 자체적으로 `업그레이드` 등 `유지 관리`가 수행되므로, 자체적으로 `로드밸런서`를 관리하는 것 보다 효과적.
<SPAN>
。`AWS`에서 `로드밸런서`가 `트래픽 분산`을 수행하기 위해 사용하는 `백엔드 자원 그룹`을 `대상 그룹`으로 사전에 지정해야한다.
![](/assets/images/velog/84ef014daa25fd6ad067e46d48ff794b068c20d6f4aefe44411644c3da62be42.png)
。`사용자`와 `EC2 대상그룹` 중간에 위치하여 `규칙`(`URL`, `Endpoint`)에 따라 `대상그룹`으로 `트래픽`을 중계
   ▶ `Private Traffic`과 `Public Traffic`을 구분 가능
<span>
  。다수의 `AWS 서비스`와 통합되어 `EC2`, `ASG`, `ECS`, `Cloud Watch` 등의 `서비스`에도 사용 가능.
<SPAN>
。`대상그룹` 내부 `인스턴스`에는 주기적으로 `Health Check`를 수행하여 `장애 발생` 유무를 판별
<SPAN>
  。`ALB`, `NLB`, .. 등의 종류가 존재
<BR>
>- **`클라이언트`에게 `DNS`를 통한 `ELB 엔드포인트`를 `노출`시켜서 해당 `엔드포인트`로 접속 시 `대상그룹`을 구성하는 `인스턴스`로 `라우팅`을 수행**
。`어플리케이션`에는 `ELB`의 `DNS`를 노출하고, `ELB` 이후의 `인스턴스`는 `캡슐화`되어 노출하지 않는다.
  ▶ `ELB` 이후의 `대상그룹`은 `Private Network`를 통해 통신
<span>
。`ELB`는 [Elastic IP](/posts/aws-ec2-eni-elastic-ip-ab2dfa78cf49/)의 할당이 불가능하여 `IP 주소`의 고정이 불가능하므로 항상 `도메인 주소` 활용
  ▶ 단 `Network Load Balancer`의 한해서만 `Elastic IP`의 할당이 가능
<br>
>- **`Load Balancer`의 `보안그룹`**
      ![](/assets/images/velog/6313fb5e74b2ac724627b4647aec1df6ff184882aa214384f9ba70244a43042f.png)
   。`클라이언트`에서 `ELB`의 `DNS`로 `Traffic`을 전송 시 `ELB`의 `보안그룹`을 통해 `Inbound Traffic`의 `허용 / 금지` 여부를 결정
![](/assets/images/velog/b38e1b832352987a47cf29af64178c2f44dae6a1c057221aaff72f0b3e63bae8.png)
▶ `사용자`가 `트래픽` 전송 시 `클러스터`를 구성하는 **`EC2 인스턴스 상태`를 `모니터링`하면서 `상태`가 양호한 `인스턴스`에 `트래픽`을 `라우팅`하여 전송** 후 `응답`을 `사용자`에게 전달
<BR>
>- **`Loose Coupling`** 
  。`사용자`는 `EC2 클러스터` 내 각 `EC2 인스턴스`의 `IP주소`와 `인스턴스 상태`를 알 필요없이 `ELB IP주소`만 가지고 통신을 수행
  ▶ `ELB IP주소`로 `트래픽` 전송 시 `상태`가 양호한 `EC2 인스턴스`로 `트래픽` 전송
<BR>
  >- **`Health Check`**
![](/assets/images/velog/6dfd525e629e7a605beb14f3323ff634fcd832ea8cc4eeef7a998bb2ae941dc1.png)
  。 `ELB`에서 `EC2 클러스터` 내 `인스턴스`에 해당하는 `포트`와 `엔드포인트`에 직접 `트래픽`을 발생 및 전송하여 `상태`를 확인하는 기능
  <span>
 。 `EC2 인스턴스`가 `Health Check Traffic`에 대해 `200 OK`를 응답하지 않으면, `ELB`에서 해당 `인스턴스`로 더이상 `트래픽`을 전송하지 않음.
  <BR>
 >- **`대상 그룹` ( Target Group )**
  。`ELB`가 수신한 `트래픽`을 `라우팅`할 `대상`의 집합
 ▶ `대상 종류` : **`EC2 인스턴스`, `ECS 인스턴스` , `IP 주소`( = `온프레미스 개인 서버` ), `Lambda` , `ALB`** 등을 `대상 그룹`으로 지정
    <span>
  。`ALB`는 여러 `대상 그룹`으로 `라우팅`이 가능
  <SPAN>
   。`대상`( `엔드포인트`, `도메인`, `IP주소`, ... ) , `프로토콜` ( `HTTP, TCP`, .. ), `트래픽 분산 알고리즘` 등을 설정
  ![](/assets/images/velog/aae58e31925bfcf4b6ddbbdd72943966d27468f18e9ef7eecb6ee0dca3c6641e.png)
。각각의 `대상그룹` 내 `EC2 인스턴스`들을 지정 및 `도메인`으로 구분
▶  `ELB`의 `리스너`에서 해당 `도메인`의 `서브도메인`으로 `대상그룹`을 구분하여 `트래픽`을 전송
  
  
  
  
  
  
 
  
  
  
 > **`ELB` 종류**
。`ALB`, `NLB`, `CLB`, `GLB`
 ▶ `ALB`를 많이 사용
 
    
  > **`ALB` : Application Load Balancer**
  。`어플리케이션 계층` 이하 전 `계층 정보`를 모두 포함하여 `트래픽 라우팅`의 `의사결정`을 수행하는 `로드밸런서`
  ▶ 주로 `어플리케이션 계층`의 `HTTP 프로토콜`을 사용한 `트래픽`을 처리
  ▶ 처리할 정보량이 가장 많아 똑똑하지만 느린 특징이 존재.
         <SPAN>
     。`Host` 간 다수 `어플리케이션`의 `라우팅`에 활용
           <span>
        。`단일 로드밸런서`만으로도 `컨테이너`, `ECS`를 사용해서 `Host`에서 구동 중인 여러 `어플리케이션`에 `부하`를 분산
    ▶ `ECS 인스턴스`의 `동적 포트`에 `리다이렉션`이 가능하여 `MSA` 또는 `도커 컨테이너 기반 어플리케이션`에 적합
         <span>
 。`HTTP`, `HTTPS`, `WebSocket 프로토콜`을 지원
  <span>
  ex ) `송신자`에서 전송한 `트래픽`의 `패킷` 내 `IP 주소 / Hostname` or `엔드포인트`( ex. `image.sample.com` or `URL/posts` )를 추출하여 분석 후 각각의 해당하는 `대상 그룹` ( ex. `이미지 서버` )으로 분산
 <BR>
   >- **`리스너` ( Listener )**
      。**`ALB`**에서 수신되는 `요청`의 `프로토콜 + 포트`를 기반으로 `조건`으로 구분하여 `규칙`에 따라 처리하는 `주체` 
    ▶ `ALB` 별로 최소 하나 이상의 `리스너`를 요구
![](/assets/images/velog/bf9591f6b76ff62b73daab45d655c5693e51c776b150930230d3c3003f1e7daf.png)
    ▶ `ALB Listener 1` : `HTTP + 8080`의 `요청`에 대해서 `Host = *.awsclassroom.kr & Source IP = 66.58.3.11`을 만족 시 `대상 그룹` 내 `상태`가 원활한 `EC2 인스턴스`로 전달 및 `Host = *.awsclassroom.kr`만 만족하는 경우 `404 NOT FOUND`로 응답
    <br>
  >- **`규칙` ( Rule )**
 	。`ALB`에서 `프로토콜 + 포트` 기준으로 분배되어 전달된 `리스너`에서 `요청`들을 수신하고 분배하는 기준이 되는 `규칙`
      <SPAN>
。 **`규칙`**은 **`조건` / `작업 유형` / `우선순위`** 로 구성
    <span>
   。단일 `ALB`에서도 `규칙`을 통해 많은 `프로젝트`를 `대상 그룹`으로 분리 및 `Hosting`하여 비용절감이 가능
      ▶ `ALB`에 전달되는 `요청`들을 `규칙`의 `조건`을 통해 `도메인`에 따라서 해당하는 `대상그룹`으로 `라우팅`하기 때문에 `프로젝트`가 많아도 `ALB`는 하나로 운용이 가능
      <BR>
>-  **`조건`** : 
     ![](/assets/images/velog/ab29cdfd1ecbe48c67b498c611abe942c44fec28515c18039adf43aec4240b00.png)
        。`요청`의 **`Host Header`, `HTTP Header`, `경로`( = `URI` ) , `QueryString`, `source IP` , `HTTP Method`** 등으로 `규칙`의 `조건`을 설정
   ![](/assets/images/velog/f358a8a3314f1bdaba605209fa5299d68f84733fd9bc5d26ace24db9fb1564c6.png)
▶ `IP주소 : 1.2.3.4`에 해당하면서 `URI : /image` 인 `요청`에 대해서
    <BR>
>- **`작업 유형`** : 
      。`조건`에 해당하는 `요청`을 설정된 `작업 유형` ( `forward`, `rediect`, `fixed response` )으로 처리
      <span>
。 **`forward`** : `요청`을 `대상그룹`으로 전달
  ![](/assets/images/velog/70cd0926f5a333f9c3aa1cbefc616186357d35a2849e133f200b2545d4944851.png)
        ▶ 전달할 `대상 그룹`은 각각 `가중치`( 0 ~ 999 )를 부여하여 최대 5개까지 지정가능.
        <span>
  。**`redirect`** : `요청`을 다른 `URI`로 전달
![](/assets/images/velog/81409d2d3d464484d8c4173e1c8e90320755120a64be516385dc72a198378a08.png)
   。**`fixed response`** : 고정된 응답 ( `Error Page`, `404 Not Found` 등 )으로 응답
      ![](/assets/images/velog/d9a4536413d0c459c4818dd5571154d8159340147e9de1754d2f3465c8f72eac.png)
    <BR>
>- **`우선순위`** : `요청`에 적용되는  `리스너` 내 `규칙`의 `우선순위`를 결정

      
  > **`NLB` ( Network Load Balancer )**
[OSI Model 4](https://velog.io/@wjdtn747/%EC%BB%B4%ED%93%A8%ED%84%B0%EB%84%A4%ED%8A%B8%EC%9B%8C%ED%81%AC-%ED%94%84%EB%A1%9C%ED%86%A0%EC%BD%9C-%EB%84%A4%ED%8A%B8%EC%9B%8C%ED%81%AC-%EA%B3%84%EC%B8%B5-%EC%BA%A1%EC%8A%90%ED%99%94)에 해당하는 `전송 계층` 이하 `계층 정보`를 모두 포함하여 `트래픽 라우팅`의 `의사결정`을 수행
    ▶ `TCP`, `TLS`, `UDP` `프로토콜`을 지원하며, `TCP / UDP 트래픽`의 빠른 `분산`이 가능 
      <SPAN>
    。`초당 수백만 건`의 `요청`을 처리할 수 있고, `지연시간`이 매우 짧은 특징이 존재
 ▶ `5계층 : HTTP`의 `ALB`에 비해 `4계층 : TCP / UDP`이므로 처리할 정보량이 적어 빠르다.
        <SPAN>
     。`AZ` 당 오직 하나의 `고정 IP`만 보유하며, `Elastic IP`를 지원
    ▶ `Elastic IP`를 할당받아서 `IP` 고정이 가능.
<BR>
>- **`NLB`의 `대상그룹`**
  ![](/assets/images/velog/6eaf307de6105f0eda416df8af5ca291880334439c31d27bead157dd9e9d7788.png)
  。`NLB`의 `대상그룹`으로 `EC2 인스턴스`, `하드코딩 Private IP`, `ALB`로 등록이 가능
  ▶ `NLB`로 전송된 `TCP / UDP 트래픽`을 `대상그룹`으로 `리디렉션`
  <SPAN>
  。`Private IP주소`는 `EC2 인스턴스` 또는 `온프레미스 개인 서버`의 `Private IP`로 등록이 가능.
  <SPAN>
 。`ALB`에 `NLB`를 활용하는 경우 `NLB -> ALB`로 배치하여 **`고정 IP주소`를 획득하는 용도로 사용**
    ▶ `NLB`를 제외한 `ELB`는 `Elastic IP`의 사용이 불가능하므로, `IP 주소 고정`이 불가능
    <BR>
  >- **`NLB`의 `Health Check`**
 。`어플리케이션`의 `상태 체크`를 위해 기존 `TCP`, `UDP 프로토콜`에 더하여 `HTTP / HTTPS 프로토콜`도 지원
 ▶ `NLB`는 외부의 `HTTP 트래픽`을 받지 못하지만, `EC2 인스턴스` 내 `어플리케이션`에 `HTTP 트래픽`을 발생 가능 
  
  
        
        
  > **`CLB` ( Classic Load Balancer )**
        。예전에 사용되던 `ELB Type`으로 현재는 사용하지 않는 기능

        
        
  > **`GWLB` ( Gateway Load Balancer )**
       。 `네트워크 계층`(L3) 이하 `계층 정보`를 모두 포함하여 `가상 Appliance`의 `배포 / 확장`을 위한 가장 최신의 `ELB Type`
   ▶ `IP 프로토콜` 등을 지원
   ▶ 모든 `ELB` 중 가장 낮은 수준에서 실행
      <SPAN>
  。`Transparent Network Gateway` : `클라이언트 - 서버` 간 모든 `네트워크 트래픽`이 `GWLB`를 통과하므로 분석
 ▶ 사전에 `보안적`인 이유로 `방화벽`, `침입 탐지` 등의 `트래픽`을 검증하는 `서비스`에서 주로 사용
  ![](/assets/images/velog/9b275f8032d04055de30adbb632684806e27f03f7e97d59dd986dc52b7179f1b.png)
  ▶ `GWLB`로 전송되는 모든 `트래픽`을 `검증 용도 대상그룹`에 우선적으로 `라우팅`하여 `검증` 후 다시 수신받아서 `대상그룹`으로 `분산`하도록 `리다이렉팅`
      
      

            
            
            