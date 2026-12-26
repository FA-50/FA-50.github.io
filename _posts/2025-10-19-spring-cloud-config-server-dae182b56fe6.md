---
title: Spring Cloud - Config Server
date: 2025-10-19 14:57:39 +0900
categories:
- Spring Cloud
tags: []
permalink: /posts/spring-cloud-config-server-dae182b56fe6/
math: true
render_with_liquid: false
velog_id: 6c8ebbe5-b1b0-4c5a-bc32-7c24765a9590
last_modified_at: 2026-10-29 01:21:43 +0900
image:
  path: /assets/images/velog/632d9136ed7a3c9bc8092df01230e5b99d6fae80cfadc2a0877b72fb3320811e.png
---

> **`Spring Cloud Config Server`**
>
> ![](/assets/images/velog/632d9136ed7a3c9bc8092df01230e5b99d6fae80cfadc2a0877b72fb3320811e.png)
>
> 。`분산시스템` 내에서 **동적으로 확장하는 `마이크로 서비스`들의 `config file`( = `yaml 파일` )들을 중앙( = `Github` )에서 효과적으로 관리**할 수 있게 하는 `서버`  
> ▶ 각 `마이크로서비스`들의 `설정`을 `중앙집중관리`
>
> 。`분산시스템`의 `마이크로서비스`들의 `공통기능`와 `고유기능`을 각각 구별하여 한 `프로젝트` 내에서 관리  
> ▶ `마이크로 서비스`들의 `공통기능`은 `추상화`된 `yaml 파일`에 구현하고 각 `마이크로서비스`의 `고유기능`은 따로 `구체화`된 `yaml 파일`에 구현
>
> > **`Spring Cloud bus`**  
> > 。`분산시스템`이 `런타임`으로 실시간으로 구동되는 상태에서 `마이크로서비스`의 `yaml파일`의 `실시간 변경`을 지원  
> > ▶ 기존 `모놀리식 어플리케이션`처럼 `application.yml` 변경 시 `서버`를 재구동할 필요가 없다.