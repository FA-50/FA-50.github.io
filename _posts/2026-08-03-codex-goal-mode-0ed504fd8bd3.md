---
title: Codex - Goal Mode
date: 2026-08-03 14:50:08 +0900
categories:
- Codex
tags: []
permalink: /posts/codex-goal-mode-0ed504fd8bd3/
math: true
render_with_liquid: false
velog_id: fa42c652-d184-4248-8cba-ac71f575f98d
last_modified_at: 2026-12-18 21:56:48 +0900
image:
  path: /assets/images/velog/492140310e58a76256334d862f547e173e654e444bc7c5b55622ca4e859f90cd.png
fa50_velog: true
---


> **`골 모드` ( Goal Mode )**
。`사용자 개입` 없이도, `AI`가 명확한 `완료 기준`을 향해 `여러 턴`에 걸쳐서 스스로 `작업`을 이어가게 만드는 기능
▶ `특정 목표`를 지정하고 이를 성공적으로 달성하기 위해 사용하는 `모드`
<SPAN>
。`작업`에 여러 과정들이 포함되고, 구체적인 `검증 기준`이 존재할 때 `골모드`를 사용
<br>
**`골 모드` 순서**
<span>
1. **`목표 설정`**
。이번작업에서 최종적으로 달성하고자 하는 것을 `프롬프트`에 구체적으로 작성
<span>
2. **`다음 단계` 계획**
。`코덱스`는 해당 `목표`를 달성하기 위한 `단계`를 `계획`
<span>
3. **`도구` 실행**
。`계획`이 설정된 이후 `가용 도구`를 활용하여`작업 시작` 
<span>
4. **`진행 상황` 검증**
。`작업` 이후에는 일이 제대로 수행되었는지 `진행상황`을 검증
<span>
5. **`완료 기준` 확인**
。`목표`가 제대로 달성되었는지 확인
<span>
▶ 달성된 경우 종료
<span>
▶ 달성되지 않은 경우 `2번` 으로 복귀




> **`/goal`**
  。`Goal Mode`로 진입하는 `슬래시 커맨드`
![](../images/492140310e58a76256334d862f547e173e654e444bc7c5b55622ca4e859f90cd.png)


> **`골 모드`로 작업 수행하기**
<br>
>- **`prompt.md` 생성**
>```md
Node.js 내장 모듈만으로 정적 파일 서버를 만들어줘.
//
npm install, 외부 패키지, 프레임워크는 금지.
//
실행 형식은 node server.js public 8123.
//
server.js와 test.js를 작성해.
//
요구사항:
- / 와 /index.html은 public/index.html 반환
- 중첩 정적 파일 제공
- 없는 파일은 404
- ../, %2e%2e 경로 탈출 차단
- GET, HEAD 지원
- 그 외 메서드는 405
- 주요 확장자의 Content-Type 처리
//
test.js는 child_process로 실제 서버를 띄워서 위
요구사항을 충분히 검증해.
//
node test.js가 모두 통과하면 완료.
>```
>- **`/goal`을 통해 `골모드` 진입 및 `@prompt.md`을 입력하여 `파일`의 `프롬프트`를 실행**

  
  
  
  
  
  
  
  
  
  
  
  
  
  





