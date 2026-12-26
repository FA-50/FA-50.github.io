---
title: 검색엔진으로서의 Elastic Search
date: 2026-07-29 10:13:15 +0900
categories:
- 로그
tags: []
permalink: /posts/elastic-search-752f6cd775b1/
math: true
render_with_liquid: false
velog_id: afc9de36-5c43-4724-b489-bbd16f7c78aa
last_modified_at: 2026-12-11 16:27:48 +0900
---

> `Elastic Search`의 `검색엔진`으로서 사용하는 특징
>
> > **`동의어`를 검색하더라도, 정확한 `검색어`로 검색하여 제공.**
> >
> > ![](/assets/images/velog/e33214fb887db1327cd8f11bf212d288bf8c8ad270e634587b71d3593ee15a61.png)
> >
> > ▶ `RDB`의 `LIKE 검색`으로는 불가능한 기능.
>
> > **`RDB`의 `LIKE 검색`의 한계점**  
> > 。`RDBMS`는 검색을 수행하는 경우, `인덱스`의 사용이 불가능.
