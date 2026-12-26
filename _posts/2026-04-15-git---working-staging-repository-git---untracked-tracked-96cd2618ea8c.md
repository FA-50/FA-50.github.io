---
title: 'Git 영역 ( Working / Staging / Repository ), Git 상태 ( Untracked, Tracked ) '
date: 2026-04-15 10:25:24 +0900
categories:
- Git & GitHub
tags: []
permalink: /posts/git---working-staging-repository-git---untracked-tracked-96cd2618ea8c/
math: true
render_with_liquid: false
velog_id: 2dda21d3-7235-46e2-890c-dc13898d8aba
last_modified_at: 2026-12-13 06:16:50 +0900
---

> **`Git`의 3가지 `영역`**  
> `Working Directory`, `Staging Area` , `Repository`
>
> ![](/assets/images/velog/5557a3670e3aeaf77a820268a257929494fb9cf24e4e6143dfbefa158241d246.png)
>
> > **`Working Directory` = `Working Tree`**  
> > 。현재 작업하고있는 `프로젝트`의 `디렉토리`로서 `Git`에 의해 아직 `Untracked` 되있는 상태
>
> > **`Staging Area` = `index`**  
> > 。`Working Directory`에서 `git add 명령어`를 전달한 `파일`들이 존재하는 `영역`
> >
> > 。`Local Repository`에 `Commit`하기 전 한번 더 체크하기위한 용도의 `메모리 공간`으로 활용  
> > ▶ 해당 영역의 `파일`들은 `Commit`의 대상이되어 `Local Repository`에 저장됨
>
> > **`Repository`**  
> > 。`git commit`을 수행한 `파일`들이 모여있는 `로컬저장소`  
> > ▶ `Unmodified` , `Modified` 상태의 `파일`들이 저장
> >
> > > **`Local Repository` = `.git`**  
> > > 。`Git`의 `버전관리`가 수행되는 실제 개인 `PC`의 `Git 저장소`
> >
> > > **`Remote Repository` = `Git Hub`**  
> > > 。다른 개발자와 코드를 공유하기위해 `Local Repository`와 동기화되는 `원격저장소`  
> > > ▶ `원격저장소 전용서버`( `Git Hub` 등 )에서 관리됨

> **`Git` 파일의 `상태`**
>
> ![](/assets/images/velog/f4c9172992557fd288b433088869bc65c2a725bf495b47dc2489327e92806d5a.png)
>
> ![](/assets/images/velog/0222b90e2a05527477e097cd8f0bd0725380740f9fcd9b39975c1e51c4f191b8.png)
>
> > **`Untracked`**  
> > 。`Working Directory`상에 존재하는 `파일`이지만 `Git`의 `버전관리`가 수행되지않아 `변동사항`이 추적되지않고 있는 `상태`  
> > ▶  새롭게 `파일`이 생성되었지만 `git add`를 수행하지 않은 경우
>
> > **`Tracked`**  
> > 。`파일`이 `Git`에 의해 `버전관리`가 수행되어 `변동사항`이 추적되는 상태  
> > ▶ 이미 한번 `Commit`이 적용된 상태인 경우
> >
> > **`git restore --staged 파일명.확장자명`**  
> > ▶ `COMMIT`된 `파일`을 `Untracked` 상태로 설정
> >
> > 。`Staged` , `Unmodified` , `Modified`
> >
> > > **`Staged`**  
> > > 。새로 생성된 `Untracked 파일` 또는 수정된 `Tracked 파일`에 `git add 명령어`가 수행되어 `Staging area`에 추가된 상태
> > >
> > > 。`Staged`가 적용된 `파일`을 `git commit` 수행 시 `Unmodified`로 변경
> >
> > > **`Unmodified`**  
> > > 。`Commit`되어 `Tracked`인 현재 `파일`이 최신 `Commit`과 비교 시 `Update`된 내용이 없는 상태  
> > > ▶ `Commit`이 한번이라도 수행되어 `Tracked`한 `파일` 중 `수정`이 되지않은 상태
> > >
> > > 。`Modified` , `Unmodified` 상태의 `파일`은 `Repository` ( `.git` )에 저장
> >
> > > **`Modified`**  
> > > 。`Commit`되어 `Tracked`인 현재 `파일`이 최신 `Commit`과 비교 시 `Update`된 내용이 존재하는 경우의 상태  
> > > ▶ `파일`을 `Commit` 적용 후 수정할 경우  `Modified`가 된다.
> >
> > > **`deleted`**  
> > > 。`Commit`되어 `Tracked`인 `파일`이 삭제된 상태
> >
> > > **`HEAD`**  
> > > 。특정 `branch`의 마지막(= 현재) `Commit`을 지시하는 `포인터`
> > >
> > > ex ) `HEAD -> 브랜치명`
        ▶ `git checkout CommitID`를 통해 `HEAD`를 변경할 수 있다.
        ![](/assets/images/velog/aba72f4dab6800594b9c9be3856ec0e2686b6b62590bbeac97c79a5d7aae34a7.png)