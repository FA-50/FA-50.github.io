---
title: Git - Git 코드
date: 2025-10-02 14:40:07 +0900
categories:
- Git & GitHub
tags: []
permalink: /posts/git-git-a509caeafb0a/
math: true
render_with_liquid: false
velog_id: c991bf89-5092-407b-9408-377d87f52e2f
last_modified_at: 2026-11-24 02:45:20 +0900
fa50_velog: true
fa50_links: {"Git-영역-Working-Staging-Repository-Git-상태-Untracked-Tracked": "/posts/git---working-staging-repository-git---untracked-tracked-96cd2618ea8c/", "GitHub-깃허브-개요-및-연동": "/posts/github-5f821d2fc2f0/"}
---
 >**`Git`에서 활용하는 `Vi 명령어`**
       。 `i` : 입력시작
        。`esc` : 입력종료
        。`:q` : 저장없이 종료
        。`:q!` : 저장없이 강제종료
        。`:wq` : 저장하고 종료
        。`k` : 위로 스크롤
        。`j` : 아래로 스크롤


>- **`git --version`**
。현재 설치된 `git`의 버전을 확인
<br>
>- **`git config --global user.name "사용자이름"`**
**`git config --global user.email "이메일"`**
**`git config --global init.defaultBranch 브랜치명`**
。사용자이름 / 이메일 / 브랜치명을 `전역설정` 수행
<br>
>- **`git init`**
。`프로젝트`가 `Git` 기능을 사용할 수 있도록 초기화하는 단계
<span>
  。 해당 경로에 `.git`이 생성되며 `프로젝트`의 최상위 경로가 된다.
▶ 이후 해당 경로에서 `파일`을 새로 `생성, 삭제 , 변경 후 저장`을 수행하면 `git`에 의해 추적되어 `git status`를 통해 변경기록을 확인가능
<br>
>- **`git restore --staged 파일명.확장자명`**
。`COMMIT`된 파일을 `Untracked` 상태로 설정
<br>
>- **`git add ./경로/파일명.확장자명`**
。`Working Directory` 상 생성된 `Untracked , Tracked` 상태에서 수정 및 삭제된 `Modified , Deleted 파일`들을 `commit`하기 위해 `Staging Area`에 추가하기 위한 명령어
  <span>
    。`git add .` 의 경우 `상대경로 : .`을 통해 `현재 디렉토리` 내 모든 `변경사항`을 `스테이징 영역`으로 추가
<br>
>- **`git commit -m "커밋메시지"`**
。`-m`과 `커밋메세지`를 기입 시 `SNAP SHOT`으로 새로운 `버전`으로서 기록하며 해당 `commit`에서 무슨 작업을 수행했는지 명기하여 `프로젝트`를 원하는 `Commit`으로 복구 시 판단자료로 활용
  ▶ 각 `Commit`은 고유한 `ID`를 지닌다
<span>
  。다음 명령어를 통해 수정 및 삭제된 `Tracked`인 파일만 존재하는 경우 , 해당 명령어를 통해 `git add`와 `git commit`을 동시에 수행가능
  ▶ `git commit -am "커밋메시지"`
  <span>
    。`git commit`만 실행 시 `vi모드`로 진입
<br>
>- **`git status`**
。현재 `Wokring Directory`의 변경사항을 `git`의 관점에서 알려줌
▶ `Working Directory`와 `Staging Area`의 파일 상태 ( `Untracked , Modified` 등 )를 지시
<br>
>- **`git log`**
。현재 사용하는 `브랜치`의 `git commit 이력`과 `commit`의 `hash code`를 확인가능
▶ 해당 `hash code`를 활용하여 향후 `git`을 통한 `reset , revert`를 수행
<SPAN>
  。다른 `브랜치`의 `Commit 이력`까지 확인하는 경우
  ▶ `git log --all --decorate --oneline --graph`
  <BR>
    >- **`git diff`**
    。`Commit`되어 `Tracked`로서 `Git`에게 추적되고있는 파일의 변경사항을 자세하게 확인하는 용도
▶ `git status`보다 디테일하게 확인가능
<br>
    >- **`git reset --hard 커밋해시코드`**
     。특정 시점의 `Commit`의 `파일`과 `코드` 를 복원
    ▶ 해당 `Commit 시점` 기준 이후 `Commit` 이력 모두 제거
    <span>
    。`해시코드`가 생략된 경우 기본적으로 `HEAD`( 마지막 `Commit` )을 지시
    <br>
    >-  **`git revert 커밋해시코드`**
       。특정 시점의 `Commit`의 `파일`과 `코드`로 회귀
    <span>
  。**`대상 Commit` 이후로 도입한 변경사항을 역으로 적용 및 `Revert`가 수행되었다는 새로운 `Commit`을 생성**
▶ `inverse patch`로서 `대상 Commit`에서 `현재 Commit`으로 변경한 수행사항을 역으로 변경하여 수정
         <span>
  。`Commit 이력`이 그대로 남아있어 `git Revert` 실행 이전의 `Commit`으로 복구도 가능.
           >>**새로운 `Commit`을 생성하지않고 `revert`를 수행하는 경우 다음 코드를 입력**
    <span>
 ▶  **`git revert --no-commit 커밋해시코드`**
      <span>
  。 해당 작업을 취소하는 경우 
        ▶ `git reset --hard`를 입력

  > **`브랜치 관련 명령어`**
        >- **`git branch`**
        。`브랜치 목록` 확인
        <span>
          。`원격 브랜치`까지 확인할 경우 다음 코드를 실행
     ▶   **`git branch --all`**
        <br>
        >- **`git branch 브랜치명`**
        。`브랜치 생성`
        <br>
        >- **`git switch 브랜치명`**
        。`브랜치 이동`
        >>- **`git switch -c 새브랜치명`**
        。`브랜치 생성` 및 해당 `브랜치`로 `이동`
          <br>
         >>- **`git switch -t origin/브랜치명`** 
   。`로컬 브랜치`를 새로 생성 및 `Remote Repository`로 연결 후 `switch`를 동시수행
          <br>
          >>- **`git switch -c 로컬브랜치명 origin/원격브랜치명`**
          。`원격 Git Repository`의 `원격 branch`를 `로컬`로 복사하여 가져옴
     >-   <br>
          <br>
        >- **`git branch -d 브랜치명`**
        。`브랜치 삭제`
        <br>
        >- **`git branch -m 기존브랜치명 새브랜치명`**
        。`브랜치 이름` 변경
        <br>
>- **`git merge 연결대상브랜치명`**
  。두 개의 `브랜치`를 병합 시 한 `commit`을 새로 생성하여 `연결점`으로서 병합하는 방식
▶ `브랜치`별 `Commit 이력`을 남길 필요가 있을때 적합
▶ 연결점 역할의 `commit`을 생성하므로 `reset`을 통해 `merge` 이전으로 복구가 가능
        <br>
   >- **`git rebase 메인브랜치명`**
        。`대상브랜치`를 `메인 브랜치`로 연속적으로 이어붙여서 병합하는 방식
▶ 단일 `브랜치`로 깔끔하게 기록된 `Commit 이력`을 유지하기 원할 때 적합
        <span>
。 `merge`와 반대로 `대상브랜치 → 메인브랜치`로 `병합`하는것을 유념
          
          
>- **`git checkout CommitID`**
         。해당 `브랜치` 내 해당 `Commit ID`에 해당하는 `Commit`을 [HEAD](https://velog.io/@wjdtn747/Git-%EC%98%81%EC%97%AD-Working-Staging-Repository-Git-%EC%83%81%ED%83%9C-Untracked-Tracked)로 지정하도록 작업중인 `Commit`을 변경 
  <BR>
  >- **`git checkout 브랜치명`**
    。입력된 `branch`의 최신 `Commit`을 `HEAD`로 지정
    <br>
  >- **`git checkout -b 브랜치명`**
  。`브랜치` 생성 및 해당 `브랜치`로 `HEAD`를 이동
  ▶ 이후 `git pull origin 브랜치`를 통해 `최신화`
          
          
 > **`Git Repository` 관련 명령어** [깃허브 개요](https://velog.io/@wjdtn747/GitHub-%EA%B9%83%ED%97%88%EB%B8%8C-%EA%B0%9C%EC%9A%94-%EB%B0%8F-%EC%97%B0%EB%8F%99)
   >- **`git remote add origin 원격저장소주소`**
          。**`Local Repository`의 `깃프로젝트` ( `.git` )와 `Remoto Repository` ( `Git Hub` )를 연결**하는 명령어
          <span>
          。`별칭 : ex ) origin` 
            ▶ 여러개의 `원격 레포지토리`를 구분하는 용도
          <br>
          >- **`git push origin 로컬브랜치명`**
          。`Local Repository`의 `프로젝트`의 **특정 `브랜치`의 `commit`들을 `Remote Repository`로 업로드 ( `PUSH` )**
 >>-  **`git push -u origin 브랜치명`**
          。`-u` , `--set-upstream` : 해당 `브랜치`와 명시된 `원격 Repository`를 기본 연결하도록 지정
        ▶  한 `깃 프로젝트`의 여러 `브랜치` 당 각각 `Remote Repository`를 설정할 수 있으므로 설정하여 혼동을 방지
            <span>
    。`로컬`의 `브랜치`의 `HEAD`에 해당하는 `브랜치명`을 지정하여 `git push origin 브랜치명`를 수행해야한다. 
          <span>
  。이후 해당 `브랜치`에서 `git push` 수행 시 연결된 `Remote Repository`로 `PUSH`
            <br>
  >>- **`git push --force`**
            。`로컬 브랜치`의 `commit`을 `Remote Repository`로 강제로 `PUSH`
            ▶ 충돌되어 에러가 발생 시 `로컬브랜치`의 내용을 우선시하여 `PUSH`되므로 반드시 `동료`와 합의 될 경우에만 사용
            <br>
    >>- **`git push --force-with-lease`**
            。`원격 브랜치`의 `포인터`와`로컬 브랜치`의 `포인터`가 일치하는 경우에만 `원격 레포지포리의` `원격브랜치`로 강제로 `push`를 수행
            ▶ 해당 `원격브랜치`에 다른사람이 `푸시`하여 `commit`이 존재하는 경우 `lease mismatch` 발생
   >-    <br>
          <BR>
>- **`git pull`**
       。`Remote Repository`의 모든 최신 `업데이트` 정보를 `로컬 브랜치`로 가져와서 `업데이트` ( `FETCH + merge` )
    ▶ `프로젝트`의 최신 사항을 `Local Repository`의 `브랜치`로 즉시 `merge`
        >> **`로컬 브랜치`에서 `PUSH`할 내용이 존재하는 상황에서 `PULL`을 우선적으로 사용해야할때 방법**
      。다음 `명령어`를 통해 `PULL`을 수행 후 `PUSH`를 수행.
           ▶ 두 방식은 `Remote Repository`의 `Commit`을 `로컬브랜치`로 반영하는 점에서 결과는 동일하지만 `Commit 이력` 유지방식에서 차이 발생.
     <BR>
   >>- **`merge` 방식으로 `PULL` 수행 : `git pull --no-rebase`**
       <br>
   >>- **`rebase` 방식으로 `PULL` 수행 : `git pull --rebase`**
       。`협업`을 수행하는 경우 `rebase`는 권장하지 않으나, `PULL` 받는 경우 `Rebase`를 수행해도 상관없다.
       ▶ `원격 저장소`에 `업로드`하는게 아닌 `다운로드`하는 것으로 협업공간에 변화를 주지 않으므로
  >- <br>
       <br>
   >-  **`git clone 원격저장소주소`**
                。`Remote Repository`의 `프로젝트`를 `로컬`로 `복제`하는 역할을 수행
                ▶ `Commit 이력` , `브랜치 & 태그 정보` 등을 모두 포함하여 작업가능한 `Repository` 자체를 복제하여 생성
                <span>
          。`복제` 완료 시 원본 `Remote Repository`의 이름이 `origin`으로 등록
            <br>
  >- **`git remote`**
。`Local Repository`의 `프로젝트`와 연결된 모든 `Remote Repository` 목록 확인
            <span>
            ▶ **`git remote -v`**
            。`Remote Repository` 목록을 자세하게 확인
              <br>
     >- **`git remote remove 원격저장소이름`**
              。`로컬 저장소`의 `프로젝트`와 연결된 `원격 저장소`의 연결을 제거
              ▶ `Git Hub`의 `원격 저장소`는 삭제되지않음.
         <br>
  >- **`git push 원격저장소이름 --delete 원격브랜치이름`**
              <span>
          。`로컬`에서 `CLI`를 통해 `Remote Repository`의 `원격브랜치`를 삭제
      ex ) `git push origin --delete from-remote`
        <br>
          >- **`git fetch`**
          。`Remote Repository`의 모든 최신 `업데이트` 정보( `브랜치` 등 )를 `로컬`로 가져와 저장 ( `FETCH` )
          ▶ `프로젝트`의 최신 사항을 `Local Repository`로 저장만 수행하며 `merge`는 하지않음
          <br>
          >- **`git squash`** : 
          。추가된 `Commit`을 단일 `Commit`으로 생성
          <br>
          >- **`git stash`** :
          。`Working Directory` , `Staging Area`의 `변경사항`을 `스택`에 임시보관하는 역할을 수행
              <span>
 。 특정 `브랜치`에서 작업중인 `변경사항`을 반드시 `commit`해야 다른 `브랜치`로 변경이 가능
       ▶ `작업내용`을 `commit`하지 못하는 상황에서 다른 `브랜치`로 변경해야하는 경우 `stash`에 임시로 저장.
          >>- **`git stash pop`**
          。 `스택`에 저장된 `변경사항`을 다시 가져옴
          <br>
          >>- **`git stash list`**
          。목록 확인