---
title: AWS - CloudFront 개요 ( CDN )
date: 2026-05-20 15:16:26 +0900
categories:
- 클라우드 / AWS
tags: []
permalink: /posts/aws-cloudfront---cdn-86eedea06eba/
math: true
render_with_liquid: false
velog_id: 5ed4c747-9e1e-4719-a854-ae95403ca35f
last_modified_at: 2026-08-09 15:19:52 +0900
image:
  path: /assets/images/velog/8e6350914ee5b60e10373b3a13fe37e2758547a0bd1c29dd41d5449427f47116.png
fa50_velog: true
fa50_links: {"AWS-CloudFront-Origin": "/posts/aws-cloudfront-origin-ce816787e2ba/", "웹-관련-기초-정의": "/posts/velog-be6100587bf0/"}
---
> **`CDN` ( Content Delivery Network )**
。사용자에게 `Static Resource` ( `웹페이지`, `이미지`, `동영상` 등 )을 빠르게 전달하기 위해 전 세계에 여러 `Edge Server`를 구성하고 `Resource`를 `분산 저장`하는 `네트워크 시스템`
▶ 각 `Edge Server`는 `캐시서버` 역할을 수행
<SPAN>
。`웹 서비스`에서 `이미지 / 동영상`을 제공 시 반드시 사용
<span>
。 먼 `지역`에 있는 `원본 서버` 대신 `사용자`와 가까운 `서버`에서 `자원`을 전달하므로 `네트워크 지연` / `응답 시간`을 감소 시킬 수 있음.
<br>
**`CDN 서버` 구성**
。`원본 서버` / `엣지 서버`로 구성
<BR>
>- **`원본 서버` ( Origin Server )**
。`원본 파일`을 저장하는 `서버`
▶ `AWS S3`, `Spring Server`, `Nginx 서버`... etc
<br>
>- **`엣지 서버` ( Edge Server )**
。전 세계 지역에 `분산 배치`된 `CDN 캐시 서버`
▶ `CloudFront`의 `Edge Location`에 해당
[Cache Hit / Miss](https://velog.io/@wjdtn747/%EC%BB%B4%ED%93%A8%ED%84%B0-%EB%84%A4%ED%8A%B8%EC%9B%8C%ED%81%AC-HTTP-Web-Cache)
<span>
**`Cache Miss`** : 
`Edge Server`에 `캐시 데이터`가 없어, `Origin Server`로부터 `데이터`를 조회하는 상태
<span>
**`Cache Hit`** : 
  `Edge Server`에 `캐시 데이터`가 존재하여 즉시 `응답` 가능한 상태





> **`CloudFront` 용어**
>- **[원본 ( Origin )](https://velog.io/@wjdtn747/AWS-CloudFront-Origin)**
。`원본 컨텐츠`를 저장하는 `서버`
ex ) `S3`, `EC2`
<br>
>- **`동작` ( Behavior )**
。`Host`에게 어떤 수단( `프로토콜` / `캐싱정책` / `로그` )으로 `컨텐츠`를 전달할 지 설정




> **`Amazon CloudFront`**
。`AWS`에서 제공하는 `CDN`( Content Delivery Network ) `글로벌 서비스`
  <span>
。`Edge Location`에 `Origin`의 `데이터`를 사전에 `캐싱`
▶ `원본 파일`이 변경되더라도, `캐싱`이 `만료`되지 않으면 `캐싱 파일`은 변경되지 않음. 
<SPAN>
。[`정적 컨텐츠` / `동적 컨텐츠`](https://velog.io/@wjdtn747/%EC%9B%B9-%EA%B4%80%EB%A0%A8-%EA%B8%B0%EC%B4%88-%EC%A0%95%EC%9D%98) 모두 `호스팅` 가능
<span>
。해당 `컨텐츠`에 대한 `요청`이 수신된 경우 `캐싱`한 `컨텐츠`를 `응답`
▶ `Origin`의 `원본 컨텐츠`를 대신 `캐싱`
<br>
>- **`Distribution`**
。`CloudFront`의 `CDN 구분 단위`
▶ 여러 `Edge Location`으로 구성된 `컨텐츠 제공 채널`
<SPAN>
。하나의 `Distribution`은 최대 25개의 `Origin`을 가질 수 있다. 
<SPAN>
。`Distribution 단위`로 `고유 도메인 이름` 부여 가능
<br>
> **`CloudFront` 특징**
<br>
>- **`Origin 위치`와 `Host 위치`가 지리적으로 매우 먼 경우, `Host 위치`에 근접한 `Edge Location`에서 `캐싱`을 통해 빠르게 `컨텐츠`를 제공**
。`응답시간 / 네트워크 지연` 감소
▶ `서버`로부터 `데이터`를 `요청`하는 `서버`의 `과부하`를 줄일 수 있음.
<br>
>- **`Origin`에 `트래픽`이 집중되지 않으므로, `부하`가 많이 경감**
。`엣지 로케이션`이 `서버 부하`를 `경감`하는 역할을 수행


> **`CloudFront`의 비용**
。`CloudFront`를 통한 `데이터 송/수신` 시 `비용 발생`
<BR>
>- `프리티어`에서 무료 기능
。`매월 1TB`의 데이터를 `인터넷`으로 전송 
。`매월` `HTTP / HTTPS 요청 1000만건`
。`매월` `CloudFront`의 `Key/Value Store 조회 200만 건`
  。`무료 SSL 인증서`





> **`CloudFront`의 `캐싱 서버` 종류**
。`Edge Location`, `Distribution` , `Regional Edge Cache`
▶ `Edge Location` $\in$ `Distribution` $\in$ `Regional Edge Cache`
<br>
   >- **`엣지 로케이션` ( Edge Location = `PoP` : Points of Presence )**
      。`AWS`의 `CloudFront` ( = `CDN` ) 등의 `특정 AWS 서비스`들을 **`캐싱`**을 통해 `데이터`를 가장 빠른속도로 제공하기 위한 거점
     ▶ `Region / AZ`과는 달리 특정 `서비스`를 빠르게 제공하는데 초점.
<span>
。`CloudFront`을 사용하는 경우 `Origin`에서 `데이터`를 `캐싱`하여 저장 후 `데이터` 제공
![](../images/8e6350914ee5b60e10373b3a13fe37e2758547a0bd1c29dd41d5449427f47116.png)
▶  `검정` : `Host` / `파랑` : `Edge Location` / `주황` : `Origin`
<span>
。`엣지 로케이션`을 통해 `Origin`이 아닌, `Host`와 최근접한 `지역`에서 `캐싱 데이터`를 제공함으로써 `네트워크 지연`을 최소화
  ▶ `Origin`에 `트래픽`이 집중되지 않으므로, `부하`가 많이 경감 
<br>
>- **`Regional Edge Cache`**
。`Edge Location`의 `상위 단위`에 해당하는 `캐싱 거점`
▶ `Edge Location`이 `캐싱`하는 `상위 캐싱 거점`








