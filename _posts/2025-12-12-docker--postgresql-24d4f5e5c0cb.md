---
title: Docker에서 Postgis가 설치된 PostgreSQL 실행하기
date: 2025-12-12 16:43:39 +0900
categories:
- 데이터베이스
tags: []
permalink: /posts/docker--postgresql-24d4f5e5c0cb/
math: true
render_with_liquid: false
velog_id: 2d15c981-eb02-4852-8ca8-1f8e002eb4e1
last_modified_at: 2026-11-18 04:12:03 +0900
fa50_velog: true
---
> **`도커허브`**
[Dockerhub-pgrouting](https://hub.docker.com/r/pgrouting/pgrouting)
▶ 해당 `도커이미지` 설치 시 `pgrouting`까지 설치된 `PostgreSQL 이미지` 획득
<SPAN>
`docker pull pgrouting/pgrouting:latest`
<span>
。`docker inspection` 수행 시 `Exposed Port` : `5432`
<span>
▶ `docker run -d -p 5432:5432 --name prac-postgres -e POSTGRES_PASSWORD='1234' pgrouting/pgrouting:latest`
 <br>
>- **해당 `PostgreSQL` 컨테이너 원격접속**
  `docker exec -it prac-postgres psql -U postgres` 입력 후 `1234` 입력
  ▶ `postgres`는 `pgsql`의 `슈퍼관리자`
  <br>
>- **특정 `DB`에 `PostGIS`, `pgrouting` `Extension` 설치**
  。원하는 `DB` 생성 시 `DB` 접속 후 다음 코드를 실행
  `CREATE EXTENSION postgis;`
  `CREATE EXTENSION pgrouting;`