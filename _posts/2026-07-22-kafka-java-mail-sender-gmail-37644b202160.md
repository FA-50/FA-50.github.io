---
title: 비동기 이메일 인증 서비스 도입 ( Kafka / Java Mail Sender / Gmail )
date: 2026-07-22 03:56:03 +0900
categories:
- Spring 배포
tags: []
permalink: /posts/kafka-java-mail-sender-gmail-37644b202160/
math: true
render_with_liquid: false
velog_id: 454be208-a948-4c58-90ab-0d4b01dd86f9
last_modified_at: 2026-12-17 17:13:49 +0900
---

> **`docker-compose.yml` 설정**
>
> > **`DB` + `Kafka` + `Redis`**
> >
> > ```yml
> > services:
> >   db:
> >     image: mysql:8.0
> >     env_file:
> >       - .env
> >     volumes:
> >       - mysql_data:/var/lib/mysql
> >     ports:
> >       - "3306:3306"
> >     healthcheck:
> >       test: [ "CMD-SHELL", "mysqladmin ping -h 127.0.0.1 -uroot -p\"$$MYSQL_ROOT_PASSWORD\" || exit 1" ]
> >       interval: 10s
> >       timeout: 5s
> >       retries: 10
> >       start_period: 30s
> >     restart: unless-stopped
> >     networks:
> >       - asset
> >   kafka:
> >     image: apache/kafka:3.7.0
> >     container_name: kafka
> >     ports:
> >       - "9092:9092"
> >     env_file:
> >       - .env
> >     restart: unless-stopped
> >     networks:
> >       - asset
> >   redis:
> >     image: redis:7-alpine
> >     command: [ "redis-server", "--appendonly", "yes" ]
> >     volumes:
> >       - redis_data:/data
> >     restart: unless-stopped
> >     ports:
> >       - "6379:6379"
> >     networks:
> >       - asset
> > volumes:
> >   mysql_data:
> >   redis_data:
> > networks:
> >   asset:
> >     driver: bridge
> > ```

> > **`.env`**
> >
> > ```yml
> > # env 파일 설정
> > MYSQL_DATABASE=testdb
> > MYSQL_ROOT_PASSWORD=wjd747
> > MYSQL_CHARACTER_SET_SERVER=utf8mb4
> > MYSQL_COLLATION_SERVER=utf8mb4_unicode_ci
> > # Kafka 설정
> > KAFKA_NODE_ID=1
> > KAFKA_PROCESS_ROLES=broker,controller
> > KAFKA_LISTENERS=PLAINTEXT://:9092,CONTROLLER://:9093
> > KAFKA_ADVERTISED_LISTENERS=PLAINTEXT://10.0.0.71:9092
> > KAFKA_CONTROLLER_LISTENER_NAMES=CONTROLLER
> > KAFKA_CONTROLLER_QUORUM_VOTERS=1@localhost:9093
> > KAFKA_LOG_DIRS=/tmp/kraft-combined-logs
> > KAFKA_AUTO_CREATE_TOPICS_ENABLE="true"
> > KAFKA_OFFSETS_TOPIC_REPLICATION_FACTOR=1
> > KAFKA_NUM_PARTITIONS=4
> > KAFKA_LOG_RETENTION_HOURS=168
> > ```
> >
> > ▶ `배포환경`이면 `KAFKA_ADVERTISED_LISTENERS=PLAINTEXT://10.0.0.71:9092`에서 `배포`한 환경의 `IP주소`를 입력
>
> > **`Spring Producer` + `Consumer`**
> >
> > ```java
> > services:
> >   app:
> >     build: .
> >     image: ${APP_IMAGE:-ghcr.io/teabag-be/asset-box:latest}
> >     env_file:
> >       - .env.production
> >     environment:
> >       JAVA_TOOL_OPTIONS: "-Xms256m -Xmx512m"
> >     ports:
> >       - "8080:8080"
> >     restart: unless-stopped
> >     networks:
> >       - asset
> >   app-consumer:
> >     image: ghcr.io/teabag-be/asset-box-consumer-server:latest
> >     env_file:
> >       - .env.production
> >     ports:
> >       - "8081:8081"
> >     networks:
> >       - asset
> > networks:
> >   asset:
> >     driver: bridge
> > ```

> **`Gmail` 설정**
>
> > **`Google 계정 관리 -> 앱 비밀번호 검색`**  
> > 。`앱 이름` 입력 및 `앱 비밀번호` 입력
> >
> > ![](/assets/images/velog/534999451f19f9086fa82ba1afc33107f10a008aa8e772fa5b1c70a25dd50907.png)
> >
> > ![](/assets/images/velog/ef29a663757fdc8533368eb3a45df099917e3f566368854df300373cb17d819a.png)
> >
> > 。 `16자 문자열` 확인 및 기록  
> > ▶ 이후 `Consumer Server`의 `application.yml`에서 등록

> **전체 요약**
>
> ![](/assets/images/velog/660fcca3d0fc5aae2e48255b21b8659dfcff57d19483bc729b4c177b3c7af2b1.png)

> **`Redis DB` 구성**  
> `Producer DB2` : `토큰 관리`
>
> `Consumer DB3` : `메시지 처리 여부` 관리

> **`Producer 서버` 구성**
>
> > **`의존성` 정의**  
> > 。`Kafka` 및 `Redis`를 정의  
> > ▶ `Redis`의 경우 `인증 메일`의 `인증` 및 `멱등성`을 보장하는 역할을 수행한다.
> >
> > ```yml
> > // Kafka
> > implementation 'org.springframework.boot:spring-boot-starter-kafka'
> > testImplementation 'org.springframework.kafka:spring-kafka-test'
> > ```

> > **`application.yml` 파일 정의**
> >
> > ```yml
> > mail:
> >   auth-code-expiration-millis: 300000
> >   baseUrl: ${SPRING_BASE_URL:localhost:8080}
> > kafka:
> >   bootstrap-servers: ${KAFKA_BASE_URL:localhost:9092}
> > ```

> > **`Kafka 설정`을 수행하는 `Configuration Class` 정의**
> >
> > ```java
> > @Configuration
> > public class KafkaConfig {
> >     @Value("${kafka.bootstrap-servers}")
> >     private String kafkaServer;
> > 	//
> >     @Bean
> >     public ProducerFactory<String, Object> producerFactory(){
> >         Map<String, Object> config  = new HashMap<>();
> >         config.put(ProducerConfig.BOOTSTRAP_SERVERS_CONFIG, kafkaServer);
> >         config.put(ProducerConfig.KEY_SERIALIZER_CLASS_CONFIG, StringSerializer.class);
> >         config.put(ProducerConfig.VALUE_SERIALIZER_CLASS_CONFIG, StringSerializer.class);
> >         return new DefaultKafkaProducerFactory<>(config);
> >     }
> > 	//
> >     @Bean
> >     public KafkaTemplate<String,Object> kafkaTemplate(){
> >         return new KafkaTemplate<>(producerFactory());
> >     }
> > }
> > ```
> >
> > 。``KafkaTemplate 스프링빈``을 `의존성주입` 및 해당 `Template`를 통해 설정된 `URL`의 `Kafka Broker`의 특정 `Topic`으로 전송하도록 구성
>
> > **`Redis 설정`을 수행하는 `Configuration Class` 정의**  
> > 。[`RedisTemplate 객체`](/posts/redis-redis----remote-caching---redistemplate-ba21a797a775/)를 통해서 특정 `Redis DB`에 `토큰` 및 `멱등성 키` 등을 저장하도록 설정  
> > ▶ `Redis`는 `이메일 인증 토큰` 보관 및 `멱등성`을 통해 동시에 같은 `이메일 인증 요청`이 여러 번 들어오는 것 방지
> >
> > ```java
> > @Configuration
> > @RequiredArgsConstructor
> > public class RedisConfiguration {
> >     private final RedisProperties redisProperties;
> >     @Bean
> >     public RedisConnectionFactory emailValidationConnectionFactory(){
> >         RedisStandaloneConfiguration redisStandaloneConfiguration = new RedisStandaloneConfiguration(
> >                 redisProperties.getHost(),
> >                 Integer.parseInt(redisProperties.getPort())
> >         );
> >         redisStandaloneConfiguration.setDatabase(2);
> >         return new LettuceConnectionFactory(redisStandaloneConfiguration);
> >     }
> >     @Bean
> >     @Qualifier("email")
> >     public RedisTemplate<String,String> emailValidationRedisTemplate(){
> >         RedisTemplate<String, String> redisTemplate = new RedisTemplate<>();
> >         redisTemplate.setConnectionFactory(emailValidationConnectionFactory());
> >         return redisTemplate;
> >     }
> > }
> > ```

> > **`이메일 화이트리스트` 용 `도메인` 정의**  
> > 。지정된 `이메일`만 등록하는 `화이트리스트` 기능을 구현하는 경우에만 사용하며, 그렇지 않은 경우 유도리 있게 수정해서 사용하기.
> >
> > ```java
> > @Entity
> > @Getter
> > @NoArgsConstructor(access = AccessLevel.PROTECTED)
> > public class EmailWhiteList {
> >     @Id
> >     @GeneratedValue(strategy = GenerationType.IDENTITY)
> >     private Long id;
> >     @Column(nullable = false)
> >     @Enumerated(EnumType.STRING)
> >     private Major major;
> >     @Column(nullable = false)
> >     private String name;
> >     @Column(nullable = false, unique = true)
> >     private String email;
> >     @Enumerated(EnumType.STRING)
> >     private EmailStatus emailStatus;
> >     @Builder
> >     public EmailWhiteList(
> >             String name,
> >             Major major,
> >             String email
> >     ){
> >         this.name = name;
> >         this.major = major;
> >         this.email = email;
> >         emailStatus = EmailStatus.ENROLL;
> >     }
> >     public void switchVerified(){
> >         this.emailStatus = EmailStatus.VERIFIED;
> >     }
> > }
> > ```

> > **`이메일 인증` 용 `JWT 토큰 발급`을 수행하는 `서비스 메서드` 생성** [JWT 토큰 발급](https://velog.io/@wjdtn747/Spring-Security-SimpleUrlAuthenticationSuccessHandler)  
> > 。해당 `토큰`은 `YML파일` 상에서 `5분` 동안 `유효`하도록 설정됨  
> > ▶ `5분` 내 `인증`을 수행하지 않는 경우, 해당 `토큰`이 `무효`되면서, `재인증`을 수행해야함.
> >
> > ```java
> > @Service
> > @RequiredArgsConstructor
> > public class TokenProvider {
> > 	// ...
> >     Value("${mail.auth-code-expiration-millis}")
> >     private int jwtEmailExpirationMs;
> >     private final String EMAIL_VALIDATION_TOKEN_NAME = "validation-token";
> >     //
> >     public String issueValidationToken(
> >             String email
> >     ){
> >         return Jwts.builder()
> >                 .subject(EMAIL_VALIDATION_TOKEN_NAME)
> >                 .issuer(jwtProperties.getPayload().getIssuer())
> >                 .claim("email", email)
> >                 .issuedAt(new Date())
> >                 .expiration(new Date(new Date().getTime() + jwtEmailExpirationMs))
> >                 .signWith(getSecretKey())
> >                 .compact();
> >     }
> >     // ...
> > }
> > ```

> > **`이메일` 전송 기능**  
> > 。`requestId` : `멱등성 보장`을 위한 `UUID`  
> > 。`email` : `인증`을 수행할 `이메일`  
> > 。`baseUrl` : `Producer 서버 URL`  
> > 。 `token` : `인증 토큰`
> >
> > ```java
> > public record SendMessageDto(
> >         UUID requestId,
> >         String email,
> >         String baseUrl,
> >         String token
> > ) {
> > }
> > ```

> > **`이메일 서비스` 기능 구현**  
> > 。`검증`을 완료한 후 `이메일 인증 용 토큰 발급` 및 `멱등성 처리`를 수행 후 `Kafka`의 `Topic`(  )으로 `발행`하는 `로직`을 작성
> >
> > 。`@Qualifier("email") RedisTemplate<String, String> redisTemplate`를 통해 `특정 Redis DB`로 설정된  `RedisTemplate 스프링 빈`을 주입받도록 지정  
> > ▶ 여러 `RedisTemplate 스프링빈`을 지정한 경우 활용
> >
> > ```java
> > @Service
> > @Transactional(readOnly = true)
> > public class EmailService {
> >     @Value("${mail.auth-code-expiration-millis}")
> >     private int jwtEmailExpirationMs;
> >     @Value("${mail.baseUrl}")
> >     private String BASE_URL;
> > 	// Redis DB에 저장할 Key명 지정
> >     private static final String EMAIL_KEY_PREFIX = "email-validation-processed";
> >     // 발행할 Kafka의 Topic명 지정
> >     private static final String TOPIC_NAME = "email-validation";
> > 	//
> >     private final UserEmailRepository userEmailRepository;
> >     private final TokenProvider tokenProvider;
> >     private final RedisTemplate<String, String> redisTemplate;
> >     private final KafkaTemplate<String, Object> kafkaTemplate;
> >     private final ObjectMapper objectMapper = new ObjectMapper();
> > 	//
> >     public EmailService(
> >             UserEmailRepository userEmailRepository,
> >             TokenProvider tokenProvider,
> >             @Qualifier("email") RedisTemplate<String, String> redisTemplate,
> >             KafkaTemplate<String, Object> kafkaTemplate
> >     ){
> >         this.userEmailRepository = userEmailRepository;
> >         this.tokenProvider = tokenProvider;
> >         this.redisTemplate = redisTemplate;
> >         this.kafkaTemplate = kafkaTemplate;
> >     }
> > 	// ...
> > ```

> > **`이메일 서비스`에서 `카프카 발행 메서드` 작성**

1. `검증` 수행
2. `Redis`를 활용해서 `멱등성 검증` 수행
3. `토큰 발급` 및 `카프카`로 `발행`

```java
    @Transactional
    public void checkAvailableEmail(
            String email
    ){
  		// 검증
        PreConditions.validate(
                userEmailRepository.existsWhiteListByEmail(email),
                ErrorCode.EMAIL_NOT_ON_WHITELIST
        );
        EmailWhiteList foundedEmailWhiteList = userEmailRepository.findEmailWhiteListByEmailOrThrow(email);
        PreConditions.validate(
                foundedEmailWhiteList.getEmailStatus().equals(EmailStatus.ENROLL),
                ErrorCode.EMAIL_ALREADY_VERIFIED_ON_WHITELIST
        );
        PreConditions.validate(
                !userEmailRepository.existsUserByEmail(email),
                ErrorCode.USER_EMAIL_DUPLICATED
        );
  		// 멱등성 검증 #1
		// Redis DB에 저장할 Key명 지정
        String requestKey = EMAIL_KEY_PREFIX + ":" + email;
        // 해당 Key로 저장한 토큰이 존재하는지 확인 및 존재하는 경우 예외 발생
        String exstingToken = redisTemplate.opsForValue().get(requestKey);
        if (Strings.isNotBlank(exstingToken)) throw new BusinessException(ErrorCode.EMAIL_VALIDATION_REPEATED);
		//
  		// 멱등성 검증 #2
        // 토큰 발급
        String token = tokenProvider.issueValidationToken(email);
		//
        // Redis DB에 토큰 저장 및 성공여부 반환
        Boolean acquired = redisTemplate.opsForValue().setIfAbsent(
                requestKey,
                token,
                jwtEmailExpirationMs,
                TimeUnit.MILLISECONDS
        );
        // 동시에 유입된 다른 요청이 먼저 처리한 경우, 발행 취소
        if(!Boolean.TRUE.equals(acquired)) return;
		//
        // Kafka Topic으로 발행
        try {
            // 멱등성 키 포함
            SendMessageDto dto = new SendMessageDto(
                    UUID.randomUUID(),
                    email,
                    BASE_URL,
                    token
            );
			//
            String json = objectMapper.writeValueAsString(dto);
			//
            kafkaTemplate.send(
                    TOPIC_NAME,
                    json
            );
        } catch (JsonProcessingException e){
  // 카프카 발행 시 오류가 발생한 경우
            throw new BusinessException(ErrorCode.ISSUE_MESSAGE_FAILED);
        }
    }
```

**`멱등성 검증 #1`**
。`인증 토큰`이 이미 `발급`된 경우, 설정된 `수명 : 5분` 동안 `만료` 되기전에는 `재발행`이 불가능하도록 설정

**`멱등성 검증 #2`**
。[redisTemplate.opsForValue().setIfAbsent()](/posts/redis-redis----remote-caching---redistemplate-ba21a797a775/)을 통해 `Redis SET NX 연산`을 사용하여 해당 `Key`에 `데이터`가 존재하지 않을 경우에만 `Value 저장`을 수행하도록 설정
▶ `Value`가 실제로 저장되었는지 여부를 지시하는 `Boolean`을 반환

。`setIfAbsent()`의 경우 `Redis`에서 `원자적`으로 수행되므로, 오직 `한 요청`에 대해서만 성공하므로, `멱등성`을 보장 시 활용됨
▶ `False`를 반환하는 경우, `동시`에 `유입`된 다른 `요청`이 먼저 처리를 수행한 것으로, `발행`을 취소하도록 구성 

**`KafkaTemplate 객체`를 통해 `Kafka Broker`의 `topic` ( = `email-validation` )으로 `발행`하도록 구성**
。`DTO Class` 정의 및 `JSON 문자열`로 변환 후 `KafkaTemplate 객체`를 통해 전송

> > **`사용자`가 `이메일 인증 버튼` 클릭을 통해 전송된 `요청`을 통해서 `이메일 인증 완료` 처리하는 `메서드` 작성**  
> > 。`인증 토큰`과 함께 전달된 `요청`에서 `토큰`을 검증 및 `email 정보`를 추출 후 `Redis Key`를 생성  
> > ▶ `토큰`의 `만료` 및 해당 `서버`에서의 `발급 여부`를 검사
> >
> > 。 해당 `Redis Key`를 통해 `Redis DB`를 조회하여 `Redis Key`로 저장된 `Value`( = `인증 토큰` )이 존재하는지 확인  
> > ▶ 존재하지 않는 경우, 인증을 차단하고 존재 시 인증완료 처리
> >
> > ```java
> >     @Transactional
> >     public void verifyToken(String token){
> > 		// 해당 토큰의 만료 여부와 본 서버에서 발급된 토큰인지 검증
> >         tokenProvider.validate(token);
> > 		// 토큰 추출
> >         TokenBody tokenBody = tokenProvider.parseJwt(token);
> > 		// Redis Key 명 정의
> >         String requestKey = EMAIL_KEY_PREFIX + ":" + tokenBody.email();
> > 		// Redis DB에 해당 Key로 저장된 인증 토큰을 조회
> >         String serialized = redisTemplate.opsForValue().get(requestKey);
> > 		// 존재하지 않는 경우 인증 차단
> >         PreConditions.validate(
> >                 Strings.isNotBlank(serialized),
> >                 ErrorCode.TOKEN_NOT_VALID_FROM_EMAIL_VERIFICATION
> >         );
> > 		// 존재하는 경우 인증 완료 처리
> >         EmailWhiteList founded = userEmailRepository.findEmailWhiteListByEmailOrThrow(tokenBody.email());
> > 		//
> >         founded.switchVerified();
> >     }
> > ```

> > **`Controller` 작성**
> >
> > ```java
> > @RestController
> > @RequiredArgsConstructor
> > @RequestMapping("/api/email")
> > public class EmailController implements EmailSwaggerController {
> >     private final EmailService emailService;
> >     @PostMapping("/verify")
> >     public ResponseEntity<ApiResponse<Void>> startVerification(
> >             @RequestBody EmailVerificationRequest request
> >     ){
> >         emailService.checkAvailableEmail(request.email());
> >         return ResponseEntity.ok(
> >                 ApiResponse.ok(
> >                         SuccessCode.MAIL_SENEDED.getSuccessMessage()
> >                 )
> >         );
> >     }
> >     @GetMapping("/verify")
> >     public ResponseEntity<ApiResponse<Void>> verify(
> >             @RequestParam String token
> >     ){
> >         emailService.verifyToken(token);
> >         return ResponseEntity.ok(
> >                 ApiResponse.ok(
> >                         SuccessCode.MAIL_VERIFICATION_COMPLETE.getSuccessMessage()
> >                 )
> >         );
> >     }
> > }
> > ```

> **`Consumer 서버` 구성**
>
> > **`의존성` 정의**  
> > 。`Spring Kafka` / `Redis` / `Java Mail Sender`에 대해 `의존성` 정의
> >
> > ![](/assets/images/velog/5e8cd2931cabd50f03d9d017b260f3af5928e991d5e1f35d42fb9096cd773709.png)
> >
> > ```yml
> > implementation 'org.springframework.boot:spring-boot-starter-kafka'
> > implementation 'org.springframework.boot:spring-boot-starter-mail'
> > implementation 'org.springframework.boot:spring-boot-starter-data-redis'
> > ```

> > **`application.yml 파일` 설정**  
> > 。`Producer 서버` : `8080`에서 구동중이므로, `Consumer 서버` : `8081`로 설정.
> >
> > ```yml
> > spring:
> >   config:
> >     import: optional:file:.env.dev[.properties]
> >   mail:
> >     # 이메일 전송에 사용할 SMTP 서버의 호스트주소 ( Gmail의 SMTP 서버 )
> >     host: ${GOOGLE_SMTP_HOST}
> >     port: ${GOOGLE_SMTP_PORT} # SMTP 서버가 사용할 포트번호 : Gmail은 기본 STARTTLS를 사용하므로 587 설정
> >     # 이메일 전송에 사용할 Gmail 계정 사용자 & 비밀번호
> >     username: ${GOOGLE_SMTP_USERNAME}
> >     password: ${GOOGLE_SMTP_PASSWORD}
> >     properties:
> >       mail:
> >         smtp:
> >           # STMP 인증 활성화
> >           auth: true
> >           # TLS 암호화 활성화 ( STARTTLS 암호화 사용하여 이메일 전송 시 데이터 보완 강화 )
> >           starttls:
> >             enable: true
> >           # SMTP 서버와 Timeout 설정 ( 밀리초 단위 )
> >           # 연결 시 Timeout
> >           connectiontimeout: 5000
> >           # 응답 대기 시 Timeout
> >           timeout: 5000
> >           # 데이터 전송 시 Timeout
> >           writetimeout: 5000
> >   kafka:
> >     bootstrap-servers: ${KAFKA_BOOTSTRAP_SERVER}
> >     consumer:
> >       email-topic-group-id: email-topic-group
> >       enable-auto-commit: false
> > server:
> >   port: 8081
> > custom:
> >   redis:
> >     host: ${REDIS_HOST}
> >     port: ${REDIS_PORT}
> > ```
> >
> > ```yml
> > baseUrl=https://www.big-integer.cloud
> > SPRING_BASE_URL=https://www.big-integer.cloud
> > GOOGLE_SMTP_PASSWORD=SMTP비밀번호
> > GOOGLE_SMTP_USERNAME=wjdtn3902@gmail.com
> > GOOGLE_SMTP_HOST=smtp.gmail.com
> > GOOGLE_SMTP_PORT=587
> > KAFKA_BOOTSTRAP_SERVER=10.0.0.71:9092
> > REDIS_HOST=10.0.0.71
> > REDIS_PORT=6379
> > ```
> >
> > ▶ `.env 파일` 정의 ( `VPC`를 통해 따로 별도의 `EC2 서버` 내 구성한 경우 )
> >
> > **`spring:mail:host & port`**  
> > 。`이메일 전송`에 활용할 `SMTP 서버`의 `Host 주소` 및 `포트번호` 정의  
> > ▶ `Gmail` 사용 시 `Host 주소` : `smtp.gmail.com`  
> > ▶ `Gmail`은 `STARTTLS`를 사용하므로, `Port 번호` : `587`
> >
> > 。`username` : `구글 이메일 계정` ( = `발신자 메일` )  
> > 。`password` : `16자` `앱 비밀번호` 입력
> >
> > **`smtp:auth: true`** :  
> > 。`STMP 인증` 활성화
> >
> > **`smtp:starttls:enable: true`** :  
> > 。`TLS 암호화`를 활성화  
> > ▶ `STARTTLS 암호화`를 사용하여, `이메일 전송` 시 `데이터 보안` 강화
> >
> > **`stmp.connectiontimeout: 5000`**  
> > 。`STMP 서버`와 `연결` 시 `Timeout` 설정 ( `밀리 초` 단위 )  
> > ▶ `timeout: 5000` : `응답 대기` 시 `Timeout` 설정  
> > ▶ `writetimeout: 5000` : `데이터 전송` 시 `Timeout` 설정
> >
> > 。[Kafka 설정](/posts/producer-consumer-------kafkalistener-ea842862a8e8/) : `수동 Commit`을 구성하도록 설정하여 `메시지 처리` 중 `실패 메시지`에 대한 `Commit`을 방지
>
> > **`Mail Configuration 클래스` 정의**
> >
> > ```java
> > @Config
> > public class MailConfig {
> >     @Value("${spring.mail.host}")
> >     private String host; // Gmail SMTP 서버의 호스트 주소 : smtp.gmail.com
> >     @Value("${spring.mail.port}")
> >     private int port; // Gmail SMTP 서버가 사용하는 포트번호 : 587
> >     @Value("${spring.mail.username}")
> >     private String username; // 발신자 이메일
> >     @Value("${spring.mail.password}")
> >     private String password; // 앱 16자 비밀번호
> >     @Bean
> >     public JavaMailSender javaMailSender(){
> >         // JavaMailSender 구현체 생성
> >         JavaMailSenderImpl javaMailSender = new JavaMailSenderImpl();
> >         javaMailSender.setHost(host);
> >         javaMailSender.setPort(port);
> >         javaMailSender.setUsername(username);
> >         javaMailSender.setPassword(password);
> >         // 추가 속성 설정을 위한 객체 생성
> >         Properties props = javaMailSender.getJavaMailProperties();
> >         props.put("mail.transport.protocol", "smtp"); // 프로토콜 : SMTP로 설정
> >         props.put("mail.smtp.auth", "true"); // SMTP 인증 사용
> >         props.put("mail.smtp.starttls.enable", "true"); // TLS 암호화 사용
> >         props.put("mail.debug", "true"); // 디버깅 활성화 - 메일 전송 시 로그출력
> >         return javaMailSender;
> >     }
> > }
> > ```

> **`JavaMailSender`**  
> 。`Spring Framework`에서 `이메일`을 전송하기 위해 제공되는 `인터페이스`  
> ▶ `SMTP 서버` ( = `Gmail`, `Naver` 등 )을 이용해 `이메일 전송 기능`을 `추상화`
>
> 。`JavaMailSenderImpl`을 통해 `기본구현체` 생성 및 `SMTP 서버`의 `Host / Port / Username / Password`를 정의 후 `이메일 전송`
>
> 。 `JavaMailSender객체.getJavaMailProperties();`를 통해 `추가 속성` 정의  
> ▶ `프로토콜 설정` / `인증 설정` 등을 수행
>
> > **`Kafka Configuration 클래스` 정의**  
> > 。[`Kafka Consumer`](/posts/producer-consumer-------kafkalistener-ea842862a8e8/)
> >
> > ```java
> > @Configuration
> > public class KafkaConfig {
> >     @Value("${spring.kafka.bootstrap-servers}")
> >     private String kafkaServer;
> >     //
> >     @Bean
> >     public ConsumerFactory<String,Object> consumerFactory(){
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
> >         listener.getContainerProperties().setAckMode(ContainerProperties.AckMode.MANUAL);
> >         return listener;
> >     }
> > }
> > ```

> > **`Redis Configuration 클래스` 정의**  
> > 。`멱등성 키`를 통한 `멱등성` 보장 용도로 활용
> >
> > ```java
> > @Getter
> > @Setter
> > @ConfigurationProperties(prefix = "custom.redis")
> > public class RedisProperties {
> >     private String host;
> >     private String port;
> > }
> > ```
> >
> > ```java
> > @Configuration
> > @RequiredArgsConstructor
> > public class RedisConfig {
> >     private final RedisProperties redisProperties;
> >     @Bean
> >     public RedisConnectionFactory emailValidationConnectionFactory(){
> >         RedisStandaloneConfiguration redisStandaloneConfiguration = new RedisStandaloneConfiguration(
> >                 redisProperties.getHost(),
> >                 Integer.parseInt(redisProperties.getPort())
> >         );
> >         redisStandaloneConfiguration.setDatabase(3);
> >         return new LettuceConnectionFactory(redisStandaloneConfiguration);
> >     }
> >     @Bean
> >     @Qualifier("email")
> >     public RedisTemplate<String,String> emailValidationRedisTemplate(){
> >         RedisTemplate<String, String> redisTemplate = new RedisTemplate<>();
> >         redisTemplate.setConnectionFactory(emailValidationConnectionFactory());
> >         return redisTemplate;
> >     }
> > }
> > ```

> > **구독한 `Kafka Broker`의 `토픽`으로부터 `수신`할 `메세지`의 `데이터`를 정의한 `DTO` 정의**  
> > 。`Producer 서버`의 `DTO`와 동일
> >
> > ```java
> > public record SendMessageDto(
> >         UUID requestId,
> >         String email,
> >         String baseUrl,
> >         String token
> > ) {
> > }
> > ```

> > **`Email 서비스` 구현**  
> > 。`@KafkaListener`를 통해 `Kafka Consumer 메서드`를 구현 및 `메세지 수신` 시 `이메일 발송`하도록 구성  
> > ▶ [DLQ](/posts/enable-auto-commit-b4f75e02b028/)를 통해 `메세지 실패 로직` 정의
> >
> > 。`Gmail SMTP`를 통한 `Java Mail Sender`를 활용하여 `메일`을 발송하는 `메서드` 정의
> >
> > ```java
> > @Service
> > @Transactional
> > @RequiredArgsConstructor
> > public class EmailService {
> >     private final JavaMailSender javaMailSender;
> >     private final ObjectMapper objectMapper;
> >     private final KafkaTemplate kafkaTemplate;
> >     private final RedisTemplate redisTemplate;
> >     private final String TOPIC_DLQ_NAME = "email-topic-dlq";
> >     @Value("${spring.mail.username}")
> >     private static String senderEmail;
> > 	// ...
> > ```

> > **`이메일 템플릿 생성 메서드`**  
> > 。`메일 본문`은 `HTML 태그`로 구성
> >
> > ```java
> > private MimeMessage createMail(
> >             SendMessageDto dto
> >     ) throws MessagingException {
> >         MimeMessage message = javaMailSender.createMimeMessage();
> >         message.setFrom(senderEmail);
> >         message.setRecipients(
> >                 MimeMessage.RecipientType.TO,
> >                 dto.email()
> >         );
> >         message.setSubject("[Asset Box] 이메일 인증을 완료해 주세요", "UTF-8");
> >         String verificationUrl = "%s/api/email/verify?token=%s".formatted(
> >                 normalizeBaseUrl(dto.baseUrl()),
> >                 dto.token()
> >         );
> >         String body = """
> >                 <!doctype html>
> >                 <html lang="ko">
> >                 <head>
> >                     <meta charset="UTF-8">
> >                     <meta name="viewport" content="width=device-width, initial-scale=1.0">
> >                     <title>Asset Box 이메일 인증</title>
> >                 </head>
> >                 <body style="margin:0; padding:0; background-color:#f4f6f8; font-family:Arial, 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif; color:#1f2937;">
> >                     <table role="presentation" width="100%%" cellspacing="0" cellpadding="0" style="background-color:#f4f6f8; padding:40px 16px;">
> >                         <tr>
> >                             <td align="center">
> >                                 <table role="presentation" width="100%%" cellspacing="0" cellpadding="0" style="max-width:560px; background-color:#ffffff; border:1px solid #e5e7eb; border-radius:8px; overflow:hidden;">
> >                                     <tr>
> >                                         <td style="padding:28px 32px; background-color:#111827;">
> >                                             <div style="font-size:20px; font-weight:700; color:#ffffff; letter-spacing:0;">Asset Box</div>
> >                                         </td>
> >                                     </tr>
> >                                     <tr>
> >                                         <td style="padding:36px 32px 24px;">
> >                                             <h1 style="margin:0 0 16px; font-size:24px; line-height:1.35; color:#111827;">이메일 인증을 완료해 주세요</h1>
> >                                             <p style="margin:0 0 24px; font-size:15px; line-height:1.7; color:#4b5563;">
> >                                                 Asset Box 계정 보호를 위해 이메일 주소 확인이 필요합니다.
> >                                                 아래 버튼을 눌러 인증을 완료해 주세요.
> >                                             </p>
> >                                             <table role="presentation" cellspacing="0" cellpadding="0" style="margin:0 0 28px;">
> >                                                 <tr>
> >                                                     <td bgcolor="#2563eb" style="border-radius:6px;">
> >                                                         <a href="%s" target="_blank" style="display:inline-block; padding:14px 24px; font-size:15px; font-weight:700; color:#ffffff; text-decoration:none;">이메일 인증하기</a>
> >                                                     </td>
> >                                                 </tr>
> >                                             </table>
> >                                             <p style="margin:0 0 12px; font-size:13px; line-height:1.6; color:#6b7280;">
> >                                                 버튼이 동작하지 않는 경우 아래 주소를 브라우저에 복사해 접속해 주세요.
> >                                             </p>
> >                                             <p style="margin:0; padding:12px 14px; background-color:#f9fafb; border:1px solid #e5e7eb; border-radius:6px; font-size:12px; line-height:1.6; color:#374151; word-break:break-all;">
> >                                                 <a href="%s" target="_blank" style="color:#2563eb; text-decoration:none;">%s</a>
> >                                             </p>
> >                                         </td>
> >                                     </tr>
> >                                     <tr>
> >                                         <td style="padding:24px 32px 32px; border-top:1px solid #e5e7eb;">
> >                                             <p style="margin:0 0 8px; font-size:13px; line-height:1.6; color:#6b7280;">
> >                                                 본인이 요청하지 않은 메일이라면 이 메시지를 무시해 주세요.
> >                                             </p>
> >                                             <p style="margin:0; font-size:12px; line-height:1.6; color:#9ca3af;">
> >                                                 이 메일은 발신 전용입니다. Asset Box 서비스를 이용해 주셔서 감사합니다.
> >                                             </p>
> >                                         </td>
> >                                     </tr>
> >                                 </table>
> >                             </td>
> >                         </tr>
> >                     </table>
> >                 </body>
> >                 </html>
> >                 """.formatted(
> >                 verificationUrl,
> >                 verificationUrl,
> >                 verificationUrl
> >         );
> >         message.setText(body, "UTF-8", "html");
> >         return message;
> >     }
> >     private String normalizeBaseUrl(String baseUrl) {
> >         String normalizedUrl = baseUrl.endsWith("/")
> >                 ? baseUrl.substring(0, baseUrl.length() - 1)
> >                 : baseUrl;
> >         if (normalizedUrl.startsWith("http://") || normalizedUrl.startsWith("https://")) {
> >             return normalizedUrl;
> >         }
> >         return "http://" + normalizedUrl;
> >     }
> > ```

> > **`이메일 발송 메서드` 구성**  
> > 。위 `메서드`에서 생성된 `메일`을 `JavaMailSender 객체`를 통해 전송을 수행
> >
> > ```java
> > // 이메일 발송 메서드
> >     public void sendSimpleMessage(
> >             SendMessageDto dto
> >     ) throws MessagingException {
> >         MimeMessage message = createMail(dto);
> >         try{
> >             javaMailSender.send(message);
> >         } catch (MailException e){
> >             e.printStackTrace();
> >             throw new BusinessException(ErrorCode.MAIL_SEND_FAIL);
> >         }
> >     }
> > ```

> > **`이메일 서비스 - Kafka Listener 메서드` 구현**  
> > 。`카프카 브로커`의 `email-validation 토픽`에서 `메시지 수신` 시 작동하는 `메서드` 정의
> >
> > 。`Producer 서버`에서 생성하여 `메시지`에 포함된 `UUID`를 통해 `멱등성 키`를 정의 및 `멱등성`을 보장하도록 구성  
> > ▶ `Redis DB`에 특정 `요청`의 `ID`를 포함한 `멱등성 키`로 `데이터 저장` 및 `재수신` 시 해당 `요청 ID`와 동일한 `멱등성 키`로 저장을 수행하는 경우 차단
> >
> > 。`redisTemplate.opsForValue().setIfAbsent`를 통해 `하루`동안 해당 `요청ID`에 대해 `멱등성` 보장
> >
> > 。`멱등성`에 문제가 없는 경우 `메일`을 전송 후 `수동 Commit`을 수행
> >
> > 。해당 `로직`을 실행하는 도중 `예외`가 발생하는 경우, `DLQ 토픽`으로 `메시지`를 재전달하여 재처리하도록 구성
> >
> > ```java
> > 	@KafkaListener(
> >             topics = "email-validation",
> >             groupId = "${spring.kafka.consumer.email-topic-group-id}",
> >             containerFactory = "kafkaListener"
> >     )
> >     public void consume(
> >             String message,
> >             Acknowledgment ack
> >     ){
> >         try{
> >             SendMessageDto dto = objectMapper.readValue(
> >                     message,
> >                     new TypeReference<SendMessageDto>() {
> >                     }
> >             );
> >             // 멱등성 키 사용하여 멱등성 보장
> >             String processedKey = "email:message:processed:" + dto.requestId();
> >             // 해당 Producer에서 전송한 RequestID 건에 대해 하루동안 멱등성 보장
> >             Boolean firstProcessing = redisTemplate.opsForValue().setIfAbsent(
> >                     processedKey,
> >                     "processedId",
> >                     1,
> >                     TimeUnit.DAYS
> >             );
> >             if(!Boolean.TRUE.equals(isFirstProcessing)) {
> >                 ack.acknowledge();
> >                 return;
> >             }
> >             // 메일 전송
> >             sendSimpleMessage(dto);
> >             ack.acknowledge();
> >         }catch (Exception e){
> >             // DLQ 로 발행 및 원본메시지 커밋처리
> >             kafkaTemplate.send(
> >                     TOPIC_DLQ_NAME,
> >                     message
> >             ).whenComplete((result, ex) -> {
> >                 if (ex == null) {
> >                     ack.acknowledge();
> >                 }
> >             });
> >         }
> >     }
> > ```

> > **`이메일 서비스 - DLQ 메서드` 구현**  
> > 。`Consumer 메서드`에 `실패 메시지`가 발생하는 경우 [DLQ](/posts/enable-auto-commit-b4f75e02b028/) 담당 `토픽`에 `메시지`를 전달하여 `재처리` 및 `수동 Commit`을 수행
> >
> > ```java
> > 	@KafkaListener(
> >             topics = "email-topic-dlq",
> >             groupId = "${spring.kafka.consumer.email-topic-group-id}",
> >             containerFactory = "kafkaListener"
> >     )
> >     public void consumeByDlq(
> >             String message,
> >             Acknowledgment ack
> >     ){
> >         try{
> >             SendMessageDto dto = objectMapper.readValue(
> >                     message,
> >                     new TypeReference<SendMessageDto>() {
> >                     }
> >             );
> >             sendSimpleMessage(dto);
> >             ack.acknowledge();
> >         }catch (Exception e){
> >             throw new BusinessException(ErrorCode.KAFKA_SEND_FAIL);
> >         }
> >     }
> > ```