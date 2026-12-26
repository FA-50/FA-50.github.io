---
title: Git - Branch , merge , rebase
date: 2025-09-28 21:50:54 +0900
categories:
- Git & GitHub
tags: []
permalink: /posts/git-branch-merge-rebase-7215a51db0c9/
math: true
render_with_liquid: false
velog_id: 37b5f8f2-1006-4f0c-8304-dedd7bba2e2f
last_modified_at: 2026-06-17 09:42:28 +0900
image:
  path: /assets/images/velog/99adf508496ac30e2d3d7d4c3ac89ade2937948c6e6dfd6bb03915d7797059b9.png
---

> **`브랜치` ( Branch )**
>
> ![](/assets/images/velog/e2c9a602d14e7ec86ccaa070a424a1f8efe6669e009b0837f3509f5463697457.png)
>
> 。`분기점` , `나뭇가지`라는 의미로서 단일 `프로젝트`에서 `개발자`들이 협업 시 새로운 기능개발 또는 에러 수정을 위한 `독립적인 작업공간`으로서 기능  
> ▶ 작업 시 현재 `main branch`를 복사하여 별도의 `Branch`에서 작업 후 병합
>
> 。원본 `소스코드`에 영향을 주지 않고, 한 `프로젝트`에서 여러 `개발자`에게 역할을 분담하여 기능을 개발하는 동시에 진행 시 각각 제공하는 `독립적인 개발환경` 개념  
> ▶ 다른 팀원들의 작업과 분리된 환경을 제공하여 `프로젝트`의 안전성과 효율성을 증진
>
> 。각각의 개발자의 기능이 완성되어 특정 `브랜치`의 작업이 완료된 경우 `main branch` ( = `master` )로 병합을 수행
>
> ![](/assets/images/velog/a779efb6711559d254a4e5c54674b06440e97cb266c38a6a4b677837408ff025.png)
>
> ▶ `(main)` : `브랜치명`이 `main`
>
> > **`브랜치` 특징**
> >
> > > **각각의 `브랜치`에서 독립적으로  `Commit`이 저장**  
> > > 。한 `브랜치`에서 `파일` 생성 및 `코드`를 수정한 내용이 다른 `브랜치`에서는 반영되지 않는다.
> >
> > > **`프로젝트`를 하나 이상의 모습으로 관리시 사용**  
> > > ex ) `실배포용` , `테스트서버용` 등
> >
> > > **`프로젝트`의 작업들이 각각 독립되어 진행시 사용**  
> > > ex ) `신기능 1` , `신기능 2` ,...  
> > > ▶ 이후 각 `브랜치`의 작업을 `메인 브랜치`로 통합

> **`이슈 생성` 시에도 `브랜치`를 생성할 수 있다.**
>
> ![](/assets/images/velog/7639a81f4de03b30845e4e8fc73c1780226376be540eb3355ceea9346a948a1a.png)
>
> ![](/assets/images/velog/dfe6afd4b230e394af625ff495c5d9a656d9cf28f4ace1c7e57c96b3e90330b0.png)
>
> ![](/assets/images/velog/c8958a4a253749f7dd15e4dfad68c44653a1dcbc6ff172326fed6f4dd0f985f0.png)
>
> ▶ 복사 후 `로컬 레포지토리`에서 `브랜치 전환` 및 작업 수행

> **`브랜치 명령어`**
>
> > **`브랜치 목록` 확인**  
> > ▶ **`git branch`**
>
> > **`브랜치` 생성**  
> > ▶ **`git branch 브랜치명`**
>
> > **`브랜치` 이동**  
> > ▶  **`git switch 브랜치명`**
> >
> > ![](/assets/images/velog/66d2a668f754b4cdc71276548e29a7c16b5a0063821fabe4db5bc59dab0668c0.png)
>
> > **`브랜치` 생성 및 해당 `브랜치`로 이동**  
> > ▶    **`git switch -c 새브랜치명`**
> >
> > ![](/assets/images/velog/821e5242ec00dc9fa307e7e834f5a8744ad311a70487c63b4613f2a54071ac9c.png)
>
> > **`브랜치` 삭제**  
> > ▶   **`git branch -d 브랜치명`**
>
> > **`브랜치` 이름 변경**  
> > ▶ **`git branch -m 기존브랜치명 새브랜치명`**
> >
> > ![](/assets/images/velog/c238ee19a1f3023a4ea1c36a80958a8368375af360fadf1391e030525e4f5a7b.png)

> **특정 `브랜치`에서 `파일`을 생성 및 수정 후 `commit`한 내용은 다른 `브랜치`에서는 적용되지 않는다**  
> 。 `add-coach 브랜치`에서 `파일`을 수정 후 `commit`을 수행
>
> ![](/assets/images/velog/ddb48975e2eb607d97d95f6708c4bec7d0e94b707e120e127ddb19f54f87882e.png)
>
> ▶ `coach: Tedd`를 추가 후 `commit`
>
> 。 **`main 브랜치`로 `switch`한 경우**
>
> ![](/assets/images/velog/38868b5ffd4e734232b4d40d79ac79433ee164ae11793d2b3d7208aef2b7809e.png)
>
> 。`add-coach 브랜치`에서 추가한 `commit`이 사라짐.  
> ▶ 이후 다시 `add-coach 브랜치`로 `switch`하면 다시 `commit`을 확인할 수 있음.

> **`프로젝트`의 모든 `브랜치`의 `commit이력`을 확인하는 방법**  
> 。기존 `git log`은 위치한 `브랜치`의 `commit 이력`만 확인가능  
> ▶ `git log --all --decorate --oneline --graph`
>
> ![](/assets/images/velog/d780766d2c8e9285354fcac603d43d71d88bfb617742c830bbfa0f5dd0a2dc91.png)
>
> ![](/assets/images/velog/90c927914aede1e18c29770676887f9e2a2e672fff0395c2f6eb87994d40a144.png)
>
> ▶  `GUI`에서는 다음처럼 확인가능

> **`Git Branch` 병합방식**  
> 。**`Merge` , `rebase`**  
> ▶ **각 `브랜치` 간 `commit`한 변경사항들을 합치는 `결과`는 동일하지만, `Commit 이력`의 유지에서 차이가 발생**
>
> ![](/assets/images/velog/90c927914aede1e18c29770676887f9e2a2e672fff0395c2f6eb87994d40a144.png)
>
> > **`git : ambiguous 문제`**  
> > 。`병합` 시 `Git` 입장에서 어떤 `브랜치`가 가장 `최신`인지 알 수 없는 문제.  
> > ▶ `충돌`을 유발하는 원인

> **`git merge`** :
>
> ![](/assets/images/velog/738cbae6bc40617d361e114a98f55e92eb41a9e810675e36e83643f1dbc236c2.png)
>
> 。두 개의 `브랜치`를 `병합` 시 한 `commit`을 새로 생성하여 `연결점`으로서 병합하는 방식  
> ▶ `브랜치`별 `Commit 이력`을 남길 필요가 있을때 적합  
> ▶ **연결점 역할의 `commit`을 생성하므로 `reset`을 통해 `merge` 이전으로 복구가 가능**
>
> 。 각 `브랜치`에서 수행한 `commit`들을 병합  
> ▶ 각 `브랜치`의 `파일` 생성 및 `코드변경사항` `병합`
>
> > **`메인브랜치`로 `switch`**를 한 후 다음 명령어를 실행  
> > ▶ **`git merge 연결대상브랜치명`**  
> > 。 이후 `:wq`를 입력하여 `merge`를 저장하고 종료
> >
> > ![](/assets/images/velog/763382c7056a650e371a1321a202f2e55ea554e5ba3737419370f8bc73dfd49f.png)
>
> > 이후 `병합`된 `대상브랜치`는 삭제를 수행  
> > ▶ 쓸모없는 `브랜치`는 즉각 처리하는게 좋다.  
> > ▶  **`git branch -d 대상브랜치명`**
> >
> > ![](/assets/images/velog/4a3add6a9524fcab3bc57a14f6648136187b5a9468a79cb74f236964b8ae89cf.png)
> >
> > ![](/assets/images/velog/ceb1733424879155dc3c242f88c810c4eaa819c1ce7502b2dab8eed47dd99ff2.png)
> >
> > 。 **`Merge branch '연결한 대상브랜치명'`**으로 `Commit`이 생성된 것을 확인가능.  
> > ▶ `메인브랜치`와 `대상브랜치`를 해당 `commit`을 통해 연결
>
> > **`Merge` 방식의 경우 `reset`을 통해 `merge` 이전으로 복구가 가능**  
> > 。`git merge` 수행 시 새로운 `commit`을 `연결점`으로 생성하므로 `브랜치`의 이전 `commit`으로 `reset` 수행 시 `merge` 이전으로 복원이 가능.
> >
> > ![](/assets/images/velog/c47b0c3bd6219ffef6d22e2cd96c8ea7fa472f46ee48f72630e72e5b48546f59.png)
> >
> > ▶ `main 브랜치` 기준 마지막 `commit`이 `Add Freddie to Panthers` 이므로 해당 `commit`으로 **`git reset --hard 커밋해시코드`**를 입력
> >
> > ![](/assets/images/velog/3012328d19ff56eff20b1a342c6c22d3fafe21e1933f7d9c5104a573acbf2f4c.png)

> **`git rebase`** :
>
> ![](/assets/images/velog/60f5825a6df759ab00bdde0092ea12f4beb03631f58154ac2cea14b0dd77dddd.png)
>
> 。`대상브랜치`의 `Commit 정보`를 `메인 브랜치`의 `Commit Histroy`에 연속적으로 이어붙여서 `병합`하는 방식  
> ▶ 하나의 깔끔하게 기록된 `Commit 이력`을 유지하기 원할 때 적합한 방식
>
> ![](/assets/images/velog/99adf508496ac30e2d3d7d4c3ac89ade2937948c6e6dfd6bb03915d7797059b9.png)
>
> ▶ `브랜치` 간 `rebase`를 수행하는 경우 `시간 순`으로 `Commit History`가 기록됨
>
> 。이미 팀원과 공유되는 `Commit`에 대해서는 사용하지 않는게 좋음  
> ▶ 복원이 `merge`에 비해 까다로우므로 현업에서는 크게 사용하지않음.
>
> > **`대상브랜치`로 switch**를 한 후 다음 명령어를 실행  
> > ▶ **`git rebase 메인브랜치명`**  
> > 。  `merge`와 반대로 `대상브랜치 → 메인브랜치`로 연결하는것을 유념
> >
> > ![](/assets/images/velog/20d3bf6d422ea42892d425ab333761b56d22617a2d6ef3748e6d9e9d594929db.png)
>
> > **`git rebase` 수행 시 `대상 브랜치`의 경우 `병합`한 모든 결과를 가지나, `main 브랜치`의 경우 `병합` 이전의 결과만 가지고 있음을 확인**
> >
> > ![](/assets/images/velog/6743cf4aeec1ffa9694a68722a14357de22b1ba383ec755a8ceeb68440252875.png)
> >
> > 。 `main 브랜치`로 `switch`를 수행 후 `대상브랜치`로 `merge`를 수행한다.  
> > ▶ **`git merge 대상브랜치`**
> >
> > 。이후 `병합`된 `대상브랜치`는 삭제를 수행  
> > ▶  **`git branch -d 대상브랜치명`**
> >
> > ![](/assets/images/velog/1a1f5e6f49b565860194159e6c4f4119ec4aa18dfd4bb8c9b36be2b0bcca11c4.png)
> >
> > ![](/assets/images/velog/e76e7b35fc58c6e011f15a63c73511df5bb444d1f33d6c79c36004f74b5a7a35.png)
> >
> > ▶ 최종 결과