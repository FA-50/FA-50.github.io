---
title: Redis - Redis를 활용한 Remote Caching 적용 ( RedisTemplate )
date: 2026-06-06 20:03:42 +0900
categories:
- Redis
tags: []
permalink: /posts/redis-redis----remote-caching---redistemplate-ba21a797a775/
math: true
render_with_liquid: false
velog_id: 6f652484-8434-4870-88d6-958b10bc0687
last_modified_at: 2026-11-17 21:26:49 +0900
image:
  path: /assets/images/velog/324858895c141628e1beb0451cafc57ced4bc9d78c3a775d7f2e42a0cdc4ddab.png
---

> **`RedisTemplate`**  
> 。`Spring`에서 `Redis DB`에 접근하여 `CRUD 및 Redis 명령`을 수행하는 역할을 수행하는 `클래스`  
> ▶ `JDBC`의 `JdbcTemplate`와 같은 역할을 수행
>
> 。`RDBMS`가 아닌, `Redis`에서 `캐싱`을 통해 저장 및 `데이터 조회`를 수행하는 이유?  
> ▶ `인메모리 DB`이므로 `디스크 I/O`가 발생하지 않아 성능이 압도적으로 좋으므로.
>
> 。`캐싱`을 수행 시 `@Cacheable`이 적용 가능하지만 기능이 `추상화`되어 `Redis`가 제공하는 기능( `다양한 자료구조` / `TTL 설정` 등 )의 활용이 어려운 단점이 존재.  
> ▶ `RedisTemplate`를 사용하여 직접적으로 `로직`을 작성하여 `제어`를 수행.
>
> > **`StringRedisTemplate 클래스`**  
> > `StringRedisTemplate`는 `RedisTemplate<String,String>`을 `상속`한 `DAO 클래스 객체`
> >
> > ```java
> > public class StringRedisTemplate extends RedisTemplate<String, String> {
> > 		// 생략
> > }
> > ```

> > **`RedisTemplate객체.opsForValue()`**  
> > 。`Key:Value`에서 `Value : String 자료형`을 다루는 `연산`( = `Value Operations` )을 반환하는 `메서드`  
> > ▶ `Redis 자료구조` 중 `String Type`을 조작하기 위한 `API`를 가져옴
> >
> > **`RedisTemplate객체.opsForValue().set(키, 값, TTL, TimeUnit.MILLISECONDS)`** :  
> > 。[`Redis`의 `SET 명령`](/posts/redis-57d06e79e7bb/)을 실행하는 `메서드`
> >
> > ```java
> > RedisTemplate객체.opsForValue().set(
> > 	KEY,
> >   	VALUE,
> >   	TTL값,
> >   	TimeUnit.MILLISECONDS
> > );
> > ```
> >
> > 。 `KEY=email:abc123` / `VALUE=jwt-token` / `TTL=300000` / `TimeUnit.MILLISECONDS`인 경우  
> > ▶ `email:abc123 -> jwt-token`라는 `Key`가 `5분`간 저장.
> >
> > **`redisTemplate.opsForValue().setIfAbsent(키, 값, TTL, TimeUnit.MILLISECONDS)`**  
> > 。[Redis의 SET NX 명령](/posts/redis-57d06e79e7bb/)을 실행하는 `메서드`  
> > ▶ `해당 Key`가 존재하지 않을 경우에만 `값`을 저장
> >
> > 。`Boolean`을 반환  
> > ▶ `값`이 실제로 저장되었는지 여부를 반환
> >
> > 。`setIfAbsent()`의 경우 `Redis`에서 `원자적`으로 수행되므로, 오직 한 `요청`에 대해서만 성공하므로, `멱등성`을 보장 시 활용됨
> >
> > ```java
> > // Redis에 저장
> >   Boolean acquired = redisTemplate.opsForValue().setIfAbsent(
> >     requestKey,
> >     token,
> >     jwtEmailExpirationMs,
> >     TimeUnit.MILLISECONDS
> >   );
> >   // 동시에 유입된 다른 요청이 이미 먼저 처리했으므로, 취소
> >   if(!Boolean.TRUE.equals(acquired)) return;
> > ```
> >
> > ▶ `Boolean`을 반환하므로, `null`이 포함될 수 있으므로, `NPE`가 발생할 문제가 존재하므로, `조건문`은 다음처럼 작성
>
> > **`RedisTemplate객체.opsForHash()`**  
> > 。`Value : Hash 자료형`을 위한 `연산`
>
> > **`RedisTemplate객체.opsForList()`**  
> > 。`Value : List 자료형`을 위한 `연산`
>
> > **`RedisTemplate객체.opsForSet()`**  
> > 。`Value : Set 자료형`을 위한 `연산`
>
> > **`RedisTemplate객체.opsForZSet()`**  
> > 。`Value : Sorted Set 자료형`을 위한 `연산`

> **`Spring Project`에 의존성 정의**
>
> ```java
> implementation 'org.springframework.boot:spring-boot-starter-data-redis'
> ```
>
> > **`application.yml` 설정**
> >
> > ```yml
> > spring:
> >   data:
> >     redis:
> >       host: ${redis.host:localhost}
> >       port: ${redis.port:6379}
> > ```

> > **`DTO` 정의**
> >
> > ```java
> > @Getter
> > @Setter
> > @Component
> > @ConfigurationProperties(value = "spring.data.redis")
> > public class RedisProperties {
> >     private String host;
> >     private Integer port;
> > }
> > ```

> > **`Redis`의 `@Configuration 클래스` 정의**  
> > 。각 용도별로 `Redis` 내 `0 ~ 15`까지의 `DB` 중 하나를 선택하여 `RedisTemplate 객체`를 생성하여 사용하도록 설정
> >
> > 。`화이트리스트 방식` `Refresh Token`을 관리하는 경우 `@Primary`를 설정 시 [@RedisHash 클래스](/posts/spring-security-refresh-token--redis-c3c6a7dac573/)는 해당 `DB`를 사용하도록 설정된 `RedisStandaloneConfiguration 객체`를 사용하도록 설정
> >
> > ```java
> > @Configuration
> > @RequiredArgsConstructor
> > public class RedisConfiguration {
> >     private final RedisProperties redisProperties;
> >     @Bean
> >     @Primary
> >     public RedisConnectionFactory authRedisConnectionFactory() {
> >         RedisStandaloneConfiguration config =
> >                 new RedisStandaloneConfiguration(redisProperties.getHost(), redisProperties.getPort());
> >         config.setDatabase(1); // 인증 토큰용
> >         return new LettuceConnectionFactory(config);
> >     }
> >     @Bean
> >     public RedisConnectionFactory cacheRedisConnectionFactory() {
> >         RedisStandaloneConfiguration config =
> >                 new RedisStandaloneConfiguration(redisProperties.getHost(), redisProperties.getPort());
> >         config.setDatabase(2); // 캐시용
> >         return new LettuceConnectionFactory(config);
> >     }
> >     @Bean
> >     @Qualifier("cache")
> >     public RedisTemplate<String,String> cacheRedisTemplate(){
> >         RedisTemplate<String, String> redisTemplate = new RedisTemplate<>();
> >         redisTemplate.setConnectionFactory(cacheRedisConnectionFactory());
> >         return redisTemplate;
> >     }
> > }
> > ```

> > **`도메인` 정의**
> >
> > ```java
> > @Builder
> > @Getter
> > @Entity
> > @NoArgsConstructor(access = AccessLevel.PROTECTED)
> > @AllArgsConstructor
> > public class Book {
> >     @Id
> >     @GeneratedValue(strategy = GenerationType.IDENTITY)
> >     private Long id;
> >     String name;
> >     Boolean soldOut;
> >     public boolean isSoldOut(){
> >         return soldOut;
> >     }
> > }
> > ```

> > **`JpaRepository` 구현**
> >
> > ```java
> > public interface BookRepository extends JpaRepository<Book, Long> {
> >     default Book findByIdOrThrow(Long id){
> >         return findById(id).orElseThrow(
> >                 ()-> new RuntimeException("해당 책을 찾을 수 없습니다.")
> >         );
> >     }
> > }
> > ```

> > **`캐시 기능` 구현 : [Cache Aside](/posts/velog-7187956a7bfd/)**  
> > 。`@Qualifier`을 통해 `의존성 주입`을 지정
> >
> > 。`RedisTemplate`를 `의존성 주입` 및 활용해서 `Redis Cache`에서 먼저 `Key`에 해당하는 `데이터`를 조회 후 `캐싱 데이터`가 존재 시 `응답`  
> > ▶ `Key : {CacheKey접두사}:{EntityId명}`으로 설정 후 조회를 수행
> >
> > 。`redisTemplate`로 `데이터`를 받는 경우 `String`으로 수신  
> > ▶ `ObjectMapper`를 사용해서 `자바 객체`로 `역직렬화`
> >
> > 。`캐싱 데이터`가 없는 경우 `DB`에서 조회 및 `캐시`에 저장 및 반환  
> > ▶ `DB`에서 `조회`된 `자바객체`를 `직렬화`하여 `Redis`에 저장
> >
> > ```java
> > @Slf4j
> > @Service
> > @Transactional
> > public class BookPracticeService {
> >     private static final String CACHE_KEY_PREFIX = "remote-cache-practice";
> >     private final BookRepository bookRepository;
> >     private final RedisTemplate<String, String> redisTemplate;
> >     private final ObjectMapper objectMapper;
> >     public BookPracticeService(
> >             BookRepository bookRepository,
> >   			// 위에서 정의한 cacheRedisTemplate()를 주입하도록 설정
> >             @Qualifier("cache") RedisTemplate<String, String> redisTemplate,
> >             ObjectMapper objectMapper
> >     ){
> >         this.bookRepository = bookRepository;
> >         this.redisTemplate = redisTemplate;
> >         this.objectMapper = objectMapper;
> >     }
> >     public Book findBookById(Long id) {
> >         String cacheKey = CACHE_KEY_PREFIX + ":" + id;
> >         // 키접두사:EntityID명 에 해당하는 Value 값을 조회
> >         String serialized = redisTemplate.opsForValue().get(cacheKey);
> >         if(serialized != null) {
> >             // Cache Hit 되어 Redis에 저장된 값을 자바 객체로 역직렬화 후 반환
> >             log.info("CACHE HIT");
> >             return objectMapper.readValue(serialized, Book.class);
> >         }
> >         // Cache Miss 인 경우 캐시에 없으므로, DB에 조회
> >         log.info("CACHE MISS");
> >         Book founded = bookRepository.findByIdOrThrow(id);
> >         // DB에서 조회된 자바객체를 캐시저장소인 Redis에 저장 후 반환
> >         redisTemplate.opsForValue().set(
> > 			cacheKey, 
> >   			objectMapper.writeValueAsString(founded),
> >   			500,
> >   			TimeUnit.SECONDS
> >   		);
> >         return founded;
> >     }
> > }
> > ```
> >
> > ▶ `redisTemplate.opsForValue().set(cacheKey, objectMapper.writeValueAsString(founded), 500)`를 통해 `TTL`을 지정하여 저장
>
> > **`테스트 코드` 작성**
> >
> > ```java
> > @Slf4j
> > @SpringBootTest
> > class BookPracticeServiceTest {
> >     @Autowired
> >     BookRepository bookRepository;
> >     @Autowired
> >     BookPracticeService bookPracticeService;
> >     Book book;
> >     @BeforeEach
> >     void setUp(){
> >         book = bookRepository.save(
> >                 Book.builder()
> >                         .name("이정수")
> >                         .isSoldOut(true)
> >                         .build()
> >         );
> >     }
> >     @Test
> >     void Book객체_ID로_찾기(){
> >         // 첫번째 조회 시 Redis에 저장되있지 않으므로, DB의 데이터를 가져와서 사용
> >         // 이때, 과정에서 DB에서 조회된 데이터를 Redis에 저장
> >         Book foundedBook1 = bookPracticeService.findBookById(book.getId());
> >         // 두번째 조회 시 Redis에 저장되어있는 상태이므로, Redis에서 데이터를 가져옴
> >         Book foundedBook2 = bookPracticeService.findBookById(book.getId());
> >         Assertions.assertThat(foundedBook1.getId()).isEqualTo(foundedBook2.getId());
> >     }
> > }
> > ```
> >
> > ![](/assets/images/velog/324858895c141628e1beb0451cafc57ced4bc9d78c3a775d7f2e42a0cdc4ddab.png)
> >
> > ▶ 첫번째 조회 시 `Redis`에 저장되어있지 않으므로, `CACHE MISS` 및 `DB`에서 조회  
> > ▶ 두번째 조회 시 `Redis`에 저장되어 있으므로, `CACHE HIT` 및 `Redis`에서 조회

> `성능비교 테스트` 수행
>
> > **`테스트 시나리오`**

1. Book 객체를 다음과 같은 조건으로 100_000 개 생성합니다.
    1. name 영문 대/소문자 및 숫자로 구성된 12 자이내의 랜덤 문자열
    2. isSoldOut 은 랜덤
2. 100_000 개의 Book 객체를 DB 에 저장합니다. 
3. 조회 조건은 “name 필드의 문자열이 a 를 하나라도 포함하는 모든 Book 조회” 입니다.
4. 캐싱 없는 조회와 캐싱을 적용한  조회를 각각 20번씩 수행합니다.
5. 이후 11번째~20번째 수행 시간의 평균을 비교합니다.

> > **`테스트 유틸 클래스`**
> >
> > ```java
> > public class BookDataProvider {
> >     /**
> >      * 주어진 횟수만큼 랜덤한 Book 데이터를 생성하는 유틸 메서드.
> >      * 이름은 1~12자 랜덤 문자열, 품절 여부는 랜덤 boolean.
> >      */
> >     public static List<Book> createRandomBooks(int count) {
> >         List<Book> books = new ArrayList<>(count);
> >         Random random = new Random();
> >         for (int i = 0; i < count; i++) {
> >             String randomName = generateRandomString(random.nextInt(12) + 1);
> >             boolean randomIsSoldOut = random.nextBoolean();
> >             books.add(Book.builder()
> >                     .name(randomName)
> >                     .isSoldOut(randomIsSoldOut)
> >                     .build());
> >         }
> >         return books;
> >     }
> >     /**
> >      * 주어진 길이만큼의 랜덤 문자열을 생성하는 유틸 메서드.
> >      * 문자열에는 영문 대/소문자 및 숫자가 포함됨.
> >      */
> >     private static String generateRandomString(int length) {
> >         String characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
> >         Random random = new Random();
> >         StringBuilder sb = new StringBuilder(length);
> >         for (int i = 0; i < length; i++) {
> >             sb.append(characters.charAt(random.nextInt(characters.length())));
> >         }
> >         return sb.toString();
> >     }
> > }
> > ```

> > **`테스트 데이터` 삽입 및 성능 측정 용도의 `클래스`**  
> > 。**`@TestInstance(TestInstance.Lifecycle.PER_CLASS)`** : `@BeforeAll 어노테이션`이 `static 메서드`가 아닌 `메서드`에도 적용 될 수 있도록 설정.
> >
> > ```java
> > @Slf4j
> > @SpringBootTest
> > @TestInstance(TestInstance.Lifecycle.PER_CLASS)
> > public abstract class AbstractBookTest {
> >     public static final int REPEATED_COUNT = 20;
> >     public static final int WARM_UP_COUNT = 10;
> >     public static final String INSERT_INTO_CH_6_BOOK_NAME_IS_SOLD_OUT_VALUES = """
> >             INSERT INTO book (name, sold_out)
> >             VALUES (?, ?)
> >             """;
> >     @Autowired
> >     private JdbcTemplate jdbcTemplate;
> >     @Autowired
> >     private BookRepository bookRepository;
> >     @Autowired
> >     private MeterRegistry meterRegistry;
> >     /**
> >      * 테스트 실행 전 한 번만 호출되는 초기 설정 메서드.
> >      * Book 데이터를 대량으로 생성하고 DB에 미리 insert해둠.
> >      */
> >     @BeforeAll
> >     void setUp() {
> >         bookRepository.deleteAllInBatch();
> >         List<Book> randomBooks = BookDataProvider.createRandomBooks(100_000);
> >         jdbcTemplate.batchUpdate(INSERT_INTO_CH_6_BOOK_NAME_IS_SOLD_OUT_VALUES, new BatchPreparedStatementSetter() {
> >             @Override
> >             public void setValues(PreparedStatement ps, int i) throws SQLException, SQLException {
> >                 Book book = randomBooks.get(i);
> >                 ps.setString(1, book.getName());
> >                 ps.setBoolean(2, book.isSoldOut());
> >             }
> >             @Override
> >             public int getBatchSize() {
> >                 return randomBooks.size();
> >             }
> >         });
> >     }
> >     /**
> >      * 성능 측정 및 기록을 위한 메서드.
> >      */
> >     protected void measureAndRecordTime(String operationType, int currentCount, Runnable operation) {
> >         // given
> >         Timer timer = meterRegistry.timer(operationType);
> >         // when
> >         if (currentCount <= WARM_UP_COUNT) {
> >             operation.run();
> >         } else {
> >             timer.record(operation);
> >         }
> >         // then
> >         if (currentCount == REPEATED_COUNT) {
> >             double mean = timer.mean(TimeUnit.MILLISECONDS);
> >             log.info("{} - 평균 소요 시간 (warm-up 제외)={}ms", operationType, String.format("%.2f", mean));
> >         }
> >     }
> > }
> > ```

> > **`서비스 레이어`의 `메서드` 작성**  
> > 。각각 `캐싱`을 적용하지 않은 `메서드`와 적용한 `메서드`로 구성
> >
> > ```java
> > @Slf4j
> > @RequiredArgsConstructor
> > @Service
> > public class BookPerformanceService {
> >     private final BookRepository bookRepository;
> >     private final RedisTemplate<String, String> redisTemplate;
> >     private final ObjectMapper objectMapper;
> >     private static final String CACHE_KEY = "remote-cache-practice";
> > 	// 캐싱 적용 안됨
> >     public List<Book> findBookByIdWithoutCache() {
> >         List<Book> books = bookRepository.findByNameContaining("a");
> >         return books;
> >     }
> >   	// 캐싱 적용됨
> >     public List<Book> findBookByIdWithCache() throws JsonProcessingException {
> >         String serializedCacheResult = redisTemplate.opsForValue().get(CACHE_KEY);
> >         if (serializedCacheResult != null) {
> >             return objectMapper.readValue(serializedCacheResult, new TypeReference<>() {
> >             });
> >         }
> >         List<Book> books = bookRepository.findByNameContaining("a");
> >         String serializedNew = objectMapper.writeValueAsString(books);
> >         redisTemplate.opsForValue().set(CACHE_KEY, serializedNew);
> >         return books;
> >     }
> > }
> > ```

> > **`테스트 코드` 작성**
> >
> > ```java
> > class BookPerformanceServiceTest extends AbstractBookTest {
> >     @Autowired
> >     private BookPerformanceService bookPerformanceService;
> >     /**
> >      * Redis 캐시 없이 DB만 조회하는 테스트.
> >      * 성능 측정 목적이며 20회 반복됨.
> >      */
> >     @DisplayName("DB 조회")
> >     @RepeatedTest(REPEATED_COUNT)
> >     void findBookByIdWithoutCache(RepetitionInfo repetitionInfo) {
> >         measureAndRecordTime("DB 조회", repetitionInfo.getCurrentRepetition(), () -> {
> >             bookPerformanceService.findBookByIdWithoutCache();
> >         });
> >     }
> >     /**
> >      * Redis 캐시 없이 DB만 조회하는 테스트.
> >      * 성능 측정 목적이며 20회 반복됨.
> >      */
> >     @DisplayName("Redis 캐시 조회 성능 테스트")
> >     @RepeatedTest(REPEATED_COUNT)
> >     void findBookByIdWithCache(RepetitionInfo repetitionInfo) {
> >         measureAndRecordTime("캐시 조회", repetitionInfo.getCurrentRepetition(), () -> {
> >             try {
> >                 bookPerformanceService.findBookByIdWithCache();
> >             } catch (Exception e) {
> >                 throw new RuntimeException(e);
> >             }
> >         });
> >     }
> > }
> > ```
> >
> > 。`AbstractBookTest 클래스`의 `List<Book> randomBooks = BookDataProvider.createRandomBooks(1_000_000);`로 횟수 조정
> >
> > 。`10만개` 기준  
> > `캐시 조회 - 평균 소요 시간 (warm-up 제외)=9.99ms`  
> > `DB 조회 - 평균 소요 시간 (warm-up 제외)=14.05ms`
> >
> > 。 `100만개` 기준  
> > `캐시 조회 - 평균 소요 시간 (warm-up 제외)=12.09ms`  
> > `DB 조회 - 평균 소요 시간 (warm-up 제외)=198.13ms`  
> > ▶ `100만개` 기준 실제 `성능차이`가 발생하고, `캐싱`을 적용 시 `디스크 I/O 빈도`가 감소하여 성능이 더욱 우수한 것을 확인 가능
