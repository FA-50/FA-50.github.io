---
title: Spring Boot - Actuator
date: 2025-10-18 19:51:30 +0900
categories:
- Spring Boot
tags: []
permalink: /posts/spring-boot-actuator-73dde1523491/
math: true
render_with_liquid: false
velog_id: 9d22ce5d-5c2a-45e6-ada1-da8a7154e0bf
last_modified_at: 2026-11-18 03:23:22 +0900
fa50_velog: true
fa50_links: {"모니터링-Monitoring": "/posts/monitoring-005feee118ae/"}
---
>Spring Boot Actuator
-
。 `Spring`의 `상태`와 각종 `지표` ( `Health`, `Metrics` 등 )을 확인하고 관리할 수 있도록 해주는 `모듈`
▶ `어플리케이션 Background`에서 [모니터링](https://velog.io/@wjdtn747/%EB%AA%A8%EB%8B%88%ED%84%B0%EB%A7%81-Monitoring) 시 `Metric`들을 노출된 `endpoint`에서 수집하여 어떤 작업이 발생하는지 확인하는 등의 정보를 제공
<span>
。`/actuator 엔드포인트`를 통해 `CPU, 메모리 사용량, DB 커넥션 상태` 등 다양한 정보를 노출
<span>
 。**보통 `Actuator`의 `Endpoint`를 노출시켜서 해당 `Endpoint`의 `Metric`을 `Prometheus`에서 수집하여 `Grafana`로 시각화**
  ▶ `/actuator/prometheus`의 `엔드포인트`에서 `Metric`을 수집
```
implementation 'org.springframework.boot:spring-boot-starter-actuator'
```
。`build.gradle`에 다음 `의존성`을 정의 후
    http://localhost:8080/actuator 접속.
![](../images/5b4187005f0687e1c248a772c927323823346b7e218d4f9b37436d357e263c32.png)
▶ `JSON Format`으로 현재 Page의 URL로 연결되는 `self` link / `health URL`로 연결되는 `health` link가 반환.
  <span>
。`Actuator`의 `Endpoint`를 노출 시 `application.yml`에서 정의.
▶ `기본 설정`로 `actuator 의존성`을 추가 시 `health endpoint`만 노출되며 더 많은 `endpoint`를 좀 더 노출시키기 위해 다음 구문을 추가.
    <span>
**`management:endpoints:web:exposure:include: "엔드포인트1,..."`** : 특정 `endpoint` 노출 시
      <span>
**`management:endpoints:web:exposure:include: *`** : 모든 `end point`를 노출 할 경우.
▶  **`Endpoint`**를 많이 노출하면 해당 정보를 많이 수집한다는 것을 의미하며 이는 CPU와 메모리를 많이 사용한다는 의미이므로 좋지 않다.
>```yml
management:
  endpoints:
    web:
      exposure:
        include: "health,metrics,info,prometheus"
  endpoint:
    health:
      show-details: always  # 상세한 헬스 정보 표시
>```
 。 [모니터링 시](https://velog.io/@wjdtn747/%EB%A1%9C%EC%BB%AC-%EB%AA%A8%EB%8B%88%ED%84%B0%EB%A7%81-%EC%8B%A4%EC%8A%B5) 다음처럼 설정하여 노출된 `Endpoint`로 표시되는 `Metric`들을 `Prometheus`에 의해 수집
  

        
> **end point 종류**
- **`prometheus` endpoint**
  。`Prometheus`는 `/actuator/prometheus`의 `엔드포인트`에서 `Metric`을 수집
        ▶ `spring-boot-starter-actuator 의존성`에서 기본적으로 포함
<br>
- **`beans` endpoint** :
application에 포함된 모든 spring bean을 해당 endpoint를 이용하여 선언.
 <BR>
- **`health` endpoint** :
application의 정상작동 여부 등 의 상태 정보를 확인
   <BR>
- **`metrics` endpoint** :
application 관련 metrics 정보를 확인
     <BR>
- **`mapping` endpoint** :
application에서 정의된 모든 request mapping 관련 세부 사항
       <BR>
- **`configprops` endpoint** :
application.properties에서 설정 가능한 모든 항목들이 표시.
         <BR>
- **`env` endpoint** :
application 환경에 관한 세부 사항을 모두 표시.
![](../images/949973bd8b202e138d68cd004c61d83337a2fb85dc3bbb411db5d2777bf81c11.png)






