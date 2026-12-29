---
date: 2026-12-28 11:57:39 +0900
render_with_liquid: false
permalink: /posts/amazon-kinesis/
title: "Amazon Kinesis"
categories: ["클라우드 / AWS"]
tags: []
math: true
---

> **`Amazon Kinesis`**
![image](https://velog.velcdn.com/images/wjdtn747/post/b0c37fe6-9c2c-4edd-89c0-527ccc4ddd6c/image.png)
。모든 `규모`의 `실시간 스트리밍 데이터`를 쉽게 `수집 / 처리 / 분석`하는 `서비스`
▶ `Amazon SNS / SQS`와 달리 `실시간 데이터`에 대해 적용
<br>
>- **`스트리밍데이터`**
。여러 `데이터 소스`에서 지속적으로 생성되어 연속적으로 전송되는 데이터
<br>
>- **`Kinesis Data Streams`**
<br>
>- **`Kinesis Data Firehose`**
>![image](https://velog.velcdn.com/images/wjdtn747/post/a0e0b729-d874-4c59-9e59-df01f15a63bd/image.png)
。`데이터`를 `수집/가공`하여 `공급자` ( `S3` / `RedShift` / `AWS OpenSearch` / `DataDog` 등 )에게 전송하는 `서비스`
▶ 주로 `로그` 등의 `데이터`를 수집하여 전달
<br>
>- **`Kineses Data Analytic Studio`**
![image](https://velog.velcdn.com/images/wjdtn747/post/2b1c7d96-c9d2-43de-8250-d515e045d0c1/image.png)
。`실시간 스트리밍 데이터`를 `시간 단위`로 `분석`하는 `서비스`
<br>
>- **`Kinesis Videos Streams`**
。`재생 / 분석` 및 `기계학습`을 위해 `미디어 스트림`을 `캡처 / 처리 / 저장`하는 `서비스`




> **`Kinesis Data Stream`**
。`스트리밍 데이터`를 수집하고 `처리 주체`에게 전달하는 `서비스`
▶ `로그 / 센서`  `많은 분량`의 `실기간 데이터`를 지속적으로 처리할 경우 사용.
。`작은 데이터`부터 거의 `무한 대 용량`을 처리 가능
。`고가용성`을 내부적으로 확보하므로, 별도로 `이중화` 등을 고려할 필요는 없음.

> **`Kinesis Data Stream 주요 구성요소`**
![image](https://velog.velcdn.com/images/wjdtn747/post/42d1fd5c-48ca-43ce-87f5-5b991267f6d5/image.png)
>- **`Data Stream`**
。`샤드`( Shard )로 구성된 `데이터 처리`를 위한 `스트림`
▶ 하나의 `파이프라인`이 아닌, `샤드`라고 하는 작은 여러 `파이프라인`으로서 구성되며, `샤드 단위`로 `데이터처리` 후 전달
  。`샤드` ( `Shards` ) : `Kinesis`의 `DataStream 처리단위`로서 일종의 내부 `파이프라인`
  。`스토리지` 기능이 기본적으로 내장되어있어 각 `데이터 레코드`를 저장하고 원하는 `타이밍`에서 가져와서 활용 가능 
  ▶ `24시간 ~ 1년 단위`로 데이터 저장`
<br>
>- **`데이터 레코드`** :
。`Kinesis`를 활용해 전송하려고하는 `데이터`
<span>
。`Sequence Number` : `샤드` 내 `파티션 키 단위`로 부여되는 `고유번호`
<br>
>- **`Producer`** : 
。`데이터`를 생산해서 `Kinesis`로 전달하는 `주체`
▶ `데이터 레코드`를 `키네시스`로 전달
<br>
>- **`Consumer`** : `데이터`를 `소비`하는 `주체`로서 `데이터`를 직접 처리하거나 다른 `주체`로 전달
▶ `Consumer 역할`의 `EC2`에서 `데이터 수신` 후 다른 `서비스` ( `S3` 등 )으로 전달
<br>
>- **`액세스 정책`** : `Kinesis`의 `접근`을 제어
![image.png](/assets/images/ink/5b32ad74d91df0a54d261762ae39ac115fe95438770c5acea9355024d7fbe950.png)
