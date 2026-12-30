---
title: AWS - Spot Instance  요금모델로 EC2 인스턴스 생성
date: 2026-04-13 12:12:13 +0900
categories:
- 클라우드 / AWS
tags: []
permalink: /posts/aws-spot-instance---ec2-9c01d854fea7/
math: true
render_with_liquid: false
velog_id: ba9cd4e8-8d1b-4f1f-977c-098aca23732f
last_modified_at: 2026-11-09 01:16:47 +0900
fa50_velog: true
fa50_links: {"AWS-EC2-요금모델": "/posts/aws-ec2-0d0cc7aa787c/"}
---


> **[Spot Instance](https://velog.io/@wjdtn747/AWS-EC2-%EC%9A%94%EA%B8%88%EB%AA%A8%EB%8D%B8) 요금모델로 `EC2 인스턴스` 생성**
<BR>
 >- **`EC2 - 스팟 요청`에서 `Spot Fleet Request` 생성**
  ![](../images/920aa27e31481d833409f8831c3789d00ed5bedc3db044f9f26f07113b847ac3.png)
。`시작 파라미터` : `EC2 인스턴스 옵션` 설정
  <SPAN>
。`추가 요청 세부 정보` : `Spot Fleet` 설정을 수행
▶ `시작 날짜 ~ 종료 날짜` 선택
    <span>
  。`목표 용량` : 유지할 `인스턴스` 수를 설정
      <span>
 。`할당방식` : `Spot Fleet 전략`을 설정
   ![](../images/1645e38b9c417505ebcf261efed9910f21daffea7e9de22effce23ca0908eb2b.png)

        
        