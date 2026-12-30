---
title: Spring - Intellij를 통해 환경변수 파일( .env ) 적용하기
date: 2026-05-24 15:36:56 +0900
categories:
- Spring 외부 라이브러리
tags: []
permalink: /posts/spring-intellij----spring-adc47b998329/
math: true
render_with_liquid: false
velog_id: 426f2270-777d-424a-9f7a-a087d8fa106b
last_modified_at: 2026-12-13 10:32:44 +0900
image:
  path: /assets/images/velog/f6741a90f375f5f95638ef8d14fe34413e78af2328ce2688604580d9f5e2c212.png
fa50_velog: true
fa50_links: {"Spring-Boot-application.yml": "/posts/spring-boot-application-yml-567b91d94387/"}
---
> **`환경변수` 설정하는 방법**
  。`application.yml`의 `property placeholder` ( `${환경변수명}` )에 해당하는 `환경변수`에 `값`을 입력하는 방법
>```yml
spring:
  datasource:
    driver-class-name: com.mysql.cj.jdbc.Driver
    url: jdbc:mysql://localhost:3306/bblog
    username: ${userDbId}
    password: ${userDbPw}
>```



> **`환경변수`를 일일이 입력하기**
。다수의 `환경변수`를 적용하는 경우 후술할 `.env파일`을 사용
<span>
   **`edit configurations -> Modify Option -> Environment variable`**
  。다음 순서로 `환경변수`를 활성화 한 후 `환경변수명:비밀번호` 입력 후 설정
![](../images/2474a348da12b8f6b437af4b411b43c262407114113e480b3790bd5dc6c2f5ca.png)
![](../images/5fff362c2be3522874fbf208f1de4fb80df2306f4910eb41e15ce75363fd3ce7.png)


> **`Intellij`를 통한 `.env 파일`을 통해 일괄적으로 `환경변수` 설정하기**
  [application.yml](https://velog.io/@wjdtn747/Spring-Boot-application.yml)에서 `.env 파일`을 사용하도록 설정하는 방법도 존재.
  <span>
。`프로젝트 루트 디렉토리`에서 `.env파일` 생성 및 `환경변수` 설정
![](../images/f6741a90f375f5f95638ef8d14fe34413e78af2328ce2688604580d9f5e2c212.png)
   **`edit configurations -> Modify Option -> Environment variable`**
  。다음 순서로 `환경변수`를 활성화 한 후 `.env파일`을 등록
![](../images/63d341afdf6411dc3ecc4febaeb4808487ddc86ffde3b91ca4bd41afb09a1f06.png)
