---
title: Spring - MySQL 연결 및 Datagrip이랑 연동
date: 2025-11-09 23:03:31 +0900
categories:
- Spring Boot
tags: []
permalink: /posts/spring-mysql-c82ea4b16d3e/
math: true
render_with_liquid: false
velog_id: abd839be-078b-416e-9dcf-73c9f32b8302
last_modified_at: 2026-11-09 01:35:53 +0900
image:
  path: /assets/images/velog/161531a89fd974f375ed0b560cd806cb6a9183d90e3bde03def69ac81e5a4ee3.png
---

> **`MySQL 의존성`**  
> 。`runtimeOnly 'com.mysql:mysql-connector-j'`

> **`application.yml`**  
> 。비밀번호는 `placeholder`로 지정하여 따로 `Edit Configuration - Environment Variable`에서 `PASSWORD:1234`로 지정
>
> ```yaml
> spring:
>   application:
>     name: shopping
>   datasource:
>     url: jdbc:mysql://localhost:3306/testdb
>     username: root
>     password: ${PASSWORD}
>     driver-class-name: com.mysql.cj.jdbc.Driver
> # 해당 환경변수는 비밀번호이므로 yml에 저장하면 안되고
> # 따로 Edit Configuration - Environment Variable에서 PASSWORD:1234로 지정
> PASSWORD: 1234
> ```

> **`인텔리제이 - Datagrip`과 연동**
>
> ![](/assets/images/velog/161531a89fd974f375ed0b560cd806cb6a9183d90e3bde03def69ac81e5a4ee3.png)
>
> 。`우측 상단 아이콘`을 클릭 후 `Mysql`을 추가 및 `로컬환경`인 경우 다음 설정을 수행
>
> 。`host`: `localhost`  
> 。`port` : `3306`  
> 。`user` : `root`  
> 。`Password` : `DB` 생성 시 `Root Password`
