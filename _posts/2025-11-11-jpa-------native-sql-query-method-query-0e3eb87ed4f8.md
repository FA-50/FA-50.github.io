---
title: 'JPA - 커스텀 메서드 작성 ( Native SQL,  Query method ) : @Query'
date: 2025-11-11 10:53:32 +0900
categories:
- Spring JPA
tags: []
permalink: /posts/jpa-------native-sql-query-method-query-0e3eb87ed4f8/
math: true
render_with_liquid: false
velog_id: 4a6cbd40-f4ff-4f4d-b608-73015241810b
last_modified_at: 2026-12-11 16:30:21 +0900
fa50_velog: true
---

> **`JPA`에서 `SQL Query`를 통해 `사용자`가 `사용자 정의`한 `Repository 인터페이스`의 `메서드` 작성하는 방법**
。`JpaRepository`에서 기본 구현된 `method` ( `save()`, `findById()` , ... ) 외 다른 기능이 필요한 경우 `Repository 인터페이스` 내 직접 `SQL`을 작성하여 다른 `기능`을 지닌 `메서드`를 정의
   ▶ 주로 `Query Method`방식을 사용하며 복잡한 `SQL Query`의 경우 `JPQL` 또는 `QueryDSL`를 사용
      <SPAN>
     。`JpaRepository`를 `확장`하는 `Repository 인터페이스` 내 `메서드`로 정의하여 사용
   <SPAN>
  。`사용자`가 정의 및 생성한 `사용자 정의 메서드`의 경우 `Test Class`에서 `검증` 작업이 필요
>```java
public interface MemberRepository extends JpaRepository<MemberEntity, UUID> {
	// Query Method 방식
	Boolean existsByLoginId(String loginId);
	// JPQL 방식
	@Query("""
		SELECT EXISTS ( SELECT m FROM MemberEntity m WHERE m.loginId = ?1 )
	""")
	Boolean existsByLoginIdByJPQL(String loginId);
	// Native SQL 방식
	@Query(value = """
		SELECT EXISTS (SELECT * FROM Member WHERE loginId = ?1);
	""",nativeQuery = true)
	Boolean existsByLoginIdByNativeSQL(String loginId);
}
>```
     
     
 > **`Native SQL`**
    。`개발자`가 `DB Table`을 대상으로하는 `SQL Query`을 직접 작성 후 사용
     <span>
     。`@Query(SQL문, nativeQuery = true)`를 통해 활용
        <span>
    。매개변수를 `매핑` 시 `SQL`내에는 `:변수명` 설정 및 `메서드 매개변수`에는 `@Param("변수명")` 설정
          <span>
     。`SQL`에서 `return`하는 `필드명`과 `Entity`의 `필드명`이 동일해야함.
 >```sql
@Query(value = """
			 	WITH cte_buffer as (
                SELECT ST_transform(
		                ST_Difference(
											ST_Buffer(ST_transform(ST_SetSRID(ST_MakePoint(:longitude,:latitude), 4326),5174), :distance),  
											ST_Buffer(ST_transform(ST_SetSRID(ST_MakePoint(:longitude,:latitude), 4326),5174), :distance)   
                ),4326) AS geom)
				SELECT n.*
						FROM nodenetwork n
						JOIN cte_buffer cte
						on ST_Within(n.geom,cte.geom)
		""", nativeQuery = true)
	Optional<Node> findByDistance(
		@Param("longitude") Double longitude,
		@Param("latitude") Double latitude,
		@Param("distance") Double distance
	);
 >```
            
            

     
     
> **`Query method` : **
    。`JpaRepository`를 `확장`한 `Repository Interface` 내부에 `메서드명`을 `Query`처럼 작성하여 `커스텀 Method`를 설정 
   ▶ 가장 많이 사용되는 방식
      ex ) `selectById(Integer id)`
   <span>
。`Query method`를 호출하는 경우 `메서드명`에 따라 `JPQL`로 변환되어 동작
     <span>
。`Query method`는 즉 사람이 작성한 `SQL`을 `Entity` 기반으로 작성한 것이므로 `Human error`를 방지하기위해 `test`가 필요
▶  `JpaRepository`에서 기본적으로 제공하는 `save()`, `delete()`,  `findById()` 등의 `메서드`에 대해서는 검증할 필요가 없음.
     <span>
      。`findById()` 같은 많이 사용하는 `메서드`는 사전에 구현됨
   <SPAN>
     。`복잡한 Query`의 경우 `메서드명`도 비정상적으로 길어지므로 `JPQL`을 사용
     ex ) ``findAllByNameContaining()``
     <br>
> **`Query method`의 원리**
  。`Query method` 호출 시 `Java Reflection`을 활용하여 `런타인 환경`에서 `실행`된 `메서드명`을 `동적`으로 가져와서 `JPQL문`을 설정 후 동작
 >```java
 Optional<Orders> findByCodeAndEmail(String code, String email);
 >```
>```sql
SELECT o
     FROM Orders o
     WHERE o.Code = ?1 
     and o.Email = ?2
>```
 。다음 `코드`의 경우, `findByCodeAndEmail()` 호출 시 `메서드명`에 포함된 `Code`와 `Email`을 추출 후, `JPQL`의 `SELECT문`의 `WHERE 절`에 `동적`으로 삽입되어 동작
     <br>
      > **`Query method` 명명규칙**
     。`findBy필드명(필드타입 필드명)`에서  `필드명`의 경우 반드시 `@Entity Class`의 `Field명`과 `Data type`이 동일해야한다.
    ex ) `Field명`이 `username`이고, `Data type : String`인 경우, `findByusername(String username)`
     <span>
   。`Containing` 등의 옵션도 존재
    <br>
     >- **`findBy필드명(필드타입 필드명)` : `식별`** 
     。`DB Table` 내 해당 `field`의 데이터에 해당하는 `DB Entity`가 존재 시 `DB Entity`를 return
     <br>
     >- **`existsBy필드명(필드타입 필드명)` : `존재`**
     。`DB Table` 내 해당 `field`의 데이터에 해당하는 `DB Entity`의 존재여부에 따라 `boolean`으로 return
     <br>
     >- **`deleteBy필드명(필드타입 필드명)` : `삭제`** 
     。`DB Table` 내 해당 `field`의 데이터에 해당하는 `DB Entity`가 존재 시 `soft delete`
<BR>
> **`Query Method`의 `페이징 처리`**
。`레포구현체.findAll(Pageable객체)` 전달 시 `Page<Entity>`로 반환






>**`@Query("""JPQL Query""")`** : `org.springframework.data.jpa.repository.Query`
。`Spring Data JPA`를 통해 `SQL Query`를 수행 시 `JpaRepository`를 확장한 `Repository 인터페이스` 내 `메서드`에 선언하는 `어노테이션`
   ▶ 주로 `JPQL`을 통한 `복잡한 Query`를 처리 시 활용
>```java
// JPQL 방식
	@Query("""
		SELECT EXISTS ( SELECT m FROM MemberEntity m WHERE m.loginId = ?1 )
	""")
	Boolean existsByLoginIdByJPQL(String loginId);
  >```
  >- **` @Query("""SQL Query""", nativeQuery = true)`**
  。`Entity`와 상호작용하는 `JPQL`이 아닌 `DB Table`과 상호작용하는 `Native SQL`을 사용하도록 설정 
       
> **`@Modifying`**
    。`@Query`를 통한 `JPQL` 또는 `Native SQL`을 통해 `INSERT/UPDATE/DELETE`를 수행하는 경우 `@Query`에 추가로 `@Modifying`, `@Transactional`을 선언
     ▶ `Native SQL`에서 `Update`한 내용을 바로 `Entity` 반영 할 필요가 있는 경우 `@Modifying(clearAutomatically = true)` 선언하여 적용 시 `Entity`에서도 변경내용을 바로 반영
 >```java
	@Modifying
	@Transactional
	@Query("""
		delete from Route
				where Route.account.id = ?1
				and Route.routeStatus = 'TEMP'
		""")
	void deleteTempByAccountId(UUID accountId);
 >```
>```java
	@Modifying(clearAutomatically = true)
	@Transactional
	@Query(value = """
		insert into routelink(
  	id, geojson, link_length,
  	link_slope, link_cost, link_type,
  	drink_toilet, route_id
		)
		select
			uuid_generate_v4() as id,
			st_asgeojson(x.geom) as geojson,
			link_length,
			link_slope,
			link_cost,
			link_type,
			drink_toilet,
			:route_id as route_id
			from linknetwork as x
		join (
  		select *  
				from pgr_dijkstraVia(
					:dijkstra_sql,
					:node_ids ::bigint[]
			)
			where agg_cost < :max_distance
  	) as y
		on x.id = y.edge
		order by y.seq
		""", nativeQuery = true)
	void createPaths(
		@Param("node_ids") Long[] nodeIds,
		@Param("max_distance") int maxDistance,
		@Param("dijkstra_sql") String dijkstra_sql,
		@Param("route_id") UUID routeId
	);
>```