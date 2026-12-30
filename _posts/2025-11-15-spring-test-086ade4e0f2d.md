---
title: Spring Test 수행 시 주의사항
date: 2025-11-15 16:51:21 +0900
categories:
- Application Test
tags: []
permalink: /posts/spring-test-086ade4e0f2d/
math: true
render_with_liquid: false
velog_id: effb76d6-e3cf-4576-9cb2-3178c8bea9b8
last_modified_at: 2026-12-11 16:26:45 +0900
fa50_velog: true
---
> 。`src/main`의 `소스코드` : `Production Code`
  。`src/test`의 `소스코드` : `Test Code`

>**`Spring`에서 `Test`를 수행하는 방법**
<span>
 。**`Spring Project` 생성 시 우선 `test 디렉토리` 내 `테스트 파일`을 `테스트`**
  ▶ 초기 `의존성 정의` 시 `의존성`이 꼬인 경우도 존재하므로, 해당 경우 `프로젝트`를 재생성   
  <span>
     。 `어플리케이션` 실행 시 `src/test` 내 `파일`을 참조할 수 없다
  ▶ `gradle`에 의해 `빌드` 시 해당 `src/test 파일`이 포함되지않으므로, `src/test 파일`을 참조할 수 없다.  
    <span>
。`src/test`에서 `Test Code` 작성 후 `Test`를 수행
▶ `Test Code`를 통한 `Test`가 수행후에도 `Controller`에 구현된 `API`가 정상적으로 확인하기위해 `Swagger`를 통해 `Test` 수행
 <span>
  。`src/main`의 `Production Code`의 `Class`에서 **`ctrl + shift + T`**의 단축키를 입력 시 해당 `Class` 대응하는 `Test Class`로 진입 가능
        ▶ `Test Class명`은 `메인Class명Test`로 지정
   <span>
。`입력값 범위`에 대한 `테스트`를 수행하는 경우 `테스트값`은 범위의 `경계값` 근처로 설정
  ▶ `입력값 범위 테스트`는 보통 `@ValueSource`를 통해 `경계값`의 근접한 `근사치`를 설정하여 테스트 수행
     <br>
 >- **`테스트 코드` 작성 시 `준비 - 실행 - 검증`의 3단계로 분할하여 작성**
       <span>
 ex ) `검색 기능`에 대한 `테스트 코드` 작성 시
<span>
  。 **`준비` ( given )** : `@BeforeEach`를 통해 `테스트` 전 필요한 `객체`를 초기화
  。 **`실행` ( when )** : `객체`가 존재하는지 `검색` 수행
  。 **`검증` ( then )** : 검색한 `객체`가 존재하면 `true`, 없으면 `false`
 <br>
>- **`Spring`에서 `테스트코드` 작성 시 주의사항**
。`테스트코드` 작성은 `성공`과 `실패`에 대한 코드를 작성
   <span>
。`메서드명`은 한글로 작성가능
     ▶ `테스트파일`은 어차피 `빌드파일`에 포함되지 않으므로, `한글`로 작성해도 무방.
   <span>
。성공사례 : `void 하고자하는것_성공()`
。실패사례 : `void 하고자하는것__실패_사유()` 