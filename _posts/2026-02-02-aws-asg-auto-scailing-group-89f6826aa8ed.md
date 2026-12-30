---
title: AWS - ASG ( Auto Scailing Group )
date: 2026-02-02 15:00:17 +0900
categories:
- 클라우드 / AWS
tags: []
permalink: /posts/aws-asg-auto-scailing-group-89f6826aa8ed/
math: true
render_with_liquid: false
velog_id: be94ed47-9b90-40e9-8487-9f3a4b7fb80d
last_modified_at: 2026-04-30 20:50:56 +0900
image:
  path: /assets/images/velog/15829f764619705e7a223f4584471a844d7fad515e9d110c972e9fe28c20401e.png
fa50_velog: true
fa50_links: {"AWS-EC2": "/posts/aws-ec2-e9b7d01a9010/", "AWS-개요": "/posts/aws-cd3ced31568c/"}
---
> **`Auto Scailing`**
。`어플리케이션`을 `모니터링`하면서 `실시간부하`에 따라 `EC2 인스턴스`를 **동적으로 `Scale-in / out`하면서 `HW 자원`을 자동으로 조정하여 최대한 저렴한 비용으로 안정적인 성능을 유지**하는 서비스
▶ `웹사이트 방문자 수`를 통한 `부하`가 동적으로 변화 시 이에 대응하여 `인스턴스`를 추가로 `프로비저닝`
<span>
  。`AWS AutoScailing`은 `EC2`, `DDB`, `Aurora`, `ECS` 등을 지원
  
    

> **`ASG` ( `Auto Scailing Group` )**
    ![](../images/9d7a8161e7435214f0d0600ffc96edbe6724c74bc5fbdadd83b258b3db0766c2.png)
。[수평확장](https://velog.io/@wjdtn747/AWS-EC2)을 통해 `그룹` 내 `최소 / 최대 / 원하는 EC2 인스턴스 수`를 지정하여 구동중인 `EC2 인스턴스 수`를 설정된 `범위 내`로 `원하는 인스턴스 수`에 근접하여 유지하도록 `Scale-in / out`을 수행하여 보장하는 `서비스`
▶ `EC2 인스턴스`의 `안정성`과 [고가용성](https://velog.io/@wjdtn747/AWS-%EA%B0%9C%EC%9A%94)을 확보하는 서비스로서 `무료`
  <span>
 。`ASG`와 `페어링`하는 경우 모든 `EC2 인스턴스`가 `로드밸런서`에 연결되어 관리됨.
    <SPAN>
   。`EC2 인스턴스`가 `비정상`인 경우 종료 후 자동으로 대체할 새로운 `EC2 인스턴스`를 생성
      ▶ `ELB`와 연동하여 `Health Check`를 통해 `비정상 인스턴스`를 식별 후 `ASG`에 의해 `종료` 및 새로운 `인스턴스`를 `프로비저닝`
   <br>
  >- **주로 `Cloud Watch` 또는 `ELB`와 연계 **
![](../images/9ccefd23120ef9393f18d3684f066fae3f85dfba4e9fe03820a2787fd5f500bf.png)
   。 `Cloud Watch`에서 감지된 `Metric`( `평균 CPU` 등 )에 따라 발생하는 `trigger`를 기반으로 `ASG`가 `Scale-in / out`을 수행 가능.
      <span>
 ex ) `ASG`가 관리하는 `인스턴스 전체`의 `평균 CPU`가 과도하거나 적은 경우 `Cloud Watch`가 감지 후 `ASG`에 `trigger`를 작용 및 `ASG`는 `Scale out / in`을 수행
<br>
  >- **정확한 수의 `EC2 인스턴스`를 보유하도록 보장**
   。`ASG` 생성 시 `시작 템플릿` / `[최소 , 희망 , 최대 인스턴스 수]` / `스케일링 정책` 정의
          ![](../images/80bfb942a9609310e7437c1ff0f46efd26fde38f5a12541d326c766f36bf0108.png)
  。`AutoScailing`에 의해 자동으로 설정한 `[최소 , 희망 , 최대 인스턴스 수]` 범위 내에서 `희망 인스턴스 수`에 근접한 구동중인 `EC2 인스턴스 수`를 유지하도록 `EC2 인스턴스`를 `Scale-in / out`
     ▶ `EC2 인스턴스`들을 `모니터링`하면서 `Fail` 발생 시 `시작템플릿`을 기반으로 `EC2 인스턴스`를 `프로비저닝`
    <BR>
  >- **다양한 `스케일링 정책`에 따라 자동으로 적용**
   。`CPU 부하`에 따라 `인스턴스 크기` 조정
     <SPAN>
   。특정 시간에 `인스턴스 개수` 증가 및 다른 시간에 `감소`
       <SPAN>
   。`안정성`을 위해 `가용영역`에 `EC2 인스턴스`가 골고루 분산될 수 있도록 `EC2 인스턴스`를 분배 
         
         
         
         
         
         
         
         
  > **`EC2 Auto Scailing Group` 구성**
         <BR>
    >- **`시작 템플릿` ( Launch Configuration / Launch Template )**
。`오토스케일링`에 의해 `프로비저닝`될 `EC2 인스턴스`의 설정을 지정하는 `템플릿`
           <SPAN>
  ▶ `EC2 인스턴스` 생성 시 `옵션`을 설정
   ( `ELB`, `EC2 인스턴스 Type`, `AMI`,`EBS Volume`, `보안그룹`, `SSH Key Pair`, `IAM Role`, `VPC / Subnet`, `Instance Metadata`... etc )
    ![](../images/15829f764619705e7a223f4584471a844d7fad515e9d110c972e9fe28c20401e.png)
      ▶  `AutoScailing Group` 내 `EC2 인스턴스`들을 `모니터링`하면서 `Fail` 발생 시 해당 `템플릿`을 기반으로 `EC2 인스턴스`를 `프로비저닝`
         <br>
   >- **`모니터링` ( Monitoring )**
      。`EC2 인스턴스`의 `실행 시점`을 정의 및 상태 확인을 수행
      ▶ `CPU 점유율` 등의  `상태확인`을 하면서 `EC2 인스턴스`의 추가 실행시점을 결정
        <span>
      。각 `오토스케일링 정책`에 따라 실행
          ex ) `CPU 점유율`이 설정된 `%`를 초과하는 경우 추가로 `EC2 인스턴스`를 실행
         ex ) 2개 이상의 `EC2 인스턴스`가 요구되는 `스택`에서 하나가 `FAIL`인 경우 추가로 실행 
     <br>
 >- **`종료 정책`**
  。`EC2 인스턴스 수`를 줄이는 경우( = `scale in` ) 어떤 순서로 `EC2 인스턴스`를 종료할지에 관한 `정책`
          <SPAN>
       。`기본 종료 정책` : `EC2 인스턴스`가 2개 이상인 `AZ`을 구성하는 `인스턴스` 중 가장 오래된 `시작 템플릿`의 `인스턴스`를 삭제
           ▶ 동일한 `시작 템플릿` 기반의 `인스턴스` 인 경우 과금시간에 임박한 `인스턴스`를 우선하여 종료
          <SPAN>
     。이외 `Lambda`를 활용해서 `커스텀 정책`을 적용 가능
         
         
         
         
            