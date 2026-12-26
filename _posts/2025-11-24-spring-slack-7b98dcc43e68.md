---
title: Spring - Slack 연동 및 EDA 활용
date: 2025-11-24 17:18:44 +0900
categories:
- Spring 외부 라이브러리
tags: []
permalink: /posts/spring-slack-7b98dcc43e68/
math: true
render_with_liquid: false
velog_id: fe0fb6c2-2dfe-4c2f-b42c-0e039b9dbcdd
last_modified_at: 2026-12-01 11:09:53 +0900
image:
  path: /assets/images/velog/25fee1f81341203143b900218055a7bd78f4cb320a4325ff9bd57fbc8a4ea08b.png
---

> **`Slack 의존성`**  
> 。`implementation 'com.slack.api:slack-api-client:1.43.1'`

> **`Slack 토큰` 발급**
>
> > **`Slack App`에 `채널` 생성 및 `채널 ID` 복사**
> >
> > ![](/assets/images/velog/46ab2af7b2241c678427b407f1cc894e865068c9d5c52485c29bf9db42c54db4.png)
> >
> > ▶ 하단의 `채널 ID` 복사
>
> > **`Slack API 홈페이지` : [SlackApi - YourApps](https://api.slack.com/apps) 진입**  
> > 。`Create New App` - `From scratch` - `워크스페이스` 설정 및 이름 설정 후 `Create App`
>
> > **`OAuth & Permissions` - `Scopes` 설정**  
> > 。`Bot Token Scopes` : `chat:write` 설정
>
> > **`OAuth Tokens`에서 `Install to 워크스페이스명` 클릭 후 허용**  
> > 。이후 `토큰`이 발급되므로 해당 `토큰`을 복사
>
> > **`Slack App`에서 `채널` - `통합` - `앱 추가` 진입 후 사용할 `Bot` 지정**
> >
> > ![](/assets/images/velog/ab5df6497b39531adb0dcc706295e91902ec068ebff9782f1dd0b1372ef02e15.png)
> >
> > ![](/assets/images/velog/69dda49c5a002320551051464c899397a409b07d09e170729ddf699ec1231edf.png)

> **발급한 `Slack`의 `토큰` 및 `채널코드`를 `yml`에 입력**  
> 。발급 이후 `yml파일`에 설정 후 `@ConfigurationProperties`를 통해 읽어오기
>
> ```java
> slack:
>   bot-token: ${slack.token}
>   log-channel: ${slack.logchannel}
> ```
>
> ```java
> @ConfigurationProperties("slack")
> public record SlackProperties(
> 	String botToken,
> 	String logChannel
> ) {]
> ```
>
> ```java
> @Getter
> @Component
> @RequiredArgsConstructor
> @EnableConfigurationProperties(SlackProperties.class)
> public class SlackPropertiesPojo {
> 	private final SlackProperties slackProperties;
> }
> ```

> **`Slack`을 통해 `MethodsClient`를 생성하는 `@Configuration Class` 정의**  
> 。**`Slack.getInstance.methods(Slack토큰)`**을 통해 `MethodsClient 구현체` 생성 후 `Spring Bean`으로 등록
>
> ```java
> @Configuration
> @RequiredArgsConstructor
> public class SlackConfiguration {
> 	private final SlackPropertiesPojo slackProperties;
> 	@Bean
> 	public MethodsClient methodsClient() {
> 		return Slack.getInstance().methods(slackProperties.getSlackProperties().botToken());
> 	}
> }
> ```

> **`Slack API` 구축**  
> 。해당 `클래스`의 `메서드`에 구현된 기능을 통해 `메시지`를 `Slack`의 `채널`로 전송
>
> 。`@Profile`을 통해 `dev` , `prod`의 `프로필`일 경우 `Slack`으로 전송하고 `local`의 경우 `로그`만 남기도록 설정하기.
>
> ```java
> public interface SlackApi {
> 	void notify(String message);
> }
> ```
>
> > **`프로필` : `dev`, `prod` 인 경우**  
> > 。`Slack`에 `메시지`를 전송하도록 설정
> >
> > ```java
> >     // 커스텀 어노테이션
> > @Retention(RetentionPolicy.RUNTIME)
> > // 프로필 - dev, prod는 Slack에 메시지를 전송하도록 설정
> > @Profile({"dev", "prod"})
> > public @interface AppProfile { }
> > ```
> >
> > ```java
> > @Slf4j // 로그 남기기 용도
> > @Component
> > @RequiredArgsConstructor
> > @AppProfile
> > public class DefaultSlackApiImpl implements SlackApi {
> > 	private final MethodsClient methodsClient;
> > 	private final SlackPropertiesPojo slackPropertiesPojo;
> > 	private final Environment environment;
> > 	@Override
> > 	public void notify(String message){
> > 		try{
> > 			// 슬랙으로 전송
> > 			methodsClient.chatPostMessage(request->{
> > 				request.username("spring-bot")
> > 					.channel(slackPropertiesPojo.getSlackProperties().logChannel())
> > 					// Slack에서 ```문자열```은 코드블럭으로 설정됨
> > 					.text(String.format("```%s - shopping-%s```", message,getActiveProfile()))
> > 					.build();
> > 				return request;
> > 			});
> > 		} catch (Exception e){
> > 			log.error(e.getMessage());
> > 		}
> > 	}
> > 	private String getActiveProfile(){
> > 		// 현재 Active Profile을 가져오고 없으면 default로 "local"을 가져옴
> > 		return Arrays.stream(environment.getActiveProfiles()).findFirst().orElse("local");
> > 	}
> > }
> > ```
> >
> > 。`Slack`에서 `"```문자열```"`을 출력하는 경우 `코드블럭`으로 설정됨.  
> > ▶ `org.springframework.core.env.Environment`의 `Environment객체.getActiveProfiles()`를 통해 현재 작동중인 `프로필`을 가져와서 해당 `문자열`에 표시
>
> > **`프로필` : `local`, `default`, `test` 인 경우**  
> > 。`Slack`에 전송하지않고 `로그`에 `메시지`를 출력하도록 설정
> >
> > ```java
> >     // 커스텀 어노테이션
> > @Retention(RetentionPolicy.RUNTIME)
> > // 프로필 - local, default, test는 Slack에 전송하지않고 로그에 메시지를 출력하도록 설정
> > @Profile({"local", "default", "test"})
> > public @interface LocalProfile { }
> > ```
> >
> > ```java
> >  @Slf4j // 로그 남기기 용도
> > @Component
> > @RequiredArgsConstructor
> > @LocalProfile
> > public class LocalSlackApiImpl implements SlackApi {
> > 	private final MethodsClient methodsClient;
> > 	private final SlackPropertiesPojo slackPropertiesPojo;
> > 	private final Environment environment;
> > 	@Override
> > 	public void notify(String message){
> > 		log.info(message);
> > 	}
> > }
> > ```

> **이후 `진입점 클래스`에서 `SlackApi`를 주입 및 구현한 기능을 활용하여 `연동` 확인**  
> 。`Spring Boot` 구동 시 `Slack`의 `채널`에 `메시지` 출력
>
> ```java
> @SpringBootApplication
> @RequiredArgsConstructor
> public class ShoppingApplication {
> 	private final SlackApi slackApi;
> 	@EventListener(ApplicationReadyEvent.class)
> 	public void started(){
> 		slackApi.notify("Shopping Application Started");
> 	}
> 	public static void main(String[] args) {
> 		SpringApplication.run(ShoppingApplication.class, args);
> 	}
> }
> ```
>
> ![](/assets/images/velog/48663ae573871ba0f1f9d029964200e5f3b83b81156e99855d8de5e43ace9dbd.png)
>
> 。이후 구동 시 다음처럼 `봇`에 의해 `메시지`가 출력되는것을 확인가능

> **`EDA` : ( Event Driven Architecture )**  
> 。`분산`된 `어플리케이션 서비스`들이 **`이벤트`를 기반으로 `통신`**하는 `아키텍처 패턴`
>
> 。`저수준 모듈`이 `고수준 모듈`을 `의존` 시 `의존성 역전`를 처리할때 사용
>
> 。**`ApplicationEventPublisher`에 의해 `이벤트 발행` 시 `@EventListener`이 선언된 `메서드`가 `구독`하는 형태**  
> ▶ `옵저버 패턴`

> **`ApplicationEventPublisher`**  
> 。`이벤트 발행`을 수행하는 `인터페이스`  
> ▶ `구현체`가 `Spring Context`에 등록되어 `Spring Bean`으로서 제공
>
> > **`ApplicationEventPublisher객체.publishEvent(클래스객체)`**  
> > 。특정 `클래스객체`를 기반으로 `이벤트`를 `발행`하는 `메서드`  
> > ▶ `@EventListener(클래스.class)`가 선언된 `불특정 메서드`에게 `클래스객체`와 함께 `이벤트 발행`  
> > ▶ `수신`된 `메서드`는 자동으로 `호출`되어 실행
> >
> > ```java
> > applicationEventPublisher.publishEvent(
> > 			new MessageEvent("명칭 : %s의 상품이 생성".formatted(name))
> > 		);
> > ```

> **`@EventListener(클래스.class)`**  
> 。`이벤트` 수신 시 선언된 `메서드`를 동작시키는 `메서드 레벨 어노테이션`  
> ▶ `ApplicationEventPublisher객체.publishEvent(클래스객체)`에 의해 `인자`에 해당하는 `이벤트`가 `발행`되는 경우 선언된 `메서드`를 자동으로 `호출`
>
> 。`이벤트`를 수신한 `메서드`의 `인자`로 해당 `클래스객체`를 전달
>
> 。`@EventListener`는 기본적으로 `동기처리`이므로 `비동기처리` 시 `메서드`에 `@Async`를 추가선언  
> ▶ `Spring`에서 `비동기처리` 사용 시 `진입점 클래스`에 `@EnableAsync`를 추가선언
>
> ```java
> 	// 매개변수로 수신한 클래스객체를 전달
> 	@EventListener(MessageEvent.class)
> 	public void onMessage(MessageEvent messageEvent){
> 		System.out.println(messageEvent.message());
> 	}
> ```

> **`Slack` 기능에 `EDA` 적용하기**  
> 。`저수준 모듈`이 `고수준 모듈`을 `의존` 시 `의존성 역전`를 수행 시 사용  
> ▶ `Service Layer`가 `외부서비스`인 `Slack`을 참조하는것을 방지하기위해 `EDA`를 사용
>
> > **기존 `서비스`의 문제**
> >
> > ```java
> > @Service
> > @Transactional
> > @RequiredArgsConstructor
> > public class ProductServiceImpl implements ProductService {
> > 	private final ProductRepository productRepository;
> >     // 외부 서비스 의존
> > 	private final SlackApi slackApi;
> > 	@Override
> > 	public void create(String name, Long price, Long quantity) {
> > 		productRepository.save(
> > 			ProductEntity.of(name, price, quantity)
> > 		);
> > 		slackApi.notify("명칭 : %s의 상품이 생성".formatted(name));
> > 	}
> > }
> > ```
> >
> > ▶ `Service`가 `외부 서비스`인 `Slack`에 의존하여 `저수준`이 `고수준`을 `의존`.
>
> > **`POJO 클래스` 작성**  
> > 。`ApplicationEventPublisher`에 의한 `이벤트` 발생 시 전달할 `메시지`를 포함하는 `POJO`  
> > ▶ 해당 `클래스 타입`으로 `이벤트 발행`을 수행.
> >
> > ```java
> > public record MessageEvent(
> > 	String message
> > ) {}
> > ```

> > **`Service Layer`에서 `Slack` 대신 `ApplicationEventPublisher` 사용하여 `이벤트 발행`하도록 `리팩토링`**  
> > 。`Service Layer`가 `Slack`을 `의존`하는 대신 `ApplicationEventPublisher`을 통해 `POJO`를 발행하여 `저수준`의 ` POJO`에 `의존`하도록 설정  
> > ▶ 해당 `POJO`를 `이벤트 발행` 시 `Slack`으로 `전송`하는 `Listener 클래스`에서 `이벤트 수신` 후 `Slack`으로 전송
> >
> > ```java
> > @Service
> > @Transactional
> > @RequiredArgsConstructor
> > public class ProductServiceImpl implements ProductService {
> > 	private final ProductRepository productRepository;
> > 	private final ApplicationEventPublisher applicationEventPublisher;
> > 	@Override
> > 	public void create(String name, Long price, Long quantity) {
> > 		productRepository.save(
> > 			ProductEntity.of(name, price, quantity)
> > 		);		
> >         // POJO 사용
> >         applicationEventPublisher.publishEvent(
> > 			new MessageEvent("명칭 : %s의 상품이 생성".formatted(name))
> > 		);
> > 	}
> > }
> > ```
> >
> > ```java
> > @SpringBootApplication
> > @RequiredArgsConstructor
> > public class ShoppingApplication {
> > 	private final ApplicationEventPublisher publisher;	
> >         // ApplicationReadyEvent 클래스로 이벤트 발행 시 메서드 실행
> >         @EventListener(ApplicationReadyEvent.class)
> > 	public void started(){
> > 		publisher.publishEvent(new MessageEvent("Shopping Application Started"));
> > 	}
> > 	public static void main(String[] args) {
> > 		SpringApplication.run(ShoppingApplication.class, args);
> > 	}
> > }
> > ```
> >
> > ▶ 위에서 작성한 `진입점 클래스`도 `Slack` 대신 `ApplicationEventPublisher`을 통한 `POJO`에 의존하도록 설정
>
> > **`Slack`을 사용하는 `Listener` 역할의 `클래스` 정의**  
> > 。`@EventListener(POJO.class)`를 선언하여 `applicationEventPublisher.publishEvent(

			new POJO("메시지명")`으로 **`이벤트 발행` 시 `수신`하여 `Slack`으로 `메시지 전송`** 

```java
@Component
@RequiredArgsConstructor
public class NotificationListener {
	private final SlackApi slackApi;
	// ApplicationEventPublisher에 의해 MessageEvent 클래스로 이벤트 발행 시 수신하여 해당 메서드 실행
	// 매개변수로 수신한 클래스객체를 전달
	@EventListener(MessageEvent.class)
	public void onMessage(MessageEvent messageEvent){
		slackApi.notify(messageEvent.message());
	}
}
```

 。**해당 `클래스`로 `Slack`을 격리하여 `Service Layer`와 `Slack`을 분리** 
      ▶ **`Service Layer` 단순하게 특정 `클래스 객체`를 통한 `이벤트 발행` 시 해당 `Listener 클래스`가 `이벤트`를 수신하여 `Slack`으로 `메세지`를 전달**



> **`HTTP Status Code : 500 Error` 발생 시 `Advice`를 통해 `Slack`으로 `Error`를 전달하기**

      [Advice](/posts/api----------advice-restcontrolleradvice-exceptionhandler-395ad2f4fd03/)

> > **`예외발생문` 간결화 용도의 `Supporter 클래스` 정의**  
> > 。`예외` 발생 시 발생하는 많은양의 `Stack trace`를 축약하는 용도로 사용
> >
> > ```java
> >   // Exception 발생 시 예외발생문 간결화하는 용도
> > public class Exceptions {
> > 	private static final String START_WITH = "at "; // 예외는 at으로 시작하므로
> > 	// 해당 구문으로 시작하는 예외메시지 제외하는 용도
> > 	private static final List<String> BLOCKED_PACKAGES_START_WITH =
> > 		List.of(
> > 			"jdk",
> > 			"org.spring",
> > 			"java.base",
> > 			"org.hibernate",
> > 			"org.apache",
> > 			"com.sun",
> > 			"javax.servlet",
> > 			"jakarta.servlet",
> > 			"SpringCGLIB",
> > 			"com.fasterxml.jackson",
> > 			"jdk.internal",
> > 			"io.netty",
> > 			"reactor.core",
> > 			"reactor.netty",
> > 			"com.kt.aspect"
> > 		);
> > 	// Stacktrace에서 가져와서 에러메시지 가공
> > 	public static String simplify(Throwable throwable) {
> > 		var sw = new StringWriter();
> > 		throwable.printStackTrace(new PrintWriter(sw));
> > 		return truncate(sw.toString());
> > 	}
> > 	private static String truncate(String message) {
> > 		return Arrays.stream(message.split("\n"))
> > 			.filter(it -> !(it.contains(START_WITH) && containsAny(it)))
> > 			.collect(Collectors.joining("\n"));
> > 	}
> > 	private static boolean containsAny(String source) {
> > 		for (String keyword : BLOCKED_PACKAGES_START_WITH) {
> > 			if (source.contains(keyword)) {
> > 				return true;
> > 			}
> > 		}
> > 		return false;
> > 	}
> > }
> > ```

> > **`Advice Class`에서 `예외` 발생 시 `축약된 예외문`을 `Slack`으로 전송**  
> > 。`ApplicationEventPublisher`을 통해 `예외문`을 포함한 특정 `클래스객체`의 `이벤트`를 발행  
> > ▶ `Listener Class`에서 해당 `클래스`의 `이벤트`를 수신받아 `Slack`으로 전달
> >
> > ```java
> > @Slf4j
> > @Hidden
> > @RestControllerAdvice
> > @RequiredArgsConstructor
> > public class ApiAdvice {
> > 	private final ApplicationEventPublisher applicationEventPublisher;
> > 	// 가장 후순위로 예외를 처리하는 메서드
> > 	@ExceptionHandler(Exception.class)
> > 	public ResponseEntity<ErrorData> internalServerError(Exception e){
> > 		log.error(Exceptions.simplify(e));
> > 		applicationEventPublisher.publishEvent(
> > 			new MessageEvent(
> > 				Exceptions.simplify(e)
> > 			)
> > 		);
> > 		return ApiAdvice.of(
> > 			HttpStatus.INTERNAL_SERVER_ERROR,
> > 			"에러입니다."
> > 		);
> > 	}
> > }
> > ```
> >
> > ![](/assets/images/velog/b868b6e124442b9feeb37c37054d6d256c387bb14338aeb68fa3d4fdd06e808d.png)
> >
> > ▶ `500 에러`발생 확인
