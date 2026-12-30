---
title: Driving Table, Driven Table, Nested Loop Join
date: 2026-02-20 12:59:44 +0900
categories:
- 데이터베이스
tags: []
permalink: /posts/driving-table-driven-table-nested-loop-join-9cd7ac8aacf8/
math: true
render_with_liquid: false
velog_id: 86a64d1d-476d-4c76-b4db-ac404c7d00b6
last_modified_at: 2026-12-13 16:43:15 +0900
fa50_velog: true
fa50_links: {"Data-Grip에서-쿼리플랜-시각화-및-활용": "/posts/data-grip-47922fa346db/"}
---

> **`DBMS`에서 `JOIN`을 수행 시 `드라이빙 테이블`과 `드리븐 테이블`로 구분되어 `JOIN 연산`이 수행**
。`드라이빙테이블 : 드리븐 테이블` = `1:N`
<BR>
>- **`드라이빙 테이블` ( Driving Table = Outer Table )**
。`SQL Query`에서 `JOIN` 시 가장 먼저 `ACCESS`되어 `Access Path`를 주도하는 `DB 테이블`
  <SPAN>
 。`드라이빙 테이블`은 `통계정보`와 `인덱스`를 기반으로 `레코드 수`가 적은 `테이블`을 우선으로 `옵티마이저`에 의해 결정
  ▶ `FROM절`의 `테이블`이 무조건 `드라이빙 테이블`은 아니다.
<br>
>- **`드리븐 테이블` ( Driven Table = Inner Table )**
。`드라이빙 테이블`의 결과를 기반으로 나중에 `ACCESS`되는 `테이블`
    <SPAN>
  。`Nested Roof Join` 시 `드리븐 테이블`에서는 `조인 조건 컬럼`에 대해 `인덱스`를 지정하여 `비용`을 감소시키는게 중요
   ▶ 되도록 `내부 루프` 시 [쿼리플랜 - type:REF](https://velog.io/@wjdtn747/Data-Grip%EC%97%90%EC%84%9C-%EC%BF%BC%EB%A6%AC%ED%94%8C%EB%9E%9C-%EC%8B%9C%EA%B0%81%ED%99%94-%EB%B0%8F-%ED%99%9C%EC%9A%A9)로 지정되도록 `인덱스`를 설정

    


      
> **`드라이빙 테이블` 결정 조건**
。`JOIN` 시 어떤 `테이블`이 먼저 `액세스` 되어 `드라이빙 테이블`로 선정되었는지에 따라서 속도차이가 크게 발생할 수 있음
      <span>
。 `옵티마이저`는 `레코드 수`와 `인덱스`에 따른 `통계 정보`를 기반으로 가장 `비용`이 낮은 `테이블 조인 순서`를 결정하여 `쿼리 플랜`을 결정
    <br>
  >- **`레코드 수`**
      。`옵티마이저`는 일반적으로 더 `작은 테이블`을 `드라이빙 테이블`로 선정
   >> **`JOIN` 시 어떤 `테이블`이 먼저 `액세스` 되어 `드라이빙 테이블`로 선정되었는지에 따라서 속도차이가 크게 발생**
  ex ) `테이블 A : 5000만 레코드`, `테이블 B : 1000 레코드`에서 `A`와 `B`를 조인 시
  <SPAN>
 。 `테이블 A`가 `드라이빙 테이블`인 경우 
  ▶ `Nested Loop join`시 `5000만 번`을 반복하면서 `B테이블`을 탐색
  <SPAN>
 。 `테이블 B`가 `드라이빙 테이블`인 경우 
  ▶ `Nested Loop join` 시 `1000 번`을 반복하면서 `A테이블`을 탐색 
    <SPAN>
。**즉, 작업 대상이 되는 `레코드수`가 적은 `테이블`부터 `액세스` 되어 `드라이빙 테이블`로 선정되어야 `외부 루프 수` 감소. **
>-  <br>
      <br>
  >- **`인덱스`**
。`옵티마이저`는 `SQL Query`의 `WHERE` 또는 `ON 조건절`에서 사용한 `인덱스 컬럼`도 고려하여 `드라이빙 테이블`을 결정
  ex ) `인덱스 컬럼`으로 `조인` 시 `드라이빙 테이블`에서 한 `레코드`를 가져와서 **`내부 루프`에서 `드리븐 테이블`에서 `인덱스`를 기반으로 빠르게 조회가능**
      
      
      
  
> **예시**
。`o 테이블` : `주문 테이블`로서 보통 `레코드`가 많음.
   ▶ `o.member_id`는 `FK`로서 `FK 인덱스`일 가능성이 높음
    <span>
。`m 테이블` : `회원 테이블`로서 `주문 테이블`에 비해 `레코드`가 상대적으로 적음
>```sql
SELECT
    m.email as memberEmail,
    COUNT(*) as totalOrders,
    SUM(o.total_amount) as totalAmount,
    AVG(o.total_amount) as averageAmount
FROM
    ch3_orders o
JOIN
    ch2_members m
        ON o.member_id = m.id
GROUP BY
    m.email
HAVING
    SUM(o.total_amount) >= 100000
limit
    100
>```
。`옵티마이저`에 의해 `m : Driving Table` `o : Driven Table`로 설정될 가능성이 매우 높음.
▶ `외부 루프 수` 감소 및  `내부 루프`에서 `o.member_id`의 `FK 인덱스`를 통해 `조인 조건`에 맞는 `레코드` 검색이 효율적으로 수행



> **`Nested Loop Join`**
。`드라이빙 테이블`에서 `외부 루프`로서 한 행씩 순차적으로 읽으면서, 각 행에 대해 `드리븐 테이블`에서 `내부 루프`로서 `조인 조건`에 맞는 `레코드`를 검색하여 `조인`하는 `메카니즘`
      ▶ `MySQL`에서 `테이블` 간 `조인` 시 가장 기본적인 `메카니즘`
      <SPAN>
  。`드라이빙 테이블 각 행`에 대해 **`내부 루프`에서 `조인 조건`에 맞는 `드리븐 테이블`의 `레코드`를 검색 시 `조인 조건 컬럼`에 `인덱스`를 생성할 경우 [쿼리플랜 type = REF](https://velog.io/@wjdtn747/Data-Grip%EC%97%90%EC%84%9C-%EC%BF%BC%EB%A6%AC%ED%94%8C%EB%9E%9C-%EC%8B%9C%EA%B0%81%ED%99%94-%EB%B0%8F-%ED%99%9C%EC%9A%A9)를 통해 `드리븐 테이블`에 접근하여 매우 낮은 `Cost`로 원하는 `레코드`를 도출**
        <BR>
>- **`조인 과정`**
。`드라이빙 테이블`의 `외부루프`에서 각 `행`에 대해 `드리븐 테이블`의 `내부루프`를 수행하여 `조건 : ON 드리븐테이블.id = 드라이빙테이블.id`를 만족하는 `행`을 반환
>```
FOR EACH row in 드라이빙 테이블 : 외부루프
    FOR EACH matching row in 드리븐 테이블 : 내부루프
        IF join-condition matches THEN 
            RETURN combined row
>```
>- **`Nested Loop Join`에서는 `외부루프 수`가 성능을 좌우**
      。 **`Nested Loop Join`에서는 `드라이빙 테이블`의 절대적인 `레코드 수`가 적어 `외부루프 수`가 적어야 `전체 탐색`이 감소하여 성능이 좋아짐**.
     
      
      
      
      
      
      
      
      
      
      
      
      
      
      