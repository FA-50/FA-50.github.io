---
title: 카프카 실습 - 메시지 실패 처리 ( 수동 Commit / enable.auto.commit / DLQ )
date: 2026-07-15 22:29:33 +0900
categories:
- Apache Kafka
tags: []
permalink: /posts/enable-auto-commit-b4f75e02b028/
math: true
render_with_liquid: false
velog_id: 1dfd4367-d1a2-4b78-a41f-c24157ddaf02
last_modified_at: 2026-11-30 05:56:42 +0900
image:
  path: /assets/images/velog/84878b2150c7d7b64b68f1ead200f0464c6a2821627a08689f8ed1631b703df3.png
---

> **실패없는 안정적인 `메시지 수신 처리`**
>
> > **적절한 `예외 처리`**  
> > ▶ `Spring Kafka`에서 `예외`가 발생하면 해당 `메시지` 에 대한 `Consumer Group`의 `offset`이 `commit`되므로, `Spring`에서 `예외처리`하도록 지정
>
> > **수동 `Commit`**  
> > 。`offset`의 `Auto Commit` 자체를 차단
>
> > **`DLQ 설계`**  
> > 。`예외 발생` 시 `실패 메시지`를 `DLQ 역할`의 `Topic`으로 `재발행` 후 `재처리`

> **`offset`의 `auto commit` 설정**
>
> ```yml
> spring:
>   kafka:
>     consumer:
>       enable-auto-commit: true # false
> ```
>
> > **`offset 자동 커밋` : `enable.auto.commit = true`**  
> > 。`메시지 수신` 이후 `정상처리여부`와 관계없이 주기적으로 `offset`을 `auto commit`하도록 설정  
> > ▶ `서버 재시작` 시 `commit`된 `offset` 이후의 `메시지`만 읽음
> >
> > 。 `수신 후 처리` 과정에서 `에러`가 발생하더라도,  `offset commit` 수행 및 이동
> >
> > 。 `spring kafka`의 `Consumer`의 `기본값 : true`
> >
> > 。`로그` 등 중요하지 않은 `데이터 처리` 시 `true 옵션`으로 `자동 커밋`하도록 설정하여 `메시지`를 빠르게 처리
>
> > **`offset 수동 커밋` : `enable.auto.commit = false`**  
> > 。`auto commit`을 해제하도록 설정하여 `메시지 처리 성공 시점`에서 `개발자`가 직접 `commit`을 선언하도록 설정  
> > ▶ `서버 재시작` 시 `commit` 되지 않은 `offset`의 `메시지`부터 읽음
> >
> > 。`수동`으로 `offset commit`을 수행하면서, `메시지 수신 및 처리`가 성공인 경우에만 `Commit`을 수행  
> > ▶ `메시지 실패`인 경우 `Commit`을 수행하지 않음.
> >
> > 。`수동 Commit`을 수행하는 경우, 반드시 `try ~ catch문`으로 감싸주기.  
> > ▶ `Spring Kafka`는 `예외 발생` 시 해당 `메시지`를 자동으로 `Auto Commit`하므로, `예외 발생` 시 `Kafka`가 아닌 `Spring`에서 처리하도록 설정
> >
> > 。유실되면 안되는 `중요 데이터` 처리 시 `false 모드` 설정  
> > ▶ 일반적으로 `enable.auto.commit=false` 설정
>
> > **`수동 Commit` 사용 시 주의사항**
> >
> > > **`예외`가 발생할 경우 `Spring Kafka`에서 강제로 `offset commit`을 수행하므로, 적절한 `예외처리`가 필요**
> >
> > > **`메시지 처리 실패` 이후 `비동기`적으로 그 다음 `메시지`가 `정상 Commit`되면 `실패된 메시지`가 `재처리`되지 않는 문제로 인해 `수동 Commit`이 무의미**  
> > > 。`DLQ 설계` ( Dead Letter Queue )를 통한 `재처리 매커니즘` 정의  
> > > ▶ `실패메시지`를 별도의 `토픽`으로 발행하여 임시 저장하고, 별도의 `Consumer`에서 처리

> **`Consumer Server`에서의 `offset`의 `Auto Commit`**  
> 。`@KafkaListener`이 선언된 `Consumer 역할 메서드`에서 `예외`가 발생하더라도, 정상적으로 `Commit`이 수행
>
> > **`Kafka Service` 정의**  
> > 。별도의 정의가 없는 경우 기본적으로 `auto-commit`이 수행
> >
> > 。다음 `코드`에서 `브로커`로부터 `메시지 수신` 이후 `예외`가 발생하더라도 해당 `메시지`의 `offset`에 대해 `자동 commit`  
> > ▶ `서버 재시작`을 수행하더라도 `예외`가 발생한 `메시지`의 `수신`이 되지 않는다.
> >
> > ```java
> > @Service
> > @Transactional
> > public class KafkaService4 {
> >     @KafkaListener(
> >             topics = "member-topic",
> >             groupId = "${spring.kafka.consumer.member-topic-log-group-id}",
> >             containerFactory = "kafkaListener"
> >     )
> >     public void consumer1(
> >             @Header(KafkaHeaders.RECEIVED_KEY) String key,
> >             String message
> >     ) {
> >         try {
> >             System.out.println("컨슈머 메시지 수신1 : " + message);
> > //            db작업 및 실패가능성 있는 코드
> >             if(key.equals("1")){
> >                 throw new IllegalArgumentException("예상치 못한 예외 발생");
> >             }
> >             System.out.println("처리 완료");
> >         }catch (Exception e){
> >             e.printStackTrace();
> >         }
> >     }
> > }
> > ```
> >
> > ![](/assets/images/velog/84878b2150c7d7b64b68f1ead200f0464c6a2821627a08689f8ed1631b703df3.png)
> >
> > 。이후 `Producer`에 의해 `카프카 브로커`에 `메시지 발행` 및 `Consumer`에 `메시지 수신` 시 `예외 발생`  
> > ▶ 이때, `Consumer Server`를 `재시작` 하더라도, 이미 `예외`가 발생한 `메시지`의 `offset`은 `commit`되었으므로 작동되지 않는다.

> **`Consumer Server`에서의 `offset`의 `수동 Commit` 지정**
>
> > **`application.yml`**  
> > 。`enable-auto-commit: false` 설정
> >
> > ```yml
> > server:
> >   port: 8082
> > spring:
> >   kafka:
> >     bootstrap-servers: localhost:9092
> >     consumer:
> >       member-topic-log-group-id: member-topic-log-group
> >       enable-auto-commit: false
> > ```

> > **`Kafka Configuration` 설정**
> >
> > ```java
> > @Configuration
> > public class KafkaConsumerConfig {
> >     @Value("${spring.kafka.bootstrap-servers}")
> >     private String kafkaServer;
> >     //
> >     @Bean
> >     public ConsumerFactory<String, Object> consumerFactory(){
> >         Map<String, Object> config = new HashMap<>();
> >         config.put(ConsumerConfig.BOOTSTRAP_SERVERS_CONFIG, kafkaServer);
> >         config.put(ConsumerConfig.KEY_DESERIALIZER_CLASS_CONFIG, StringDeserializer.class);
> >         config.put(ConsumerConfig.VALUE_DESERIALIZER_CLASS_CONFIG, StringDeserializer.class);
> >         return new DefaultKafkaConsumerFactory<>(config);
> >     }
> >     //
> >     @Bean
> >     public ConcurrentKafkaListenerContainerFactory<String, String> kafkaListener(){
> >         ConcurrentKafkaListenerContainerFactory<String, String> listener
> >                 = new ConcurrentKafkaListenerContainerFactory<>();
> >         listener.setConsumerFactory(consumerFactory());
> > //        수동커밋을 위한 설정.
> >         listener.getContainerProperties().setAckMode(ContainerProperties.AckMode.MANUAL);
> >         return listener;
> >     }
> > }
> > ```
> >
> > `listener.getContainerProperties().setAckMode(ContainerProperties.AckMode.MANUAL);`  
> > ▶ `Message Commit`을 수동으로 수행하도록 설정
>
> > **`Kafka Service` 작성**  
> > 。`Acknowledgement 객체`를 `매개변수`로 수신하도록 설정 이후 해당 `객체`를 통해 `수동`으로 `offset`의 `Commit`을 수행
> >
> > 。`수동 Commit`을 수행하는 경우, 반드시 `try ~ catch문`으로 감싸주기.  
> > ▶ `Spring Kafka`는 `예외 발생` 시 해당 `메시지`를 자동으로 `Auto Commit`하므로, `예외 발생` 시 `Kafka`가 아닌 `Spring`에서 처리하도록 설정
> >
> > ```java
> > @Service
> > @Transactional
> > public class KafkaService4 {
> > //    수동 커밋 모드로 변경
> >     @KafkaListener(
> >             topics = "member-topic",
> >             groupId = "${spring.kafka.consumer.member-topic-log-group-id}",
> >             containerFactory = "kafkaListener"
> >     )
> >     public void consumer1(
> >             @Header(KafkaHeaders.RECEIVED_KEY) String key,
> >             String message, 
> >   			Acknowledgment ack
> >     ) {
> >         try {
> >             System.out.println("컨슈머 메시지 수신1 : " + message);
> > //            db작업 및 실패가능성 있는 코드
> >             if(key.equals("1")){
> >                 throw new IllegalArgumentException("예상치 못한 예외 발생");
> >             }
> >             System.out.println("처리 완료");
> >             ack.acknowledge(); // 로직 성공 시 수동 커밋
> >         }catch (Exception e){
> >             e.printStackTrace();
> >         }
> >     }
> > }
> > ```

> > **`Acknowledgment객체.acknowledge()`** :  
> > 。`offset`의 `Commit`을 수행  
> > ▶ `로직 성공` 시 `Commit`을 수행하도록 `선언`
> >
> > ![](/assets/images/velog/a2f54e6564df2f540c7ae522c71fea7e45a2027b9cc7db047ba4a4976b9fd0e5.png)
> >
> > 。이후 `Producer`에 의해 `카프카 브로커`에 `메시지 발행` 및 `Consumer`에 `메시지 수신` 시 `예외 발생`하지만, **해당 `메시지`의 `offset`은 `Commit`되지 않았으므로, `Consumer Server` 재구동 시 다시 수신 받을 수 있음.**
> >
> > ![](/assets/images/velog/1f93152744a56474e82bc7ccfe5bc6edd55495899dc2f572917e5ed0e7ca94f8.png)
> >
> > ▶ `서버 재구동` 시 앞에서 `예외`가 발생한 `메시지`를 다시 `브로커`에서 받아서 `예외`가 다시 발생함을 확인 가능
>
> > **`DLQ 설계`**  
> > 。`메시지 처리 실패` 이후, `비동기적`으로 수신된 다음 `메시지`가 정상적으로 `Commit`된 경우, `처리 실패 메시지`도 함께 `Offset`이 `Commit`되는 문제가 발생  
> > ▶ `수동 Commit`이 무의미해지는 문제가 존재.
> >
> > 。`Kafka Service`에 `예외 발생` 시  `실패 메시지`를 저장하는 `DLQ` 역할의 `별도 토픽`으로 발행하도록 설정  
> > ▶ `예외 발생` 시 `Consumer Server`에서 `카프카 브로커`의 `실패 메시지`를 전담으로 처리하는  `토픽`으로 `메시지 발행`  
> > ▶ 해당 `토픽`을 `구독`하는 `메서드`에서 `재처리 매커니즘`을 작성
> >
> > ```java
> > @Service
> > @Transactional
> > @RequiredArgsConstructor
> > public class KafkaService4 {
> >     private final KafkaTemplate kafkaTemplate;
> > //    수동 커밋 모드로 변경
> >     @KafkaListener(
> >             topics = "member-topic",
> >             groupId = "${spring.kafka.consumer.member-topic-log-group-id}",
> >             containerFactory = "kafkaListener"
> >     )
> >     public void consumer1(
> >             @Header(KafkaHeaders.RECEIVED_KEY) String key,
> >             String message,
> >             Acknowledgment ack
> >     ) {
> >         try {
> >             System.out.println("컨슈머 메시지 수신1 : " + message);
> > //            db작업 및 실패가능성 있는 코드
> >             if(key.equals("1")){
> >                 throw new IllegalArgumentException("예상치 못한 예외 발생");
> >             }
> >             System.out.println("처리 완료");
> >             ack.acknowledge(); //수동 커밋
> >         }catch (Exception e){
> >             e.printStackTrace();
> >             // DLQ 예시: 실패 메시지를 별도 DLQ 역할의 토픽으로 발행
> >             kafkaTemplate.send("member-topic-dlq", key, message);
> >         }
> >     }
> >     // DLQ를 통한 재처리 매커니즘 정의
> >     @KafkaListener(
> >             topics = "member-topic-dlq", // 실패메시지를 저장하는 DLQ 역할의 토픽을 지정
> >             groupId = "${spring.kafka.consumer.member-topic-log-group-id}",
> >             containerFactory = "kafkaListener"
> >     )
> >     public void consumer_dlq(
> >             @Header(KafkaHeaders.RECEIVED_KEY) String key,
> >             String message,
> >             Acknowledgment ack
> >     ) {
> >         System.out.println("컨슈머 메시지 재처리 수신 : " + message);
> >         System.out.println("처리 완료");
> >         ack.acknowledge(); //수동 커밋
> >     }
> > }
> > ```
> >
> > ![](/assets/images/velog/c3738ba6daf8f780de0924397fed5a329f2d185f3e34c00d08ca3c36fca0836a.png)
> >
> > 。`예외`가 발생한 경우, `실패메시지`를 저장하는 `DLQ 역할`의 `토픽`( = `member-topic-dlq` )에 `메시지`를 전달  
> > ▶ 이후 해당 `토픽 : member-topic-dlq`를 처리하는 `재처리 매커니즘`을 정의한 `메서드`에서 `재처리`를 수행
