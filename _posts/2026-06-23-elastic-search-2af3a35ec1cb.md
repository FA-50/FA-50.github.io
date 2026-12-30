---
title: Elastic Search
date: 2026-06-23 09:34:38 +0900
categories:
- 로그
tags: []
permalink: /posts/elastic-search-2af3a35ec1cb/
math: true
render_with_liquid: false
velog_id: ce49133f-7b63-4946-aa98-def7d7a1f721
last_modified_at: 2026-12-11 16:26:33 +0900
fa50_velog: true
---



> **`ES` ( Elastic Search )**
。`Apache Lucene` 기반으로 `로깅 / 검색엔진` 용도로 주로 활용하는 `NoSQL DB`
▶ `검색 / 분석`에 특화
<SPAN>
。`ElasticSearch`를 통해 대량의 `로그 데이터`에서 필요한 `로그`를 신속히 수집 및 저장이 가능 
<span>
。중간에 `감청`을 방지하기 위해 기본적으로 `HTTPS`만 사용하여 통신을 수행.
<span>
。용도에 따라서 `시계열 DB`로서 활용 가능
▶ `그라파나` 또는 `프로메테우스`를 대체
<span>
。 자체적으로 `데이터 복사본`을 여러 `노드`에 `분산 저장`하는 `분산 아키텍처`를 가지며, 여러 `서버`를 `클러스터링`하여 저장
▶ 어떤 `노드`에 결함 발생시에도 중단없이 동작하며, 다른 `노드`가 이를 대체하여 `고가용성`을 보장하면서 동작
<BR>
>- **`포트` : `9200`**
<BR>
 >- **`OpenSearch`**
    。`AWS`에서 `ElasticSearch`를 `fork`한 `NoSQL DB`
<BR>
>- **`ES`의 `QueryDSL`**
<span>
**`Query Context`**
。`조건`을 만족했는지에 대한 `점수`가 높은 순서로 `문서`를 반환
<span>
**`Filter Context`**
。`조건`의 만족 여부만 검사한 `문서`를 반환.



> **`Elastic Search` 특징**
<br>
>- **`대규모 데이터` 저장 및 `실시간에 근사한 검색` 지원**
<span>
。`정형 / 비정형 데이터`를 모두 다루고, 복잡한 `검색조건` / `집계연산`까지 수행가능
▶ 복잡한 `연산`이 필요한 경우 기존 `RDB`만으로 한계가 존재하므로 `ES`를 사용
<span>
。`NoSQL 데이터`를 저장 및 검색하므로, `NoSQL DB`의 특성이 존재
<span>
。`데이터`를 1초 이내 저장을 수행하여 `데이터` 저장 즉시 `검색`은 불가능하며, `실시간`에 가까운 ( `near real time` ) 수준의 `검색 성능`을 제공.
<BR>
>- **`REST API`를 사용하여 `통신`을 수행**
。`REST API`를 통해서 통신하므로 `Framework`에 종속되지 않는다.
▶ 작업을 `HTTP`를 통해 수행하며 `DB Client`가 없어도, `HTTP 요청`을 전달하여 저장 가능
<SPAN>
。`분산 아키텍처`를 내부에 가지므로 `수평확장`에 용이
<br>
>- **활용 용도에 따라서 `시계열 DB`로서 활용이 가능**
  。`그라파나` 또는 `프로메테우스`를 대체 가능.



