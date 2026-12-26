---
title: 카프카 실습 2 - Consumer Group 별 카프카 브로커 파티션 할당 확인
date: 2026-07-15 17:27:37 +0900
categories:
- Apache Kafka
tags: []
permalink: /posts/consumer-group-dc9b6dc905c7/
math: true
render_with_liquid: false
velog_id: 9ec60ab1-2814-4ee9-8b98-3e8a383bc498
last_modified_at: 2026-12-20 20:51:58 +0900
image:
  path: /assets/images/velog/1bab3e0942000ee7e647b3481621d2d36edcd1d224972482da2d54f42f32e0df.png
---

> **`Kafka Container` 환경변수 설정**
>
> ```yml
> KAFKA_NODE_ID=1
> KAFKA_PROCESS_ROLES=broker,controller
> KAFKA_LISTENERS=PLAINTEXT://:9092,CONTROLLER://:9093
> KAFKA_ADVERTISED_LISTENERS=PLAINTEXT://localhost:9092
> KAFKA_CONTROLLER_LISTENER_NAMES=CONTROLLER
> KAFKA_CONTROLLER_QUORUM_VOTERS=1@localhost:9093
> KAFKA_LOG_DIRS=/tmp/kraft-combined-logs
> KAFKA_AUTO_CREATE_TOPICS_ENABLE="true"
> KAFKA_OFFSETS_TOPIC_REPLICATION_FACTOR=1
> KAFKA_NUM_PARTITIONS=4
> KAFKA_LOG_RETENTION_HOURS=168
> ```
>
> 。`KAFKA_NUM_PARTITIONS=4` 이므로, 해당 `브로커`의 `총 파티션 수 = 4` 지정

> **2대의 `Consumer Server`가 동일한 `Group ID`를 가지고 동일한 `Topic`을 `구독`하는 경우**  
> 。 `Consumer Group` 내 여러 `Consumer`는 `토픽` 내 `파티션`을 함께 나누어 점유  
> ▶ 이를 통해 복수의 `Consumer`가 `단일 Partition`을 동시에 `구독`하는 일은 없다.
>
> ![](/assets/images/velog/253e856ef97a51fe3bf52094c9f93a857b5a6efddfaaef4f53f69a4f29120da3.png)
>
> 。`파티션` `4개` 중 `파티션 수 / Consumer 수` = `4 / 2` = `2개` 씩 분할해서 `점유`
>
> 。두 `Consumer Server`는 동일한 `Consumer Group ID`로 구성되어 `offset`을 공유하므로, 차례로 `메시지`는 총 1번만 수신
>
> > **`Consumer Server 1`의 `application.yml` /  `KafkaService` 정의**  
> > 。`Consumer Server 2`의 `GroupID`와 동일하게 설정
> >
> > ```yml
> > server:
> >   port: 8082
> > spring:
> >   kafka:
> >     bootstrap-servers: localhost:9092
> >     consumer:
> >       member-topic-log-group-id: member-topic-log-group
> > ```
> >
> > ```java
> > @Service
> > @Transactional
> > @RequiredArgsConstructor
> > public class KafkaService2 {
> >     private final ObjectMapper objectMapper;
> >     @KafkaListener(
> >             topics = "member-topic",
> >             groupId = "${spring.kafka.consumer.member-topic-log-group-id}",
> >             containerFactory = "kafkaListener"
> >     )
> >     public void consumer1(String message) {
> >         System.out.println("member-topic-log-group 메시지 수신 : " + message);
> >     }
> > }
> > ```

> > **`Consumer Server 2`의 `application.yml` / `KafkaService` 정의**  
> > 。**`auto-offset-reset: latest`** : `Consumer Group`이 새롭게 `Topic`을 구독 시 새로 유입되는 `토픽`부터 `수신`하도록 설정
> >
> > ```yml
> > server:
> >   port: 8083
> > spring:
> >   kafka:
> >     bootstrap-servers: localhost:9092
> >     consumer:
> >       member-topic-log-group-id: member-topic-log-group
> >       auto-offset-reset: latest
> > ```
> >
> > ```java
> > @Service
> > @Transactional
> > @RequiredArgsConstructor
> > public class ConsumerService {
> >     private final ObjectMapper objectMapper;
> >     @KafkaListener(
> >             topics = "member-topic",
> >             groupId = "${spring.kafka.consumer.member-topic-log-group-id}",
> >             containerFactory = "kafkaListener"
> >     )
> >     public void consumer1(String message) {
> >         System.out.println("member-topic 메시지 수신 : " + message);
> >     }
> > }
> > ```

> > **`Consumer Server 1, 2`를 동시 구동 및 `Producer Server`에서 `메시지 발행`을 수행**  
> > 。`Consumer Server 1, 2`에서 `카프카 브로커`의 `member-topic`를 `구독`하는 경우, 해당 `토픽`에 `Producer Server`가 `topic`에 `메시지 발행`을 수행  
> > ▶ **두 `Consumer Server`는 동일한 `Group ID`를 가지므로, 한 `Consumer Server`에만 `메시지 수신`**
> >
> > `POST http://localhost:8081/producer/message/create/key/1/member-topic`
> >
> > ![](/assets/images/velog/3249145f18711faeef8d35615eb5a698b9fe7c7c593975ac96653dab76ddbd3d.png)

> **2대의 `Consumer Server`가 다른 `Group ID`를 가지고 동일한 `Topic`을 `구독`하는 경우**  
> 。 `Consumer Group` 내 여러 `Consumer`는 `토픽` 내 `파티션`을 함께 나누어 점유  
> ▶ 이를 통해 복수의 `Consumer`가 `단일 Partition`을 동시에 `구독`하는 일은 없다.
>
> ![](/assets/images/velog/05e302f5ee2470e22b603493d1d364fe5ba3e09d1550decea1c90108fa3ec092.png)
>
> 。`Consumer Group` 별로 `offset`이 관리되므로, 2개의 `Consumer Group`의 `Consumer`가 각각의 `토픽` 내 `파티션`의 `메시지`를 각각 수신  
> ▶ `메시지 전파 효과` 발생
>
> 。 이 경우, `Redis`의 `pub / sub` 기능과 유사  
> ▶ 단 `Redis`에서 한번 발송한 `메시지`는 `저장`되지 않지만, `Kafka`는 `메시지 발송` 시에도 `저장`됨.
>
> > **`Consumer Server 2`의 `application.yml` / `KafkaService` 정의**  
> > 。`Consumer Server 1`과 다른 `Group ID`를 가지도록 수정
> >
> > ```yml
> > server:
> >   port: 8083
> > spring:
> >   kafka:
> >     bootstrap-servers: localhost:9092
> >     consumer:
> >       member-topic-static-group-id: member-topic-static-group2
> >       auto-offset-reset: latest
> > ```
> >
> > ```java
> > @Service
> > @Transactional
> > @RequiredArgsConstructor
> > public class ConsumerService {
> >     private final ObjectMapper objectMapper;
> >     @KafkaListener(
> >             topics = "member-topic",
> >             groupId = "${spring.kafka.consumer.member-topic-static-group-id}",
> >             containerFactory = "kafkaListener"
> >     )
> >     public void consumer1(String message) {
> >         System.out.println("member-topic 메시지 수신 : " + message);
> >     }
> > }
> > ```

> > **`Consumer Server 1, 2`를 동시 구동 및 `Producer Server`에서 `메시지 발행`을 수행**  
> > 。`Consumer Server 1, 2`에서 `카프카 브로커`의 `member-topic`를 `구독`하는 경우, 해당 `토픽`에 `Producer Server`가 `topic`에 `메시지 발행`을 수행  
> > ▶ **`Consumer Server`는 서로 다른 `Group ID`를 가지므로, 두 `Consumer Server` 모두 각각 동일한 `메시지 수신`**
> >
> > `POST http://localhost:8081/producer/message/create/key/1/member-topic`
> >
> > ![](/assets/images/velog/3249145f18711faeef8d35615eb5a698b9fe7c7c593975ac96653dab76ddbd3d.png)
> >
> > ![](/assets/images/velog/3b21e3dabc4b7e70a036aa2310a73422b1d00fe6f7a6594bf3bacabed7add3cd.png)
> >
> > ![](/assets/images/velog/88f89ef7af59a167b1d986d945138de1e79e3ca79f4ff9d46cb49d953a98aa41.png)
> >
> > ▶ `Consumer Server 1`, `Consumer Server 2`에 각각 `메시지 수신`이 수행됨

> **`auto-offset-reset`** [offset 설정](/posts/producer-consumer-ee31fd637dae/)  
> 。새로운 `Consumer Group`이 이전 `메시지` 또는 최신 `메시지`를 수신할 지 여부를 설정
>
> > **`auto-offset-reset: earliest`를 설정해서 `토픽` 내 가장 오래된 `메시지`부터 `읽음` 설정**  
> > 。이때, `Group ID`를 새로 생성해야 과거의 `메시지`를 모두 가져올 수 있음.
> >
> > ```yml
> > server:
> >   port: 8083
> > spring:
> >   kafka:
> >     bootstrap-servers: localhost:9092
> >     consumer:
> >       member-topic-static-group-id: member-topic-static-group3
> >       auto-offset-reset: earliest
> > ```
> >
> > ![](/assets/images/velog/da27794a8b55cdb98eb6af811c9b3a1c5cf6752e575792e674dcd5ac7227e90f.png)
> >
> > ▶ 이후 `어플리케이션 재구동` 시 해당 `토픽` 내 저장된 가장 오래된 `데이터`부터 조회
