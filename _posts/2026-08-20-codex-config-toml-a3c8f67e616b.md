---
title: Codex - config.toml
date: 2026-08-20 11:09:11 +0900
categories:
- Codex
tags: []
permalink: /posts/codex-config-toml-a3c8f67e616b/
math: true
render_with_liquid: false
velog_id: 7554c970-efdb-4a10-89b1-873e030aad13
last_modified_at: 2026-12-18 21:56:48 +0900
---

> **`config.toml`**  
> 。`Codex`의 `사용자 전역 설정 파일`로서 `Codex 에이전트` 자체의 `동작 방식`과 `환경`을 설정하는 `환경설정 파일`  
> ▶ 현재 `컴퓨터 / 프로필 / 프로젝트`에서 어떤 `모델`을 사용할지, `MCP 서버`를 어떻게 연결할 지, 각종 `실행 설정` 등을 구성하는 `역할`을 수행
>
> 。`GUI`에서 `모델`이나 `추론 수준`을 변경 시 `config.toml`의 값이 함께 변경됨.
>
> 。`전역 config.toml`의 경우 `홈디렉토리\.codex\config.toml`에 저장되어 관리됨.  
> ▶ `프로젝트 별` `config.toml 파일`은  `전역 config.toml 파일`에 비해 높은 `우선순위`를 가지므로, `전역 설정`을 덮어 씌울 수 있다.
>
> ![](/assets/images/velog/87190beaacf7475e902ee0160c8bf037c054309d66863c16c73d2168b3efc228.png)
>
> > **`approvals_reviewer = "user"`**  
> > 。`승인 검토자 = 사용자`

> **`config.toml`에서 설정 가능한 옵션**
>
> > **`기본 모델`과 `리뷰용 모델`**
>
> > **`추론 강도`와 `플랜 모드 추론 강도`**
>
> > **`서비스 티어` 또는 `빠른 모드`**
>
> > **`에이전트 말투`와 답변 상세도**
>
> > **`웹 검색 사용 여부`와 `검색 방식`**
>
> > **승인 정책**
>
> > **샌드박스 범위**
>
> > **`네트워크 접근` 허용 여부**
>
> > **허용하거나 차단할 `도메인`**
>
> > **`컨텍스트`와 `자동 컴팩트` 기준**
>
> > **최대 `출력 길이`**
>
> > **`멀티 에이전트, 메모리, 훅` 등의 기능 활성화 여부**
>
> > **`플러그인`과 `MCP 활성화` 상태**
>
> > **`프로젝트 경로`와 신뢰 여부**
>
> > **`터미널 상태` 표시 항목**

> **`설정 파일 위치` 및 `우선 순위`**  
> 。동일한 `config.toml`이 여러 존재 시, `1 -> 2 -> 3` 순서로 `구체적인 설정`이 덮어쓰는 형식
>
> 。`전역 config.toml`의 경우 `홈디렉토리\.codex\config.toml`에 저장되어 관리됨.  
> ▶ `프로젝트 별` `config.toml 파일`은  `전역 config.toml 파일`에 비해 높은 `우선순위`를 가지므로, `전역 설정`을 덮어 씌울 수 있다.
>
> > **1. `프로젝트` 내 `config.toml` 작성**  
> > `프로젝트디렉토리/.codex/config.toml`
> >
> > 。`특정 프로젝트`에서만 적용할 `config.toml 설정`은 `프로젝트 디렉토리` 내 작성  
> > ▶`특정 프로젝트 디렉토리`에서 가장 근접한 `config.toml 파일`을 우선하여 참조
>
> > **2. `프로필 파일`에 해당하는 `config.toml` 작성**  
> > `홈디렉토리/.codex/<프로필명>.config.toml`
> >
> > 。선택한 `프로필`의 `config.toml`을 사용하도록 설정  
> > ▶ `프로필`은 `터미널`에서 선택해서 활성화
>
> > **3. `사용자 기본 설정`**  
> > `홈디렉토리/.codex/config.toml`
> >
> > 。`사용자 계정`에서 실행하는 `코덱스 기본 설정`을 정의하는 `파일`  
> > ▶ 각 `코덱스`에서 적용되는 `공통 설정`을 해당 위치의 `config.toml`에 적용

> **`config.toml`에서 주로 지정하는 `핵심 키`**
>
> > **`model`**  
> > 。`Codex`가 기본으로 사용할 `모델`  
> > ex ) `model = "gpt-5.5"` 등
>
> > **`review_model`**  
> > 。`/review`에만 `별도 모델`을 사용할 경우에만 설정하는 `Key`  
> > ▶ 기본 : `unset`  
> > ex ) `review_model = "gpt-5.5"`
>
> > **`model_provider`**  
> > 。`open ai`가 아닌 다른 `model provider`를 사용할 지 결정하는 `Key`  
> > ▶ 기본 : `"openai"`  
> > ex ) `model_provider = "openai"`
>
> > **`oss_provider`**  
> > 。`--oss` 실행 시 기본 `Local provider`로서 설정하는 `Key`  
> > ex ) `oss_provider = "ollama"`
>
> > **`service_tier`**  
> > 。지원되는 `서비스 계층`을 선택  
> > ex ) `service_tier = "fast"`  
> > ▶ `빠른모드`를 사용하도록 설정.
>
> > **`personality`**  
> > 。`Codex`의 기본 `응답 스타일`을 지정  
> > ▶ `friendly`, `pragmatic`, `none` 등을 지정하여 `에이전트`의 `말투`를 지정  
> > ex ) `personality = "friendly"`
>
> > **`web_search`**  
> > 。`웹 검색 도구 모드`
> >
> > **`"live"`** : `최신 웹 정보`를 가져오도록 설정  
> > **`"disabled"`** : `최신 웹 정보`를 획득하는 기능을 `off`  
> > **`"cached"`** : 사전에 검색되어, `OpenAI`에서 `캐싱`된 정보를 사용하도록 설정  
> > ex ) `web_search = "cached"`

> **`권한 / 승인` 설정** :  **`approval_policy`** :  
> 。`Codex`가 위험하거나 `권한`이 필요한 행동을 수행하기 전에 `사용자`에게 물을지 결정하는 `설정`
>
> > **`신뢰된 명령`만 자동으로 허용하도록 설정**
> >
> > ```
> > approval_policy = "untrusted"
> > ```
> >
> > 。 알려진 안전한 `읽기 위주 명령`만 자동 실행하고, 나머지는 `승인 요청`
> >
> > 。처음 살펴보는 프로젝트나 신뢰하기 어려운 저장소를 분석할 때 사용할 수 있는 `보수적인 설정`
>
> > **`승인 요청` 없이 설정된 `권한 내`에서 작업을 수행** :
> >
> > ```
> > approval_policy = "never"
> > ```
> >
> > 。`에이전트`가 작업 도중 `승인 요청` 없이 설정된 `권한 내`에서 작업을 최대한 수행  
> > ▶ 위험할 수 있는 단점이 존재
> >
> > 。`샌드박스`의 제한은 그대로 유지되므로, `허용 범위`를 벗어난 행동은 `승인 창` 대신 `실패`로 처리
>
> > **`승인`의 `종류` 별로 세부 설정을 수행**  
> > 。모든 `승인 요청`을 동일한 방식으로 처리하지 않고, `종류 별`로 `정책`을 정할 수 있음.  
> > ▶ `true`로 설정된 `항목`은 필요 시 `승인 요청`을 표시하고, `false`인 `항목`은 `승인 요청`을 표시하지 않은 채 자동으로 거부하도록 설정
> >
> > 。`특정 종류`의 `권한 상승`을 막아야하는 `조직`과 `자동화 환경`에 유용
> >
> > ```json
> > approval_policy = {
> > 	 granular = { 
> > 		sandbox_approval = true, 
> > 		rules = true, 
> > 		mcp_elicitations = true, 
> > 		request_permissions = false, 
> > 		skill_approval = false 
> > 	} 
> > }
> > ```
> >
> > ▶ `샌드박스 경계, Rules, MCP`에 관한 `승인`은 물어보고, `추가 권한 요청`과 `스킬 스크립트`에 관한 `승인`은 자동으로 거부
>
> > **`approval_policy = "on-request"`** :  
> > 。`샌드박스` 내 작업은 스스로 진행하고, `샌드박스` 경계 밖 작업을 수행 시만 `승인 요청`하도록 설정  
> > ▶ 일반 `로컬 작업`에 많이 사용하는 `균형점`
> >
> > > **지정된 `사용자`가 `직접 승인`**  
> > > 。`approvals_reviewer = "user"`인 경우, `승인`이 필요한 행동을 `사용자`에게 직접 물어보는 설정  
> > > ▶ `approvals_reviewer`를 따로 작성하지 않을 때 적용되는 `기본 설정`
> > >
> > > 。`삭제 / 배포 / 외부 전송`처럼 되돌리기 `어려운 작업`에 적합
> > >
> > > ```
> > > approval_policy = "on-request"
> > > approvals_reviewer = "user"
> > > ```
> > >
> > > ▶ `Codex`가 `허용 범위` 안의 일반적인 작업은 계속 진행하면서, `추가 권한`이 필요한 행동은 사용자가 직접 확인할 수 있음.
> >
> > > **`승인 요청`을 `검토 에이전트`에 의해 자동으로 검토**  
> > > 。`승인 요청` 중 `검토 가능한 항목`을 `사용자` 대신 `별도 검토 에이전트`가 살펴보도록 설정  
> > > ▶ `데이터 유출, 인증정보 탐색, 보안 약화, 파괴적인 행동` 등의 `위험`을 확인 뒤 `요청`을 승인 또는 거부
> > >
> > > 。`승인 요청`을 `검토`하는 `주체`만 교체하는 설정
> > >
> > > ```
> > > approval_policy = "on-request"
> > > approvals_reviewer = "auto_review"
> > > ```

> **`샌드박스` 설정**
>
> > **`읽기 전용`**  
> > 。`코덱스`가 `파일 읽기` / `분석`을 수정할 수 있지만, `파일 수정`은 불가능  
> > ▶ `설명 / 리뷰`에 적합
> >
> > ```
> > sandbox_mode = "read-only"
> > ```

> > **`작업 디렉토리` 내에서만 `수정 허용`**  
> > 。`코덱스`가 현재 `작업 디렉토리` 내에서 `파일`을 생성하거나, `수정`할 수 있음.  
> > ▶ 가장 많이 사용하는 `기본 형태`
> >
> > ```
> > sandbox_mode = "workspace-write"
> > ```

> > **`작업 디렉토리` 내에서만 `수정 가능` + `네트워크 차단`**  
> > 。`에이전트`가 `프로젝트 파일`을 수정할수 있으면서, `인터넷 접속`을 막는 가장 무난한 `개발용 설정`  
> > ▶ 평소에는 이 설정이 제일 균형이 좋음. 프로젝트 안에서는 작업할 수 있고, 인터넷 접근은 기본적으로 막혀 있으므로.
> >
> > ```
> > sandbox_mode = "workspace-write"
> > [sandbox_workspace_write]
> > network_access = false
> > ```

> > **`작업 디렉토리` 내에서만 `수정 가능` + `네트워크 허용`**  
> > 。`패키지 설치`, `외부 API 호출`, `원격 문서 접근` 등 `인터넷`이 필요한 작업까지 허용
> >
> > ```
> > sandbox_mode = "workspace-write"
> > [sandbox_workspace_write]
> > network_access = true
> > ```

> > **`추가 디렉토리`도 수정 허용**  
> > 。현재 `작업 디렉토리` 외 `디펙토리`도 `코덱스`가 수정할 수 있음  
> > ▶ `앱 프로젝트` 또는 `공용 라이브러리` 수정 시 활용
> >
> > ```
> > sandbox_mode = "workspace-write"
> > [sandbox_workspace_write]
> > writable_roots = [
> >   "/Users/YOU/code/shared-lib",
> >   "/Users/YOU/.cache/my-build-tool"
> > ]
> > network_access = false
> > ```

> > **`샌드박스 해제`**
> >
> > ```
> > sandbox_mode = "danger-full-access"
> > ```
> >
> > 。`샌드박스`에 의한 제한을 사실상 종료  
> > ▶ `로컬 시스템`을 넓게 수정할 수 있으므로, `격리환경`에서만 활용

> **기타 설정**
>
> > **`features.network_proxy`**  
> > 。`명령`을 수행할 수 있는 `네트워크 접근`이 가능한 `도메인`을 설정하여 `접근`을 `제어`하는 코드
> >
> > ```vscode
> > [features.network_proxy]
> > enabled = true
> > domains = { "api.openai.com" = "allow", "example.com" = "deny" }
> > allow_local_binding = false,
> > ```

> > **`model_reasoning_effort`**  
> > 。`지원모델`에서 `추론 강도`를 조절하는 설정  
> > ▶ `"minimal", "low", "medium", "high", "xhigh"`
>
> > **`plan_mode_reasoning_effort`**  
> > 。`Plan Mode`에서 `별도 추론 강도`를 지정하는 설정  
> > ▶ `"none", "minimal", "low", "medium", "high", "xhigh"`
>
> > **`model_verbosity`** :  
> > 。`Responses API provider`에서 `답변 상세도`를 조절
>
> > **`model_context_window`** :  
> > 。`모델`의 `컨텍스트 윈도우 크기`를 지정
>
> > **`model_auto_compact_token_limit`** :  
> > 。`자동 Compact`를 수행할 `컨텍스트 윈도우`의 `기준 토큰 수`를 지정
