---
title: Github Actions에서 도커이미지 자동 태깅 적용
date: 2026-06-21 15:52:01 +0900
categories:
- CI / CD , Github Actions
tags: []
permalink: /posts/github-actions-2f7cde7451f3/
math: true
render_with_liquid: false
velog_id: a4db75d5-9250-4db7-8b98-bd54d7755087
last_modified_at: 2026-11-17 10:57:37 +0900
---

> **`github-tag-action`**  
> 。`Github Actions`에서 `Git 태그`를 자동으로 생성 및 반영하는 `Hook`  
> ▶ `CI/CD`에서 `버전관리자동화`를 수행하는 경우 사용
>
> 。`Github Image 배포` 시 `개발자`가 직접 `태깅`하는 과정을 `자동화`
>
> ```yml
> uses: mathieudutour/github-tag-action@v6.2
>         with:
>           github_token: ${{ secrets.GITHUB_TOKEN }}
> ```

> **`자동 태깅` 활용**
>
> > **`태깅`을 생성하는 `Job` 정의**
> >
> > ```yml
> > jobs:
> >   tagging:
> >     name: tagging 수행
> >     runs-on: ubuntu-latest
> >     permissions:
> >       contents: write
> >     outputs:
> >       tag_name: ${{steps.tag_version.outputs.new_version}}
> >     steps:
> >       - uses: actions/checkout@v6
> > #
> >       - name: 버저닝 및 태깅
> >         id: tag_version
> >         uses: mathieudutour/github-tag-action@v6.2
> >         with:
> >           github_token: ${{ secrets.GITHUB_TOKEN }}
> > #
> >       - name: Release
> >         uses: ncipollo/release-action@v1
> >         with:
> >           tag: ${{ steps.tag_version.outputs.new_tag }}
> >           name: ${{ steps.tag_version.outputs.new_tag }}
> >           body: ${{ steps.tag_version.outputs.changelog }}
> > ```

> > **`도커이미지`를 `빌드`하는 다른 `Job`( ex.  [CI/CD](https://velog.io/@wjdtn747/Github-Actions%EB%A5%BC-%ED%99%9C%EC%9A%A9%ED%95%9C-CI-CD-%EA%B5%AC%ED%98%84-GHCR) )에서 다음 코드를 정의**  
> > 。`tagging Job`이 실행된 후 `실행`해야하므로, `needs: tagging`를 통해 먼저 실행될 `job`으로서 정의  
> > ▶ 이후 `needs.tagging.outputs.tag_name`를 통해 `산출물`을 `태깅명`으로 설정
> >
> > ```yml
> > build-image:
> >   needs: 
> >   - tagging
> >   steps:
> > 	# ...
> >     - name: 메타데이터 추출
> >       uses: docker/metadata-action@v6
> >       id: meta
> >       with:
> >         images: ${{env.REGISTRY}}/${{github.repository}}
> >         tags: |
> >           type=raw,value=${{ needs.tagging.outputs.tag_name }}
> >           type=raw,value=latest
> > ```