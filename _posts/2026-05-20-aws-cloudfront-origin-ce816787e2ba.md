---
title: AWS - CloudFront ( Origin )
date: 2026-05-20 17:11:29 +0900
categories:
- 클라우드 / AWS
tags: []
permalink: /posts/aws-cloudfront-origin-ce816787e2ba/
math: true
render_with_liquid: false
velog_id: 595869e7-e7cb-4004-b51e-b603af8f6c35
last_modified_at: 2026-12-11 16:30:45 +0900
image:
  path: /assets/images/velog/4970fde3fcfa3730199fd2a5f06f29fe5c0e19e0777c326e96240d24cf91b790.png
fa50_velog: true
fa50_links: {"AWS-S3-정적-호스팅-Static-Hosting": "/posts/aws-s3-----static-hosting-cf8e3c54df4a/"}
---
> **`원본` ( Origin )**
。`원본 컨텐츠`가 저장되는 `거점`
<span>
![](../images/4970fde3fcfa3730199fd2a5f06f29fe5c0e19e0777c326e96240d24cf91b790.png)
。`CloudFront`의 `단위 Distribution`는 최대 `25`개의 `Origin`을 가질 수 있다.
▶ `CloudFront`의 `Distribution`은 다양한  `EC2`, `S3`, `ALB`, `온프레미스 서버` 등을 가질 수 있다.
<BR>
> **`Origin` 종류** :
  。`S3 Origin`, `Custom Origin`


> **`S3 Origin`** :
。`S3 버킷` 내 `객체`를 `Edge Location`에 `캐싱`하여 `클라이언트`에게 빠르게 제공 가능
<br>
>- **`도메인 형식`**
。해당 `형식`으로 지정해야 `CloudFront`에 의해 `S3 Origin`으로 간주
  <span>
`{버킷명}.s3.{리전명}.amazonaws.com`
▶ 해당 `형식`으로 설정하지 않는 경우, `Custom Origin`으로 취급
<br>
> **`S3 Origin` 특징**
<span>
。**`POST / PUT` 등으로 직접 `S3`에 `컨텐츠 업데이트` 가능**
<span>
>。**`S3 접근 제한` 기능**
▶ `OAC` / `OAI`를 통해 `접근 제한` 가능



> **`Custom Origin`**
。`S3`를 제외한 모든 `Origin`
▶ `ALB`, `EC2`, [S3 정적 웹 호스팅](https://velog.io/@wjdtn747/AWS-S3-%EC%A0%95%EC%A0%81-%ED%98%B8%EC%8A%A4%ED%8C%85-Static-Hosting) , `HTTP Source`( `온프레미스 서버` ) 등으로 구성
<span>
。`HTTP / HTTPS`로 해당 `Origin`에 접근할 지 선택 가능
▶ `HTTPS` 설정 시 `HTTP`로 접근하는 경우 `HTTPS`로 `리디렉션`
<BR>
>- **`Origin Group`**
。여러 `Origin`으로 구성된 `그룹 단위`
▶ `Failover 시나리오`( `장애` 발생 시 `대체 시스템`으로 `자동 전환` )에 대응 가능

