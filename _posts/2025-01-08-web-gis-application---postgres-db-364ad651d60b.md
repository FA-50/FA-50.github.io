---
title: PostgreSQL
date: 2025-01-08 14:03:03 +0900
categories:
- 기타 기술 정리
tags: []
permalink: /posts/web-gis-application---postgres-db-364ad651d60b/
math: true
render_with_liquid: false
velog_id: d31d57a4-fb3b-4354-8672-880e5769d37c
last_modified_at: 2026-09-28 22:28:50 +0900
image:
  path: /assets/images/velog/7c654aabff8e25f5a321bdca21c8a91ae30d592b9ea1fe7f4b7821045c68b630.png
---

> **`PostGIS` 관련**
>
> > **`ST_AsGeoJSON(geom)`** [PostGIS/ST_AsGeoJSON](https://postgis.net/docs/ST_AsGeoJSON.html)  
> > 。`PostGIS`상 geometry를 `GeoJSON`객체로 형변환하여 반환.
> >
> > ![](/assets/images/velog/7c654aabff8e25f5a321bdca21c8a91ae30d592b9ea1fe7f4b7821045c68b630.png)
>
> > **`ST_ClosestPoint(geomA , geomB)`**  
> > 。특정 Point `geomB`에서 특정 Geometry `geomA`의 가장 가까운 `Point Geom`을 반환  
> > 。`geomA` : `geomB`의 대상으로서 가장 가까운 점을 추출하고자 하는 `geometry` ( `link` , `point` , `polygon` 등 )  
> > 。`geomB` : 기준이 되는 `Point geom`
> >
> > ```sql
> > SELECT ST_AsText(
> >     ST_ClosestPoint(
> >         ST_GeomFromText('LINESTRING(0 0, 10 10, 20 0)'), 
> >         ST_GeomFromText('POINT(10 5)')
> >     )
> > );
> > ```

> > **`SRID` 설정 관련**
> >
> > > **`ST_SetSRID(geom,SRID)`**  
> > > 。생성된 `geom`의 좌표계를 `SRID`로 정의하는 기능을 수행.
> >
> > > **`ST_SRID(geom)`**  
> > > 。해당 `geometry`의 `SRID` 반환.
> >
> > > **`ST_Transform(geom , SRID)`**  
> > > 。해당 `geometry`의 `SRID`를 변경.
>
> > **`Geometry` 객체 생성**
> >
> > > **`ST_MakePoint(x,y)`**  
> > > 。x,y 값을 입력하여 `point geom` 데이터를 생성하는 기능을 수행.  
> > > ▶ `st_setsrid(st_makepoint(경도,위도),4326)`으로 경위도 좌표로 생성이 가능.
> >
> > > **`ST_MakeLine(geom_array)`**  
> > > 。`point` , `linestring`으로 구성된 `geometry array`를 입력 시 이들을 연결하여 `Linestring geom` 반환.
> > >
> > > `ST_MakeLine( Array[ ST_MakePoint(x1,y1) , ST_MakePoint(x2,y2) , ST_MakePoint(x3,y3) , ST_MakePoint(x1,y1) ] )`
> >
> > > **`ST_MakePolygon(Linestring geom)`**  
> > > 。폐합된 `linestring geometry`를 입력하여 `Polygon Geometry` 반환.
> > >
> > > `ST_MakePolygon( ST_MakeLine( Array[ ST_MakePoint(x1,y1) , ST_MakePoint(x2,y2) , ST_MakePoint(x3,y3) , ST_MakePoint(x1,y1) ] ) )`
> >
> > > **`ST_GeomFromText(WKT)`**  
> > > 。문자열 `WKT`를 입력 시 `geom`을 생성하여 반환.
> >
> > > **`ST_AsText(geom)`**  
> > > 。`Geom`을 입력받아 문자열 `WKT` 반환.
> >
> > > **`ST_Buffer(geom, 반경)`**  
> > > 。특정 `geom`을 기준으로 Buffer 생성
>
> > **`Geometry` 측정**
> >
> > > **`ST_Length( Linestring geom  )`**  
> > > 。입력된 `Linestring Geometry`의 길이를 실수형태로 반환.
> >
> > > **`ST_Area( Polygon geom )`**  
> > > 。입력된 `Polygon Geometry`의 면적을 실수형태로 반환.
> >
> > > **`ST_Intersection( geomA , geomB )`**  
> > > 。`Polygon Geom` 객체들의 교차면적을 반환
> > >
> > > ```sql
> > > select ST_Intersection(X.geom, Y.geom)
> > >       from 폴리곤1 as X
> > >       Join 폴리곤2 as Y
> > >       On ST_Intersects(X.geom,Y.geom)
> > > ```

> > **공간 조인**
> >
> > ```sql
> >       select X.포인트ID , X.포인트이름 , X.포인트Geom
> >       from 폴리곤 as Y
> >       Join 포인트 as X
> >       ON ST_Within(X.포인트GEOM, Y.폴리곤GEOM)
> > ```
> >
> > > **`ST_Within(GeomA , GeomB)`**  
> > > 。`GeomA`( `Line`, `Point` )가 `GeomB`( `Polygon` )에 의해 완전히 포함된 경우 TRUE를 반환.
> >
> > > **`ST_Intersects(GeomA , GeomB)`**  
> > > 。`GeomA`가 `GeomB`와 교차하는 경우 TRUE를 반환.

> **`pgRouting`**  
> 。`Node`와 `Edge`로 구성된 도로네트워크 데이터를 그래프 형태로 저장 및 경로를 탐색하는 방식.
>
> > **Table 구조**  
> > 。`id` : 고유한 도로 ID  
> > 。`source` : 도로의 시작 `node` ID  
> > 。`target` : 도로의 끝 `node` ID  
> > 。`cost` : 이동 비용 ( 거리, 시간 등 )  
> > 。`reverse_cost` : 역방향 이동 비용 ( 일반통행이면 `-1` )  
> > 。`geom` : 도로의 `Geospatial data`
>
> > **최단 경로 분석** :  
> > 。`pgRouting`은 다음의 최소비용 경로탐색에 사용되는 알고리즘 기능이 존재.
> >
> > > **`Dijkstra`** : `pgr_dijkstra()`  
> > > `select * from pgr_dijkstra('select 링크ID as id, 출발노드ID as source, 도착노드ID as target, 이동비용 as cost, 역방향이동비용 as reverse_cost from link , 특정출발노드ID , 특정도착노드ID ')`
> > >
> > > ```sql
> > > select * ,  st_transform(x.geom,4326)
> > > from network_link as x
> > > join (select * from pgr_dijkstra(
> > > 'select
> > > 	cast(linkid as bigint) as id,
> > > 	fnode as source,
> > > 	tnode as target,
> > > 	linklength as cost,
> > > 	-1 as reverse_cost
> > > 	from network_link',87311,89920
> > > ) where agg_cost < 1500 ) as y
> > > on x.linkid = y.edge
> > > order by y.seq
> > > ```
> > >
> > > ▶ `where agg_cost < 1500`를 통해 임의로 거리를 제한할 수 있다.
> >
> > > ![](/assets/images/velog/e6914740e21ec5999e5ebb491547aa01cdadc9ac5782e2075652594db451526a.png)
> > >
> > > > **이동비용을 임의의 효율지수로 설정하면서 거리를 제한하여 경로 도출**
> > > >
> > > > ```sql
> > > > select * 
> > > > from network_link as x
> > > > join ( select r1.seq , r1.path_seq ,  r1.start_vid , r1.end_vid ,r1.node , r1.edge ,
> > > >         r1.cost , r1.agg_cost , sum(r2.linklength) OVER(ORDER BY r1.seq) as tot_distance
> > > > from (select *  from pgr_dijkstra(
> > > > 'select
> > > > 	cast(linkid as bigint) as id,
> > > > 	fnode as source,
> > > > 	tnode as target,
> > > > 	linklength as cost,
> > > > 	-1 as reverse_cost,
> > > > 	linklength
> > > > 	from network_link',87311,89920
> > > > ) ) r1
> > > > join network_link r2
> > > > on r1.edge = r2.linkid) as y
> > > > on x.linkid = y.edge
> > > > where tot_distance < 1600
> > > > order by y.seq
> > > > ```
> > > >
> > > > ▶ 이동비용을 임의의 효율지수로 설정하면서 해당 효율지수의 최적코스를 찾으면서 원하는 거리만큼의 거리를 설정한 최적코스생성.
> > >
> > > > **`Dijkstra` 알고리즘**  
> > > > 。한 Node에서 데이터 상 모든 Node까지의 최단경로를 도출하는 알고리즘.
> > > >
> > > > 。 과정마다 현재 Node에서 모든 Node까지의 최단거리를 한번에 구하며 **최적해를 보장하지만 탐색반경이 너무 넓어 목표 Node가 존재하는 경우 불필요한 Node까지 탐색하므로 비효율**적임.
> >
> > > **`A*` 알고리즘** : `pgr_astar()`  
> > > `select * from pgr_astar('select 링크ID as id, 출발노드ID as source, 도착노드ID as target, 이동비용 as cost, 역방향이동비용 as reverse_cost , 출발x좌표 as x1 , 출발y좌표 as y1 , 도착x좌표 as x2 , 도착y좌표 as y2 from link , 특정출발노드ID , 특정도착노드ID ')`  
> > > 。`Dijkstra`보다 빠른 최단경로탐색이 가능.  
> > > 。출발(`x1,y1`) , 도착(`x2,y2`) 좌표를 추가로 정의하여 `heuristic` 기반 계산.
> > >
> > > ```sql
> > > select * ,  st_transform(x.geom,4326)
> > > from network_link as x
> > > join (select * from pgr_astar(
> > > 'select
> > > 	cast(linkid as bigint) as id,
> > > 	fnode as source,
> > > 	tnode as target,
> > > 	linklength as cost,
> > > 	-1 as reverse_cost,
> > > 	1946822 as x1,
> > > 	966637 as y1,
> > > 	1945641 as x2,
> > > 	964490 as y2
> > > 	from network_link',87311,89920
> > > )) as y
> > > on x.linkid = y.edge
> > > order by y.seq
> > > ```

> > -
> >
> > > **`A*` 길찾기 알고리즘**  
> > > 。`Heuristic` 함수를 활용하여 `Dijkstra` 알고리즘을 개선한 최단경로 탐색 알고리즘.
> > >
> > > 。 기존 `Dijkstra` 알고리즘에서 추가로 시작노드에서 목표노드까지의 예상거리를 `heuristic` 함수를 통해 도출 및 활용하여 최적경로를 도출.  
> > > ▶ 데이터에 존재하는 모든 Node까지의 최단거리를 각각 도출하는 `Dijkstra`에 비해 **현재 Node를 기준으로 인접한 Node에 대해서만 최단거리를 도출 후 가장 적은 최단거리를 가진 Node를 선택하여 목표 Node까지 탐색하는 방식으로서 `dijkstra`에 비해 탐색범위가 적어 효율적**임.

> $f(n)=g(n)+h(n)$
>
> 。$f(n)$ : 총 예상거리 비용  
> 。$h(n)$ : 현재노드 `n`에서 목표노드까지의 **`heuristic`함수**로 도출된 추정거리비용  
> 。$g(n)$ : 시작노드에서 현재노드 `n`까지의 실제거리비용  
> ▶ 인접한 Node에 대해 각각 $f(n)$을 도출 후 $f(n)$이 가장 작은 Node를 선택하면서 목표 Node까지 최단경로를 탐색.
> > >
> > > > **A* 알고리즘 동작과정**
> > > >
> > > > 。**1. 출발Node를 `list`에 추가**  
> > > > ▶ 탐색할 후보 Node와 이미 방문한 Node 목록을 보관하는 List를 각각 생성.  
> > > > 。**2. 현재 Node 기준 $f(n)=g(n)+h(n)$값이 가장 작은 인접 Node를 선택**  
> > > > 。**3. 선택된 Node를 기반으로 $f(n)=g(n)+h(n)$를 갱신.**  
> > > > 。**4. 2,3 과정을 반복하여 목표 Node까지 도달 시 탐색종료**  
> > > > 。**5. 목표 Node까지의 최단경로를 역추적하여 반환.**
> > >
> > > > **A* heuristic 함수 종류**  
> > > > 。실제 최단거리보다 작거나 동일해야한다.  
> > > > ▶ 도출값이 실제거리보다 클 경우, 최적해를 보장하지 못함
> > > >
> > > > > **유클리드 거리( Euclidean Distance )**
> > > > >
> > > > > $h(n)=\sqrt{(x&#95;1-x&#95;2)^2+(y&#95;1-y&#95;2)^2}$
> > > > >
> > > > > 。대각선 이동이 가능한 경로의 경로탐색 시 사용되는 **heuristic 함수**  
> > > > > ▶ 실제거리이동 ( 도로네트워크 등 )이 가능한 환경에서 사용할 수 있는 함수
> > > > >
> > > > > ex ) (1,1) 에서 (4,5) 로 이동 시 heuristic 함수는  
> > > > > $h(n)=\sqrt{(4-1)^2+(5-1)^2}=5$

> > > > > **맨해튼 거리( Manhatan Distance )**
> > > > >
> > > > > $h(n)=&#124;x&#95;1-x&#95;2&#124;+&#124;y&#95;1-y&#95;2&#124;$
> > > > >
> > > > > 。**Grid 기반**의 경로의 경로탐색에 사용되는 **heuristic 함수**  
> > > > > ▶ 한번에 가로 또는 세로로만 이동가능한 환경에서 사용할 수 있는 함수  
> > > > > ▶ 주로 게임타일맵에서 사용되는 방식.
> > > > >
> > > > > ex ) (1,1) 에서 (4,5) 로 이동 시 heuristic 함수는  
> > > > > $h(n)=&#124;4-1&#124;+&#124;5-1&#124;=7$
> > > > >
> > > > > ▶ 유클리드 거리에 비해 동서남북 방향으로만 이동이 가능하므로 heuristic으로 환산한 이동거리가 훨씬 길다.

> > > > > **가중치 반영 휴리스틱 함수 ( Weighted Heuristic )**  
> > > > > 。단순한 거리기반이 아닌, 지형이나 교통량 등의 요소를 반영할 때 사용하는 방식.
> >
> > > **`K-Shortest Path`** : `pgr_ksp()`  
> > > ``select * from pgr_ksp('select 링크ID as id, 출발노드ID as source, 도착노드ID as target, 이동비용 as cost, 역방향이동비용 as reverse_cost from link , 특정출발노드ID , 특정도착노드ID , 최단경로갯수')``  
> > > 。대체경로를 위한 최단경로 여러 개 ( `K`개 )를 반환.
> > >
> > > ```sql
> > > select * ,  st_transform(x.geom,4326)
> > > from network_link as x
> > > join (select * from pgr_ksp(
> > > 'select
> > > 	cast(linkid as bigint) as id,
> > > 	fnode as source,
> > > 	tnode as target,
> > > 	linklength as cost,
> > > 	-1 as reverse_cost
> > > 	from network_link',87311,89920,4
> > > )) as y
> > > on x.linkid = y.edge
> > > where path_id = 4
> > > order by y.seq
> > > ```
> > >
> > > 4개의 최단경로가 도출됨.  
> > > ▶ `path_id` field를 통해 각각의 최단경로 구분이 가능.
> >
> > > **`pgr_withPoints()`** :
> > >
> > > ```sql
> > > select * from pgr_withPoints('select 링크ID as id, 출발노드ID as source, 도착노드ID as target, 이동비용 as cost, 역방향이동비용 as reverse_cost from link' ,
> > >  'SELECT 최근접한LineID as Edge_id , 최근접Line의위치정도 as Fraction, 임의의PointGeom'
> > >  , 특정출발노드ID , 특정도착노드ID ')
> > > ```
> > >
> > > 。`Link` 데이터에 존재하지 않는 `Point geom`를 포함하여 경로탐색을 수행  
> > > ▶ `GPS`좌표를 포함한 경로 찾기가 가능.
> > >
> > > 。`edge_id` : 임의의 Point가 연결될 최근접한 링크id  
> > > 。`fraction` : 임의의 Point의 최근접한 링크 내 위치 ( `fraction=[0,1]` , `0 : 시작점` , `1 : 끝점` )  
> > > → fraction이 `0.3`인 경우 도로의 시작점으로부터 30% 떨어진 지점에 Point가 위치.
> > >
> > > ```sql
> > > select * , st_transform(x.geom,4326)
> > > from network_link as x
> > > join (select * from pgr_withPoints(
> > > 'select
> > > 	cast(linkid as bigint) as id,
> > > 	fnode as source,
> > > 	tnode as target,
> > > 	linklength as cost,
> > > 	-1 as reverse_cost
> > > 	from network_link',
> > > 	'select 442017 AS edge_id, 0 AS fraction, st_transform(st_setsrid(st_makepoint(127.1265102,37.5201233),4326),5179)',
> > > 	122363,89920
> > > )) as y
> > > on x.linkid = y.edge
> > > order by y.seq
> > > ```

> > > **`pgr_trsp()`** : 일방통행이 존재하는 경로 탐색
> >
> > > **`pgr_drivingDistance()`** : 특정지점에서 이동가능한 거리분석
>
> > **SQL의 `select` query문으로 새로운 테이블을 생성하는 방법?**  
> > 。`select` 절에 `into table명`을 추가정의하면된다.  
> > ▶ `select 선택할열명 into 생성할table명 from 기존table`
>
> > **`CASE when 조건 then 해당시 반환값 else 해당 안할경우 반환값 END`**  
> > 。`SELECT` 구문에 선언하여 조건에 해당 시 반환값을 설정  
> > EX )
> >
> > ```sql
> > select
> > 	cast(linkid as bigint) as id,
> > 	cast(fnode as bigint) as source,
> > 	cast(tnode as bigint) as target,
> > 	(CASE when crosswalk = 1 or footbridge = 1 then 999999 else l0 END) as cost 
> > 	from network_link
> > ```