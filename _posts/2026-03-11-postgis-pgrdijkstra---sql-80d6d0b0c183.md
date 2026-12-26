---
title: PostGIS ( pgr_dijkstra ) 공간 SQL 성능개선
date: 2026-03-11 19:30:40 +0900
categories:
- 백엔드 성능 개선 관련 지식
tags: []
permalink: /posts/postgis-pgrdijkstra---sql-80d6d0b0c183/
math: true
render_with_liquid: false
velog_id: f5a198f4-c264-4be0-ac41-31ae255302e9
last_modified_at: 2026-12-11 16:26:07 +0900
image:
  path: /assets/images/velog/27330b74e2a2168f27befc8233f57451b0d476d8f3bf8313dd1749a1cdb8fa2d.png
---

> **기존문제**  
> 。다음 구문을 실행하는 경우 정상적으로 대략 `8초`가 소요되는 문제가 존재.  
> ▶ 전체 `네트워크 범위`의 약 `1132164`개의 `링크`에 대해서 `FULL TABLE SCAN`을 수행하므로 매우 느림.

```sql
select
			uuid_generate_v4() as id,
			st_asgeojson(x.geom) as geojson,
			link_length,
			link_slope,
			link_cost,
			link_type,
			drink_toilet
			from linknetwork as x
		join (
  		select *  
				from pgr_dijkstraVia(
					'select
				cast(id as bigint) as id,
				cast(fnode as bigint) as source,
				cast(tnode as bigint) as target,
				link_length as cost
				from linknetwork',
					ARRAY[87311,89920]
			)
			where agg_cost < 1000
  	) as y
		on x.id = y.edge
		order by y.seq
```

> > **`검색범위` 감소**  
> > 。`전체 링크 네트워크`가 아닌, `시작 노드`와 `도착노드` 간 `사각형 범위`( = `BBOX : Boundary Box` ) 내 `링크`만 조회하도록 제한  
> > ▶ `스캔`할 `네트워크 링크` 수를 대폭 감소하여 성능향상

```sql
SELECT *
FROM pgr_dijkstraVia(
-$$
SELECT
    id,
    fnode AS source,
    tnode AS target,
    link_length AS cost
FROM linknetwork
WHERE geom && ST_Expand(
        ST_MakeEnvelope(127.0,37.4,127.2,37.6,4326),
        0.01
)
-$$,
ARRAY[87311,89920]
);
```

> > ▶ `WHERE 조건`에 `Geom`을 설정하였으므로 `Geom`에 `공간인덱스` 적용

```sql
CREATE INDEX idx_linknetwork_geom
ON linknetwork
USING GIST(geom);
```

> > ![](/assets/images/velog/561ffb60d4e0d4d4573e9b783f4afb97c5313dca9f6f1fcc358abf030044553e.png)
> >
> > ![](/assets/images/velog/27330b74e2a2168f27befc8233f57451b0d476d8f3bf8313dd1749a1cdb8fa2d.png)
> >
> > ▶ `12.603 초 -> 3.665 초`로 기존 `SQL 구문` 대비 $\frac{12.603-3.665}{12.603}=0.71$으로 `71%`의 `시간 감축` 성공
