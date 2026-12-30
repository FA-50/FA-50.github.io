---
title: Spring Security - ID/PW 또는 JWT로 로그인 시 인증정보가 Security Context Holder에 저장되는 과정
date: 2026-05-18 08:46:05 +0900
categories:
- Spring Security
tags: []
permalink: /posts/spring-security-idpw---jwt--------security-context-holder-61183d67a328/
math: true
render_with_liquid: false
velog_id: 244c4035-f584-43fc-b4e8-e9cdec2ff3d8
last_modified_at: 2026-12-05 20:18:58 +0900
fa50_velog: true
---



> **`JWT` 기반의 `로그인 로직` 수행 및 `인증 정보`가 `Security Context Holder`에 저장되는 과정**
![](../images/1a74a3a5d6800efb07459c2d3a1b76433adff390cd67fc233f1824d39fc87b17.png)
    1. ** `Authentication 구현체`의  `Credential`의 `인증정보` ( = `JWT` ) 획득 및 `AuthenticationManager`에 의해 해당 `인증정보`에 적합한 `AuthenticationProvider` 식별**
    。이때, 해당 `Authentication 구현체`는 `Credentials 정보`로 `JWT 토큰`만 포함하는 `미완성` 상태
    <span>
  。식별된 `AutheticationProvider` : `JwtAutheticationProvider`
          <br>
  2. **`JwtAutheticationProvider`는 전달된 `JWT 토큰`의 `서명`을 검증**
<br>
  3. **해당 `JWT`의 `Claims`에 포함된 `username`를 토대로 `UserDetailsService`를 호출하여  ``DB``에서 `UserDetails 구현체`를 생성 후 사용자 정보를 포함한 `Authentication 구현체`를 생성 후 반환**
   。`검증`이 성공할 경우, `principal`, ``authorities`` 정보를 추가로 포함한 완전한 `Authentication 구현체`를 생성하여 반환
▶ 이후 **`SecurityContextHolder`의 `현재 스레드`의 `SecurityContext`로 등록 후 `인증상태` 유지**