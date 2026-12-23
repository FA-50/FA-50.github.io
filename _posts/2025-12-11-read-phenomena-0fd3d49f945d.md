---
title: ACID - 격리성의 읽기이상 및 격리수준
date: 2025-12-11 22:43:25 +0900
categories:
- 데이터베이스
tags: []
permalink: /posts/read-phenomena-0fd3d49f945d/
math: true
render_with_liquid: false
velog_id: 3525a3fb-35de-4347-8c72-30c1e6250ce1
last_modified_at: 2026-05-01 07:03:06 +0900
image:
  path: /assets/images/velog/e1fa2c8d9ab0b18008371303acb27efb8bf2153c193cebcadb4859b850f44dcf.png
---

> **`읽기 이상` ( `Read phenomean ` )** 
   。여러 `트랜잭션`들이 동시에 수행될때 `격리성` 위반으로 발생하는 문제
    <SPAN>
  。`데이터베이스`에서 여러 `트랜잭션`이 동시에 데이터를 읽고 쓸 때, `격리 수준` 설정이 충분하지 않아 발생하는 `데이터 정합` 현상
  ▶ `Dirty Reads`, `Non-Repeatable Reads`, `Phantom Reads`, `lost updates` 등이 존재
  <span>
    。적절한 `격리 수준`을 설정하여 해결.
  

  
> **`Dirty Reads`**
  。현재 `트랜잭션`에서 다른 `트랜잭션`의 `SQL Query`에 의해 변경되었지만 아직 `COMMIT` 되지 않은 데이터를 읽는 현상
    ▶ 이때 `ROLLBACK`이 발생하는 경우 `일관성`에 오류 발생하면서 `데이터 오염`이 발생할 수 있다.
    <span>
   。`Read Uncommitted 격리수준`에서 주로 발생하며, 주로 `읽기 작업`만 발생하는 `DB`에서 허용
      ▶ `읽기 전용 복사본` 등
    ![](/assets/images/velog/4d15fee27a8c68a81666e93ff1280d97a3de567c183971edfec2d7fc52b7ad17.png)
。 `트랜잭션 TX1`는 **`격리성`을 위반**하여 `COMMIT` 되지 않은 `트랜잭션 TX2`의 `Query`에 의해 `변경된 데이터`를 읽었으나 `TX2`는 `ROLLBACK`되어 **`일관성`에 문제가 발생**

  
 > **`Non-Repeatable Read`**
  。현재 `트랜잭션`에서 복수의 `Query`를 실행 시 한 `Query`를 실행하여 `데이터 조회` 후 **중간에 다른 `트랜잭션`에 의해 `데이터`가 변경되고 `COMMIT`된 상태에서 현재 `트랜잭션`에서 추가 `Query`를 실행하여 `동일 데이터 조회` 시 `데이터 불일치`가 발생**하는 현상
  ▶ 기존 `데이터값`이 변경된 것이므로 `Phantom Reads`와 다르다.
![](/assets/images/velog/0d7ec0796487676118bc7cee1ccf8e48b6ad4450bc3161b095e822e86b20ed7f.png)
。 `트랜잭션 TX1`는 `Query 1`을 실행 후 `트랜잭션 TX2`의 `Query`에 의해 `변경된 데이터`를 기반으로 `Query 2`를 실행하여 **`격리성`을 위반**
  ▶ 초기 `Query 1`에 의해 읽은 값인 `50 + 80 = 130`이 도출되어야 하나, `트랜잭션 TX2`에 의해 수량이 변경되어 `75 + 80 = 155`가 도출.

  
  
  >**`Phantom Reads`**
 。현재 `트랜잭션`에서 복수의 `Query`를 실행 시 한 `Query`를 실행 후 중간에 다른 `트랜잭션`에 의해 **새로운 `데이터`가 삽입된 상태에서 현재 `트랜잭션`에서 추가 `Query`를 실행 시 `추가 데이터`로 인해 `데이터 불일치`가 발생**하는 현상
 ▶ 새로운 `데이터`가 삽입된 것이므로 `Non-Repeatable Read`와 다르다.
      <SPAN>
   。`범위 조회` 시 주로 발생
  ![](/assets/images/velog/05ff65c788fd2dc8257362f5c007e0fe09e25f2dd41c6f842d7e626a4efcd545.png)
。 `트랜잭션 TX1`는 `Query 1`을 실행 후 `트랜잭션 TX2`의 `Query`에 의해 `추가된 데이터`를 기반으로 `Query 2`를 실행하여 **`격리성`을 위반**
  >> **`Non-Repeatable Read`와 `Phantom Reads`의 차이?**
  。 다른 `트랜잭션`에 의한 기존 `데이터 수정`과 새로운 `데이터 추가`의 차이가 존재
  ▶ `DB Lock` 방식에 따라 이를 구분해서 적용하기위해서 구분.

  > **`Lost Updates`**
  。현재 `트랜잭션`에서 복수의 `Query`를 실행 시 한 `Update Query`를 실행 후 **중간에 다른 `트랜잭션`에 의해 `원본 데이터`를 기준으로 `UPDATE` 후 `COMMIT`을 수행하여 현재 `트랜잭션`에서 수행한 `Update Query`가 무시되는** 현상
  ![](/assets/images/velog/0249928891e41eb9fcf854177b28203e84e447f3c7c6e92e67607453d149ec76.png)
。 `트랜잭션 TX1`는 `UPDATE Query`를 실행 후 중간에 `트랜잭션 TX2`에서 `TX1`에 의해 `변경된 데이터`가 아닌 원본 `데이터` 값을 기준으로 `UPDATE Query`에 의해 덮어씌워져 무시되어 손실됨.
    
    
    
    
    
    
> **`트랜잭션 격리수준` ( Isolation Level )**
   。`트랜잭션` 간 간섭을 허용하는 수준을 규정한 `정책`
        ▶ `격리성 수준`을 단계적으로 구분
        <span>
    。하나의 `트랜잭션`에서 작업 중인 `데이터`가 다른 `트랜잭션`에 영향을 받지 않는 정도
 ▶ 특정 `트랜잭션`에서 작업 중인 `데이터`에 다른 `트랜잭션`에서 어느정도까지 접근가능한지를 나타내는 정도
     <SPAN>
    。각 `DBMS`는 각각 다른 `격리수준`으로 `기본값`이 설정됨
   ▶ `MySQL : REPEATABLE READ`
▶ `PostgreSQL : READ COMMITTED`
  ▶ `Oracle : READ COMMITTED`
    <SPAN>
   。`격리수준`을 낮게 설정 시 `동시성`이 증가하여 성능이 좋고, 높게 설정 시 `동시성`이 감소하지만 `데이터 불일치`도 감소
▶ `트랜잭션 격리수준`이 너무 낮은 경우 `이상현상` 발생
 ▶ `성능`과 `무결성`의 `Trade off`를 고려하여 적절한 `격리수준`을 설정하여 `Read Phenomena`를 해결할 필요가 존재.
    <BR>
> **각 `트랜잭션`에 대해 적용가능한 `격리수준` 종류**
    。``Read Uncomitted``, `Read Comitted`, `Repeatable Read`, `Snapshot`, `Serializable`이 존재.
    ![](/assets/images/velog/a91052f919f87f75fa7e0b2d88f99c8a157d7e0dd0e10e03a217a831cc19b29d.png)
    >- **`Read Uncomitted`**
    。다른 `트랜잭션`에 의한 `데이터 변경`을 `COMMIT` 여부와 상관없이 그대로 참조하는 `격리수준`
  ▶ 다른 `트랜잭션`의 `COMMIT` 되지 않은 `데이터 변경`도 읽으므로 `격리성` 자체가 없음
   ![](/assets/images/velog/c0433cd3508cf70164604ce9fb0ba336f5954bc7c2b78bac6900a5ce78f2dab8.png)
    。모든 `읽기 이상`( = Dirty Read 등 )을 유발 할 수 있지만 성능이 가장 좋은 특징이 존재.
      <SPAN>
  。`읽기 전용 복사본` 등의 주로 `읽기 작업`만 발생하는 `DB`에서 제한적으로 허용 
    <br>
    >- **`Read Committed`**
  。오직 `COMMIT`된 상태의 다른 `트랜잭션`에 의한 `데이터 변경`을 참조하는 `격리수준` 
▶ `PostgreSQL` 등 가장 많이 사용되는 `격리수준` 중 하나
  ![](/assets/images/velog/589f49f97dba75fdab5a08d7ffce352aae6d45c89ffc0c21ce1089b80d4f526e.png)
    。`Dirty Reads`를 방지하지만 `Non-Repeatable Read / Phantom Reads / Lost Update`가 발생 가능
        ▶ 조회 시점 기준으로 최신 `COMMIT 데이터`를 읽지만, `동일 트랜잭션` 내에서도 조회 시점에 따라서 결과가 변화할 수 있음
  <BR>
    >- **`Repeatable Read`**
。`트랜잭션` 시작 시점을 `SNAPSHOT`하여 다른 `트랜잭션`에 의해 `데이터 수정 / 삭제`되지 않은 상태의 `데이터`를 참조하는 `격리수준`
    ▶ 같은 `조회`를 수행해도 동일 결과를 보장하지만, `트랜잭션` 중간의 `데이터 삽입`의 경우는 여전히 반영하므로 `Phantom Reads`를 방지하지 못한다.
    <SPAN>
  。 `Inno DB`(= `MySQL`)에서 기본값으로 설정 
   ▶ `MVVC`를 사용
    <SPAN>
   。**`동일 트랜잭션` 내 `Query`들이 `동일 데이터`를 읽는 경우 항상 동일한 값을 반환하도록 보장**하여 `Non-Repeatable Read`를 해결
    ▶ 단 `팬텀리드` 문제로 인한 새로운 `데이터 추가` 문제는 여전히 존재
   ![](/assets/images/velog/6bc4df94ca78f86899e28038f1793100e9b6aa59494c6c2466030ebd39cefe7e.png)
>```sql
    # 다음 코드를 실행하여 해당 격리수준으로 트랜잭션을 실행
 BEGIN TRANSACTION ISOLATION LEVEL REPEATABLE READ;
 >```
。 `Phantom Reads`를 제외한 모든 `Read Phenomena`를 제거
   ▶ 기존 `레코드`에 `Lock`을 설정하여 다른 `트랜잭션`에 의한 `데이터 수정 / 삭제`만 방지하지만 `데이터 삽입`에 대해서는 막지 못하므로,
    <span>
 。해당 `트랜잭션`이 끝나는 동안 다른 `트랜잭션`에서의 `데이터 수정 / 삭제`를 차단하므로 비용이 큰 단점이 존재.
      <SPAN>
      。`PostgreSQL`의 `Repeatable Read`은 `스냅샷`과 동일.
        ▶ `PostgreSQL`에서는 `Phantom Reads`이 발생하지 않음.
      <br>
   >- **`스냅샷` ( `Snapshot` )**
      。`트랜잭션`은 해당 `트랜잭션` 시작 시점까지 `COMMIT`된 `데이터`만 참조가능한 `격리수준`
      ▶ 사진 촬영처럼 `트랜잭션`의 `실행시점`의 `COMMIT`된 변경사항을 포함한 데이터를 기준으로 `트랜잭션`을 수행
      <span>
      。`Phantom Reads`를 포함한 모든 `Read Phenomena` ( `Dirty Reads` , .... 등 )의 제거를 수행.
      <span>
    。`트랜잭션`의 `실행 시점`을 기준으로 `commit`된 `변경사항`을 포함한 `데이터`만을 참조하여 `트랜잭션`을 수행하므로 `트랜잭션`의 `병행 실행`에도 이상 없이 성능상으로도 좋은 특징을 가진다.
        <br>
  >- **`직렬화` ( `Serializable` )**
    。각 `트랜잭션`은 `직렬화`된 방식으로 차례로 실행하여 `동시성`이 제거된 상태의 `격리수준`
    ▶ `금융 환경` 등 `성능`보다 `데이터`의 정확성이 중요한 경우에 사용
>```sql
    # 다음 코드를 실행하여 해당 격리수준으로 트랜잭션을 실행
 BEGIN TRANSACTION ISOLATION LEVEL SERIALIZABLE;
 >```
 。**가장 높은 `격리수준`으로서 `Read Phenomena`의 발생을 완벽하게 방지**할 수 있으나 `읽기 작업`을 포함한 `트랜잭션`의 `병행실행` 자체를 차단하므로 성능이 제일 안좋음.
  ▶ 따라서 보통의 `DBMS`에서는 `직렬화`를 성능이슈로 인해 `낙관적 락`으로 구현
  <BR>
 >- **`격리수준` 설정**
   >```sql
  SELECT @@transaction_isolation;
  # REAT COMMITTED 설정
  SET SESSION TRANSACTION ISOLATION LEVEL READ COMMITTED;
  # REPEATABLE READ 설정
  SET TRANSACTION ISOLATION LEVEL REPEATABLE READ
  # SERIALIZABLE 설정
  SET GLOBAL TRANSACTION ISOLATION LEVEL SERIALIZABLE
 >```
 。**`SESSION`** : 현재 `DB Connection`에 대해서만 `격리수준` 설정
 。**`TRANSACTION`** : 다음에 연결될 `DB Connection`에 대해서만 `격리수준` 설정
 。**`GLOBAL`** : `DB` 전체에 `광역`으로 `격리수준` 설정