---
title: GitHub Actions 내 노출되면 안되는 민감한값을 변수로 지정하여 활용
date: 2026-01-04 19:37:00 +0900
categories:
- CI / CD , Github Actions
tags: []
permalink: /posts/github-actions-5f0fc046da3d/
math: true
render_with_liquid: false
velog_id: 14be92c7-3444-41c4-b8d2-4bf3534ec99b
last_modified_at: 2026-11-14 00:02:39 +0900
image:
  path: /assets/images/velog/89904b7eb5435a4df139e163a34c789312f945d2a1f301dd870145453c2c2d94.png
---

> **`GitHub Actions` 구동에 필요하면서 동시에 다른 사람들에게 노출되면 안되는 `민감한 값`을 `secret 변수`로 지정하여 숨긴 후 사용하는 방법**  
> 。일반적으로 `토큰 값` 등을 `GitHub Actions`에 사용하면서 동시에 숨길 필요가 존재 시 활용.
>
> > **해당 `Git Repository` 내 `Settings -Secrets and variables - Actions` 진입**  
> > 。이후 `New repository secret`을 통해 `secret 변수`를 지정
> >
> > ![](/assets/images/velog/89904b7eb5435a4df139e163a34c789312f945d2a1f301dd870145453c2c2d94.png)
> >
> > ![](/assets/images/velog/fdd5bfe15a4cb0f2aaf3721e5cc5201c769606cccc11c17413db7692071a46ea.png)
> >
> > 。`Secret 칸`에 값을 지정
> >
> > ![](/assets/images/velog/e87c3f4703d4a10b0f46d8c5a79951f23fffb41c06108a697d36ce446ee79f3f.png)
> >
> > ▶ 한번 `Secret 변수` 생성 시 정의된 `값`을 외부에서 조회가 불가능.
>
> > **`GitHub Actions`에서 `Secret 변수` 활용**  
> > 。`워크플로우파일.yml` 내 `${{secrets.변수명}}`을 통해 정의된 `secret변수`를 가져와서 활용  
> > ▶ `job` 구동 시점에서 활용되나, 이후 `job 기록`에서 해당 `변수`를 확인 시 `***`로 `마스킹` 처리됨
> >
> > ```yml
> > jobs:
> >   my-deploy-job:
> >     runs-on: ubuntu-latest
> >     steps:
> >       - name: 노출이 안되는 값
> >         run: |
> >           echo ${{secrets.MY_TOKEN}}
> > ```
> >
> > ![](/assets/images/velog/a4cf929d31949ff7661c35d8bf7420fa4204ff367ecf58cc502e4143ac893fee.png)
> >
> > ▶ 해당 `Step`에서 사용된 `secret변수`를 `Git`에서 확인 시 `***`로 `마스킹` 처리됨을 확인가능