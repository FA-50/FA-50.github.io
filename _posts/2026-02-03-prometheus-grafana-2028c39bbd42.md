---
title: 로컬 모니터링 실습 ( Prometheus , Grafana )
date: 2026-02-03 14:16:59 +0900
categories:
- 백엔드 성능 개선 관련 지식
tags: []
permalink: /posts/prometheus-grafana-2028c39bbd42/
math: true
render_with_liquid: false
velog_id: 625caa4f-8156-4a54-90e4-2de4ec182f92
last_modified_at: 2026-06-24 09:35:25 +0900
image:
  path: /assets/images/velog/a63e095ff183803df9a7102001bbdda658895e669bec6f068899b1398d099679.png
fa50_velog: true
fa50_links: {"Docker-Compose-개요": "/posts/docker-compose-2e92f7bff0ea/", "Spring-Boot-Actuator": "/posts/spring-boot-actuator-73dde1523491/", "병목현상-Bottleneck": "/posts/bottleneck-3f2dfa37ee8e/", "운영체제-CPU-스케줄링": "/posts/cpu-4620935864b3/"}
---
>`전체 아키텍처`
![](../images/eb3a86885271564569164d1c82ce788c6bc5309302e069828e10efd97a3d5643.png)
> **`로컬 모니터링`**
   。`로컬`에서 `도커`를 통해 여러 `컨테이너`를 각각 독립적인 `컴퓨터`처럼 `운영`하면서 `모니터링`
   <span>
  。주로 모든 `개발`이 완료된 경우 `성능 모니터링`의 용도로 활용
   ▶ `로컬`에서 모든 `컨테이너`를 띄워 `Prometheus / Grafana` 활용니터링`을 수행
  
  



>**`연습용 프로젝트`**
`git clone https://github.com/FA-50/backend-pass-portfolio.git`
▶ `윈도우` 내 설치 후 `Docker Desktop` 실행
>- **`프로젝트` 내 진입 후 다음 작업 수행**
    。`프로젝트 디렉터리`에서 `gradle.properties` 생성 및 다음 코드를 작성 후 `빌드` 수행
 >```
vi gradle.properties
systemProp.org.gradle.internal.http.connectionTimeout=60000
systemProp.org.gradle.internal.http.socketTimeout=60000
./gradlew clean build
 >```
    
    
>**`프로젝트` 내 [DockerCompose](https://velog.io/@wjdtn747/Docker-Compose-%EA%B0%9C%EC%9A%94)를 실행하여 `컨테이너` 설치**
。`docker compose up -d`
<span>
▶ `Mysql` / `Redis` / `Redis Exporter` / `Grafana` / `Prometheus`를 `도커허브`로부터 설치
▶ `app: build: .` 를 통해 해당 `프로젝트` 내 `Dockerfile`을 통해 `프로젝트`를 `도커이미지`로 `빌드` 후 `컨테이너`로 배포
>```yml
version: '3.8'
services:
  db:
    image: mysql:8.0
    container_name: db
    environment:
      MYSQL_DATABASE: portfolio
      MYSQL_USER: portfolio_user
      MYSQL_PASSWORD: portfolio1234
      MYSQL_ROOT_PASSWORD: portfolio1234
    ports:
      - "3306:3306"
    volumes:
      - mysql_data:/var/lib/mysql
    networks:
      - monitoring
    healthcheck:
      test: [ "CMD", "mysqladmin", "ping", "-h", "localhost", "-u", "portfolio_user", "--password=portfolio1234" ]
      interval: 10s
      timeout: 5s
      retries: 5
      start_period: 30s  # 컨테이너 시작 후 30초 동안은 실패를 무시
    deploy:
      resources:
        limits:
          cpus: "2"  # 최대 2개의 코어 할당
          memory: 2GB   # 최대 2GB 메모리 할당
  app:
    build: .
    container_name: spring-app
    ports:
      - "8080:8080"
    environment:
      SPRING_DATASOURCE_URL: jdbc:mysql://db:3306/portfolio?allowPublicKeyRetrieval=true&useSSL=false&rewriteBatchedStatements=true
      JAVA_OPTS: "-Xms256m -Xmx512m"  # JVM 힙 메모리 제한
    deploy:
      resources:
        limits:
          cpus: '2'    # CPU 2코어로 제한
          memory: 1G   # 전체 메모리 1GB로 제한
        reservations:
          cpus: '0.5'
          memory: 512M
    depends_on:
      db:
        condition: service_healthy  # MySQL의 health check가 성공할 때까지 대기
      redis:
        condition: service_started  # Redis가 시작되면 바로 시작
    networks:
      - monitoring
  prometheus:
    image: prom/prometheus
    container_name: prometheus
    ports:
      - "9090:9090"
    volumes:
      - ./prometheus.yml:/etc/prometheus/prometheus.yml
    networks:
      - monitoring
    deploy:
      resources:
        limits:
          cpus: '0.5'
          memory: 512M
  grafana:
    image: grafana/grafana
    container_name: grafana
    ports:
      - "3001:3000"
    environment:
      - GF_SECURITY_ADMIN_USER=admin
      - GF_SECURITY_ADMIN_PASSWORD=admin
    volumes:
      - grafana_data:/var/lib/grafana
    networks:
      - monitoring
    deploy:
      resources:
        limits:
          cpus: '0.5'
          memory: 512M
  # Redis
  redis:
    image: redis:7.0
    container_name: redis-server
    ports:
      - "6379:6379"
    volumes:
      - redis_data:/data
    networks:
      - monitoring
    deploy:
      resources:
        limits:
          cpus: '1'
          memory: 512M
  # Redis Exporter
  redis_exporter:
    image: oliver006/redis_exporter
    container_name: redis_exporter
    ports:
      - "9121:9121"
    command:
      - '--redis.addr=redis://redis:6379'
    depends_on:
      - redis
    networks:
      - monitoring
volumes:
  mysql_data:
  grafana_data:
  redis_data:
networks:
  monitoring:
>```

  
  

> **`Spring`에서 `Prometheus`를 통해 수집한 `Metric` 확인하기**
 。`Spring`은 `Metric`을 제공하는 [Actuator](https://velog.io/@wjdtn747/Spring-Boot-Actuator)의 설정 상 외부로 노출된 `Endpoint`에서 `Metric`을 제공
  ▶ `Prometheus`를 통해 해당 `Metric`을 `스크래핑` 후 `시계열 데이터`로 저장
  <span>
  。`localhost:9090` 접속 후 `process_cpu_usage`를 검색 시 `/actuator/prometheus`에서 `스크래핑`한 `CPU 사용량`의 정보를 확인가능
![](../images/a63e095ff183803df9a7102001bbdda658895e669bec6f068899b1398d099679.png)
▶ `Prometheus`는 제한적인 `시각화`만 제공하므로 `Grafana`를 사용
    
    

    
  > **`Prometheus`에서 수집한 `Metric`을 `Grafana`에서 확인하기**
    <br>
  >- **`Prometheus`와 `연결` 정의**
。`localhost:3001` 접속후 `ID : admin / PW : admin` 입력 후 접속
<span>
  。좌측 `Control Pane`에서 `Connections -> Add new connection`으로 접속 후 `Prometheus` 검색 후 `Add new datasource` 설정
![](../images/f71309b5e63d9d98f29ba54a86433831d986021989a44f26e3ab1055b3608077.png)
  。`Prometheus`와 `Grafana`는 동일한 `도커네트워크` 내 존재하므로 `Prometheus`의 `컨테이너명` ( = `prometheus` )을 기반으로 `연결설정`
  ▶ `http://prometheus:9090/`
![](../images/c6fd72da94e25c7cec7fcd8b65b600b4c43eab773cb535cad54243176d7ad130.png)
  ![](../images/f5743143333119a30f88477dc31894c8b69e507b9d567669df0166131c5bfca4.png)
  <br>
>- **`Grafana 대시보드` 구성 하기**
。혼자서 `커스텀`도 가능하나 초기에는 남들이 구성한 `대시보드 템플릿`으로 사용하기
  [Spring Boot 3.x Statistics](https://grafana.com/grafana/dashboards/19004-spring-boot-statistics/)
▶ `Spring Boot`에서 확인해야하는 `Metric`들을 보기 쉽게 시각화한 `대시보드 템플릿` 
<SPAN>
。`우측 상단`에 `import dashboard` 클릭 후  해당 `대시보드 템플릿`의 `ID`( = `19004` )를 입력 후 `Load` 한 후 `DS_PROMETHEUS`에서 `데이터 소스`를 지정 후 `Import`하여 `대시보드`를 생성
  ![](../images/5dbb16016cac2529db7454181b7f53e9d70cfd5aeb7621472853014df9b20f3e.png)
  ![](../images/5124808d6cc30bad8dbc5066d0f21b68544f0e5f093451f47db22f8528811d4e.png)
![](../images/66415bc2689fa9beb0ed4a95d46ffef1655f084b1d090c17d31878e9ab2ddfe7.png)
![](../images/49bd52f19707324345303600fc7a3374df5b21c0600f92befc013bdb212ab527.png)
▶ 최종적으로 `대시보드`가 원활하게 작동함을 확인가능

  
  
> **`Grafana 대시보드`에서 확인해야할 주요 `Metric`**
 `Heap Used` / `CPU Usage` / `Load Average`
  。해당 `Metric`들을 지속적으로 관찰하면서 `CPU` 또는 `Memory`에 문제 발생 시 개선
  ![](../images/55cddee2e158168d938ca05de494f70dabc0dd1f0703f823f84c9f3b477d6f07.png)
  ▶ `우측 상단`의 `Refresh`를 통해 `업데이트` 가능

  
> **`Heap Used` ( `Heap 메모리` 사용량 )**
。`JVM`의 `Heap Memory` 사용률
![](../images/0f5e2e0418e81cd67577a67288fed25d8f4bae057efee2c4f629ee8d45a7b844.png)
  ▶  `Heap Used / Non Heap Used`
  <br>
>- **`Heap Memory 주요 증상`**
。 **`높은 사용률` (`70~80%` 이상)** 
    ▶ `GC`가 적절히 동작하는지 확인 필요.
     ▶**`사용량 : 100%` 도달 시   `OOM`(OutOfMemory) 발생 위험**으로 `어플리케이션`이 `Crash` 될 가능성 존재
      <span>
。지속적으로 높은 값을 유지하는 경우
        ▶ **`Memory Leak` 가능성** 

        
        
   > **`CPU Usage` ( `CPU` 사용량 )** [CPU 스케쥴링 성능척도](https://velog.io/@wjdtn747/%EC%9A%B4%EC%98%81%EC%B2%B4%EC%A0%9C-CPU-%EC%8A%A4%EC%BC%80%EC%A4%84%EB%A7%81)
   。`서버`의 `CPU 사용률`을 실시간으로 `그래프`로 표현
     ![](../images/e53d66636091ec123709a7b14813b1e7f3fee5613b9f58078cec145fb5a9a0d8.png)
   >- **`지표 종류`**
 。**`System CPU Usage`** : 
          전체 시스템의 CPU 사용률.
。**`Process CPU Usage`** : 
          애플리케이션 프로세스의 CPU 사용률.
          <br>
 >-  **`CPU Usage 주요 증상`**
。 **`CPU Usage 급등`** : 
   ▶ `요청 폭주`, `GC 과부하`, `무한 루프` 등의 가능성 있음.
。 **`CPU Usage`가 장기적으로 높은 사용률 유지** : 
    ▶ 서버가 `과부하` 상태이거나 **`스레드` 최적화 필요**

        
  > **`Load Average` ( `CPU 부하 평균` )**
     。`CPU`가 얼마나 많은 `작업`을 처리하고 있는지 나타내는 지표
![](../images/340e9ee6f36719a4450d48866da9201b442b54adbc9da0a0296e4f176edb9f2e.png)
  >- **`지표 종류`**
   。**`Load Average (1m)`** : 
              최근 1분간 `CPU 평균 부하`
。**`CPU Core Size`** : 
              사용 중인 `CPU 코어 수`
              <br>
>- **``Load Average 주요 증상``**
。**`Load Average 값이 CPU 코어 수를 초과`**
                ▶ [병목 현상](https://velog.io/@wjdtn747/%EB%B3%91%EB%AA%A9%ED%98%84%EC%83%81-Bottleneck) 발생 가능
ex )  **`듀얼코어`에서 `Load Average`가 2를 넘으면 CPU 과부하**.      

        
        
        
        
  > **`Http Statics`**
    。`어플리케이션`의 각 `endpoint` 당 몇회 `요청` 했는지 통계를 도출
![](../images/aa6cd4c0a7f6cd4d1ec39973e91a1c8c2e5963d625f09065ab961ca15e16caae.png)

              
              
              
              
              
              
              
              
              
              
              
              