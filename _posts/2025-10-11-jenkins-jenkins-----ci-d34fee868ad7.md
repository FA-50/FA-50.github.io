---
title: Jenkins - Jenkins 개요 및 CI 구성
date: 2025-10-11 14:36:26 +0900
categories:
- 도커
tags: []
permalink: /posts/jenkins-jenkins-----ci-d34fee868ad7/
math: true
render_with_liquid: false
velog_id: 7308fd0d-0298-43d9-bf32-95d32e90aade
last_modified_at: 2026-11-14 01:12:51 +0900
image:
  path: /assets/images/velog/2333e89083728cf7c36671745b839e9625a0026bad70bd7036ff115d04ee3433.png
fa50_velog: true
fa50_links: {"Docker-도커-개요": "/posts/docker-cd0fc680116b/", "Harbor-Harbor-개요-및-설치": "/posts/harbor-harbor-cc83321561e8/"}
---
> **`Jenkins`**
。`SW` 개발 시 모든 `프로젝트`의 `빌드` , `배포` , `테스트`를 `자동화`하는 것을 지원하여 `지속적 통합`( `CI` )를 제공하는 `CI 오픈소스 도구`
▶ `소프트웨어 개발 생명주기`( `SDLC` )를 자동화
<br>
>- **`Jenkins` 실행 원리**
  。`Jenkins`는 `DooD` 방식으로 구현   [DooD](https://velog.io/@wjdtn747/Docker-%EB%8F%84%EC%BB%A4-%EA%B0%9C%EC%9A%94)
 ▶ `Host`의 `Docker Socket`을 `Jenkins 컨테이너`에 `마운트`
  ![](../images/2333e89083728cf7c36671745b839e9625a0026bad70bd7036ff115d04ee3433.png)
。`Container1` ( = `Jenkins` )는 `Host`의 `socket`을 통해 `도커`를 실행하여 `Container2`의 `빌드` 및 `테스트`를 수행


  
  

> **`Jenkins CI Server` 구축**
。`Git Hub`에서 `Jenkins`로 `Webhook request`하기 위해 `Jenkins Server`는 외부로 노출된 `IP Address`를 필요로 함
▶ `Vagrant`를 활용
▶ `Harbor`를 위해 생성한 `VM`을 재활용 
[Harbor 개요](https://velog.io/@wjdtn747/Harbor-Harbor-%EA%B0%9C%EC%9A%94-%EB%B0%8F-%EC%84%A4%EC%B9%98)