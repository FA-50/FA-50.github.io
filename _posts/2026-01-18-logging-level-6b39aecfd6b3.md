---
title: 로그 레벨 ( Logging Level ) 및 application.yml에 출력할 로그레벨 설정
date: 2026-01-18 11:40:58 +0900
categories:
- 로그
tags: []
permalink: /posts/logging-level-6b39aecfd6b3/
math: true
render_with_liquid: false
velog_id: b53b98ae-5d4c-45e5-9153-26dfeb6017c6
last_modified_at: 2026-12-18 21:08:49 +0900
fa50_velog: true
fa50_links: {"API에서-예외-발생시-공통응답으로-처리하는-Advice-RestControllerAdvice-ExceptionHandler": "/posts/api----------advice-restcontrolleradvice-exceptionhandler-395ad2f4fd03/"}
---

>**`로그 레벨` ( Logging Level )**
。`logging system`에서 사용되는 `log message`의 중요도를 지시하는 `수준`
▶ 발생하는 `log message`의 `중요도`에 따라 해당 `log message`의 `콘솔` 출력여부를 결정.
<SPAN>
  。사전에 `어플리케이션` ( `Spring` 등 )에서는 해당 `로그레벨`이 이미 사전에 제공되어 구현할 필요는 없다.
  <span>
。`Spring boot`에서는 `application.yml`를 통해 `로깅레벨`을 설정하여 출력되는 `로그`의 `로깅 수준`을 설정.
  ▶ `Spring`의 `default log level`은 `INFO` 
    <span>
  。`log level`을 높게 설정하여 `logging message`가 많이 표현될수록 `어플리케이션` 성능이 저하되므로 사전에 적합한 `log level`을 설정해야한다. 

    
    
> **`로그 레벨`의 종류**
。`로그레벨`은 일반적으로 출력내용에 따라서 `TRACE > DEBUG > INFO > WARN > ERROR > FATAL`로 구성
▶ `FATAL`이 가장 높은 `로그 레벨`

        
   > **`TRACE / DEBUG`**
。`TRACE`와 `DEBUG`의 경우 둘중 하나를 선택해서 활용
      <span>
  。출력되는 `로그`의 양이 많으므로 보통 실무에서는 일정 주기( ex. 3일)마다 삭제하도록 설정.
        <BR>
  >- **`TRACE`**
  。`로그`에 존재하는 모든 정보 출력하는 가장 세부적인 수준의 `로그 레벨` 
  ▶ 코드의 세부적인 실행경로를 추적 시 사용
  <SPAN>
   。`TRACE` = `DEBUG + INFO + WARN + ERROR`
    <span>
  。`로그 양`이 많이 발생 및 전체를 기록하므로 `성능 저하` 우려가 존재
      <SPAN>
 。출력되는 `로그`의 전체 내용을 기록하거나, `성능 측정`을 위한 `메서드 실행시간`을 모두 기록 시 주로 사용
  >```java
@PostMapping
	public ResponseEntity<ApiResultResponse<Void>> createMember(
		@RequestBody @Valid AccountRequest.Create request
	) {
		log.trace("Create DTO : {}", request);
        //
}
  >```
   ▶ `log.trace(DTO)` 등 `클라이언트`로부터 전달된 `DTO` 내 모든 내용을 기록하는 등 용도로 사용 
    <BR>
  >- **`DEBUG`**
      。`INFO`보다 더 많은 정보를 출력하는 `디버깅` 목적의 `로그 레벨`
      ▶ 개발 중 `코드 상태` 또는 `흐름`을 이해하기위해 사용
      <SPAN>
      。`DEBUG` = `INFO + WARN + ERROR`
      <SPAN>
     。주로 `로직 흐름`, `조건 분기` 등을의 확인용도로 활용하여 `개발 / 테스트 환경`에서 주로 사용
 >> **`TRACE / DEBUG`가 사용되는 경우**  
 。`백엔드`에서 `DB`로 전송하는 `Query`
 。`요청 / 응답`의 대한 내용을 기록하는 경우     
        
        
        
> **`INFO`**
     。`시스템`의 정상적인 `운영 상태`를 나타내는 `로그 레벨`
    ▶ **`비즈니스 레벨`에서 출력되는 `로그`** 등을 기록
          <SPAN>
。`Spring Boot`의 `default log level`
            <SPAN>
  。`INFO` = `WARN + ERROR`
              <SPAN>
       。주로 `시스템 주요기능`의 실행, `비즈니스 로직` 실행 결과 등을 `INFO 수준`으로 `로깅`

                
                
> **`WARN`**
      。잠재적으로 문제가 될 수 있는 상황이지만 `시스템 운영`에는 즉각적인 영향을 주지 않는 경우 사용하는 `로그 레벨`
                <SPAN>
    。`WARN` = `ERROR` + $\alpha$
                  ▶ `ERROR`보다는 조금 더많은 정보를 포함
                  <span>
     ex ) `요구사항`이 `응답시간 = 30ms`인 기능에 대해서 해당 `응답시간`을 초과하는 경우에 대해서만 `WARN`으로 출력하도록 설정
     >> **`WARN`이 사용되는 경우**
 。특정 `Exception`이 일정 `빈도` 이상으로 자주 발생하는 경우             
                    
                    

 > **`ERROR / FATAL`**
  <BR>                  
>- **`ERROR`**
   。치명적이지 않지만, 중요한 문제가 발생했음을 지시하는 `로깅레벨`
   ▶ `복구`가 필요하거나 `실패`한 작업을 `추적` 시 주로 사용
    <SPAN>
   。주로 `Error`와 `Exception`만 출력
      <SPAN>
 。**모든 `Exception`에 대해서 `ERROR 로깅수준`에서 출력하는것은 적절하지 않다.**
        ▶ `404`와 같은 `시스템` 문제가 아닌 `클라이언트`가 잘못된 값을 `참조`하여 발생한 `예외`를 `ERROR 수준`은 부적절하며 이 경우 `INFO 수준`으로 출력
       ▶  **`500`과 같은 `시스템`과 `시스템`간 `호출` 등 한번이라도 `예외`가 발생하면 `시스템`에 `Critical`한 경우에만 `ERROR 수준`으로 출력**
   <BR>     
 >- **`FATAL`**
      。`시스템 운영`을 계속할 수 없을 정도로 심각한 `오류`가 발생 시 사용하는 `로깅레벨`
      <SPAN>
    。`Spring`에서는 오직 `시스템`에 의해 출력
    ▶ 따라서 이런 `FATAL`한 `error`가 발생한 경우 `Slack`을 통한 `API`로 전달 등의 기능으로 대체
 >> **`ERROR / FATAL`이 사용되는 경우**  
  。`Exception`이 발생한 경우 `ApiAdvice`의 [ExceptionHandler](https://velog.io/@wjdtn747/API%EC%97%90%EC%84%9C-%EC%98%88%EC%99%B8-%EB%B0%9C%EC%83%9D%EC%8B%9C-%EA%B3%B5%ED%86%B5%EC%9D%91%EB%8B%B5%EC%9C%BC%EB%A1%9C-%EC%B2%98%EB%A6%AC%ED%95%98%EB%8A%94-Advice-RestControllerAdvice-ExceptionHandler)에 의해 처리
  ▶ `log.error(e.getMessage(), e);`
          

        
        
   > **`Spring`의 `로깅 레벨`에 따른 `로그 메시지` 출력여부 설정**
    。`Spring`은 기본적으로 `INFO` 미만의 `로깅수준`에 대해 출력하지않으므로, `TRACE / DEBUG`의 `로그`를 출력하기 위해 `application.yml`에 `로그수준`에 대한 설정을 수행해야한다.
 <br>
>- **`logging:level:root: trace`** : 
   전체 `프로젝트`에서 발생하는 `TRACE` 수준의 `로그메시지`를 출력하도록 지정
   <br>
>- **`logging: level: 특정패키지: trace`**
   해당 `패키지` 내에서만 발생하는 `TRACE` 수준의 `로그메시지`를 출력하도록 지정
 >```yml
logging:
  level:
    com:
      uos:
        all4runner:
          common:
            filter: trace
>```
   ▶ `com.uos.all4runner.common.filter.LoggingFilter`에서 발생하는 `TRACE`의 `로그메시지`를 출력