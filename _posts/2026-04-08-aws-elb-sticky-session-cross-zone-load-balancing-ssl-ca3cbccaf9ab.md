---
title: 'AWS - ELB : ( Sticky Session, Cross-Zone Load Balancing, SSL 인증서)'
date: 2026-04-08 14:01:12 +0900
categories:
- 클라우드 / AWS
tags: []
permalink: /posts/aws-elb-sticky-session-cross-zone-load-balancing-ssl-ca3cbccaf9ab/
math: true
render_with_liquid: false
velog_id: 75adb4b5-993f-4410-8af3-b80548dfbb2a
last_modified_at: 2026-12-15 02:16:38 +0900
fa50_velog: true
fa50_links: {"HTTPS": "/posts/https-504f334f3406/"}
---
  > **`Sticky Session` ( Session Affinity )**
      ![](../images/7d7ffa2b6af34ef4bc0888fc0a3357e1b5e32499af3bae560abc43c1a45434d3.png)
  。`클라이언트`가 `쿠키`를 `요청`에 포함하여 `ELB`로 복수의 `요청`을 전송 시 `쿠키`를 기반으로 항상 동일한 `인스턴스`가 `응답`하도록 하는 `ELB`에 설정하는 기능
   ▶ 동일한 `인스턴스`에 항상 연결될 수 있도록 하여 `세션 데이터`를 잃지 않도록 하는 용도로 사용
      <span>
。 `쿠키`에는 `만료 일자`가 포함되며 `만료`되는 경우 다른 `EC2 인스턴스`로 `리디렉션`
      <SPAN>
   。단, 일부 `인스턴스`에 `Sticky`한 경우 `EC2 인스턴스`의 `부하`가 `불균형`해 질 수 있음.
        <BR>
> **`Sticky Session`의 `쿠키 유형`**
          <br>
>- **`Application-based Cookie`**
    。`쿠키`의 `지속 기간`을 `어플리케이션`에서 지정하는 `쿠키`
          <span>
 **`Custom Cookie`**
  。`대상그룹`( =`어플리케이션`) 자체에서 생성하는 `사용자 정의 쿠키`
  ▶ `어플리케이션`에서 필요로 하는 모든 `사용자 정의 속성`을 포함
          <span>
。`쿠키 이름`은 각 `대상 그룹` 마다 개별적으로 지정해야함
            <br>
  **`Application Cookie`**
  。`어플리케이션`에서 `지속 시간`이 결정되고, `ELB` 자체에서 생성되는 `쿠키`
   <BR>
  >- **`Duration-based Cookie`**
  。`쿠키`의 `지속 시간`이 `ELB` 자체에서 결정되어 생성되는 `쿠키`
            
     
     
> **`Cross-Zone Load Balancing`**
 。각각의 `ELB 인스턴스`에 등록된 모든 `EC2 인스턴스`에 `가용영역`과 `ELB`에 상관없이 `부하`를 고르게 `분산`하는 기능
     ▶ `ALB`에는 기본적으로 `활성화`되고, `NLB`와 `GLB`는 `비활성화`.
![](../images/a3b46b0890788aacf0dcc104ac327b588a98c585569b900ffcef8e1628a152c7.png)
   ▶ `Cross-Zone Load Balancing`이 적용된 경우, `클라이언트`로 부터 각각 `트래픽`을 절반씩 `ALB 인스턴스1, 2`로 `요청`하더라도 `ALB`는 모든 ( = 10개) `인스턴스`에 `트래픽`을 고르게 `분산`
            
     
     
     
     
 > **`ELB`와 `TLS 인증서`**
   [SSL/TLS](https://velog.io/@wjdtn747/HTTPS)
  。`ELB`는 `X.509 인증서` ( = `SSL/TLS 서버인증서` )를 사용.
  ▶ `AWS`에서는 `ACM`( AWS Certificate Manager )를 통해 `인증서`를 관리
 <BR>
>- **`SNI` ( Server Name Indication )**
   。여러 개의 `SSL 인증서`를 하나의 `웹 서버`에 `로드`하여 `웹 서버`가 여러 개의 `웹 사이트`를 지원하도록 지원.
   <span>
    。새로 도출된 기능으로서 `ALB`, `NLB`, `CloudFront`에만 적용됨