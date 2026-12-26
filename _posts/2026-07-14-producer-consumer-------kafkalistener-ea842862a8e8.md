---
title: 카프카 실습 1 - Producer / Consumer 간  메시지 송수신 ( @KafkaListener )
date: 2026-07-14 21:33:09 +0900
categories:
- Apache Kafka
tags: []
permalink: /posts/producer-consumer-------kafkalistener-ea842862a8e8/
math: true
render_with_liquid: false
velog_id: 7f98729c-5245-445d-bbd9-5000e61d462a
last_modified_at: 2026-12-11 16:27:04 +0900
---

> **`docker-compose.yml` 정의**
>
> ```yml
> version: '3.8'
> services:
>   kafka:
>     image: apache/kafka:3.7.0
>     container_name: kafka
>     ports:
>       - "9092:9092"
>     env_file:
>       - .env
>     restart: unless-stopped
> ```

> **`.env 파일` 정의**  
> 。`단일 노드 Kafka` 구성
>
> ```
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
> > **`KAFKA_NODE_ID=1`** :  
> > 。`Kafka 브로커`의 `고유 ID` 지정  
> > ▶ 여러 `브로커`를 운영 시 각각 다른 값을 가져야함.
>
> > **`KAFKA_PROCESS_ROLES=broker,controller`** :  
> > 。`Kafka`가 `브로커`와 `컨트롤러` 역할을 동시에 수행하도록 설정  
> > ▶ 해당 `코드`에서 `controller`를 추가 정의함으로써 **`Kafka`가 `Zookeeper`의 `역할`을 대체**하도록 조정
>
> > **`KAFKA_LISTENERS=PLAINTEXT://:9092,CONTROLLER://:9093`** :  
> > 。`Kafka 프로세스`가 `수신`할 `리스너명`과 `포트`를 설정
> >
> > 。**`카프카 클라이언트 용`** ( = `Producer` / `Consumer` ) : `PLAINTEXT://:9092`  
> > ▶ `외부 요소` 접근 시 사용할 `리스너`
> >
> > 。 **`Controller 용`**( = `Zookeeper` 등의 `메타데이터` 관리 용 ) : `CONTROLLER://:9093`  
> > ▶ `내부 브로커 메타데이터` 접근 시 사용할 `리스너`
>
> > **`KAFKA_ADVERTISED_LISTENERS=PLAINTEXT://localhost:9092`**  
> > 。`Kafka`가 `카프카 클라이언트`에게 알려줄 `브로커 주소`를 정의  
> > ▶ `외부`에서 해당 `브로커`에 접근 시 사용할 `주소` 및 `포트` 정의
> >
> > 。 `도커컨테이너명`이 존재하고 `통신`을 수행하는 경우 `도커컨테이너명:9092`로 지정
>
> > **`KAFKA_CONTROLLER_LISTENER_NAMES=CONTROLLER`** :  
> > 。`Controller`가 사용할 `Listener 명칭`을 지정  
> > ▶ `KAFKA_LISTENERS`를 통해 지정한 `Listener`을 설정
>
> > **`KAFKA_CONTROLLER_QUORUM_VOTERS=1@localhost:9093`**  
> > 。`KRaft Controller`의 `Quorum 정보`를 설정  
> > ▶ `Node ID : 1`이 `localhost:9093`에서 `Controller 역할`을 수행한다고 지시
> >
> > 。여러 `Controller`를 구성하는 경우 모든 `노드`를 나열
>
> > **`KAFKA_LOG_DIRS=/tmp/kraft-combined-logs`**  
> > 。`Kafka`의 `로그` 및 `메타데이터`를 저장하는 `디렉터리`를 설정
>
> > **`KAFKA_AUTO_CREATE_TOPICS_ENABLE=true`**  
> > 。존재하지 않는 `토픽`에 `메시지` 전송 시 **`kafka`가 자동으로 `토픽`을 생성**하도록 설정
> >
> > 。별도로 `토픽`을 정의할 필요없이, `특정 토픽`에 `메시지 발행`해도 동작  
> > ▶ `개발 환경`에서 주로 사용하며, `운영 환경`에서는 일반적으로 `false`를 지정.
>
> > **`KAFKA_OFFSETS_TOPIC_REPLICATION_FACTOR=1`**  
> > 。새로운 `토픽`을 생성 시 기본 `복제 수`  
> > ▶ `단일 브로커 환경`이므로, `1`로 설정.
>
> > **`KAFKA_NUM_PARTITIONS=4`**  
> > 。`브로커`의 모든 `토픽`에 대한 `기본 파티션 수` 설정  
> > ▶ 기본적으로 1개의 `파티션`이 생성되며, 추후 `변경`이 어려우므로, 여유있게 세팅을 권장
> >
> > 。`Consumer 수`에 맞게 `파티션 수`를 지정하여 `병렬 실행`이 가능하도록 구성
>
> > **`KAFKA_LOG_RETENTION_HOURS=168`** :  
> > 。`메시지 보관 기간`  
> > ▶ `168 시간 = 7일` 동안 `데이터 유지` 이후 `삭제`

> **`Producer Server` 정의**
>
> > **`의존성` 정의**
> >
> > ![](/assets/images/velog/d1602eb550428a526d735afda668165cdb871d410d723cd688e1677ec7377797.png)
> >
> > 。`Spring Kafka`에 대한 `의존성`을 정의
>
> > **`application.yml` 정의**  
> > 。`발행`할 `카프카`를 지정하기 위해 `자바 프로젝트`가 `로컬환경`이 아닌, 동일한 `도커네트워크` 내 존재하는 경우 `카프카컨테이너명:9092` 지정  
> > ▶ 해당 값은 `Config 클래스`에 전달되어 `ProducerFactory 스프링빈` 생성 시 활용
> >
> > ```yml
> > spring:
> >   kafka:
> > #    kafka서버의 url
> >     bootstrap-servers: localhost:9092
> > ```

> > **`KafkaProducerConfig` 정의**  
> > 。`Kafka 브로커`에 `메시지`를 발행하는 `KafkaTemplate 객체`를 `Spring Bean`으로 등록
> >
> > ```java
> > @Configuration
> > public class KafkaProducerConfig {
> >     @Value("${spring.kafka.bootstrap-servers}")
> >     private String kafkaServer;
> >     @Bean
> >     public ProducerFactory<String, Object> producerFactory(){
> >         Map<String, Object> config = new HashMap<>();
> >         config.put(ProducerConfig.BOOTSTRAP_SERVERS_CONFIG, kafkaServer);
> > //        key와 value(메시지)에 대한 직렬화 방식 지정
> >         config.put(ProducerConfig.KEY_SERIALIZER_CLASS_CONFIG, StringSerializer.class);
> >         config.put(ProducerConfig.VALUE_SERIALIZER_CLASS_CONFIG, StringSerializer.class);
> >         return new DefaultKafkaProducerFactory<>(config);
> >     }
> >     @Bean
> >     public KafkaTemplate<String, Object> kafkaTemplate(){
> >         return new KafkaTemplate<>(producerFactory());
> >     }
> > }
> > ```

> > **`ProducerFactory`** :  
> > 。`Spring Kafka`에서 지원하는 `Kafka 연결`을 위한 `객체`
> >
> > 。`ProducerFactory 객체` 생성 시 `메시지 키`와 `메시지 값`을 `직렬화`하기 위한 `직렬화 클래스`를 정의  
> > ▶ `String 객체`의 전송을 위해 `String`을 `직렬화`하는 `StringSerializer 클래스`를 지정  
> > ▶ `메시지 키` : `메시지`의 `시간 순서 보장`을 위한 `키`  
> > ▶ `메시지 값` : `JSON` 등의 실제 ` 데이터`
> >
> > **`KafkaTemplate`** :  
> > 。`Spring`의 `Producer`에서 `메시지 발행` 시 `발행`을 수행하는 `객체`  
> > ▶ `ProducerFactory 객체`를 기반으로 생성
>
> > **`Producer Service 클래스` 정의**  
> > 。전송할 `데이터`를 포함한 `객체`를 `JSON 문자열`로 변환 및 `KafkaTemplate 객체`를 통해 `카프카 브로커`의 특정 `토픽`에 송신
> >
> > ```java
> > @Service
> > @Transactional
> > @RequiredArgsConstructor
> > public class ProducerService {
> >     private final KafkaTemplate<String, Object> kafkaTemplate;
> >     private final ObjectMapper objectMapper;
> >     // 메세지의 시간 순서 보장을 위한 메시지 키를 지정하여 브로커로 메시지를 송신
> >     public void kafkaMessageKeyCreate(
> >             MemberDto dto,
> >             Long id,
> >             String topicName
> >     ) {
> >         try {
> >             System.out.println(dto);
> >             // DTO를 JSON 문자열로 변환
> >             String data = objectMapper.writeValueAsString(dto);
> >             // 전달할 브로커의 토픽명 / 메시지 키 / JSON 데이터 설정
> >             kafkaTemplate.send(topicName, String.valueOf(id), data);
> >         } catch (JsonProcessingException e) {
> >             throw new RuntimeException(e);
> >         }
> >     }
> > }
> > ```

> > **`KafkaTemplate객체.send("토픽명", "메시지키", "JSON")`**  
> > 。`카프카 브로커`에 `메시지`를 `발행`하는 `메서드`
>
> > **`Producer Controller` 정의**  
> > 。`HTTP Request Body`를 수신하는 경우 해당 `객체`를 `Producer Service`를 통해 `Kafka 브로커`의 `토픽`으로 전송
> >
> > ```java
> > @RestController
> > @RequiredArgsConstructor
> > @RequestMapping("/producer")
> > public class ProducerController {
> >     private final ProducerService producerService;
> > //
> >     @PostMapping("/message/create/key/{id}/{topicName}")
> >     public void messageCreateKey(
> >             @RequestBody MemberDto dto,
> >             @PathVariable Long id,
> >             @PathVariable String topicName
> >             ){
> >         producerService.kafkaMessageKeyCreate(dto, id, topicName);
> >     }
> > }
> > ```

> **`로그 서버` 용도의 `Consumer Server` 정의**
>
> > **`의존성 정의`**  
> > 。동일하게 `Spring kafka`( Spring for Apache Kafka )에 대한 `Starter` 설정
>
> > **`application.yml 파일` 정의**  
> > 。`KafkaProducer`과 동일하게 `구독`할 `카프카`의 `URL` 및 `포트`를 지정
> >
> > 。`Consumer Group`을 식별하는 `Group ID`들을 정의  
> > ▶  동일 `Group ID`를 지닌 `Consumer`들은 `메시지`를 분담해서 `Consume`
> >
> > ```yml
> > server:
> >   port: 8082
> > spring:
> >   kafka:
> >     bootstrap-servers: localhost:9092
> >     consumer:
> >       member-topic-log-group-id: member-topic-log-group
> >       order-topic-log-group-id: order-topic-log-group
> > #      true: 메시지를 poll해온 이후에 실패가 나더라도, 주기적으로 offset commit 수행.  컨슈머의 default설정은 true.
> > #      false: 메시지가 성공일 경우에만 자동 commit. 실패이면 commit 수행하지 않음.
> > #      enable-auto-commit: false
> > ```

> > **`KafkaConsumerConfig` 정의**  
> > 。`Kafka 브로커`에서 `메시지`를 `구독`하는 `KafkaListener`에 대한 설정을 수행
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
> > ////        수동커밋을 위한 설정.
> > //        listener.getContainerProperties().setAckMode(ContainerProperties.AckMode.MANUAL);
> >         return listener;
> >     }
> > }
> > ```

> > **`ConsumerFactory`** :  
> > 。`Spring Kafka`에서 지원하는 `Consumer`의 `Kafka 연결`을 위한 `연결 객체`  
> > ▶ `ProducerFactory`와 대칭
> >
> > **`ConcurrentKafkaListenerContainerFactory`** :  
> > 。`@KafkaListener`에 의해 생성할 `Kafka Consumer`에서 `동작 방식`의 설정을 수행하는 `공장 객체`  
> > ▶ `@KafkaListener`가 동작하는 방식을 설정
>
> > **`Kafka Service` 정의**  
> > 。한 대의 `서버`에서 여러 개의 `토픽 구독`이 가능.  
> > ▶  `member-topic`을 `Listening`하는 `Consumer Group`과 `order-topic`을 `Listening`하는 `Consumer Group`을 정의
> >
> > 。`@KafkaListener`에 각각의 `Topic`을 `구독`하도록 정의 및 `메서드`에서 수신한 `메시지`를 처리하는 `비즈니스 로직` / `DB 로직`을 정의하여 활용  
> > ▶ `브로커`의 `토픽`을 `Listen`하면서 `메시지 수신` 시 선언된 `메서드`를 자동으로 실행
> >
> > ```java
> > @Service
> > @Transactional
> > public class KafkaService {
> >     private final ObjectMapper objectMapper;
> >     public KafkaService(ObjectMapper objectMapper) {
> >         this.objectMapper = objectMapper;
> >     }
> >     @KafkaListener(
> >             topics = "member-topic",
> >             groupId = "${spring.kafka.consumer.member-topic-log-group-id}", // yml에서 불러오기
> >             containerFactory = "kafkaListener"
> >     )
> >     public void consumer1(String message) {
> >         System.out.println("member-topic-log-group 메시지 수신 : " + message);
> >     }
> >     @KafkaListener(
> >             topics = "order-topic",
> >             groupId = "${spring.kafka.consumer.order-topic-log-group-id}",
> >             containerFactory = "kafkaListener"
> >     )
> >     public void consumer2(String message) {
> >         System.out.println("order-topic-log-group 메시지 수신 : " + message);
> >     }
> > }
> > ```

> **`@KafkaListener`**  
> 。`Spring Kafka`에서 `Kafka Consumer`를 생성하는 `어노테이션`  
> ▶ `브로커`의 `토픽`을 `Listen`하면서 `메시지 수신` 시 선언된 `메서드`를 자동으로 실행
>
> 。기본적으로 `독립적`인 `리스너 컨테이너`로 동작
>
> 。`메서드 레벨`에서 선언하며, 선언된 `메서드`가 `Kafka 토픽`의 `메시지`를 `소비`하도록 `로직`을 정의  
> ▶ `메서드 매개변수`로 `메시지`를 전달
>
> > **`topics = {"토픽명1", "토픽명2", ...}`**  
> > 。구독할 `카프카 브로커 토픽`을 설정  
> > ▶ 여러 `토픽`을 설정 가능
>
> > **`groupId = "Consumer Group의 ID명"`**  
> > 。`Consumer Group`을 지정  
> > ▶ 동일한 `Consumer Group`
>
> > **`containerFactory = "Factory Bean 명칭"`**  
> > 。`@KafkaListener`가 사용할 `ConcurrentKafkaListenerContainerFactory`의 `Bean이름`을 지정하여 `의존성 주입` 받도록 설정  
> > ▶ `KafkaConsumerConfig 클래스` 내 `ConcurrentKafkaListenerContainerFactory`를 반환하는 `@Bean Method명`( = `kafkaListener()` )을 기입

> **`메시지 송 / 수신 테스트`**  
> 。`Producer Server` ( = `포트 8081` ), `Consumer Server` ( = `포트 8082` )에서 작동
>
> > **`Producer Server`의 `API`에 `POST 요청`을 전달 시 `카프카 브로커`의 `토픽`으로 `메시지` 저장**
> >
> > ![](/assets/images/velog/923cddfc79e347f214f5c318f5e4179cd1eb90b49df63dbf7a0f6c4e03f7c626.png)
> >
> > 。`POST http://localhost:8081/producer/message/create/key/1/member-topic`으로 다음 `Message Body`를 포함하여 `요청` 전달
>
> > **2개 이상의 `토픽`을 `Listen`하고 있는 `Consumer Server`에서 `메시지 수신 및 처리`**
> >
> > ![](/assets/images/velog/89c8c9699808a39f4159e4ece05fcd410ddf65a6a1f87347bd9500c4ac4b2c75.png)
> >
> > 。이때, `Consumer Server`를 종료 및 `Producer Server`에서 `메시지 발행`을 계속 수행하더라도, `Consumer Server`를 다시 `재가동`하는 경우 `현재 offset`부터의 `Message`부터 `수신` 및 `처리`
> >
> > ![](/assets/images/velog/b80e2df859a1a4b75ba0487206ab2f41250896483c45e952e0090315d8644972.png)
> >
> > ▶ `Consumer 서버 종료` 및 `Producer 서버`에서 `3개 메시지 발행` 이후 `Consumer 서버 재가동` 시 `offset`으로부터 쌓인 `3개 메시지`를 `수신` 및 `처리`
> >
> > 。`POST http://localhost:8081/producer/message/create/key/1/order-topic`으로 다음 `Message Body`를 포함하여 `요청` 전달
> >
> > ![](/assets/images/velog/7b839b13daefa0cf5dbf23af7676819d69d994a643ab4c13689c968f70396508.png)
> >
> > ![](/assets/images/velog/61488cee5b65a9fc6a074be51cd3de450c6431306e7b5a72a224c3cb0f8e13d4.png)
> >
> > ▶ 동일한 `단일 Consumer 서버`에서 복수의 `topic`( = `order-topic` / `member-topic` )에 대해 `구독`이 가능