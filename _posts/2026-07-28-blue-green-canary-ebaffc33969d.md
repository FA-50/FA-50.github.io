---
title: 무중단 배포 전략 ( Blue Green / Canary )
date: 2026-07-28 17:03:29 +0900
categories:
- CI / CD , Github Actions
tags: []
permalink: /posts/blue-green-canary-ebaffc33969d/
math: true
render_with_liquid: false
velog_id: 9cbe0998-f841-4704-b3f0-4d6eaf2ef21d
last_modified_at: 2026-11-06 12:11:43 +0900
---

 > **`Blue / Green 배포 방식`**
    ![](/assets/images/velog/f76716b4f613c63cd1f56a2fe2a4a25bdb5de1c63aa47e33747abd8396136f68.png)
 ![](/assets/images/velog/6f570b0c0680791e8ecf383bc906156dca4f022f05a0cadf590890c22f3279df.png)
 。기존 단위 `클러스터`( = `Blue` ) 내 `컴퓨팅자원`들을 완전히 별도의 새로운 `클러스터` ( `Green` )로 한번에 `프로비전` 및 `트래픽`을 교체하는 방식
         <span>
    。`Green`을 충분히 `테스트`할 수 있으며 `Green`에 문제 발생 시 `Blue`로 `Rollback`도 안정적으로 수행가능
           <span>
  。`Downtime`이 없어 `트래픽` 중단을 최소화 할 수 있음.
         <span>
     。동시에 `Blue`와 `Green`의 `인프라`를 모두 유지하므로 비용이 많이 발생하는 단점이 존재
 <br>
>**`Nginx`에서의 `무중단배포` 예시**
           <span>
1. **`Blue 프로필` : `8081` , `Green 프로필` : `8082`**의 `컨테이너` 생성
▶ 이후 `포트 : 8082`의 `Green`이 모두 구동될 때까지 대기.
<span>
2. **`Green`의 `컨테이너`가 모두 구동된 경우, `nginx`의 `.conf 파일` 내 `포트`를 `8081`에서 `8082`로 변경 후 `Nginx 재구동`**
。이때, `nginx`는 매우 빠르게 종료된 후 재구동하므로 `무중단`과 큰 차이가 없음.
<span>
3. **`nginx`에서 `포트 8081`과의 연결을 `graceful`하게 끊고, 끊기 완료된 경우 `8081 어플리케이션`이 종료 및 `포트 8082`의 연결을 성립**



> **`Canary 배포 방식`**
。`Blue/Green 배포`에서 일정비율로 `트래픽 전환`을 수행하면서 `클러스터`를 점진적으로 교체하는 방식
           ▶ 일정 비율의 `트래픽`을 점진적으로 전환하면서 `에러` 발생 시 다시 초기상태로 `Rollback`하여 `안정성` 향상
           <span>
    `X-Percent-Every-N-Minute` : 분당 몇퍼센트 비율로 교체
         <span>
   。`Green`으로 한번에 `트래픽`을 전환하는 `Blue/Green 배포` 방식보다 안정적이나 `배포`에 오랜 시간이 소요되는 단점이 존재
         