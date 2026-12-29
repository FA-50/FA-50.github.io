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




> **`Kinesis DataStream`**
。`스트리밍 데이터`를 수집하고 `처리 주체`에게 전달하는 `서비스`
▶ `로그 / 센서`  `많은 분량`의 `실기간 데이터`를 지속적으로 처리할 경우 사용.
<span>
。`작은 데이터 ~ 무한대 용량`을 처리 가능
<span>
。`고가용성`을 내부적으로 확보하므로, 별도로 `이중화` 등을 고려할 필요는 없음.
<span>
。`KMS`를 활용한 `Server-Side 암호화` 지원
<span>
。`IAM Resource 기반 정책`으로 `권한 부여` 가능
<br>
>- **`CloudWatch`를 통해 다양한 `지표`를 수집 가능**
<span>
`Basic Mode` : `기본 지표 수집 모드`
▶ `DataStream 단위 지표`를 `1분 단위`로 수집
<span>
`Enhanced Mode` : `추가 비용`을 요구하는 `수집 모드`
▶ `샤드 단위 지표`를 `1분 단위`로 수집 


> **`Kinesis Data Stream 주요 구성요소`**
![image](https://velog.velcdn.com/images/wjdtn747/post/42d1fd5c-48ca-43ce-87f5-5b991267f6d5/image.png)
。`Producer / Consumer / DataStream / DataRecord` 로 구성
<br>
>- **`액세스 정책`** : 
。`Kinesis`의 `접근`을 제어

> **`Data Stream`**
。`샤드`( Shard )로 구성된 `데이터 처리`를 위한 `스트림`
▶ 하나의 `파이프라인`이 아닌, `샤드`라고 하는 작은 여러 `파이프라인`으로서 구성되며, `샤드 단위`로 `데이터처리` 후 전달
<SPAN>
。`DataRecord`의 `Partition Key`를 기반으로 수신할 `샤드`를 결정하여 `샤드 단위`로 `데이터` 처리를 수행
<span>
  。`스토리지` 기능이 기본적으로 내장되어있어 각 `데이터 레코드`를 저장하고 원하는 `타이밍`에서 가져와서 활용 가능 
  ▶ `24시간 ~ 1년 단위`로 `데이터 저장`가능 및 `SQS`와 달리 기간 내 `데이터 재조회` 가 가능
<br>
 >- **`샤드` ( `Shards` )** : 
。`Kinesis DataStream`을 구성하는 `처리단위`로서 일종의 내부 `파이프라인`
▶ `Data Stream`의 `처리 가능 용량`은 보유한 `Shard`의 합으로 계산
<span>
。`OPEN / CLOSED / EXPIRED 상태`로 관리됨
<SPAN>
。`읽기 성능` : 초당 `5개 트랜잭션 / Sec`, `2MB / Sec`
。`쓰기 성능` : `1000 Data Record / Sec` , `1MB / Sec`
ex ) `DataStream`이 `10개 샤드`로 구성 시 `읽기 성능 : 50개 트랜잭션 / Sec`, `20MB / Sec`을 사용 가능
<span>
。`Reshard`를 통해 `샤드 숫자`를 조정
▶ `Reshard` : 2개로 `분할/병합`하는 `Split / Merge` 작업
<span>
。`Reshard` 수행 시 새로운 `샤드`가 `Open 상태`로 생성되어 `기존 샤드`에서 수신되고있는 `DataRecord`를 수신
▶ `기존 샤드`는 `Closed 상태 -> Expired 상태`로 전환
![image.png](/assets/images/ink/75a8aa90376d63dda10e64ae0725d4b1fae4ffd8f645e10cf98222972bb32318.png)
![image.png](/assets/images/ink/e8384e6277ae009dee32c93d8c2f9890f83f918be1d616108efa1786ddf61b8d.png)
▶ `샤드 1`의 경우 과도한 `DataRecord`가 전송되고 있으므로, `Split`을 통해 2개의 `샤드`로 `Resharding` 수행.
▶ `샤드 3/4`의 경우 적은 `DataRecord`가 전송되고 있으므로, `Merge`를 통해 1개의 `샤드`로 `Resharding` 수행.
>> **`DataStream`의 `Capacity Mode`**
>>- **`On-Demand`** : 
。해당 `DataStream`의 `샤드`를 `수요`에 따라 자동으로 `증설`하도록 설정
▶  사용한 `데이터 용량` 만큼 비용 지불
<br>
>>- **`Provisioned`** : 
。`샤드 숫자`를 지정하고 사용하는 방식
▶ 해당 숫자의 `샤드`에 대해서만 `비용 지불`
<span>
。`On-Demand`보다 저렴하지만, `사용 용량`을 예측해야함.



> **`Data Record`** :
。`Kinesis DataStream`을 활용해 전송하려고 하는 `데이터`
![image.png](/assets/images/ink/0d2d21b38a5aff99273d063b1b8ee6b0cc96cc5bf0f653b908c8352f0f62c398.png)
▶ `Data Record`의 `Partition Key`의 `MD5 해시값`을 기반으로 `DataStream` 내 처리할 `샤드`를 설정
<span>
。`Sequence Number` : `샤드` 내 `파티션 키 단위`로 부여되는 `고유번호`


> **`Producer`** : 
。`데이터`를 생산해서 `Kinesis DataStream`으로 전달하는 `주체`
▶ `DataRecord`를 `DataStream`으로 전달
<br>
> **`DataRecord`를 전송하는 방법**
>- **`API`**
。`PutRecord / PutRecords API`를 통해 전달
<br>
>- **`KPL`( Amazon Kinesis Producer Library )을 통해 전송**
`KPL`  : `DataStream`에 `DataRecord`를 전송하기 위한 `라이브러리`
▶ `Retry / Batch 전송 / CloudWatch 모니터링` 등의 다양한 기능을 제공
<br>
>- **`Amazon Kinesis Agent`를 사용해서 전송**
。`Amazon Kinesis Agent` : `Java` 기반 `어플리케이션`


> **`Consumer`** :
 。`Shard`에서 처리된 `DataRecord`를 `소비`하는 `주체`
▶ `데이터`를 직접 처리하거나 다른 `주체`로 전달
<span>
ex ) `Consumer 역할`의 `EC2`에서 `DataRecord 수신` 후 다른 `서비스` ( `S3` 등 )으로 전달하는 역할을 수행
▶ 현재 해당 `전달 역할`은 `Firehose`가 수행하고 있음
<br>
> **`DataRecord`를 수신하는 방법**
>- **`KCL` ( Amazon Kinesis Client Library )를 활용하여 수신**
。`KCL` : `DataRecord 읽기`를 쉽게 수행하기 위한 `라이브러리`
▶ `DataStream 변경` / `데이터스트리밍 Loadbalancing` / `Resharding` 등 의 `다양한 로직`을 미리 구현







