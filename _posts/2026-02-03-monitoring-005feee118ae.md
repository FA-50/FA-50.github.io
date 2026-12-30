---
title: 모니터링 ( Monitoring )
date: 2026-02-03 12:52:22 +0900
categories:
- 백엔드 성능 개선 관련 지식
tags: []
permalink: /posts/monitoring-005feee118ae/
math: true
render_with_liquid: false
velog_id: 1d8852a1-2e4a-4909-b847-db079165754b
last_modified_at: 2026-07-10 05:37:32 +0900
fa50_velog: true
fa50_links: {"3-Tier-Arcitecture": "/posts/3-tier-arcitecture-a27e651c5e0a/", "Spring-Boot-Actuator": "/posts/spring-boot-actuator-73dde1523491/", "로그-개념": "/posts/velog-e5e56f21e6ff/", "병목현상-Bottleneck": "/posts/bottleneck-3f2dfa37ee8e/"}
---
  > **`모니터링` ( Monitoring )**
  。`시스템`의 `아키텍처` 상 `구성요소`가 어떻게 동작하고 있는지 `상태`를 관측하는 행위
 ▶  `CPU` / `Memory` / `TPS`의 확인이 핵심
 <span>
  。주로 **`시스템 자원`이 부족한 `계층`을 찾아서 개선하여 [병목현상](https://velog.io/@wjdtn747/%EB%B3%91%EB%AA%A9%ED%98%84%EC%83%81-Bottleneck )을 해결**
  ▶ 문제인식의 첫단계
  <span>
    。실제 `운영환경`에서 `모니터링 도구` ( ex. `Prometheus` / `Grafana` )를 활용해 `자원 사용량`을 관찰하며 [3-Tier Architecture](https://velog.io/@wjdtn747/3-Tier-Arcitecture) 상 `자원` ( `CPU`, `Memory` )을 어떻게 소비하는지 구체적으로 확인 가능
    <BR>
 >- **각 `계층`마다 주로 소비되는 `자원`이 다르다** 
          。해당 사항을 유념하고 `모니터링`을 수행.
          <span>
   `프론트엔드 : Presentation Layer` : 주로 `CPU`를 점유
   `백엔드 : Business Layer` : 주로 `CPU` / `Memory`를 점유
   `DB : Data Layer` : 주로 `Memory`를 점유
          ▶ 자세한건 [3-Tier Architecture](https://velog.io/@wjdtn747/3-Tier-Arcitecture)에서 확인
            
            
 > **`모니터링` 방식**
     。`로컬 / 클라우드 환경`에 따라서 구분
 <BR>
 >- **`로컬 모니터링`**
   。`로컬`에서 `도커`를 통해 여러 `컨테이너`를 각각 독립적인 `컴퓨터`처럼 `운영`하면서 `모니터링`
   <span>
  。주로 모든 `개발`이 완료된 경우 `성능 모니터링`의 용도로 활용
   ▶ `로컬`에서 모든 `컨테이너`를 띄워 `Prometheus / Grafana` 활용
   <br>
 >- **`클라우드 모니터링`**
   。각 구동중인 `AWS 인스턴스`의 `CPU / Memory 사용량`을 `AWS CloudWatch`를 통해 `모니터링`을 수행
    >> **`로컬 PC`는 `CPU`, `메모리` 성능이 제한적**
  。`로컬환경`에서는 `운영환경`과 동일 수준의 성능을 기대하기 어려우며 `부하테스트`를 수행 시 `HW 성능`이 부족해서 제대로된 `테스트`가 불가능할 수 있음.
     ▶ `운영환경`의 `성능이슈`를 `로컬`에서 예측이 어려움.
  <SPAN>
    。`운영환경`에서는 `클라우드 서버`, `로드밸런서` 등 `로컬환경`에 비해 여러  변수가 존재.
    ▶ 단순히 `로컬 환경`에서 작동이 잘된다고 `운영 환경`에서 동일하게 동작하지는 않는다.
   <span>
▶ 이러한 이유로 `클라우드 모니터링`을 수행
  
            
            
            
            
            
            
            
 > **`모니터링` 도구**
    。`서버 / 어플리케이션 / 네트워크` 등 `시스템 자원`에 대해 `CPU` / `Memory` / `TPS`와 같은 정보를 제공하는 도구
            <br>
>- **`Prometheus`**
   。`어플리케이션`등 여러 `Source`로부터 **노출된 [Actuator Endpoint](https://velog.io/@wjdtn747/Spring-Boot-Actuator)에서 주기적으로 `스크래핑`하여 `System Metric`들을 자동으로 수집 및 `시계열 데이터`로 변환하여 `시계열 DB`에 저장**하는 역할을 수행하는 `오픈소스 Tool`
     <br>
  >- **`Grafana`**
。`Prometheus` 등에서 수집한 `데이터`( = `Metric` )을 `대시보드` 형태로 시각화하는 `오픈소스 Tool`
  ▶ `Prometheus`, `ElasticSearch`, `MySQL`등과 연동이 가능
  <span>
。`시계열데이터`에 대한 `Metric`들을 한번에 볼 수 있는 `그래프`, `대시보드`를 제공하므로 `실시간 모니터링`에 매우 수월함.
  <span>
 。보통 `포트 : 3000`을 점유하며 `IP주소:3000`으로 접속
            <br>
  >- **`Nagios`**
            。`서버`와 `네트워크`의 `모니터링`을 수행 및 `경고`를 제공
            <br>
  >- **`Zabbix`**
            。실시간 `모니터링` 및 `고급 알림` 기능 제공
            <br>
  >- **`AWS CloudWatch`**
            。`AWS 인프라`를 `모니터링`
            <BR>
   >- **`Datadog`**
        。`서버` 및 `어플리케이션` 성능 `모니터링`
              <br>
   >- **`ELK Stack`**
        。[로그 데이터](https://velog.io/@wjdtn747/%EB%A1%9C%EA%B7%B8-%EA%B0%9C%EB%85%90) `수집 / 분석 / 시각화`
  ▶ `ElaticSearch / LogStash / Kibana`