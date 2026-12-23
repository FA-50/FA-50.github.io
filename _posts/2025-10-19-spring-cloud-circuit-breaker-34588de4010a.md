---
title: Spring Cloud - Circuit Breaker
date: 2025-10-19 15:10:51 +0900
categories:
- Spring Cloud
tags: []
permalink: /posts/spring-cloud-circuit-breaker-34588de4010a/
math: true
render_with_liquid: false
velog_id: 4f9db1b6-a2ee-46f9-a7e0-c9e7b5f695ee
last_modified_at: 2026-12-15 22:54:08 +0900
image:
  path: /assets/images/velog/1d04c02eff8ba77f05906e6ef4ea905940d38147e03eec14494410f73243bad9.png
---

> **`마이크로 서비스` 간 `동기요청` 수행 시 문제점**
>- 특정 `마이크로 서비스`가 완전히 죽지않고 `좀비 상태`로서 작업처리가 `지연`이 되는 상황인 경우 
。다른 `마이크로서비스`에서 `요청`을 전송 시 `응답`이 지연되어 **같이 성능이 저하**되는 상황이 초래
▶ 완전히 `마이크로서비스`가 중단된 상태면 손쉽게 다른 `마이크로서비스`를 이용하면 되지만 `좀비상태`면 판단하기가 어렵다.
<span>
。 `서킷브레이커`를 사용하여 `마이크로서비스`의 `응답지연`이 지나치게 길어질 경우를 판단하여 해당 `마이크로서비스`에 `요청`을 전송하지 않도록 설정
>> **`좀비 상태`** : 
  。`시스템`이 완전히 죽지 않았으나 `응답 처리`가 극도로 느린 상태


> **`Spring Cloud Circuit Breaker`**
  ![](/assets/images/velog/1d04c02eff8ba77f05906e6ef4ea905940d38147e03eec14494410f73243bad9.png)
  。특정 `마이크로서비스`가 `과부하` 상태거나 `장애` 발생으로 인한 `좀비 상태`일때 `추가 요청`을 차단하고 `시스템`의 `안정성`을 유지하는 역할을 수행하는 `라이브러리`
  <span>
。`마이크로서비스`의 `동기 호출` 시 **`좀비 상태`의 `마이크로 서비스`를 판별 후 `요청`을 전송하지 않도록하여 `장애전파`를 예방**
  ▶ `마이크로서비스`의 `연쇄장애`를 통한 `성능저하`를 예방
    <br>
   >- **`Curcuit Breaker`의 3가지 상태**
 。`CLOSED` , `OPEN` , `HALF_OPEN`
    ▶ `실패 임계치`를 기준으로 `상태`가 결정
    ![](/assets/images/velog/fc8da1a8f15f18eab700215350fec5b5642bfcb769eb90cef26d16564826b621.png)
    >- **`CLOSED`**
    。`요청`의 실패율이 설정한 `실패 임계치`보다 낮은 상태
  ▶ 해당 `서비스`에 정상적으로 모든 `요청`을 전송
    <BR>
>- **`OPEN`**
      。요청의 `실패율`이 `실패 임계치`보다 높은 상태
      ▶ 해당 `서비스`로 `요청`을 전송하지않음
      <BR>
        >- **`HALF_OPEN`**
    。`OPEN` 상태 이후 일정 시간이 소요된 상태
        ▶ 이후 `요청`의 `성공 / 실패` 여부에 따라 `CLOSED / OPEN` 상태로 변경