---
title: Linux - 스케줄러 ( cron / crontab )
date: 2026-12-09 20:37:11 +0900
categories:
- 리눅스
tags: []
permalink: /posts/linux---cron-crontab-fe3612a65746/
math: true
render_with_liquid: false
velog_id: 131a1a12-6922-4283-a4cc-9d2a2b276588
last_modified_at: 2026-12-17 00:40:27 +0900
image:
  path: /assets/images/velog/f478a70fa9313748ac0fa75f77fdaab3f133ae7797d4e0eaa90f2d92f23e95d8.png
---

> **`cron`**  
> 。주기적으로 반복되는 `작업`을 자동으로 수행하게 하는 `스케쥴러 데몬`  
> ▶ `crond` : `cron 기능`을 수행하는 `백그라운드 프로세스`
>
> > **`crontab` ( Cron Table )**  
> > 。`Linux`에서 특정 시간이나 `주기`에 따라 `명령어 / 스크립트`를 자동으로 실행하도록 예약하는 `설정 파일`
> >
> > 。`사용자 crontab` : `/var/spool/cron/`에 저장  
> > ▶ `분 시 일 월 요일 명령`의 `6 필드`로 구성
> >
> > 。`시스템 crontab` : `/etc/crontab`에 저장  
> > ▶ `분 시 일 월 요일 명령 사용자필드`의 `7 필드`로 구성
> >
> > > **`crontab -e`** : `crontab` 작성/수정하여 `예약 작업` 등록
> >
> > > **`crontab -l`** : 등록된 `예약 작업` 조회
> >
> > > **`crontab -r`** : `예약 작업` 전체 삭제
> >
> > > **`crontab -u 사용자명`** : `특정 사용자`의 `일정`을 지정
>
> > **`crontab 설정파일`에 `분 시 일 월 요일`로 작성**
> >
> > ![](/assets/images/velog/f478a70fa9313748ac0fa75f77fdaab3f133ae7797d4e0eaa90f2d92f23e95d8.png)
> >
> > 。**`{분} {시} {일} {월} {요일}`**  
> > `분 : [0,59]`  
> > `시 : [0,23]`  
> > `일 : [1,31]`  
> > `월 : [1,12]`  
> > `요일 : [0,6]` : `일:0 ~ 토:6`
> >
> > 。**`- : 범위` / `*/숫자 : 숫자간격반복` / `, : 나열`**  
> > ex ) `*/10 * * * *` : `10분 간격`으로 `작업`을 수행  
> > ex ) `0 12 * * 1-5` : `월~금` 12시 마다 `작업`을 수행  
> > ex ) `1 4 * * 0,6` : `토,일` 4시 1분마다 `작업`을 수행