---
title: STOMP에서의 ExceptionHandler 정의
date: 2026-08-11 16:46:04 +0900
categories:
- 웹소켓 / 채팅
tags: []
permalink: /posts/stomp--exceptionhandler-9f921359d027/
math: true
render_with_liquid: false
velog_id: 1ad9d347-c1e5-49e9-8f5d-a2b78c844c8a
last_modified_at: 2026-12-11 16:26:16 +0900
image:
  path: /assets/images/velog/5c5bc66c5017771fa765c1abae343a2e7fa30878e2d71ed6a7010fb5fb3032b1.png
---

> **`WebSocket / STOMP` 처리 중 `메시지` 관련 문제가 발생하는 경우 `처리`하는 `예외클래스` 정의**  
> 。실제 처리내용은 `@SendTo` 등의 `어노테이션`을 활용해 `메시지`로 전송하도록 구성하기
>
> ```java
> @ControllerAdvice
> @Slf4j
> public class StompExceptionHandler {
>     private final SimpMessagingTemplate messagingTemplate;
>     public StompExceptionHandler(SimpMessagingTemplate messagingTemplate) {
>         this.messagingTemplate = messagingTemplate;
>     }
>     @MessageExceptionHandler(Exception.class)
>     public void handleException(Exception exception) {
>         log.error("exception: {}", exception.getClass());
>     }
>     @MessageExceptionHandler(RuntimeException.class)
>     public void handleException(RuntimeException exception) {
>         log.error("exception: {}", exception.getClass());
>     }
>     @MessageExceptionHandler(IOException.class)
>     @SendTo("/topic/hello")
>     public String handleException(IOException exception) {
>         log.error("exception: {}", exception.getClass());
>         return "error!!";
>     }
> }
> ```

> **`@Controller`에서 `Exception` 발생 시 이를 처리하는 `메시지 컨트롤러` 정의**  
> 。`/app/exception`으로 `예외메시지` 발생 시 해당 `예외 종류`에 따라서 `ControllerAdvice`에 의해 `Exception Handling`이 수행됨
>
> ```java
> 	@MessageMapping("/exception")
>     @SendTo("/topic/hello")
>     public void exception(
>             ReqDto reqDto,
>             MessageHeaders headers
>     ) throws Exception {
>         String message = reqDto.getMessage();
>         switch (message) {
>             case "runtime":
>                 throw new RuntimeException();
>             case "nullPointer":
>                 throw new NullPointerException();
>             case "io":
>                 throw new IOException();
>             case "exception":
>                 throw new Exception();
>             default:
>                 throw new InvalidParameterException();
>         }
>     }
> ```
>
> ![](/assets/images/velog/5c5bc66c5017771fa765c1abae343a2e7fa30878e2d71ed6a7010fb5fb3032b1.png)
>
> 。`IOException`을 발생하도록 `메시지 요청`  
> ▶ `ExceptionHandler`에 의해 `error 메시지 발행`
