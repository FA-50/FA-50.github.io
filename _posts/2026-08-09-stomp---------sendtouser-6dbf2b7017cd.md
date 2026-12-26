---
title: STOMP 이벤트 리스너 및 활용 ( @SendToUser )
date: 2026-08-09 03:36:13 +0900
categories:
- 웹소켓 / 채팅
tags: []
permalink: /posts/stomp---------sendtouser-6dbf2b7017cd/
math: true
render_with_liquid: false
velog_id: 5b0fc913-f477-4d18-9819-1ae6dfa50a7c
last_modified_at: 2026-12-11 16:26:17 +0900
image:
  path: /assets/images/velog/ad6d96bf7f2166efff12192fceb5066a5f778c2f846be23bce9749163a48f941.png
---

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

> **`Spring WebSocket` + `STOMP` 환경에서 발생하는 `이벤트 클래스`**  
> 。`클라이언트`의 `연결 / 구독 상태`가 변경될 때 `Spring`이 발생시키는 `이벤트`  
> ▶ `Kafka` 기반의 `채팅 / 알림 서버` 구축 시 `SessionSubscribeEvent`, `SessionDisconnectEvent`가 중요
>
> > **`SessionConnectEvent`**  
> > 。`클라이언트`가 `WebSocket/STOMP 연결`을 요청하고자 `서버`에서 `CONNECT`를 수신한 시점에서 발생하는 `이벤트`  
> > ▶ `클라이언트`가 `registry.addEndpoint("/helloworld").withSockJS()`에 정의된 `엔드포인트`로 연결을 요청한 `시점`
> >
> > ```
> > headers
> >  ├─ simpMessageType = CONNECT
> >  ├─ stompCommand = CONNECT
> >  │
> >  ├─ nativeHeaders
> >  │   ├─ accept-version = [1.2, 1.1, 1.0]
> >  │   └─ heart-beat = [10000, 10000]
> >  │
> >  ├─ simpSessionAttributes = {}
> >  ├─ simpHeartbeat = ...
> >  └─ simpSessionId = ntw3e3z0
> > ```

> > **`SessionConnectedEvent`**  
> > 。`STOMP 연결`이 성공적으로 성립되어 `서버`에서 `CONNECTED`가 처리된 시점에서 발생하는 `이벤트`  
> > ▶ `클라이언트`의 `엔드포인트`로 연결이 완료된 `시점`으로 `SessionConnectEvent 직후`로 발생.
> >
> > 。해당 `WebSocket/STOMP 연결`에 대한 `세션`이 생성되어 `simpSessionId`가 제공됨
> >
> > 。`SessionConnectedEvent객체.getMessage().getHeaders().get("simpSessionId").toString()`를 통해 해당 `연결`된 `세션ID`를 가져올 수 있음.
> >
> > ```
> > headers
> >  ├─ simpMessageType = CONNECT_ACK
> >  ├─ simpConnectMessage = 이전 CONNECT 메시지
> >  └─ simpSessionId = ntw3e3z0
> > ```

> > **`SessionSubscribeEvent`**  
> > 。`클라이언트`가 특정 `Destination`을 `구독`하여 `서버`에서 `SUBSCRIBE`을 수신한 시점에서 발생하는 `이벤트`  
> > ▶ `클라이언트`가 `Message Broker`의 `Destination`으로 `구독`을 시작한 `시점`
> >
> > ```
> > headers
> >  ├─ simpMessageType = SUBSCRIBE
> >  ├─ stompCommand = SUBSCRIBE
> >  │
> >  ├─ nativeHeaders
> >  │   ├─ id = sub-0
> >  │   └─ destination = /topic/hello
> >  │
> >  ├─ simpSubscriptionId = sub-0
> >  ├─ simpSessionId = narm45qn
> >  └─ simpDestination = /topic/hello
> > ```

> > **`SessionUnsubscribeEvent`**  
> > 。`클라이언트`가 기존 `구독`을 해제하여 `서버`에서 `UNSUBSCRIBE`를 수신한 시점에서 발생하는 `이벤트`  
> > ▶ `클라이언트`가 `Message Broker`의 `Destination`으로 `구독`을 해제한 `시점`
>
> > **`SessionDisconnectEvent`**  
> > 。`STOMP / WebSocket 세션`이 종료되어 `서버`에서 연결이 종료된 `시점`에서 발생하는 `이벤트`  
> > ▶ `클라이언트`가 `WebSocket/STOMP 연결`을 종료한 `시점`
> >
> > 。`SessionDisconnectEvent객체.getMessage().getHeaders().get("simpSessionId").toString()`를 통해 해당 `연결 해제`된 `세션ID`를 가져올 수 있음.
> >
> > ```
> > SessionDisconnectEvent[
> >     sessionId=narm45qn,
> >     CloseStatus[
> >         code=1000,
> >         reason=null
> >     ]
> > ]
> > ```
> >
> > ▶ `code=1000` : `연결`이 `정상 종료`되었다는 의미

> **`이벤트 리스너` 예시**  
> 。다음처럼 각 `이벤트 클래스`의 발생을 `리스닝`하는 `이벤트 클래스`를 정의 및 `로직`을 추가적으로 작성해야함.
>
> 。`SessionID`를 저장하는 `자료구조 필드` ( = `ConcurrentHashMap` )를 정의 및 `연결 / 해제` 시 해당 `자료구조`에 `SessionID`를 `저장 / 삭제`  
> ▶ `SessionConnectedEvent` 발생 시 `sessionMap.put(sessionId, sessionId);`를 통해 `세션ID` 저장  
> ▶ `SessionDisconnectEvent` 발생 시 `sessionMap.remove(sessionId)`를 통해 `세션ID` 삭제
>
> ```java
> import lombok.extern.slf4j.Slf4j;
> import org.springframework.context.event.EventListener;
> import org.springframework.stereotype.Component;
> import org.springframework.web.socket.messaging.*;
> import java.util.Set;
> import java.util.concurrent.ConcurrentHashMap;
> @Component
> @Slf4j
> public class StompEventListener {
>     private final ConcurrentHashMap<String, String> sessionMap = new ConcurrentHashMap<>();
>     //
>     public Set<String> getSessions() {
>         return sessionMap.keySet();
>     }
>     //
>     @EventListener(SessionConnectEvent.class)
>     public void listener(SessionConnectEvent sessionConnectEvent) {
>         log.info("sessionConnectEvent. {}", sessionConnectEvent);
>     }
>     //
>     @EventListener(SessionConnectedEvent.class)
>     public void listener(SessionConnectedEvent sessionConnectedEvent) {
>         log.info("sessionConnectedEvent. {}", sessionConnectedEvent);
>         String sessionId = sessionConnectedEvent.getMessage().getHeaders().get("simpSessionId").toString();
>         sessionMap.put(sessionId, sessionId);
>     }
>     //
>     @EventListener(SessionSubscribeEvent.class)
>     public void listener(SessionSubscribeEvent sessionSubscribeEvent) {
>         log.info("sessionSubscribeEvent. {}", sessionSubscribeEvent);
>     }
>     //
>     @EventListener(SessionUnsubscribeEvent.class)
>     public void listener(SessionUnsubscribeEvent sessionUnsubscribeEvent) {
>         log.info("sessionUnsubscribeEvent. {}", sessionUnsubscribeEvent);
>     }
>     //
>     @EventListener(SessionDisconnectEvent.class)
>     public void listener(SessionDisconnectEvent sessionDisconnectEvent) {
>         log.info("sessionDisconnectEvent. {}", sessionDisconnectEvent);
>         String sessionId = sessionDisconnectEvent.getMessage().getHeaders().get("simpSessionId").toString();
>         sessionMap.remove(sessionId);
>     }
> }
> ```

> **`@SendToUser({"/queue Destination1", "/queue Destination2", ...})`**  
> 。`Spring WebSocket`에서 특정 `세션`의 `사용자`에게 `메시지`를 전송할 때 사용하는 `어노테이션`  
> ▶ `메시지`를 전송한 `사용자 개인`에게 응답 시 주로 사용
>
> 。보통 `/queue`라고 하는 `prefix`를 가진 `destination`을 설정  
> ▶ `클라이언트`가 `/queue`로 `구독`을 수행하는 경우 `/user/queue/sessions`의 `메시지 브로커`로 `구독`을 수행 시 `@SendToUser("/queue/sessions")`로 설정 시 `메시지 브로커`를 통해 `구독자`에게 `메시지 발행` 시작
>
> ```java
> 	@MessageMapping({"/sessions"})
>     @SendToUser("/queue/sessions")
>     public ResSessionsDto sessions(
>             ReqDto reqDto,
>             MessageHeaders headers
>     ){
>         log.info("reqDto : {}", reqDto);
>         String sessionId = headers.get("simpSessionId").toString();
>         log.info("sessionId : {}", sessionId);
>         Set<String> sessions = stompEventListener.getSessions();
>         return new ResSessionsDto(
>                 sessions.size(),
>                 sessions.stream().toList(),
>                 sessionId,
>                 LocalDateTime.now()
>         );
>     }
> ```
>
> > **`EventListener`에서 `세션 연결` 시 `세션`**
> >
> > ![](/assets/images/velog/ad6d96bf7f2166efff12192fceb5066a5f778c2f846be23bce9749163a48f941.png)

1. `브라우저` 3개를 열어서 `Session` 3개를 각각 `STOMP 연결` 및 `StompEventListener`에서 `연결 이벤트`를 통해 `ConcurrentHashMap 자료구조`에 `세션 ID`를 저장

2. `Destination : /app/sessions`에 `메시지 전송` 시 현재 `세션 크기`를 계산 후 `@SendToUser("/queue/sessions")`에 해당하는 `/user/queue/sessions`의 `메시지 브로커`에 `메시지` 전송
