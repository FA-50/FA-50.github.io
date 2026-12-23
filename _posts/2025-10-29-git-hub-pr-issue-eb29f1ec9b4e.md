---
title: Git Hub - PR , Issue
date: 2025-10-29 11:32:40 +0900
categories:
- Git & GitHub
tags: []
permalink: /posts/git-hub-pr-issue-eb29f1ec9b4e/
math: true
render_with_liquid: false
velog_id: f99f29e5-aff8-4968-9446-077053448271
last_modified_at: 2026-11-18 11:11:21 +0900
image:
  path: /assets/images/velog/97cb29ef46bb2877c7d4fbc3070f9d48a2a5f6762bc07fd34727a757a89fcf98.png
---

>**`PR` ( Pull Request )**
。`특정 브랜치`의 `코드변경사항`을 `원격레포지토리` 상 `원본 브랜치`에 `merge`하기 전 제안하고자 `리뷰`를 요청하는 행위
▶ 다른 `개발자`들이 변경 사항을 `코드리뷰`를 통해 검토 후 동의를 거친 후 대상 `branch`에 `Merge`를 수행
<span>
  。내부에는 사전에 설정된 `PR Template`을 정의

>1. **`로컬`에서 다른 `브랜치`로 작업 후 `push`를 할 경우 `Repository`에서 `pull request` 발생**
。`GitHub Repository 페이지`에서 `Compare & pull request` 버튼 클릭하여 `pull request` 생성하기
![](/assets/images/velog/97cb29ef46bb2877c7d4fbc3070f9d48a2a5f6762bc07fd34727a757a89fcf98.png)
<br>
2. **`Pull Request` 생성**
![](/assets/images/velog/1376f37d5978d59ad36156dab3bfcce30eb5e1c5dc4e1fa3b0e12a5f0e46ac55.png)
。내부에 `PR Template`을 작성
▶ `Git Repository` 내 `pull_request_template.md` 정의 시 자동으로 `양식`이 도출
  <span>
 。`issue`를 해결하는 경우 `#issue명`을 선언하여 해당 `issue`를 해결했다는 문구 서술하기
    ![](/assets/images/velog/9a7b8a90f018e5563fd17781d5c4d2ffc03cd0d71ed290f8ebd3cf5def0ecb80.png)
▶ `issue` 지정
>>**`PR Template` 작성하기**
`pull_request_template.md`
。숨겨진 `디렉터리`에 저장하기 위해 `.github 디렉터리` 생성 후 하위에 저장하는 방법이 일반적
<span>
   。`PR Template`를 생성하여 `Repository`에 추가 시 향후 `Pull Request`를 생성 시 `PR Template`의 내용이 자동으로 반영
  <span>
  。`PR Template 양식`은 다음에서 확인가능
    [PR Template](https://github.com/axolo-co/developer-resources/tree/main/pull-request-templates)
![](/assets/images/velog/6d3f965cd159b089545098231b4f32def5545c619754473fd7f66bafc18bee36.png)
>- <br>
<br>
 3. **`코드리뷰` 수행하기**
    。`GitHub Repository` 내 `Pull requests 탭`으로 진입하여 `대상 Pull Request`를 클릭 및 `Files changed`에서 `코드`에 대한 `리뷰` 등록 및 `Finishyoure review`를 통해 `리뷰` 끝내기
    ▶ 최소 몇명 이상이 `review`를 해야 해당 코드의 `Merge`를 허용 시  `인원수`를 설정 가능
    ![](/assets/images/velog/bee2a5af86b3035ac40e4ee839c929c2752195bb087d45c43b3c647b539bb63b.png)
    ![](/assets/images/velog/d31359801bc6316b304d19588cdb2df1efd28fa71b00af3df69e872082188819.png)
    。`반려`할 경우 의견 작성 후 `Close pull request` 를 수행
![](/assets/images/velog/1c20bdcb1147922181f4cd2628a26778e44ecad1494bb5c5d3b4b12cccd3cc82.png)
    <br>
4. **`Pull Request` 검토 후 처리**
    ![](/assets/images/velog/296f1122c225272b2a5d59c8c652b9302c1031985b0f72dc57e205cd48c16a9d.png)
。설정된 `인원수`의 `review` 검토 후 `Merge pull request`를 수행하여 원본 `소스코드`로 `Merge`
    ![](/assets/images/velog/ac42f49856781f9c4a0931539e014bfcbfe51771443378f8e13a39089dff1543.png)
>> **`Merge 옵션`**
    >>- **`Create a merge commit` **
    。해당 `브랜치`의 여러 `Commit` 이력을 그대로 보존하면서 `대상 브랜치`로 `merge`
    ▶ 각 `Commit`의 `커밋메세지`가 남는다.
    ▶ `log`가 다소 복잡해 질 수 있는 단점 존재
    <span>
      。개인 작업의 `기록`을 상세히 관측 시 사용
    <br>
    >>- **`Squash and merge`**
    。해당 `브랜치`의 여러 `Commit 이력`을 하나로 `압축`( Squash ) 후 `대상 브랜치`로 `merge`
    ▶  `PR 제목`으로 `이력`이 남음
    ▶ `branch`의 `commit`들이 `log`에 남지않아 깔끔해지나 세세한 작업이력의 추적이 힘듬
      <span>
       。`기능 단위`로 `커밋 기록`을 깔끔하게 유지 시 사용
        <br>
>>- **`Rebase and merge`**
    。해당 `브랜치`를 `대상 브랜치`로 `Rebase`로 병합 
    >- <br>
    <br>
    >- **`Merge pull request`를 통해 `Merge` 이후 `로컬`에 `동기화` 및 `Branch` 삭제**
    。작업하던 `브랜치` 삭제 및 `동기화` 수행
  >```
  git push 원격저장소이름 --delete 원격브랜치이름
  git switch main
  git branch -d 브랜치이름
  git pull
  >```
또는 `GitHub - 레포지토리 - settings - PULL REQUESTS`에서 `Automatically delete head branches` 설정
        ▶ `브랜치`가 `merge`되는 즉시 삭제
        ![](/assets/images/velog/e4f4abea67ddd11c39ca2931eee405c4c6efbd3a1432ea977e2a219334f8f3c0.png)

        
        
        

> **`Issue`**
    。`버그`, `문제`, `추가할 기능` 등의 `Issue` 발생 시 `유지보수`를 위해 `Issue`를 생성 및 협업을 통해 해결하기위한 용도로 사용
  ▶ 해당 `Issue`에 대해 `개발자`들이 수행해야할 `작업`을 `분배`
          <span>
  。내부에는 사전에 설정된 `Issue Template`을 정의
            <span>
 。해결 시 `Close Issue`
 ![](/assets/images/velog/1f6f7f0fdd0dad95925a410417059fed2cd103cc342b7ffc5d201c3948c9e3cc.png)
