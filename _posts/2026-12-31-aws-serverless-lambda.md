---
date: 2026-12-31 15:56:28 +0900
render_with_liquid: false
permalink: /posts/aws-serverless-lambda/
title: "AWS - Serverless , Lambda"
categories: ["클라우드 / AWS"]
math: true
---
> **`Serverless`**
![image.png](/assets/images/ink/ed11f7fbe706d82f5edfb4832f1cae3e7b1f4bc0028c89e2b923fc45e986c592.png)
。`FaaS` ( Function as a Service )에서 확장된 개념으로서, `개발자`가 `서버`를 `프로비저닝`하지 않고, 오직 `코드 / 함수`만 작성하여 `서비스`를 구현하는 방식
<span>
。`서버 인스턴스`를 `동적 관리`할 필요없이 `스케일링` 등의 `서버 관리`는 `AWS`가 담당하고,  `개발자`는 `서비스 구현`에만 전념 가능한 장점이 존재.
<SPAN>
。 `AWS`는 `Lambda / DynamoDB / Cognito / API Gateway / S3 / Aurora / SNS / SQS ,...` 등의 `서버리스 서비스`를 제공




> **`AWS Lambda`**
。`서버`를 직접 `구축`하거나, `관리`할 필요 없이, `특정 이벤트`가 발생했을 때, 등록된 `코드`를 실행할 수 있는 `Serverless 서비스`
▶ `EC2 인스턴스`를 직접 `프로비저닝` 후 `Java` 등의 `어플리케이션 서버`를 구축할 필요 없이, 단순히 `비즈니스 코드`를 실행할 수 있는 장점이 존재.
<span>
。`On-Demand`로 요금이 청구되어, `Lambda 함수`가 실행되는 `횟수`와 `실행 시간`에 따라 `비용 청구`
▶ `100만건 요청` 당 `0.2불`이 청구
▶ `매월 400,000 GB/Sec`의 `사용량`이 `무료`로 제공되며, 이후 `60,000 GB/Sec` 당 `1불`이 청구
ex ) `Lambda 함수`가 `1GB RAM`을 사용하는 경우, `400,000초`까지의 `실행 시간`을 무료로 제공
<span>
。`사용량 급증`이 발생해도, `AWS`에서 자동으로 `스케일링`하여 `수요`를 `동적`으로 보완
<BR>
> **`AWS Lambda` 특징**
。`어플리케이션 서버`를 `상시 구동`할 필요가 없이 `어플리케이션 코드`를 실행 가능.
<span>
。`Lambda 함수` 당 최대 `10GB`의 `RAM`을 `프로비저닝` 가능.
▶ 이에 대응하여 `CPU / 네트워크 성능`도 함께 조정됨.
<span>
。다양한 `프로그래밍 언어`를 지원.
▶ `JS / Python / Java / C# / Powershell / Ruby` 및 추가 `커스텀 런타임 API`를 통해 다른 `언어`도 사용 가능




> **`AWS Lambda` 사용 사례**
。다른 `AWS 서비스`와 상당수 `통합`되어 있으므로, 다양한 `사용법`이 존재.
<br>
>- **`API Gateway`** : `Rest API 요청`을 생성하면서, `Lambda 함수` 호출
<br>
>- **`Kinesis`** : `Lambda`를 활용하여 `실시간 데이터 변환`을 수행
<br>
>- **`DynamoDB`** : `DB`에서 어떤 작업이 `트리거` 될 때 마다, `Lambda 함수` 호출
<br>
>- **`S3`** : `파일 업로드` 시 `AWS Lambda`를 사용한 추가 작업을 정의할 수 있음.
<BR>
>- **`CloudWatch EventBridge`** : `AWS 인프라` 상에서 어떤 `작용`이 발생 시 `Lambda 함수` 호출
<BR>
>- **`CloudWatch Logs`** :  `로그` 발생 시 `Lambda 함수`를 통해 원하는 `서비스`로 전달
<br>
>- **`SNS / SQS`** : 발생한 `메시지`에 따른 `처리`를 위해 `Lambda 함수`를 사용
![image.png](/assets/images/ink/de1fd84c29f6ce35eb44503e5ebde8fcd240034c8e8b561f4cb1b80ba433f924.png)
▶ `AWS S3`에 `이미지 파일 업로드` 시 `썸네일 생성 / 메타데이터 작성` 기능이 정의된 `Lambda 함수`를 호출하여 `추가 작업`의 `자동화`를 도출











