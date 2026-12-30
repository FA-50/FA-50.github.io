---
title: Spring Security - Refresh Token을 Redis에 저장하여 Access Token 재발급기능 구현하기
date: 2026-01-28 23:26:21 +0900
categories:
- Spring OAuth
tags: []
permalink: /posts/spring-security-refresh-token--redis-c3c6a7dac573/
math: true
render_with_liquid: false
velog_id: 0b9f3313-982a-45de-9739-3ae1836859b0
last_modified_at: 2026-12-15 18:21:48 +0900
image:
  path: /assets/images/velog/8bd7d3d29532a5836ab9a2dbe93464154fb26bb8fd4fc94a5d4d7b2cf39ff9cf.png
fa50_velog: true
fa50_links: {"Redis-Redis를-활용한-Remote-Caching-적용-RedisTemplate": "/posts/redis-redis----remote-caching---redistemplate-ba21a797a775/", "Spring-Security-JWT를-검증하는-필터-구현": "/posts/spring-security-jwt-a41682471a7c/", "Spring-Security-JWT를-통한-로그인-기능-구현": "/posts/spring-security-jwt-8adffb927856/", "Token-JWT-Token": "/posts/token-jwt-token-45c8dcd24ae7/"}
---

> **전체 과정**
>```
클라이언트 요청
  ↓
Access Token 만료
  ↓
/auth/refresh 요청 (Refresh Token 전달)
  ↓
Refresh Token 검증
  ├─ 서명/만료 검증
  ├─ Redis 저장 여부 확인
  ├─ 사용자 일치 여부 확인
  ↓
새 AT + (선택) 새 RefreshToken 발급
  ↓
Redis RefreshToken 갱신
>```

> **`클라이언트`가 `로그인` 시 `JWT Token`을 발급하는 경우 `서버`는 `Redis`에 `Refresh Token`를 저장**
。`Access Token 재발급 end point : /auth/refresh`
<SPAN>
。`Access Token`은 `프론트엔드 단`에서 `Axios API`를 통해 `인증 헤더`의 `만료된 토큰`을 교환하도록 `로직`을 작성.
<br>
>- **`서버`에서 `Refresh Token`을 `Redis`에 저장하는 이유**
。`NoSQL`의 `Key - Value 자료구조`로서 `인메모리 DB 방식`으로 빠르게 접근
<SPAN>
 。`인메모리 DB 서버`이므로 `브라우저`에 비해 `서버 사이드`에 있으므로 탈취가능성이 낮음
  <SPAN>
  。`Refresh Token`은 `비밀번호`처럼 영구히 남는 데이터가 아니므로 `인메모리 DB`를 통해 설사 `데이터`가 `만료`되더라도 큰 문제가 발생하지 않음.
   

> **사전 설정**
>- **`redis 설치`**
>```
docker run --name redis-container -d -p 6379:6379 redis
>```
>- **`Spring` 설정**
>```java
implementation 'org.springframework.boot:spring-boot-starter-data-redis'
implementation 'org.redisson:redisson-spring-boot-starter:4.4.0'
>```
>```yml
custom:
  redis:
    host: ${redis.host:localhost}
    port: ${redis.port:6379}
  datasource:
    hikari:
      maximum-pool-size: 100
>```
 。`spring: datasource: hikari: maximum-pool-size` 는 `Auto Configuration`를 통해 생성 및 `Spring Bean`으로 등록될 `DataSource`의 `Connection Pool` 내 최대 `준비`될 `DB Connection 수`를 지정
   ▶ 약 100개의 `스레드`로 통한 `DB 트랜잭션`을 각각 수행하므로 100으로 지정
   <span>
   。`spring: data: redis`의 `DB Connection 정보`는 `RedisConfiguration`에서 `RedisProperties`를 통해 `의존성주입`되어 `URI` 설정 시 활용됨
  ▶ `환경변수`로 값 설정
>```java
@Getter
@Setter
@ConfigurationProperties(prefix = "custom.redis")
public class RedisProperties {
    private String host;
    private String port;
}
>```
>- **`Redis`의 `Configuration file` 생성**
。`RedissonClient`를 활용하기위해 `Spring Bean`으로 등록
    <span>
 。`RedissonClient`에 설정될 `URI` 정보는  `RedisProperties 객체`를 통해 `의존성 주입` 후 `application.yml` 내 `spring: data: redis`에서 작성한 `host`, `port` 정보를 읽어와서 `URI`로 작성 후 입력
  ▶ `redis://localhost:6379`
      ▶ `RedisConnectionFactory` 도 동일
<span>
。각각 다른 `Redis DB`를 사용하도록 설정
>```java
@Configuration
@RequiredArgsConstructor
public class RedisConfiguration {
	// application.yml 에서 redis 관련 설정정보 가져오는 객체
	private final RedisProperties redisProperties;
	// RedissonClient 를 Spring Bean으로 등록
	// 이후 분산락에서 사용
	@Bean
	public RedissonClient redisClient() {
		Config config = new Config();
		// URI 설정
		String uri = String.format("redis://%s:%s", redisProperties.getHost(), redisProperties.getPort());
		config.useSingleServer().setAddress(uri);
		return Redisson.create(config);
	}
	// RedisConnectionFactory 를 return
	@Bean
    @Primary
    public RedisConnectionFactory authRedisConnectionFactory() {
        RedisStandaloneConfiguration config =
                new RedisStandaloneConfiguration(redisProperties.getHost(), redisProperties.getPort());
        config.setDatabase(1); // 인증 토큰용
        return new LettuceConnectionFactory(config);
    }
    @Bean
    public RedisConnectionFactory cacheRedisConnectionFactory() {
        RedisStandaloneConfiguration config =
                new RedisStandaloneConfiguration(redisProperties.getHost(), redisProperties.getPort());
        config.setDatabase(2); // 캐시용
        return new LettuceConnectionFactory(config);
    }
    @Bean
	@Qualifier("cache")
    public RedisTemplate<String,String> cacheRedisTemplate(){
        RedisTemplate<String, String> redisTemplate = new RedisTemplate<>();
        redisTemplate.setConnectionFactory(cacheRedisConnectionFactory());
        return redisTemplate;
    }
}
>```
。`인증 토큰 용 Redis`는 `1번 DB`, `캐싱 용 Redis`는 `2번 DB`를 사용하도록 설정
<SPAN>
。[Redis 캐싱](https://velog.io/@wjdtn747/Redis-Redis%EB%A5%BC-%ED%99%9C%EC%9A%A9%ED%95%9C-Remote-Caching-%EC%A0%81%EC%9A%A9-RedisTemplate)을 사용하는 경우 `Redis`에서 각각 다른 `DB`( `0 ~ 15` )를 사용하도록 구성
▶ `@RedisHash`는 `@Primary`가 선언된 `RedisConnectionFactory 객체`를 우선적으로 `주입`되어 해당 `RedisConnectionFactory`에 설정된 `DB`에서 수행
   
   
    
 > **`Redis`에 `발급`한 `Refresh Token` 저장할 `Entity`를 선언**
     。선언된 `Entity Class` 구조대로 `Redis`에 저장됨.
>```java
import org.springframework.data.redis.core.RedisHash;
import org.springframework.data.annotation.Id;
@RedisHash(value = "refreshToken", timeToLive = 604800)
@NoArgsConstructor(access = AccessLevel.PROTECTED)
@Getter
@ToString
@Builder
public class RefreshToken {
    @Id
    private String refreshToken;
    private String email;
    public RefreshToken(String refreshToken, String email){
        this.refreshToken = refreshToken;
        this.email = email;
    }
}
>```
  >- **`@RedisHash(value = "KeyNamespace명", timeToLive = TTL(Sec))`**
      。`Redis Lettuce`를사용하여 `Redis`에 저장할 `Entity`임을 지시하는 `어노테이션`
   <span>
     。`value = "KeyNamespace명" 속성` : `Redis`에서 `Key namespace`가 설정
     <br>
>- **`Redis`에서 저장되는 경우**
。`value = "resfreshToken"`, `@Id 필드` : `abc123` , `email 필드` : `wjdtn747@naver.com`인 경우
>```
// key
refreshToken:abc123 :
// value
{
    "@Id필드명":"abc123",
    "email":"wjdtn747@naver.com"
}
>```
▶ 다음 형식으로 저장됨.
<span>
。`Refresh Token` 저장 시 `key` : `{키명}:{RefreshToken}`  / `value` : `{ "refreshToken" : "토큰값" }` 형식으로 저장
▶ 이후 `RefreshToken`를 기반으로 `refreshTokenRepository.findById(refreshToken)`를 통해 해당 `Redis DB`의 `Key Namespace` 내부에 `value : { refreshToken:{토큰값} , ... }`을 가진 `Key`가 있는지 확인 후  [화이트리스트 방식](https://velog.io/@wjdtn747/Token-JWT-Token)을 수행
<span>
。**`@RedisHash(timeToLive = 604800)`를 지정하여 `Refresh Token`의 `TTL`을 설정**
▶ 해당 `refreshToken`의 `Key명`으로 `Entity`를 통해 저장 시 `7일`이 `수명`으로 설정
     <br>
  >- **`@Id`**
     。선언된 `필드`가 `Redis Key 값`으로 설정됨
     ▶ `null`인 경우 `랜덤값`으로 설정
     <span>
    。**`@Id 필드`는 `RefreshToken`로 설정**
       ▶ 이후 재발급 시 `클라이언트`에서 전송한 `쿠키`에 포함된 `RefreshToken`를 통해 해당 `RefreshToken`을 찾아야하므로.
     <span>
  。`JPA`의 `@Id`가 아닌 `import org.springframework.data.annotation.Id;`의 `@Id`를 선언해야한다.
     <span>
    。`@RedisHash(value = "keynamespace")`와 `@Id Long id`의 `필드값`이 `"id"`인 경우
       ▶ `Redis 자료구조`에서는 `keynamespace:id`로 `키값`으로 저장

       
       
   
 > **`RefreshToken Repository` 생성**
       。`CrudRepository<>`를 확장하여 생성
       ▶ `JpaRepository<>`를 선언 시 `JPA`와 `Redis` 가 동시에 해당 `Entity`를 참조하려 하면서 오류 발생하므로
>```java
@Repository
public interface RefreshTokenRepository extends CrudRepository<RefreshToken, String> {
    default RefreshToken findByIdOrThrow(String refreshToken){
        return findById(refreshToken).orElseThrow(
                ()-> new BusinessException(ErrorCode.REFRESH_TOKEN_EXPIRED)
        );
    }
}
 >```
。 `클라이언트`에서 전송한 `RefreshToken`을 통해 `@ID 필드`를 기반으로 `Redis`에서 저장된 `RefreshToken`을 찾는 `메서드` 작성
       ▶ `RefreshToken 클래스`의 `@Id 필드 = RefreshToken`인 이유

       
       
 > **`JWT 발급`을 하는 단계에서 다음 `RefreshToken Repository`를 통해 `Redis`에 저장하는 `코드` 추가**
>```java
private String issueRefreshToken(
            String email
    ){
        String issuedRefreshToken = Jwts.builder()
                .subject(jwtProperties.getPayload().getSubjectRefreshToken())
                .claim("email", email)
                .issuedAt(new Date())
                .expiration(new Date(new Date().getTime() + jwtProperties.getValidations().getRefresh()))
                .signWith(getSecretKey())
                .compact();
        refreshTokenRepository.save(
                RefreshToken.builder()
                        .refreshToken(issuedRefreshToken)
                        .email(email)
                        .build()
        );
        return issuedRefreshToken;
    }
>```
。이후 `로그인`하여 `JWT 토큰` 생성 및 `Redis`에서 조회 시 다음처럼 저장됨을 확인가능.
![](../images/ba56d02bb9129c7bd1ba6dd1f5349bc6d215f27ca7a1be4ae44aeabe8f3df81e.png)
       <span>
  。 `refreshToken:wjdtn747@naver.com` : 
         ▶ `refreshToken` : `@RedisHash(value="refreshToken")`의 `접두사`
         ▶ `wjdtn747@naver.com` : `RefreshToken 클래스`에서 `@Id 필드`에 해당
           <span>
     。**`Refresh Token`은 `String`이 아니므로 출력되지 않음.**
▶ `HGETALL 키명` 입력 시 출력
      
             
             
             
   > **`ACCESS TOKEN` 재발급**
    。`클라이언트`가 `만료`된 `Access Token`을 전송 시 `401 UnAthorize`를 반환하며, 이에 대응하여 `클라이언트`는 `/api/auth/refresh`를 호출
             <span>
。 [JWT 로그인 로직 작성](https://velog.io/@wjdtn747/Spring-Security-JWT%EB%A5%BC-%ED%86%B5%ED%95%9C-%EB%A1%9C%EA%B7%B8%EC%9D%B8-%EA%B8%B0%EB%8A%A5-%EA%B5%AC%ED%98%84)에서 구현한 `로직`에 따라 `Cookie`에 포함된 `Refresh Token`을 가져오는 `로직` 사용
         <br>
  >- **`서비스 레이어`에서 `Refresh Token`을 추출하는 `메서드` 작성**
。`Cookie`에서 찾은 `RefreshToken`를 기반으로 `Redis DB`에 저장된 `RefreshToken`을 검색 후 존재 시 `Access Token`을 재발급 후 `컨트롤러`로 반환
▶ [화이트리스트 방식](https://velog.io/@wjdtn747/Token-JWT-Token)
 >```java
public KeyPair refreshToken(String refreshToken){
        // NPE 검증
        PreConditions.validate(
                Strings.isNotBlank(refreshToken),
                ErrorCode.TOKEN_NOT_FOUND
        );
		//
        // 토큰 유효성 검증
        tokenProvider.validate(refreshToken);
		//
        // 토큰 화이트리스트 검증
        RefreshToken foundedRT = refreshTokenRepository.findById(refreshToken)
                .orElseThrow(
                        () -> new BusinessException(ErrorCode.REFRESH_TOKEN_EXPIRED)
                );
		//
        // 토큰 재발급
        refreshTokenRepository.delete(foundedRT);
        User foundedUser = userRepository.findByEmailOrThrow(foundedRT.getEmail());
        return tokenProvider.issueKeyPair(
                foundedUser.getEmail(),
                foundedUser.getRole()
        );
    }
 >```
>- **`컨트롤러 레이어`에서 `HttpRequest`를 받아서 `서비스레이어`에서 생성한 `Access Token`을 반환하는 `로직` 작성**
   。`HttpRequest`에서 `Cookie`를 추출하는 `메서드` 작성
   ▶ [JWT 로그인 로직](https://velog.io/@wjdtn747/Spring-Security-JWT%EB%A5%BC-%ED%86%B5%ED%95%9C-%EB%A1%9C%EA%B7%B8%EC%9D%B8-%EA%B8%B0%EB%8A%A5-%EA%B5%AC%ED%98%84)에서 설정한 `Cookie명`을 활용하여 해당 `Refresh Token`을 찾는다.
   >```java
	private final AuthService authService;
    private final JwtProperties jwtProperties;
    private static final String REFRESH_TOKEN_HEADER_NAME = "RT";
    @PostMapping("/refresh")
    public ResponseEntity<ApiResult<IssueTokenPairResponse>> refresh(
            HttpServletRequest request,
            HttpServletResponse response
    ){
        String refreshToken = resolveRefreshToken(request);
        KeyPair keyPair = authService.reissueToken(refreshToken);
        Cookie cookie = new Cookie(REFRESH_TOKEN_HEADER_NAME, keyPair.refreshToken());
        cookie.setMaxAge(jwtProperties.getValidations().getRefresh().intValue() / 1000);
        cookie.setHttpOnly(true);
        cookie.setSecure(true);
        cookie.setPath("/");
        response.addCookie(cookie);
        return ApiResult.data(
                SuccessCode.TOKEN_RE_ISSUE_COMPLETE,
                new IssueTokenPairResponse(
                        keyPair.accessToken()
                )
        );
    }
    private String resolveRefreshToken(HttpServletRequest request){
        Cookie[] cookies = request.getCookies();
        if ( cookies.length != 0 ){
            for(Cookie cookie : cookies){
                if(REFRESH_TOKEN_HEADER_NAME.equals(cookie.getName())){
                    return cookie.getValue();
                }
            }
        }
        return null;
    }
   >```
   ▶ `클라이언트`가 `Access Token`이 만료되더라도 `브라우저`에서 `RefreshToken`을 가진 유효한 `Cookie`를 포함하는 경우, 해당 `API`를 호출하여 `AccessToken`을 발급받을 수 있다.
>- **[JWT 필터](https://velog.io/@wjdtn747/Spring-Security-JWT%EB%A5%BC-%EA%B2%80%EC%A6%9D%ED%95%98%EB%8A%94-%ED%95%84%ED%84%B0-%EA%B5%AC%ED%98%84)에서 해당 `/api/auth/refresh`를 거치지않도록 작성하기**
>```java
	@Override
	protected void doFilterInternal(
		HttpServletRequest request,
		HttpServletResponse response,
		FilterChain chain
	) throws ServletException, IOException{
		String uri = request.getRequestURI();
		//
		if (uri.startsWith("/api/auth/")) {
			chain.doFilter(request, response);
			return;
		}
>```
 ![](../images/7ec797fd7ad9e2579a011bcdabac1a7b7468d3fbb6973c25b1ad577b66b87688.png)
▶ 이후 `RefreshToken`을 포함한 `쿠키`를 기반으로 `Access Token`이 새로 생성됨을 확인 가능
![](../images/afb04e14cc0fa254e062097d445bd3b3b7cadbd80890d71cbcfabf669f35e31a.png)
