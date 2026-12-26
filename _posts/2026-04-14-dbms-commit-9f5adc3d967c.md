---
title: '트랜잭션 상태 ( DBMS Commit 기능 해제  ) '
date: 2026-04-14 16:12:37 +0900
categories:
- 데이터베이스
tags: []
permalink: /posts/dbms-commit-9f5adc3d967c/
math: true
render_with_liquid: false
velog_id: 9ec445c1-c2eb-43d5-a649-2b8924029e2d
last_modified_at: 2026-12-12 05:48:19 +0900
---

> **`트랜잭션` 상태**  
> 。`트랜잭션`은 실행되는 동안 여러 상태를 거치며 진행
>
> ![](/assets/images/velog/c8e229134cf75b1d70c35c015bb58f6de97f57d6947ecca3038a012bad0364c9.png)
>
> ![](/assets/images/velog/e9e488479b2166f01cf986168f98e29ab6c6fce1d426e028142c5337d7d51d95.png)
>
> > **`활성` ( Active )**  
> > 。`트랜잭션`이 시작되어 수행중인 상태  
> > ▶ `메모리` 내 `캐시` 용도의 `Buffer` 내에서 저장되며 아직 `보조기억장치` 상 `DBMS`에 반영되지 않음.
>
> > **`부분 완료` ( Partially Committed )**  
> > 。`트랜잭션`이 모든 `SQL문`을 실행했지만 아직 `COMMIT`되지 않은 상태  
> > ▶ 오류 발생 시 `실패 상태`로 전환 될 수 있음
>
> > **`완료` ( Committed )**  
> > 。`트랜잭션`이 성공적으로 완료되어 `데이터`가 `영구적`으로 반영된 상태  
> > ▶ `Buffer` 내 `변경사항`을 `보조기억장치`에 반영
> >
> > 。`MySQL` 등의 `DBMS`에서는 `SQL 실행` 시 `트랜잭션`으로서 자동으로 `Auto Commit`이 반영  
> > ▶ 원래라면 일일이 `COMMIT`을 입력해서 `커밋`해야함
>
> > **`실패` ( Failed )**  
> > 。오류로 인해 `트랜잭션`이 정상적으로 완료되지 못한 상태
>
> > **`철회` ( Aborted )**  
> > 。`트랜잭션`이 실패하여 `ROLLBACK`이 수행되어 `트랜잭션` 이전 상태로 복구된 상태

> **`Data Grip`에서 `Transaction Mode` 해제**  
> 。`MySQL`과 같은 `DBMS`는 `Auto Commit`이 설정되어 매 `SQL`을 실행할때마다 자동으로 `Commit`이 되는 특징이 존재  
> ▶ 해당 기능을 종료할 수 있다.
>
> 。`Transaction Mode - Manual` 설정
>
> ![](/assets/images/velog/bf42d3f87ae00233f7167941b6831993e0586c9fa7b5d18ae05c0c7ca6895914.png)
>
> 。이후 `TRANSACTION` 작성 시 `COMMIT`을 수행하지 않는 경우 `DB`에 반영되지 않음.
>
> ```sql
> START TRANSACTION;
> // 트랜잭션 상태 : 실행
> UPDATE
>     account
> set
>     balance = balance - 300000
> where
>     account_id = 1;
> // 트랜잭션 상태 : 부분완료
> SELECT * FROM account;
> //
> COMMIT;
> // 트랜잭션 상태 : 완료
> ROLLBACK;
> // 트랜잭션 상태 : 중단
> ```
>
> ▶ `COMMIT`과 `ROLLBACK`은 관례적으로 함께 작성