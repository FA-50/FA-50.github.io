---
title: 'SimpMessagingTemplate을 통한 방식으로 메시지 전달 '
date: 2026-08-11 12:35:45 +0900
categories:
- 웹소켓 / 채팅
tags: []
permalink: /posts/simpmessagingtemplate-73fedaa68c42/
math: true
render_with_liquid: false
velog_id: b7f2ff73-b1a0-43ba-bb63-b63a5b52d9d3
last_modified_at: 2026-12-13 05:19:52 +0900
image:
  path: /assets/images/velog/e550543eb11074d8af3fd665236db922fe39acbae0fa22aaa340301898393426.png
---

> **기존의 `@SendTo`와 `@SendToUser`에 의한 `어노테이션`으로 `메시지 전송` 시 `분기 별`로 다른 `Destination`으로의 `메시지 전송`을 막을 수 없음**  
> 。`SimpMessagingTemplate 객체`를 사용해서 `프로그래밍 방식`으로 `메시지 전송`을 수행
>
> > **`@SendTo`의 경우**
> >
> > ```java
> > 	@MessageMapping({"/hello"})
> >     @SendTo({"/topic/hello"})
> >     public ResDto basic(
> > 			ReqDto reqDto,
> >             Message<ReqDto> message
> >     ) {
> >         return new ResDto(message.getPayload().getMessage().toUpperCase(), LocalDateTime.now());
> >     }
> > ```

> > **`SimpMessagingTemplate`의 경우**
> >
> > ```java
> > 	private final SimpMessagingTemplate template;
> > //
> >     @MessageMapping({"/hello"})
> >     public void hello(
> >             ReqDto reqDto,
> >             Message<ReqDto> message
> >     ) {
> >         ResDto resDto = new ResDto(
> >                 reqDto.getMessage().toUpperCase(),
> >                 LocalDateTime.now()
> >         );
> >         //
> >         template.convertAndSend("/topic/hello", resDto);
> >     }
> > ```

> **`메시징` 관련 `로깅 설정`**  
> 。`application.yml`에 다음 내용을 정의
>
> ```
> logging:
>   level:
>     org:
>       springframework:
>         messaging: TRACE
> ```

> **`SimpMessagingTemplate`**  
> 。`Spring WebSocket / STOMP 환경`에서 `서버`가 `클라이언트`에게 `메시지` 전송 시 사용하는 `객체`  
> ▶ `@SendTo`, `@SendToUser`를 `Java 코드`로 직접 실행
>
> > **`SimpMessagingTemplate객체.convertAndSend("Destination /topic명", 메시지)`**  
> > 。`서버`가 특정 `STOMP Destination`의 `메시지 브로커`로 `메시지`를 `STOMP 메시지`로 변환해서 전송하는 `메서드`  
> > ▶ `@SendTo 어노테이션`과 대응
> >
> > 。`채팅방 전체 메시지`, `공지` 등으로 활용
> >
> > ```java
> > 	private final SimpMessagingTemplate template;
> > // 
> >     @MessageMapping({"/hello"})
> >     public void hello(
> >             ReqDto reqDto,
> >             Message<ReqDto> message
> >     ) {
> >         ResDto resDto = new ResDto(
> >                 reqDto.getMessage().toUpperCase(),
> >                 LocalDateTime.now()
> >         );
> >         //
> >         template.convertAndSend("/topic/hello", resDto);
> >     }
> > ```
> >
> > ▶ 해당 `/topic/hello`의 `메시지 브로커`에 `메시지`를 전달하여 해당 `/topic/hello`를 구독하는 `클라이언트`에게 `메시지 전달`
>
> > **`SimpMessagingTemplate객체.convertAndSendToUser(세션ID, "Destination /queue명", 메시지, )`**  
> > 。`Spring Web Socket / STOMP`에서 `특정 사용자`에게만 `메시지 전송` 시 사용하는 `메서드`  
> > ▶ `@SendToUser 어노테이션`과 대응
> >
> > 。개인 알림, `1:1 메시지`에 사용
> >
> > ```java
> >   	private final SimpMessagingTemplate template;
> >   	//
> > 	template.convertAndSendToUser(
> >   		sessionId,
> >   		"/queue/sessions",
> >   		new ResSessionsDto(
> >   			sessions.size(),
> >   			sessions.stream().toList(),
> >   			sessionId,
> >   			LocalDateTime.now()
> >   		),
> >   		createHeaders(sessionId)
> >   	);
> > ```
> >
> > ▶ `/user/queue/hello`의 `메시지 브로커`로 `메시지 전송` 및 해당 `queue`를 구독하는 `클라이언트`가 수신

> **`SimpMessagingTemplate객체.convertAndSendToUser`을 통한 `메시지` 전송**
>
> > **`세션ID`를 기반으로 `MessageHeaders` 생성하는 `메서드` 작성**
> >
> > ```java
> > private MessageHeaders createHeaders(
> >             @Nullable String sessionId
> >     ) {
> >         SimpMessageHeaderAccessor accessor = SimpMessageHeaderAccessor.create(SimpMessageType.MESSAGE);
> >         if(sessionId != null) {
> >             accessor.setSessionId(sessionId);
> >         }
> >         accessor.setLeaveMutable(true);
> >         return accessor.getMessageHeaders();
> >     }
> > ```
> >
> > 。**`accessor.setLeaveMutable(true)`** : `Message`를 생성 뒤 해당 `메시지 헤더`를 `불변 상태`로 만들지 않고, `수정 가능한 상태`로 남겨두도록 설정  
> > ▶ 기본적으로 `Spring`의 `Message` 생성 시 `MessageHeader`는 `불변 상태`로 구축되므로, 다음 설정을 추가.
>
> > **`MessageMapping 컨트롤러` 정의**
> >
> > ```java
> >   	private final SimpMessagingTemplate template;
> > 	// ...
> > 	@MessageMapping({"/code2"})
> >     public void code2(
> >             ReqDto reqDto,
> >             MessageHeaders headers
> >     ){
> >         String sessionId = headers.get("simpSessionId").toString();
> >         Set<String> sessions = stompEventListener.getSessions();
> >         template.convertAndSendToUser(
> >                 req.userName,
> >                 "/queue/sessions",
> >                 new ResSessionsDto(
> >                         sessions.size(),
> >                         sessions.stream().toList(),
> >                         sessionId,
> >                         LocalDateTime.now()
> >                 ),
> >                 createHeaders(sessionId)
> >         );
> >     }
> > ```
> >
> > 。`메시지 헤더`에 `SessionID`를 정의하여 어떤 `WebSocket 세션`과 관련있는지 표시
> >
> > ![](/assets/images/velog/e550543eb11074d8af3fd665236db922fe39acbae0fa22aaa340301898393426.png)
