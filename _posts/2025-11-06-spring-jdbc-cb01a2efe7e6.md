---
title: Spring JDBC - 페이징 처리
date: 2025-11-06 17:51:41 +0900
categories:
- Spring 실습
tags: []
permalink: /posts/spring-jdbc-cb01a2efe7e6/
math: true
render_with_liquid: false
velog_id: 7546f702-0f66-451d-97d1-556164080a45
last_modified_at: 2026-11-09 05:19:16 +0900
image:
  path: /assets/images/velog/d23b03d820fb744c6445b2b7647329e25e9a16e4a3cb2385f18f302e87943237.png
---

> **`페이징 처리` ( Pagination )** :  
> 。`몇 만개`의 `데이터`가 존재할 때 이 데이터를 한 화면에 한 번에 보여줄 수 없기 때문에 `일정 기준`으로 분할하여 데이터를 표시

> **`페이징 처리`를 구현하는 경우 반환해야하는 요소**  
> 。`단위 페이지`에 출력할 최대 `데이터 수` , 조회할 `페이지 번호`는 보통 `클라이언트`에 의해 제공
>
> > ** `단위 페이지`에 출력할 최대 `데이터 수` 및 해당 범위의 `데이터`**  
> > 。**`SQL : limit`** 사용
>
> > **`페이지` 단위로 현재 조회를 수행할 `페이지 번호`**  
> > 。 **`SQL : offset`** 사용  
> > ▶ `offset 숫자` : 시작점에서 `숫자`만큼 떨어진 `데이터행`부터 출력
>
> > **출력할 `총 데이터 수`**  
> > 。**`SQL : count(*)`** 사용
>
> > **`총 데이터 수`에 대응하는 `총 페이지 수`**  
> > 。`Math.ceil(총 데이터 수 / 페이지 단위 출력 데이터 수)`  
> > ▶ `올림 처리`

> **`SQL`을 `페이징 처리`에서 활용하는 방법**
>
> `limit 데이터수 offset 페이지 * 데이터수 `
>
> ex ) 한 `페이지`에 `10개 데이터` 표현 시  
> `1번 페이지` : `limit 10 offset 0 * 10`  
> `2번 페이지` : `limit 10 offset 1 * 10` ...  
> `n번 페이지` : `limit 10 offset (n-1) * 10`

> **`페이징 처리` 구현**  
> 。`클라이언트`로부터 현재 `페이지번호` 및 `페이지 단위`로 출력할 총 `데이터 수`를 전달받아 동적으로 `해당 범위의 데이터`, `총데이터` ,`총페이지수`를 반환
>
> > **`DTO`**  
> > 。도출해야하는 `요소`를 다음처럼 `DTO`에 포함
> >
> > ```java
> > public record CustomPage(
> > 	List<MemberGetResponse> members, // 전달할 데이터
> > 	int size, // 페이지 당 표현된 데이터 수
> > 	int page, // 현재 표현하는 페이지 번호
> > 	int pages, // 총 페이지수
> > 	long totalelementcount // 총 데이터 수
> > ) {
> > }
> > ```

> > **`Repository Class`**  
> > 。`클라이언트`로 부터 전달받은 현재 `페이지번호` 및 `페이지 단위`로 출력할 총 `데이터 수`에 해당하는 데이터를 `limit`, `offset`을 활용하여 `DB`에서 가져온다.
> >
> > 。`해당 범위 데이터`, `총 데이터수`를 `Pair`에 포함하여 반환
> >
> > ```java
> > // 클라이언트(외부)에서 현재 페이지번호 및 페이지에 표현할 데이터수를 받아오면
> > 	// 동적으로 해당 범위의 데이터를 가져와서 반환
> > 	public Pair<List<MemberGetResponse>,Long> getMembersByPage(int page, int size, String keyword){
> > 		// limit , offset 설정 후 해당 페이지 범위의 데이터 가져오기
> > 		String getmemberssql = """
> > 				select name, email, mobile, gender, birthday 
> > 				 from member
> > 				 WHERE name like '%%%s%%'
> > 				 limit %d offset %d;
> > 			""".formatted(keyword,size,page);
> > 		var members = jdbcTemplate.query(getmemberssql, new MemberRowMapper());
> > 		// 총 데이터 수 가져오기
> > 		String totalcountsql = "select count(*) from member";
> > 		var totalcount = jdbcTemplate.queryForObject(totalcountsql,Long.class);
> > 		return Pair.of(members,totalcount);
> > 	}
> > ```

> > **`Service Class`**  
> > 。`Repository Class`에서 반환된 해당 `페이지 범위` 데이터, `총 데이터수`를 `DTO`에 포함하여 `Controller`에 반환  
> > ▶ `총데이터수 / 페이지 데이터수` 를 통해 `총 페이지 수`를 도출
> >
> > 。`DB`에서 `페이징`은 `offset 페이지 * 데이터수` 에서 `0번`부터 `페이징`이 시작되므로 `페이지번호 - 1`를 전달
> >
> > ```java
> > public CustomPage search(int page, int size, String keyword){
> > 		// DB는 offset 페이지 * 데이터수 에서 0번부터 인덱싱이 시작되므로 페이지번호 - 1 처리
> > 		var pair = memberJdbcRepository.getMembersByPage(page - 1,size, keyword);
> > 		// 커스텀 페이지 DTO 반환
> > 		return new CustomPage(
> > 			pair.getKey(), // 단위 페이지범위에 해당하는 데이터
> > 			size, // 단위 페이지에 출력할 데이터 수
> > 			page, // 조회할 페이지 번호
> > 			(int)(Math.ceil((double)pair.getValue()/page)), // 총 페이지 수
> > 			pair.getValue() // 총 데이터 수
> > 		);
> > 	}
> > ```

> > **`Controller Class`**  
> > 。`클라이언트`로부터 `Query String`을 통해  현재 `페이지번호` 및 `페이지 단위`로 출력할 총 `데이터 수`를 전달받아서 `서비스로직`으로 전달  
> > ▶ `페이지`는 `1`부터 시작해야함.
> >
> > 。이후 `클라이언트`에게 해당 `페이지 범위`의 `데이터`를 포함한 `DTO`를 반환
> >
> > ```java
> > @GetMapping
> > 	// 실무에서 defaultValue=""는 테스트용 초기값 정의용도로 사용
> > 	// 1번 페이지부터 시작하므로 1로 설정
> > 	@ResponseStatus(HttpStatus.OK)
> > 	public CustomPage search(
> > 		@RequestParam(defaultValue = "10") int size,
> > 		@RequestParam(defaultValue = "1") int page,
> > 		@RequestParam(required = false) String keyword
> > 	){
> > 		return memberservice.search(page,size,keyword);
> > 	}
> > ```
> >
> > ![](/assets/images/velog/d23b03d820fb744c6445b2b7647329e25e9a16e4a3cb2385f18f302e87943237.png)
> >
> > 。 `CustomPage DTO`가 `JSON`으로 `직렬화`되어 반환하여 다음처럼 반환  
> > ▶ 위에서 `페이징처리`에 고려한 요소들이 반환되었음을 확인가능.