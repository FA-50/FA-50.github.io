---
title: 로그 수집 ( Logstash, Elastic Search )
date: 2026-01-19 14:34:26 +0900
categories:
- 로그
tags: []
permalink: /posts/logstash-elastic-search-37388ae434d1/
math: true
render_with_liquid: false
velog_id: 5bf80285-8dbc-403c-bd8f-8019f2602ee4
last_modified_at: 2026-10-28 16:10:19 +0900
---

> **`Logstash`**  
> 。`Spring`에서 발생한 `로그`를 수집해서 `Elastic Search`로 전송하는 `프로그램`  
> ▶ `Elastic Search`로 전송된 `로그`는 `Kibana`로 전송
>
> 。 `Spring`과 별개의 `어플리케이션`으로서, **`Spring`에서 `로그`가 발생 시 `Log Stash`에 의해 `Elastic Search`로 저장하고, 이를 `Kibana`를 통해 `시각화`**

> **`로그 수집`**  
> 。`로그`를 쓰는이유? : `파일`로 출력이 가능한 특징으로 [`logback`](/posts/logback-e77cc059b22e/)을 통해 발생하는 `log`를 `logstash`로 전달
>
> 。기존 `클라우드` 상에서 구동중인 `서버 어플리케이션`에서 발생하는 `로그 파일`을 확인하기 위해서는 `SSH 원격접속`을 해야하는 단점이 존재.
>
> ![](/assets/images/velog/199784d2a359221d0585a846c5c8e5e668d60c56a4ef7ba3303b8a407d9de680.png)
>
> ▶ 복수의 `서버`에서 구동중인 각각의 `서버 어플리케이션`에 일일이 `SSH 원격접속` 및 `로그` 확인하기는 힘들다.
>
> ![](/assets/images/velog/6dca6951618fbb3c9d0ac92e19c03e58e4f04e7a1f02a300e80f4c113ec81833.png)
>
> 。`Logback`을 통해 `Logstash Appender`를 통해 `VM`에서 `5044 포트`로 구동중인 `Logstash`로 `로그`를 전달한 후 `9200 포트` 상에서 구동중인 `ElasticSearch`로 전송  
> ▶ 이때 `Logstash`와 `ElasticSearch`는 `VM`상에서 동일한 `도커네트워크`로 묶임

> **`ElasticSearch` 설치 및 실행**
>
> > **`Vagrant` 설정**  
> > 。다음 `포트`에 대해서 허용
> >
> > ```
> > config.vm.network "forwarded_port", guest: 9200, host: 9200, host_ip: "127.0.0.1"
> > config.vm.network "forwarded_port", guest: 5044, host: 5044, host_ip: "127.0.0.1"
> > config.vm.network "forwarded_port", guest: 9600, host: 9600, host_ip: "127.0.0.1"
> > ```

> > **`도커`를 통해 설치 및 실행**
> >
> > ```
> > docker run -d --name elasticsearch -p 9200:9200 -e "discovery.type=single-node" -e "xpack.security.enabled=false" -e "xpack.security.http.ssl.enabled=false" docker.elastic.co/elasticsearch/elasticsearch:8.10.0
> > ```

> **`Logstash` 관련 설정**
>
> > **`Logstash` 의존성 추가** [Maven - Logstash](https://mvnrepository.com/artifact/net.logstash.logback/logstash-logback-encoder/9.0)
> >
> > ```
> > implementation 'net.logstash.logback:logstash-logback-encoder:7.4'
> > ```

> > **[`Logstash Appender`](/posts/logback-e77cc059b22e/) 추가**  
> > 。기존 [logstash.xml](/posts/logback-e77cc059b22e/)에 다음 코드를 추가
> >
> > 。해당 `XML파일`은 기본 `출력 로그`를 `오버라이딩`
> >
> > **`LogstashTcpSocketAppender`** :  
> > 。`TCP 프로토콜`을 활용하여 `Logstash`의 `콘솔`에서 발생한 `로그`를 즉시 전송하는 역할을 수행하는 `인스턴스`
> >
> > 。 `<destination>`을 통해 `TCP 목적지`를 기재 ( ex. `localhost:5000` )  
> > ▶ `Dockerize` 된 경우 해당 `도메인`을 `컨테이너명`으로 설정
> >
> > **`Encoder`** :  
> > 。 `<encoder class="net.logstash.logback.encoder.LogstashEncoder" />` 설정 시 `로그`가 자동으로 `JSON`으로 변환되어 `logstash`로 전달  
> > ▶ `service a`에서 발생하는 `로그`임을 지시하기 위한 코드
> >
> > **`<root level="INFO">`**  
> > 。기본적으로 `IFNO 레벨`에서 발생하는 `로그`를 참조하도록 설정
> >
> > ```xml
> > <?xml version="1.0" encoding="UTF-8"?>
> > <configuration>
> >     <appender name="CONSOLE" class="ch.qos.logback.core.ConsoleAppender">
> >         <encoder>
> >             <pattern>%d{HH:mm:ss.SSS} [%thread] %-5level %logger{36} - %msg%n</pattern>
> >         </encoder>
> >     </appender>
> >     <appender name="LOGSTASH" class="net.logstash.logback.appender.LogstashTcpSocketAppender">
> >         <destination>localhost:5044</destination>
> >         <encoder class="net.logstash.logback.encoder.LogstashEncoder">
> >             <customFields>{"service":"service-a"}</customFields>
> >         </encoder>
> >     </appender>
> >     <root level="INFO">
> >         <appender-ref ref="CONSOLE"/>
> >         <appender-ref ref="LOGSTASH"/>
> >     </root>
> > </configuration>
> > ```
> >
> > 。 `<pattern>` : 설정된 `format`으로 출력하도록 지정  
> > ▶ `%msg` : `로그`의 실제 `메시지`
>
> > **`Logstash 설정파일` 정의**  
> > 。`VM`인 경우 `ubuntu`의 `/root` 내에서 `vim logstash.conf`를 통해 생성 및 다음 내용을 설정  
> > ▶ 이후 `Logstash`를 `도커` 로 설치 시 `도커 볼륨`으로 전달
> >
> > ```json
> > input {
> >     tcp {
> >         port => 5044
> >         codec => json
> >     }
> > }
> > output {
> >     elasticsearch {
> >         hosts => ["http://elasticsearch:9200"]
> >         index => "application-logs-%{+YYYY.MM.dd}"
> >     }
> > }
> > ```
> >
> > 。**`input`** : `Logback`의 `Logstash Appender`로 부터 `5044 포트`로 `JSON Format` 형태의 `로그`가 `Logstash`로 전달되므로 다음처럼 설정
> >
> > 。**`output`** : `input`된 내용을 현재 `9200포트`에서 구동중인 `elastic search`의 `인덱스`로 전달  
> > ▶ 이후 `Elastic Search`로 설정된 `인덱스`로 접근하여 `날짜별 조회`가 가능  
> > ▶ `elasticsearch:9200`에서 `elasticsearch`는 뒤에서 설정된 `도커네트워크명`
> >
> > ![](/assets/images/velog/e7b0328fee0488e47c5cbc5c86dc8390b39415a3e6bb2e6d5dc8ec1a62203ae6.png)
>
> > **`도커`를 통해 `logstash` 설치 및 실행**
> >
> > ```
> > docker run -d --name logstash -p 5044:5044 -p 9600:9600 -v ./logstash.conf:/usr/share/logstash/pipeline/logstash.conf docker.elastic.co/logstash/logstash:8.10.0
> > ```
> >
> > 。`설정파일 : logstash.conf`를 `logstash`의 `도커볼륨` 내로 전송
>
> > **`컨테이너` 간 통신을 위한 `도커 네트워크` 생성**  
> > 。`Logstash`와 `Elasticsearch`를 동일한 [도커네트워크](/posts/docker-1ca45bf636fb/)로 구성  
> > ▶ 해당 `컨테이너 주소` 대신 설정된 `명칭`으로 접근 가능
> >
> > ```
> > docker network create elastic-network
> > docker network connect elastic-network elasticsearch
> > docker network connect elastic-network logstash
> > ```
> >
> > ▶ `logstash 볼륨` 내부로 전달된 `logstash.conf`에서 `"http://elasticsearch:9200"`로서 참조
> >
> > ![](/assets/images/velog/f25878161d639982dae3efbc50b482665def0c249df604d33586189795d5dd20.png)
> >
> > 。이후 `127.0.0.1:9200/_cat/indices?v` 접속 시 `VM`을 통해 구동중인 `ElasticSearch`에 접근하여 전송된 `로그파일`을 확인가능
> >
> > ![](/assets/images/velog/4ec71906ca87033a597c1389b3d842497a1508c35fae97fd4f12d2b050f2894f.png)
> >
> > ▶ `logstash.conf`에 설정된 `인덱스` ( = `application-logs-%{+YYYY.MM.dd}"` )로 지정되있음을 확인가능.

> **`ElasticSearch`를 활용해서 저장된 `데이터` 조회**  
> 。`IP주소:9200/인덱스/_search`를 통해 조회  
> ex) `localhost:9200/application-logs-2026.01.19/_search`
>
> ![](/assets/images/velog/20548542353d37179fe766e06219466c469a779935969ef6561f058957d25158.png)
>
> ▶ 다음처럼 저장된 `로그`를 확인 가능