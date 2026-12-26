---
title: Spring에서 Redis 의존성 설정 및 활용하기 ( @RedisHash )
date: 2026-06-07 13:26:32 +0900
categories:
- Redis
tags: []
permalink: /posts/spring--redis---------redishash-0e193d15adae/
math: true
render_with_liquid: false
velog_id: fb04e1b3-8875-4dfa-9560-710c03c45f11
last_modified_at: 2026-11-18 10:14:52 +0900
---

> **사전 설정**
>
> > **`redis 설치`**
> >
> > ```
> > docker run --name redis-container -d -p 6379:6379 redis
> > ```
> >
> > ```yml
> > services:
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
> >   redis_data:
> > networks:
> >   asset:
> >     driver: bridge
> > ```

> > **`Spring` 설정**
> >
> > ```java
> > implementation 'org.springframework.boot:spring-boot-starter-data-redis'
> > implementation 'org.redisson:redisson-spring-boot-starter:4.4.0'
> > ```
> >
> > ```yml
> > custom:
> >   redis:
> >     host: ${redis.host:localhost}
> >     port: ${redis.port:6379}
> >   datasource:
> >     hikari:
> >       maximum-pool-size: 100
> > ```
> >
> > 。`spring: datasource: hikari: maximum-pool-size` 는 `Auto Configuration`를 통해 생성 및 `Spring Bean`으로 등록될 `DataSource`의 `Connection Pool` 내 최대 `준비`될 `DB Connection 수`를 지정  
> > ▶ 약 100개의 `스레드`로 통한 `DB 트랜잭션`을 각각 수행하므로 100으로 지정
> >
> > 。`spring: data: redis`의 `DB Connection 정보`는 `RedisConfiguration`에서 `RedisProperties`를 통해 `의존성주입`되어 `URI` 설정 시 활용됨  
> > ▶ `환경변수`로 값 설정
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

> **`Redis`의 `Configuration file` 생성**  
> 。`RedissonClient`를 활용하기위해 `Spring Bean`으로 등록
>
> 。`RedissonClient`에 설정될 `URI` 정보는  `RedisProperties 객체`를 통해 `의존성 주입` 후 `application.yml` 내 `spring: data: redis`에서 작성한 `host`, `port` 정보를 읽어와서 `URI`로 작성 후 입력  
> ▶ `redis://localhost:6379`  
> ▶ `RedisConnectionFactory` 도 동일
>
> 。각각 다른 `Redis DB`를 사용하도록 설정
>
> ```java
> @Configuration
> @RequiredArgsConstructor
> public class RedisConfig {
>     private final RedisProperties redisProperties;
>     // 이메일 인증 전용
>     @Bean
>     @Qualifier("email")
>     public RedisTemplate<String, String> emailRedisTemplate(){
>         RedisStandaloneConfiguration config =
>                 new RedisStandaloneConfiguration(
>                         redisProperties.host(),
>                         Integer.parseInt(redisProperties.port())
>                 );
>         config.setDatabase(1);
>         RedisTemplate<String, String> redisTemplate = new RedisTemplate<>();
>         redisTemplate.setConnectionFactory(new LettuceConnectionFactory(config));
>         return redisTemplate;
>     }
>     // 캐싱 전용
>     @Bean
>     @Qualifier("cache")
>     public RedisTemplate<String, String> cachingRedisTemplate(){
>         RedisStandaloneConfiguration config =
>                 new RedisStandaloneConfiguration(
>                         redisProperties.host(),
>                         Integer.parseInt(redisProperties.port())
>                 );
>         config.setDatabase(2);
>         RedisTemplate<String, String> redisTemplate =new RedisTemplate<>();
>         redisTemplate.setConnectionFactory(new LettuceConnectionFactory(config));
>         return redisTemplate;
>     }
>     // 분산락 전용
>     @Bean
>     @Qualifier("lock")
>     public RedisTemplate<String, String> lockingRedisTemplate(){
>         RedisStandaloneConfiguration config =
>                 new RedisStandaloneConfiguration(
>                         redisProperties.host(),
>                         Integer.parseInt(redisProperties.port())
>                 );
>         config.setDatabase(3);
>         RedisTemplate<String, String> redisTemplate = new RedisTemplate<>();
>         redisTemplate.setConnectionFactory(new LettuceConnectionFactory(config));
>         return redisTemplate;
>     }
>     // 멱등성 전용
>     @Bean
>     @Qualifier("idempotent")
>     public RedisTemplate<String, String> idempotentRedisTemplate(){
>         RedisStandaloneConfiguration config =
>                 new RedisStandaloneConfiguration(
>                         redisProperties.host(),
>                         Integer.parseInt(redisProperties.port())
>                 );
>         config.setDatabase(4);
>         RedisTemplate<String, String> redisTemplate = new RedisTemplate<>();
>         redisTemplate.setConnectionFactory(new LettuceConnectionFactory(config));
>         return redisTemplate;
>     }
> }
> ```
>
> 。`인증 토큰 용 Redis`는 `1번 DB`, `캐싱 용 Redis`는 `2번 DB`를 각각 사용하도록 설정  
> ▶ [Redis 캐싱](/posts/redis-redis----remote-caching---redistemplate-ba21a797a775/)을 사용하는 경우 `Redis`에서 각각 다른 `DB`( `0 ~ 15` )를 사용하도록 구성
>
> 。 `@RedisHash`는 `@Primary`가 선언된 `RedisConnectionFactory 객체`를 우선적으로 `주입`되어 해당 `RedisConnectionFactory`에 설정된 `DB`에서 `Entity`를 생성

> **`RedisTemplate`의 `의존성 주입`**
>
> ```java
> @Service
> @Transactional(readOnly = true)
> public class EmailService {
>     private final RedisTemplate<String, String> redisTemplate;
> 	//
>     public EmailService(
>             @Qualifier("email") RedisTemplate<String, String> redisTemplate
>     ){
>         this.redisTemplate = redisTemplate;
>     }
> }
> ```

> **`Redis`에 `발급`한 `Entity`를 선언**  
> 。선언된 `Entity Class` 구조대로 `Redis`에 저장됨.
>
> ```java
> import org.springframework.data.redis.core.RedisHash;
> import org.springframework.data.annotation.Id;
> @RedisHash(value = "oauthUuid", timeToLive = 60)
> @Getter
> @NoArgsConstructor(access = AccessLevel.PROTECTED)
> public class UuidValidator {
>     @Id
>     private String id;
>     private String userEmail;
>     @Builder
>     public UuidValidator(
>             String email
>     ){
>         this.id = UUID.randomUUID().toString();
>         this.userEmail = email;
>     }
> }
> ```

> **`@RedisHash(value = "KeyNamespace명", timeToLive = TTL(Sec))`**  
> 。`Redis Lettuce`를사용하여 `Redis`에 저장할 `Entity`임을 지시하는 `어노테이션`  
> ▶ `Keynamespace` = `Entity`로서 작용
>
> > **`value = "KeyNamespace명" 속성`을 설정하여 `Redis DB` 내 `Key Namespace`를 설정**  
> > 。`@RedisHash(value = "keynamespace")`와 `@Id Long id`의 `필드값`이 `"id"`인 경우  
> > ▶ `Redis 자료구조`에서는 `keynamespace:id`로 `키값`으로 저장
>
> > **`timeToLive = 604800`를 지정하여 `Refresh Token`의 `TTL`을 설정**  
> > 。 해당 `refreshToken`의 `Key명`으로 `Entity`를 통해 저장 시 `7일`이 `수명`으로 설정
> >
> > 。`TTL`을 설정하는 경우 해당 `@RedisHash`의 `Key namespace`로 삽입된 데이터는 해당 `TTL 기간` 소요 시 자동으로 `삭제`
>
> > **`@RedisHash 엔티티`를 `Redis`에서 저장하는 경우**  
> > 。`value = "oauthUuid"`, `id 필드` : `abc123` , `email 필드` : `wjdtn747@naver.com`인 경우
> >
> > ```
> > // key
> > oauthUuid:abc123 :
> > // value
> > {
> >     "id":"abc123",
> >     "email":"wjdtn747@naver.com"
> > }
> > ```
> >
> > 。 다음 형식으로 저장됨.  
> > ▶ 이때 `Key`에서 `Repository`의 `findById()`를 수행 시 비교하는 값은 `Key namespace` 뒤쪽 `@Id 필드`의 `id 필드`만 비교를 수행
>
> > **[화이트리스트 방식](/posts/token-jwt-token-45c8dcd24ae7/)을 수행하기 위해 `Refresh Token` 저장 시 활용하는 방법**  
> > 。`@Id 필드값`을 `Refresh Token`으로 설정하여 `클라이언트`로부터 전송된 `Refresh Token`을 기반으로 `Redis`에 등록되었는지 확인
> >
> > 。`Redis`에 `Refresh Token` 저장 시 `key` : `{키명}:{RefreshToken}`으로 저장  
> > ▶ 이후 `@RedisHash 클래스`의 `필드`대로 `value` : `{ "refreshToken" : "토큰값" , "email" : "wjdtn747@naver.com" , ... }` `형식`으로 저장
> >
> > 。 이후 `RefreshToken`를 기반으로 `refreshTokenRepository.findById(refreshToken)`를 통해 해당 `Redis DB`의 `Key Namespace` 내부에 `@Id 필드`에 해당하는 `value : { refreshToken:{토큰값} }`에서 `조회`를 수행

> **`@Id`**  
> 。선언된 `필드`가 `Redis Key 값`으로 설정됨  
> ▶ `null`인 경우 `랜덤값`으로 설정
>
> 。**`@Id 필드`는 `RefreshToken`로 설정**  
> ▶ 이후 재발급 시 `클라이언트`에서 전송한 `쿠키`에 포함된 `RefreshToken`를 통해 해당 `RefreshToken`을 찾아야하므로.
>
> 。`Key`에서 `Repository`의 `findById()`를 수행 시 비교하는 값은 `Key namespace` 뒤쪽 `@Id 필드`의 `id 필드`만 비교를 수행
>
> 。`JPA`의 `@Id`가 아닌 `import org.springframework.data.annotation.Id;`의 `@Id`를 선언해야한다.

> **`RefreshToken Repository` 생성**  
> 。`CrudRepository<>`를 확장하여 생성  
> ▶ `JpaRepository<>`를 선언 시 `JPA`와 `Redis` 가 동시에 해당 `Entity`를 참조하려 하면서 오류 발생하므로
>
> ```java
> @Repository
> public interface RefreshTokenRepository extends CrudRepository<RefreshToken, String> {
>     default RefreshToken findByIdOrThrow(String refreshToken){
>         return findById(refreshToken).orElseThrow(
>                 ()-> new BusinessException(ErrorCode.REFRESH_TOKEN_EXPIRED)
>         );
>     }
> }
> ```
>
> 。 `클라이언트`에서 전송한 `RefreshToken`을 통해 `@ID 필드`를 기반으로 `Redis`에서 저장된 `RefreshToken`을 찾는 `메서드` 작성  
> ▶ `RefreshToken 클래스`의 `@Id 필드 = RefreshToken`인 이유