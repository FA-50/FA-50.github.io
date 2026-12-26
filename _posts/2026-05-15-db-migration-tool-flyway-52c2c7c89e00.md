---
title: DB Migration Tool - Flyway
date: 2026-05-15 09:23:47 +0900
categories:
- 데이터베이스
tags: []
permalink: /posts/db-migration-tool-flyway-52c2c7c89e00/
math: true
render_with_liquid: false
velog_id: 13a1ec76-8831-4d27-af24-28826b561289
last_modified_at: 2026-11-25 13:34:55 +0900
image:
  path: /assets/images/velog/1c4e2594e7f49303d6ed3385418c6cdc3b98013d5556c2d381b7715e6e6aada9.png
---

> **`DB 마이그레이션 Tool`** :  
> 。`DB Schema`의 `변경 이력`을 추적하면서 `코드`로 관리하고, `버전` 별로 구분하여 자동 적용하는 `도구`  
> ▶ 수작업으로 `SQL 작업`을 수행하는게 아닌, `버전 관리` 가능한 `코드`로 관리
>
> 。`Git`과 비슷한 `형상관리` 역할을 수행하며, `UNDO`를 수행할 수 있음.
>
> 。`JAVA` 기반의 `마이그레이션 Tool` : `flyway`, `Liquibase`
>
> 。**`Liquibase`** : `YAML 기반 설정` 및 `NOSQL - RDBMS` 간 `호환성`이 좋음.
>
> 。**`Flyway`** : `SQL 기반`이라 사용은 간편하지만, `호환성`은 나쁨.

> **`Flyway`**  
> 。`DB Schema` 변경을 `SQL 파일 버전 기반`으로 관리하는 `DB Migration Tool`  
> ▶ `테이블 생성 / 컬럼 추가 / 인덱스 변경 / 데이터` 등의 작업을 `SQL 파일 버전`으로 관리하고 자동으로 실행하는 도구
>
> 。`관리 대상 DB`에 `Migration 파일`에 정의된 `DB Schema`로 자동으로 생성  
> ▶ 수동으로 `DB 구조 변경`을 수행할 필요가 없음.
>
> 。`DB 변경 이력`을 **`Migration 파일`( `.sql` )로 버전별로 관리하여 `DB Schema`의 `형상 관리` 및 `변경 이력`을 추적이 가능**
>
> 。`DB 버전 별`로 `Roll back`을 수행하는 경우 `flyway cli`를 통해 `UNDO`를 수행
>
> 。`JPA Buddy`를 활용하여 `Entity Class`를 기반으로 `Migration 파일`을 생성 가능

> **`데이터베이스` 생성**  
> 。`Flyway`가 `형상관리`를 수행할 `Flyway 관리 대상`의 `DB`를 생성
>
> ```sql
> DROP DATABASE 데이터베이스명;
> CREATE DATABASE 데이터베이스명 ;
> ```

> **`Flyway 의존성` 설정**  
> 。`Spring`에서 기본적으로 `Flyway`에 대한 `Starter`를 제공
>
> ![](/assets/images/velog/1c4e2594e7f49303d6ed3385418c6cdc3b98013d5556c2d381b7715e6e6aada9.png)
>
> 。`starter 설정` 후 `프로젝트 생성` 시 `src/main/resources/db/migration 디렉토리`가 자동 생성  
> ▶ `Flyway`는 해당 `디렉토리`에서 `Migration 파일`을 저장 및 관리

> **`application.yml`을 통해 `Auto-Configuration` 설정**  
> 。`AutoConfiguration`을 통해 해당 `설정`의 `객체`가 `Spring Bean`으로 등록
>
> ```yml
> spring:
>   datasource:
>     url: jdbc:mysql://localhost:3306/데이터베이스명
>     username: 유저명
>     driver-class-name: com.mysql.cj.jdbc.Driver
>     password: 비밀번호명
>   jpa:
>     hibernate:
>       ddl-auto: none
>   flyway:
>     enabled: true 
>     locations: classpath:db/migration
>     baseline-on-migrate: false
>     validate-on-migrate: true
> ```
>
> > **`JPA` 사용 시 `hibernate`의 `ddl-auto: none` 또는 `validate` 설정**  
> > 。일반적으로 `운영 환경`에서만 설정하지만, `Flyway`에 의해 `DB Schema 생성`을 주도하기위해 `hibernate`에 의한 `DB Table` 생성 차단
>
> > **`flyway: enabled`** `기본 : true`  
> > 。`flyway`가 적용되도록 설정  
> > ▶ 설정 후 `어플리케이션 구동` 시 `관리대상 DB`에서 `flyway_schema_history 테이블`이 생성
>
> > **`flyway: locations`** `기본 : classpath:db/migration`  
> > 。`flyway`가 참조할 `Migration 파일`의 `디렉토리 경로`를 설정  
> > ▶ 기본적으로 `src/main/resources` 내 `db/migration`으로 설정
>
> > **`flyway: baseline-on-migrate`** `기본 : false`  
> > 。이미 `테이블`을 포함하는 `DB`를 `Flyway 관리 대상`으로 `편입` 시 사용하는 `옵션`  
> > ▶ 현재 `DB 상태`를 `Baseline Version`( 기준선 버전 )으로 등록하고 그 이전 `migration`을 이미 적용된 것으로 간주하여 적용하지 않도록 설정
> >
> > 。보통 `Entity 클래스` 설계 이후 `hibernate`의 `ddl-auto: none`을 통해 테이블 생성 차단 후 `baseline-on-migrate: false`를 반영하여 `실제 DB Table`을 생성하지만, 이미 `실제 DB Table`이 존재하는 경우 `baseline-on-migrate: true`를 설정
> >
> > 。`true`로 설정하면 `Flyway`가 `flyway_schema_history 테이블`이 없는 기존 `DB`에 대해 자동으로 `baseline 작업` 수행  
> > ▶ 이미 존재하는 `테이블`들을 `기준`으로 설정
> >
> > 。 `flyway`는 기본적으로 `어플리케이션` 구동 시 `DB`를 비어있는 구조로 간주하여 만약 **`false 상태`인 상태에서 `Migration 파일`을 실행 시** 중복되는 기존 `테이블`이 존재하는 경우 `충돌 발생`  
> > ▶ `기존 테이블`이 이미 존재하는 `DB`에 `초기 Migration 파일(V1__init.sql)`을 실행하면 `table already exists 오류`가 발생하므로 `true 상태`로 설정하여 해당 `Migration 파일`을 적용하지 않도록 설정
> >
> > 。이미 `Migration 파일`이 존재하는 `DB`를 `Flyway 관리 대상`으로 등록 시 **`flyway:baseline-version: `**을 추가로 선언  
> > ▶ 해당 `버전`의 `Migration 파일`부터 실행하도록 설정하여 이전 `Migration 파일`의 실행을 차단하여 충돌 방지
>
> > **`flyway:baseline-version:`**  
> > 。`DB`를 `Flyway 관리대상`으로 등록 시 `Migration 파일`의 `실행`을 시작할 `버전`을 명시적으로 지정  
> > ▶ `flyway_schema_history 테이블`에 상관없이 동작  
> > ▶ `baseline-version: 4`인 경우 `V5__마이그레이션파일.sql`부터 실행
>
> > **`baseline-on-migrate` 원리**
> >
> > 。기존 `DB`에 `users`, `orders`, `products`의 `테이블`이 존재하는 경우
> >
> > > **`DB`를 처음 `Flyway 관리 대상`으로 등록하는 경우**  
> > > 。간단하게 `baseline-on-migrate: true`로 설정하여 해당 `DB Table Scheme`를 `Baseline`으로서 설정  
> > > ▶ `false`로 설정하는 경우, 이미 `DB Table`이 존재하는 상태에서 어플리케이션 구동 시 해당 `DB table`의 내용을 정의한 `초기 Migration 파일` 실행함으로써 `충돌` 발생
> > >
> > > ```yml
> > >   flyway:
> > >     enabled: true
> > >     baseline-on-migrate: true
> > >     validate-on-migrate: true
> > > ```

> > > **이미 `Migration 파일`이 존재하는 `DB`를 `Flyway 관리 대상`으로 등록하는 경우**
> > >
> > > ```yml
> > > V1__create_users.sql
> > > V2__create_orders.sql
> > > V3__create_products.sql
> > > ```
> > >
> > > ▶ `V3 버전`까지의 `Migration 파일`이 존재하는 경우
> > >
> > > ```yml
> > >   flyway:
> > >     enabled: true
> > >     baseline-on-migrate: true
> > >   	baseline-version: 3
> > >     validate-on-migrate: true
> > > ```
> > >
> > > 。`baseline-version: 3`으로 현재 `DB 버전`을 명시적으로 지정  
> > > ▶ 어플리케이션 구동 시 해당 `V3` 이전 `마이그레이션 파일`은 실행되지않고, `V4` 이후 `마이그레이션 파일`만 실행됨
>
> > **`flyway: validate-on-migrate`** `기본 : true`  
> > 。`Flyway`가 `Migration`을 실행 전 기존에 적용된 `Migration 파일`( `.sql` )이 변경되었는지 `검증 여부`를 설정하는 `옵션`  
> > ▶ **`flyway_schema_history 테이블` 내 `checksum 값`과  현재 `Migration 파일`을 비교하여 `검증`**
> >
> > 。`동일 버전`의 `Migration 파일`이 변경된 경우, 자동으로 `검증 실패`를 발생시켜 이미 `운영 환경`에서 반영 중인 `Migration 설정`이 수정되는 문제를 차단.  
> > ▶ `검증 실패` 시 `FlywayValidateException 발생` 후 `Migration` 중단
> >
> > 。`운영 환경`에서는 일반적으로 `true`로 설정하여 `Migration 파일`의 `변경 여부`를 `감지`하면서 `무결성`을 보장하도록 설정

> **`flyway_schema_history`**  
> 。`DB 마이그레이션 실행 이력`을 관리하기 위해 사용하는 `메타데이터 테이블`  
> ▶ `Flyway`가 현재까지 어떤 `Migration 파일`을 실행했는지 `기록`하면서 `관리`
>
> 。현재 `DB`가 어떤 `버전`의 `Migration 파일`까지 반영되었고, 어떤 `Migration 파일`을 적용하지 않았는지 판단 시 활용  
> ▶ `어플리케이션 실행` 시 `flyway_schema_history`를 통해 반영하지 않은 `Migration 파일`을 식별하여 적용
>
> 。`checksum`을 통해 `Migration 파일`의 무결성을 검증  
> ▶ 이미 `DB`에 실행된 `Version`의 `마이그레이션 파일`을 수정하면 `checksum 오류`가 발생하므로 수정하면 안된다.
>
> 。특정 `Migration 파일`에 해당하는 `데이터 행`을 삭제 후 재실행 시 해당 `Migration 파일`을 실행하게됨.  
> ▶ ``flyway_schema_history 테이블`` 자체를 삭제 시 처음부터 실행
>
> ![](/assets/images/velog/963dcfec41113a204e527bf5bcf9145eb6152b24b2d2b127e66da5546c7696dd.png)
>
> ▶ `flyway: enabled: true`를 통해 `DB`를 `Flyway 관리 대상`으로 초기 등록 시 생성
>
> > **`DB 내부 구조`**
> >
> > `installed_rank` : `Migration 파일` 실행 순서  
> > `version` : `Migration 버전`  
> > ▶ 지금까지 실행한 `Migration 파일`의 `버전`을 기록
> >
> > `description` :	`Migration 설명`  
> > `type` : `SQL/JDBC` 여부  
> > `script` : 실행된 `Migration 파일명`  
> > `checksum` : `파일 checksum`  
> > ▶ `검사합: checksum`을 기반으로 `Migration 파일`의 수정여부를 검증
> >
> > `installed_by` : `실행 사용자`  
> > `installed_on` : `실행 시간`  
> > `execution_time` : `실행 시간` ( `ms` )  
> > `success` : `성공 여부`

> **`Migration 파일`**  
> 。`DB Schema 변경 이력`을 `버전단위`로 관리하기 위한 `SQL 파일`  
> ▶ `DB 구조 변경`을 기록
>
> 。 `spring: flyway: locations`로 등록된 `디렉토리` 내 `migration 파일`을 생성 및 관리  
> ▶ 기본 : `src/main/resources/db/migration`
>
> 。`flyway_schema_history 테이블`에 등록된 `Mgration 파일 실행 기록`을 기준으로 `Flyway`는 다음에 실행할 `Migration 파일`을 식별 후 실행  
> ▶ `flyway_schema_history 테이블` 삭제 후 실행 시 `이전 실행 기록`이 없으므로, 처음부터 `db/migration` 내 `V1 -> ....` 순서로 `Migration 파일`을 자동 실행

       ex) `V1__create_boards.sql` 

```sql
create table `boards`(
    id bigint not null primary key auto_increment,
    name varchar(255)
)
```

> **`Migration 파일명 컨벤션`**  
> 。해당 `파일명 컨벤션`을 준수하지 않으면, `Flyway`에 의해 식별되지 않는다.
>
> **`{Prefix}{Version}__{Description}.sql`**

    ex ) `V1__create_user_table.sql`

> **`Prefix`** :
>
> > **`V` ( Versioned Migration )**  
> > 。`범용`적으로 사용되며 `마이그레이션 파일 버전`을 의미하는 `접두사`  
> > ▶ `DB Schema`를 `버전 순서`대로 변경 시 사용
> >
> > 。`V`로 지정된 `마이그레이션 파일`은 한번 실행되면 재실행되지않고, `버전 번호` 기준으로 실행  
> > ▶ 이미 `DB`에 실행된 `Version`의 `마이그레이션 파일`을 수정하면 `checksum 오류`가 발생하므로 수정하면 안된다.
>
> > **`R` ( Repeatable Migration )**  
> > 。해당 파일에 `변경사항`이 존재하는 경우에 어플리케이션 구동 시 `마이그레이션`을 실행하기위한 `파일`임을 표시하는 `접두사`  
> > ex ) `R__create_view.sql`
> >
> > 。`VIEW` 생성 시 주로 활용하여 수정내용을 기반으로 `마이그레이션` 실행
> >
> > 。`버전 번호`를 기재하지 않고, `파일 내용` 변경 시 재실행  
> > ▶ `flyway_schema_history`의 `checksum 비교`를 통해 `재실행` 여부 판단
>
> > **`U` ( Undo Migration )**  
> > 。특정 `Versioned Migration`을 수동으로 `UNDO`하기 위한 `파일`임을 표시하는 `접두사`  
> > ▶ `V Migration`의 `Rollback 용도`로서 활용
> >
> > ```
> > V2__add_email_column.sql // email 컬럼 추가
> > U2__remove_email_column.sql // email 컬럼 삭제
> > ```
> >
> > 。일반적으로 활용되지는 않는다.
> >
> > **`Version`** :  
> > 。해당 `Migration 파일`의 `버전`을 지시하며, `접두사 뒤` ( `V`, `U` )에 `숫자`, `_`, `.`를 사용하여 `버전`을 표기
> >
> > 。`Flyway`는 `어플리케이션 구동` 시 해당 `버전 순서`대로 자동으로 실행  
> > ex ) `V1.1 -> V1.2 -> ...`, `V1_1_1 -> V1_1_2 -> ....`
> >
> > 。`application.yml`에 `flyway:baseline-version: 버전` 설정 시 해당 `버전`의 `마이그레이션 파일`은 전부 적용됨을 간주하여 `다음 버전`의 `Migration 파일`부터 차례대로 실행.

> **`Description`** :  
> 。해당 `Migration 파일`을 `설명`하는 부분  
> ▶ `Commit Message`같은 느낌.

> **`JPA Buddy`를 활용하여 `Entity`를 기반으로 `Flyway Migration 파일` 생성**
>
> > **`Flyway 의존성` 정의 및 `DB` 생성**
> >
> > ![](/assets/images/velog/8064155882c1d520b2728d9088dd56491ea1a8535ac2e791681d8460bc5dfa9c.png)
> >
> > `create database demo-flyway;`  
> > ▶ `Flyway`에 의해 관리될 `DB` 생성
>
> > **`application.yml`에서 `Flyway` 관련 설정 수행**
> >
> > ```yaml
> > spring:
> >   datasource:
> >     url: jdbc:mysql://localhost:3304/demo-flyway
> >     username: root
> >     driver-class-name: com.mysql.cj.jdbc.Driver
> >     password: wjd747
> >   jpa:
> >     hibernate:
> >       ddl-auto: none
> >   flyway:
> >     enabled: true
> >     locations: classpath:db/migration
> >     baseline-on-migrate: false
> >     validate-on-migrate: true
> > ```
> >
> > 。초기 설정이므로, `baseline-on-migrate: false`를 설정  
> > ▶ `DB`를 `flyway 관리대상`으로 `편입` 시에만 `true`로 설정
> >
> > 。`ddl-auto: none`을 설정하여 `hibernate`의 `DDL`에 의해 `DB Schema`가 생성되지 않도록 설정  
> > ▶ `flyway`의 `Migration 파일` 의해 `DB Schema`가 생성되므로.
>
> > **초기 `Application 구동`**
> >
> > ![](/assets/images/velog/62dab927d5a5621b3f3fb9075aecf571333c40efc26353f339766b7ef93ff0cd.png)
> >
> > ![](/assets/images/velog/0a336d78e2b2127f15c60b36723fc6d869ae2c909bc2bed8dedcf7f4c8457eeb.png)
> >
> > ▶ `Migration 파일`을 정의하지 않았으므로, 식별되지 않았으며 `DB`에 자동으로 `flyway_schema_history 테이블`이 생성되며 `Flyway 관리대상`으로 등록
>
> > **`DB Entity` 생성 및 해당 `Entity 설정`을 기반으로 `JPA Buddy`를 활용하여  `Migration 파일` 생성**
> >
> > ```java
> > @Entity
> > public class Post {
> > 	@Id
> > 	@GeneratedValue(strategy = GenerationType.IDENTITY)
> > 	private int id;
> > 	//
> > 	private String title;
> > }
> > ```
> >
> > ![](/assets/images/velog/10f2c9eb07801e7b1ff05fb604aeecdd9d8289739bcd2f98a2d0d9abc4c92a46.png)
> >
> > 。`Intellij`의 `좌측 ... -> Persistence`를 선택
> >
> > ![](/assets/images/velog/781224c196ad6e02180e29af46c19b99e940dd1a792043d767f9aae0c10332a7.png)
> >
> > 。`Persistence`에서 생성된 `Entity 클래스 우클릭 -> New -> Flyway Migration`으로 접근
> >
> > ![](/assets/images/velog/178aa906d5c6d39954d2c96d0c33a3db468c37ffbe6524270e9a53648bf495ed.png)
> >
> > 。 `경로`를 `src/main/resources/db/migration`으로 설정 및 `파일명` 설정  
> > ▶ `파일명`은 `컨벤션`을 지켜서 생성
> >
> > ![](/assets/images/velog/809766fdffecb82747e9ca80ce70770d0c4ce6a38327e1eb249ce2c6f5d60ec1.png)
> >
> > 。 `DB Entity 설정` 기반의 `DDL`을 포함하는 `Migration 파일` 생성
> >
> > ![](/assets/images/velog/3d7d5c97de848d46e64db103c17c090fc288e190108ae71afac813f951ba0505.png)
> >
> > ![](/assets/images/velog/e05882ddc0ca67edcf97f812ca482286c7c4bc77ff28dd28e240c1275fc5255c.png)
> >
> > 。`어플리케이션` 구동 시 해당 `버전 Migration 파일`을 식별 후 `파일` 내 `DDL`을 실행하여 `테이블` 생성  
> > ▶ `V1__create_post_table.sql`이므로 `Flyway`에 의해 `버전1`로 등록되어 실행
> >
> > ![](/assets/images/velog/c9a9c8bd0272152451701d7831ad95616d684ec51b03bffa209cd5da68484b5a.png)
> >
> > 。`flyway_schema_history 테이블`에서 `Migration 파일`의 `실행기록`이 보관  
> > ▶ `Flyway`는 해당 `테이블`을 참조하여 `어플리케이션 실행` 시 `V1` 까지의 `Migration 파일`을 실행하지 않고, `V2` 부터의 `Migration 파일`을 실행
>
> > **`Entity 클래스` 수정 후 `Migration 파일` 생성**
> >
> > ```java
> > @Entity
> > public class Post {
> > 	@Id
> > 	@GeneratedValue(strategy = GenerationType.IDENTITY)
> > 	private int id;
> > 	//
> > 	private String title;
> > 	//
> > 	private String content;
> > }
> > ```
> >
> > ▶ `content 필드` 추가
> >
> > ![](/assets/images/velog/2ffb0f447d77d078aba4340df2a715e810e0a6eb185f3d5709bd658122102aee.png)
> >
> > ![](/assets/images/velog/89f3614131e6afd3d22f7236febe30e0b5f2516931d471a1368394dc051521b9.png)
> >
> > ![](/assets/images/velog/d69cefa85268c2be34bbc91257413bb427790904cead278b8fb3b71f88b6a203.png)
> >
> > 。`flyway_schema_history 테이블`에 등록된 기록에 의해 이전 `V1__create_post_table.sql`은 실행되지 않고, 기록에 없는 `V2__add_content_column.sql`이 `flyway`에 의해 실행됨  
> > ▶ 실행 이후 `flyway_schema_history 테이블`에 등록되어 이후 `재실행` 시 `V3 Migration 파일`부터 실행
> >
> > 。`flyway_schema_history 테이블`은 **`DB Table Schema`의 변경을 `마이그레이션 파일` `버전별`로 추적하면서 `버전관리`를 수행**

> **`모든 테이블`의 `Flyway 마이그레이션 파일`을 생성하는 경우**  
> 。`DB명` 자체를 `우클릭`하는 경우 `일괄적`으로 `모든 테이블`의 `Flyway 마이그레이션 파일`을 생성할 수 있다.
>
> ![](/assets/images/velog/8b74bacf3c3b3bdec18fb2ebaf61dd66d7065d697c9188c7f00ead2045ff3f38.png)
>
> ![](/assets/images/velog/b095f05b2df9c13560641956b55ff9f5f8e49d90cf244efa047d03b22bc5152d.png)
>
> ![](/assets/images/velog/bfe90fe4f73a14250641a581d0fe80fe3eee5f36156f05704e39025ae3387f14.png)
>
> 。`TEST DB`를 `H2 DB`로 사용 시 `DATETIME -> TIMESTAMP`, `TINYINT(1) -> TINYINT`로 수정하기

> **`Flyway` 적용 시 `테스트 환경`은 `H2 DB`로 `Hibernate`에 의해 `테이블`을 생성하도록 설정해도됨.**
>
> > **`application.yml` : `운영`**
> >
> > ```yml
> > spring:
> >   config:
> >     import: optional:file:.env.development[.properties]
> >   data:
> >     redis:
> >       host: ${redisHost}
> >       port: ${redisPort}
> >   datasource:
> >     username: ${dbUserName}
> >     password: ${dbPassword}
> >     url: jdbc:mysql://localhost:3306/${dbName}
> >     driver-class-name: com.mysql.cj.jdbc.Driver
> >     hikari:
> >       maximum-pool-size: 5
> >       minimum-idle: 1
> >   jpa:
> >     hibernate:
> >       ddl-auto: none
> >     show-sql: true
> >     properties:
> >       hibernate:
> >         dialect: org.hibernate.dialect.MySQLDialect
> >         format_sql: true
> >   flyway:
> >     enabled: true
> >     validate-on-migrate: true
> >     baseline-on-migrate: false
> > ```

> > **`application-test.yml` : `@ActiveProfiles`**
> >
> > ```yml
> > spring:
> >   config:
> >     import: optional:file:.env.development[.properties]
> >   data:
> >     redis:
> >       host: ${redisHost}
> >       port: ${redisPort}
> >   sql:
> >     init:
> >       mode: always
> >   datasource:
> >     url: jdbc:h2:mem:testdb;MODE=MySQL;NON_KEYWORDS=USER;DATABASE_TO_LOWER=TRUE;DB_CLOSE_DELAY=-1;DB_CLOSE_ON_EXIT=FALSE
> >     username: sa
> >     password:
> >     driver-class-name: org.h2.Driver
> >   jpa:
> >     defer-datasource-initialization: true
> >     hibernate:
> >       ddl-auto: create-drop
> >     show-sql: true
> >     properties:
> >       hibernate:
> >         dialect: org.hibernate.dialect.MySQLDialect
> >         format_sql: true
> >   flyway:
> >     enabled: false
> > ```
> >
> > ▶ `마이그레이션 파일`이 `MySQL기반` 이므로, `MySQLDialect`로 설정