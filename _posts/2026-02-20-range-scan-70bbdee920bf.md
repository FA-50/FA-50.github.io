---
title: '인덱스 튜닝 : RANGE SCAN'
date: 2026-02-20 11:12:49 +0900
categories:
- 데이터베이스
tags: []
permalink: /posts/range-scan-70bbdee920bf/
math: true
render_with_liquid: false
velog_id: ac02d5ab-444d-4db4-9d84-41ca83355d1f
last_modified_at: 2026-04-14 08:43:59 +0900
---

> **`인덱스 튜닝` 수행하기**  
> 。성능 상 의심되는 `API`의 `SQL Query log`, `Query Plan`, `DB 모니터링`을 통해 문제의 원인을 파악 후 해당 원인에 대해 `인덱스 튜닝`을 적용하여 해결
>
> > **문제 발생**
> >
> > ![](/assets/images/velog/776df5e5dc890bc402fb96333fa16ff3dc812ad347410b7fdd309133c5666589.png)
> >
> > 。`복합조건 주문 검색 API`( = `903 ms` )의 경우 다른 `주문 상세 조회 API`( = `46 ms` )에 비해 긴 시간이 요구되는 것을 확인  
> > ▶ 성능 개선이 필요
> >
> > 。`회원별 주문 통계 API`에서 약 `6.992초`가 경과  
> > ▶ 매우 심각한 수준의 `성능 저하` 이므로 `개선`이 필요
>
> > **`문제`가 발생한 `API`의 `SQL Query` 확인 및 복사 후 `DataGrip`에서 `쿼리 플랜` 확인하기**  
> > 。`복합조건 주문 검색 API`( = `903 ms` )의 `SQL Query`를 확인 및 복사  
> > ▶ 조건은 임의로 부여하기  
> > [Data Grip에서 Query Plan 조회](/posts/explain-6dcb361a2a8f/)
> >
> > ![](/assets/images/velog/cc201ceba4ce58e2bfc7392f6873ca5a18bc970b2ea22daaecddba8ebb8f4afe.png)
> >
> > ```sql
> > 	use portfolio;
> > 	EXPLAIN ANALYZE
> >     select
> >         o1_0.id,
> >         o1_0.created_at,
> >         o1_0.member_id,
> >         o1_0.order_date,
> >         o1_0.order_number,
> >         o1_0.status,
> >         o1_0.total_amount,
> >         o1_0.updated_at
> >     from
> >         ch3_orders o1_0
> >     where
> >         o1_0.order_date>='2023-01-01T00:00'
> >         and o1_0.status='COMPLETED'
> >         and o1_0.total_amount>=500
> >     order by
> >         o1_0.order_date desc
> >     limit
> >         100;
> > ```
> >
> > 。다음 `쿼리`를 실행하여 `쿼리플랜 비교결과` 도출 시 다음 결과가 도출
> >
> > ```
> > -> Limit: 100 row(s)  (cost=50413 rows=100) (actual time=395..395 rows=100 loops=1)
> >     -> Sort: o1_0.order_date DESC, limit input to 100 row(s) per chunk  (cost=50413 rows=497640) (actual time=395..395 rows=100 loops=1)
> >         -> Filter: ((o1_0.`status` = 'COMPLETED') and (o1_0.order_date >= TIMESTAMP'2023-01-01 00:00:00') and (o1_0.total_amount >= 500))  (cost=50413 rows=497640) (actual time=0.436..364 rows=125000 loops=1)
> >             -> Table scan on o1_0  (cost=50413 rows=497640) (actual time=0.424..285 rows=500000 loops=1)
> > ```
> >
> > 。 `쿼리플랜`의 `아래 -> 위` : `SELECT -> WHERE -> DESC -> limit`  
> > ▶ `전체 테이블 레코드`( = `497640` ) 조회 후 `WHERE`로 `필터링` 수행  
> > ▶ 조회 시 총 `395 ms` 소요
> >
> > ![](/assets/images/velog/f8715e40c7313d1af35836c784775381e9d2a4f8d1df1e66a235f53a3dc64d71.png)
> >
> > 。`시각화` 시  `FULL TABLE SCAN`으로서 `전체 테이블 데이터` ( = 497640 )를 조회함을 확인가능

> **문제 해결**  
> 。`인덱스`를 생성하여 `FULL TABLE SCAN`에서 `RANGE SCAN`을 하도록 변경
>
> 。**기존 `전체 테이블 레코드 조회 -> WHERE조건 필터링`하는 방식에 비해 `인덱스`를 통해 `WHERE 조건에 맞는 레코드`만 조회하는 방식으로 변경하여 매우 효율적**
>
> > **`복합 인덱스` 생성**  
> > 。`WHERE 조건`으로 설정된 `컬럼`들에 대해 `복합 인덱스`를 설정하여 해당 `조건`에 따라 효율적으로 `정렬`하도록 설정하여 성능향상시키기
> >
> > ```SQL
> > ALTER TABLE ch3_orders 
> > ADD INDEX orderdate_and_totalamount_and_status_idx_to_ch3orders (order_date desc, total_amount, status);
> > ```
> >
> > 。[복합 인덱스](/posts/velog-f8d61656277e/) 지정 시 `카디널리티`가 가장 높은 `컬럼`의 순서로 설정
> >
> > **`order_date 컬럼`**  
> > 。`시/분/초` 단위로 구분하므로  `데이터 중복`이 없을 가능성이 크고 가장 `카디널리티`가 많기 때문에 가장 좌측으로 설정하여 `정렬`  
> > ▶ 이때, 해당 `SQL Query`의 **`Order By 절`에서 `order_date`를 `DESC`로 정렬하므로 `인덱스` 설정 시 `DESC`로 설정하여 `B+Tree 자료구조 인덱스 내림차순 정렬` 설정**
> >
> > **`total_amount 컬럼`**  
> > 。`값`으로 구분하므로 `order_date 컬럼` 다음으로 ``카디널리티``가 많다고 판단하여 중간으로 설정하여 ``order_date 컬럼``으로 정렬된 `값` 내에서 `정렬`
> >
> > **`status 컬럼`**  
> > 。거의 `Enum`이므로 항상 고정된 값이라서 `카디널리티`가 제일 적다고 판단하여 가장 `우측`으로 설정하여 `total_amount 컬럼`으로 정렬된 `값` 내에서 `정렬`
>
> > **`인덱스` 적용 후 `쿼리` 재실행**
> >
> > ![](/assets/images/velog/a965aeccbec614cc7a49b933a93c99be07df8800fde980701e60c1325f18e646.png)
> >
> > 。`인덱스`를 활용하여 `RANGE SCAN`으로 변화 및 `RANGE SCAN`으로서 선별된 `테이블 데이터` ( = `497640 -> 248820` )만 조회  
> > ▶ 단 `Cost`( `50413 -> 51041` )으로 비슷하지만, **`전체 테이블 레코드` 조회가 아닌 `적은 범위`의 `테이블 레코드`만 선별 및 조회하여 성능을 증진**
> >
> > ```sql
> > o1_0.order_date>='2023-01-01T00:00'
> > and o1_0.status='COMPLETED'
> > and o1_0.total_amount>=500
> > ```
> >
> > ▶ 다음 조건에 해당하는 `데이터 수 = 248820`
> >
> > ```
> > -> Limit: 100 row(s)  (cost=51442 rows=100) (actual time=1.02..1.03 rows=100 loops=1)
> >     -> Index range scan on o1_0 using orderdate_and_totalamount_and_status_idx_to_ch3orders over (order_date <= '2023-01-01 00:00:00.000000'), 
> >        with index condition: ((o1_0.`status` = 'COMPLETED') and (o1_0.order_date >= TIMESTAMP'2023-01-01 00:00:00') and (o1_0.total_amount >= 500))  
> >       (cost=51442 rows=248820) (actual time=0.917..0.93 rows=100 loops=1)
> > ```
> >
> > 。 `FULL TABLE SCAN`이 아닌 `WHERE 조건`에 해당하는 일부 `범위 데이터`만 `RANGE SCAN`하므로 **불필요한 `Record`에 대한 접근을 감소하고** 기존 `395 ms`에서 `1.02 ms`로 단축  
> > ▶ 이미 `조회` 시점에서 `필터링`이 수행되어 추가적으로 `필터링`을 수행하지 않는다.
> >
> > ![](/assets/images/velog/3d17af2e7bf570eef69653eca03ad5be2c69d561cc942b8f9b942c971f6d0b77.png)
> >
> > ▶ 기존 `복합조건 주문 검색 API( = 903 ms )` 호출 시 `260 ms`으로 단축됨을 확인 가능.