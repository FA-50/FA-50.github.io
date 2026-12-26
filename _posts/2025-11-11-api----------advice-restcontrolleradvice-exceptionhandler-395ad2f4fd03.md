---
title: 'API에서  예외 발생시  공통응답으로 처리하는 Advice 클래스 : @RestControllerAdvice , @ExceptionHandler'
date: 2025-11-11 21:42:05 +0900
categories:
- Spring Boot
tags: []
permalink: /posts/api----------advice-restcontrolleradvice-exceptionhandler-395ad2f4fd03/
math: true
render_with_liquid: false
velog_id: 359c4528-c4b7-4f1a-ad90-9111efacfdcf
last_modified_at: 2026-11-26 13:25:27 +0900
---

> **`어플리케이션` 내 `전역적 범위`의 `API`에서 `예외` 발생 시 `통일된 Format`의 `DTO`로 `클라이언트`에게 `응답`**  
> 。**`@RestControllerAdvice`가 선언된 `Advice 용도`의 `클래스`를 정의** 및 내부에 특정 **`예외` 발생 시 처리하는 `Logic`을 작성한 `@ExceptionHandler`가 정의된 `메서드`**를 정의
>
> 。`@ExceptionHandler`에 정의된 `예외`의 경우 `구체화`된 `예외`가 선언된 `메서드`를 우선적으로 실행하여 처리  
> ▶ `MethodArgumentNotValidException`가 발생할 경우 `Exception`보다 `구체화`된 `MethodArgumentNotValidException`를 처리하는 `메서드`를 먼저 처리한다.

> **`API`에서 `MethodArgumentNotValidException` 발생 시 처리하는 `로직` 작성하기**
>
> > **`@RestControllerAdvice`가 선언된 `Advice 클래스`에서 `예외 처리`에 대한 `Logic`을 작성**  
> > 。`@RestControllerAdvice`는 `어플리케이션`에서 `전역적`으로 발생하는 `예외`를 catch하여 선언된 `클래스`로 전달
>
> > **`일관성`있는 `JSON format`의 `응답`을 `클라이언트`로 전달하기위해 `DTO`를 하나로 통일**  
> > 。해당 `DTO객체`는 `DTO` 내 `정적팩토리메서드`로 `ResponseEntity`에 포함되어 생성 후 반환
> >
> > ```java
> >  @Getter
> > @RequiredArgsConstructor(access = AccessLevel.PRIVATE)
> > public class ApiErrorResponse {
> > 	private final String code;
> > 	private final String message;
> > 	public static ResponseEntity<ApiErrorResponse> toResponseEntity(
> > 		HttpStatus httpStatus,
> > 		String message
> > 	) {
> > 		return ResponseEntity
> > 			.status(httpStatus)
> > 			.body(
> > 				new ApiErrorResponse(
> > 					httpStatus.toString(),
> > 					message
> > 				)
> > 			);
> > 	}
> > }
> > ```

> > **`DTO 객체`를 포함한 `ResponseEntity<DTO>`를 반환하는 `정적 팩토리 메서드` 정의**  
> > 。해당 `메서드`는 `HttpStatus객체`와 `String`을 전달받아 `DTO 객체` 생성 후 `ResponseEntity`를 생성하여 반환
>
> > **지정된 `Exception` 발생 시 처리하는 `@ExceptionHandler 메서드` 정의**  
> > 。해당 `Exception` 발생 시 자동으로 catch하여 내부 `logic`을 실행  
> > ▶ `객체`를 반환하도록 설정 시 `@ControllerAdvice 클래스`에 의해 `JSON`으로 `직렬화`되어 `Message Body`에 포함
> >
> > ```java
> > // 어플리케이션 전역적으로 API에서 발생하는 예외를 가져온다.
> > // 각 @ExceptionHandler에서 지정된 예외를 처리
> > @Hidden
> > @Slf4j
> > @RestControllerAdvice
> > public class ApiAdvice {
> > 	// 가장 후순위로 예외를 처리하는 메서드
> > 	@ExceptionHandler(Exception.class)
> > 	public ResponseEntity<ApiErrorResponse> handleException(Exception e) {
> > 		log.error(e.getMessage(), e);
> > 		return ApiErrorResponse.toResponseEntity(
> > 			ErrorCode.INTERNAL_SERVER_ERROR.getStatus(),
> > 			ErrorCode.INTERNAL_SERVER_ERROR.getMessage()
> > 		);
> > 	}
> > 	// 사용자 정의 예외를 처리하는 메서드
> > 	@ExceptionHandler(CustomException.class)
> > 	public ResponseEntity<ApiErrorResponse> handleCustomException(CustomException e) {
> > 		return ApiErrorResponse.toResponseEntity(
> > 			e.getStatus(),
> > 			e.getMessage()
> > 		);
> > 	}
> > }
> > ```
> >
> > 。`CustomException` 발생 시 해당 `Exception`에 `HttpStatus.BAD_REQUEST`, `"삭제된 계정이 아닙니다"`라는 데이터가 포함된 경우 해당 `데이터`를 기반으로 `ApiErrorResponse`의 `DTO`를 생성 및 `ResponseEntity`로 `Wrapping`하여 `클라이언트`에게 응답
> >
> > 。 `MethodArgumentNotValidException`가 발생할 경우 `Exception`보다 `구체화`된 `MethodArgumentNotValidException`를 처리하는 `메서드`를 우선적으로 실행하여 처리
> >
> > ▶ 사용자가 정의한 `Custom Exception`도 발생한 경우 catch하여 처리할 수 있다.
> >
> > [사용자 정의 예외](/posts/exception-d633530239ee/)


> **`@RestControllerAdvice`**  
> 。`Controller`의 모든 `@RequestMapping`, `@GetMapping`, `@PostMapping` 등의 `REST API Endpoint`에서 발생하는 `Exception`을 `어노테이션`이 선언된 `Advice 용도`의 `클래스`로 유도
>
> 。`@ControllerAdvice + @ResponseBody`가 결합된 형태로서 `예외` 발생 시 처리되어 반환되는 `자바객체`는 자동으로 `JSON`으로 `직렬화`되어 `Message Body`에 포함되어 `클라이언트`에게 전달
>
> 。`Swagger`를 통한 `문서화`를 수행하는 경우 `@Hidden`을 선언하여 숨겨야한다.

> **`@ExceptionHandler(처리할예외.class)`**  
> 。지정한 `Exception Type`을 처리하는 `Logic`이 작성된 `메서드`에 선언하는 `어노테이션`  
> ▶ 지정한 `Exception`이 발생한 경우 자동으로 `catch`하여 `메서드 내부 로직`대로 처리  
> ▶ `Exception Type`은 `클래스 리터럴`로 지정 ( ex. `Exception.class` )
>
> 。`@ExceptionHandler`에 정의된 `예외`의 경우 `구체화`된 `예외`가 선언된 `메서드`를 우선적으로 실행하여 처리  
> ▶ `Exception`이 가장 `후순위`
>
> 。`Controller` 내부 `메서드`에 선언 시 해당 `Controller`의 `API`에서 발생되는 `예외`에만 적용  
> ▶ **`@RestControllerAdvice`이 선언된 `Advice 클래스` 내부 `메서드`에 선언 시 전역적으로 발생하는 `예외`에 적용**
>
> > **`@ExceptionHandler({예외1.class, 예외2.class , ... })`**  
> > 。`중괄호`를 통한 `배열 형태`로 처리할 여러 `예외`를 한번에 지정가능.
> >
> > ```java
> > @RestControllerAdvice
> > public class GlobalExceptionHandler {
> >     @ExceptionHandler(BusinessException.class)
> >     public ResponseEntity<ApiResponse<Void>> handleBusinessException(BusinessException exception) {
> >         ErrorCode code = exception.getErrorCode();
> >         return ResponseEntity
> >                 .status(
> >                         code.getStatus()
> >                 ).body(
> >                         ApiResponse.fail(
> >                                 code.name(),
> >                                 exception.getMessage())
> >                 );
> >     }
> >     @ExceptionHandler(MethodArgumentNotValidException.class)
> >     public ResponseEntity<ApiResponse<Void>> handleValidation(
> >             MethodArgumentNotValidException exception
> >     ) {
> >         return ResponseEntity.
> >                 badRequest().
> >                 body(
> >                         ApiResponse.fail(
> >                                 ErrorCode.VALIDATION_FAILED.name(),
> >                                 "Validation failed")
> >                 );
> >     }
> > }
> > ```
> >
> > ▶ `handleValidation`는 `Controller`에서 받은 `매개변수`를 `@RequestBody`를 통해 `DTO`로 `매핑` 시 `Validation 어노테이션`에 의해 발생하는 `예외`를 식별 후 `인터셉트`
