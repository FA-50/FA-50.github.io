---
title: Spring Cloud 실습 - 초기 설정
date: 2025-10-19 18:08:31 +0900
categories:
- Spring Cloud
tags: []
permalink: /posts/spring-cloud-2fe965f7f05b/
math: true
render_with_liquid: false
velog_id: e1626cc0-0278-43bb-ae63-8e6917360bfa
last_modified_at: 2026-05-20 06:57:28 +0900
image:
  path: /assets/images/velog/7b68510d51d8328f885e67377ae17996a027b7d439c922f111bd7a7927762fa0.png
fa50_velog: true
fa50_links: {"Docker-도커-환경변수": "/posts/docker-8e569443b510/"}
---
> **`실습파일`**
。`git clone https://github.com/kimseonguk197/spring_msa_ordersystem_monolithic_inflearn.git`

> **`mysql`, `redis`, `rabbitmq`의 `가상머신`의 `도커` 상에서 구동을 위한 `가상머신`의 `포트` 각각 열어두기**
。`Vagrantfile`에 다음처럼 정의하여 동일한 `Host` : `127.0.0.1`에서 각각의 `포트`를 `VM`상으로 `포트포워딩` 수행
>```
config.vm.network "forwarded_port", guest: 6379, host: 6379, host_ip: "127.0.0.1"
config.vm.network "forwarded_port", guest: 3306, host: 3306, host_ip: "127.0.0.1"
config.vm.network "forwarded_port", guest: 5672, host: 5672, host_ip: "127.0.0.1"
config.vm.network "forwarded_port", guest: 15672, host: 15672, host_ip: "127.0.0.1"
>```
▶ 이후 `Spring`에서 `localhost:3306`으로 접근 시 `VM` 내부 `3306`의 `어플리케이션`으로 `포트포워딩`을 수행
<SPAN>
。`docker run --name mysql-container -d -p 3306:3306 -e MYSQL_ROOT_PASSWORD=1234 mysql`
[mysql 설치 및 실행](https://velog.io/@wjdtn747/Docker-%EB%8F%84%EC%BB%A4-%ED%99%98%EA%B2%BD%EB%B3%80%EC%88%98)
。`docker run --name redis-container -d -p 6379:6379 redis`
。`docker run --name rabbitmq-container -d -p 5672:5672 -p 15672:15672 rabbitmq:management`
![](../images/7b68510d51d8328f885e67377ae17996a027b7d439c922f111bd7a7927762fa0.png)




> `Access Token` , `Refresh Token`