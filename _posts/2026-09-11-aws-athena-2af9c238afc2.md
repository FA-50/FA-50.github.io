---
title: AWS - S3 ( Athena , Glue )
date: 2026-09-11 21:39:19 +0900
categories:
- 클라우드 / AWS
tags: []
permalink: /posts/aws-athena-2af9c238afc2/
math: true
render_with_liquid: false
velog_id: f4d9c26b-62d5-402a-81d6-63c401a72fcb
last_modified_at: 2026-12-11 16:30:49 +0900
image:
  path: /assets/images/velog/ac1165162c56b024675f35c5e53d5c045d13371b831a7f01a759adbb511d68c8.png
---

> **`Amazon Athena`**
>
> ![](/assets/images/velog/ac1165162c56b024675f35c5e53d5c045d13371b831a7f01a759adbb511d68c8.png)
>
> 。모든 `리전`의 `Amazon S3 버킷`에 저장된 `데이터`를 `SQL`로 직접 분석할 수 있는 `Serverless Query Service`  
> ▶ `RDS`나 `Redshift` 같은 `DB`로 `데이터`를 옮길 필요 없이, `Athena`를 통해 `SQL`을 그대로 실행하여 분석 가능
>
> 。`쿼리 결과`는 `S3 버킷`에 저장됨.
>
> 。`AWS 서비스`에서 발생하는 모든 `로그`를 `SQL 쿼리` 및 `분석`하는 용도로 주로 사용.
>
> > **`Athena` 특징**  
> > 。`CSV`, `JSON`, `ORC`, `Avro`, `Apache Parquet` 등의 다양한 `형식`을 지원하여 `쿼리` 가능  
> > ▶ `열 기반 데이터` 인 `ORC` 또는 `Parquet`를 사용하는 것을 권고
> >
> > 。`비용`은 스캔된 `데이터 용량`에 따라 `TB` 당 `$5`를 지불
> >
> > 。`Serverless 서비스` 이므로, `DB`를 `프로비저닝` 할 필요는 없음.
> >
> > 。주로 `Amazon QuickSight`와 함께 사용하여 `SQL`을 통해 `스캔`된 `데이터`를 `대시보드`로 시각화
>
> > **`Federated Query`**
> >
> > ![](/assets/images/velog/e5ea520088706b577a9997709a1a501dfb71bbb45a24a857576f0b8b167b37bf.png)
> >
> > 。`Athena`는 `S3` 뿐만 아닌,  `AWS Lambda`의 `Data Source Connector`를 활용하여 다른 `AWS 저장소` ( `Cloud Watch Log`, `Dynamo DB`, `RDS`, ... )의 `데이터`에 대해서 `SQL 쿼리`를 수행할 수 있음.  
> > ▶ 각 `서비스` 간 `쿼리`를 통해 `Join` 등의 실행이 가능

> **`Athena` 성능 개선**
>
> > **`SQL`을 통한 `S3 파일 스캔` 시 `Apache Parquet`과 `ORC`로 변환하여 필요한 `열`만 `스캔`하여 `비용 절감`이 가능.**  
> > 。 `AWS Glue`를 활용하여 `S3 파일`을 `Apache Parquet` 또는 `ORC`로 변환
>
> > **`bzip2`, `gzip`, ... 등을 활용해 `스캔`한 `데이터`를 `압축`하여 더 적게 검색**

> **`AWS Glue`**  
> 。`AWS`의 `Serverless ETL 서비스`  
> ▶ `ETL` ( Extraction, Transformation, Load ) : `추출 / 변환 / 적재`
>
> 。여러 곳에 `분산`된 `데이터`를 필요한 `형식`으로 가공 및 제공하는 `서비스`  
> ▶ `S3 파일`을 `Parquet` 또는 `ORC`로 변환하는데 유용하게 사용
