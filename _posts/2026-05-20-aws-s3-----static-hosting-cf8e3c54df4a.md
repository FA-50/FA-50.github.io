---
title: AWS - S3 정적 호스팅 ( Static Hosting )
date: 2026-05-20 09:30:29 +0900
categories:
- 클라우드 / AWS
tags: []
permalink: /posts/aws-s3-----static-hosting-cf8e3c54df4a/
math: true
render_with_liquid: false
velog_id: 0cea4633-b135-4cb2-86ca-6941f1d969b6
last_modified_at: 2026-12-11 16:32:19 +0900
image:
  path: /assets/images/velog/faea6802f0e40fde92c7c57dec4ccbca9d567d2adf61cb3985ec47aec5ac9c48.png
---

> **`S3 정적 호스팅` ( Static Hosting )**
<SPAN>
。`S3 Bucket`을 사용해서 [정적컨텐츠](/posts/velog-be6100587bf0/)를 `호스팅`하는 기능
▶ 주로 `React`를 구성하는 `정적 파일`을 `AWS S3 Bucket`에 저장하여 서비스
![](/assets/images/velog/4e9604a9c34f7eafc72f34f92d3aa6898786c5481b4e5f161c055af7d81ab3c3.png)
。`정적 웹 사이트 호스팅`이 `활성화` 된 경우 `외부`에서 `버킷`으로 접근가능한 `엔드포인트`가 노출.
<SPAN>
。`S3`은 `웹사이트`의 `정적 파일 호스팅`용도로 자주 사용.
▶ `프론트엔드 빌드파일`을 `AWS S3 버킷`에 저장 후 `배포`
<span>
。`React` 등의 `웹 정적 컨텐츠`를 `호스팅`하는 경우 **자체적으로 `도메인 주소 설정` / `HTTPS 설정`이 불가능**
▶ `Route53 / CloudFront`와 연동하여 `주소 변경` 및 `HTTPS` 를 구현할 수 있음.
<SPAN>
。`웹 정적 호스팅` 시 `DNS` 설정을 위한 `Route53 Record`와 연결 시 `버킷명`과 `도메인주소명`이 동일해야한다.
<br>
> **`S3 정적 호스팅` 특징**
- **`고가용성 / 장애 내구성` 확보**
。`S3 서비스` 자체는 이미 `고가용성 / 장애 내구성`이 확보됨
<BR>
>- **`Serverless`**
。`별도 서버` 없이 `S3 Bucket`을 `웹 서버`처럼 활용
▶ `서버`의 `잉여자원` 없이 사용한 만큼만 `비용`을 지불이 가능
<span>
。 `별도 서버` 없이 `웹서버`를 `호스팅` 가능 

  


> **`S3 버킷`의 `정적 호스팅`**
。`S3 버킷`의 `정적 호스팅` 기능 활성화 및 내부에 `정적 컨텐츠`를 작성 후 `업로드`
▶ 이후 `정적 호스팅 주소`로 접근하여 `웹사이트 구동` 확인
<br>
>- **`Amazon S3 -> 버킷`에서  `S3 버킷` 생성**
。`정적 컨텐츠`를 외부 `익명 사용자`에게 공개해야하므로, `퍼블릭 액세스 차단` 해제
▶ 따로 `외부`에서 접근할 수 있도록 추가적으로 `버킷 정책`을 통해 `퍼블릭 액세스`를 허용해야한다.
>```js
{
    "Version": "2012-10-17",
    "Statement": [
        {
            "Sid": "Statement1",
            "Effect": "Allow",
            "Principal": "*",
            "Action": "s3:GetObject",
            "Resource": "arn:aws:s3:::[버킷명]/*"
        }
    ]
}
>```
▶ `모든 사용자`에게 해당 `버킷`에 접근 시 내부 `객체 조회`를 허용
<br>
>- **`S3 버킷`에 `정적 웹 사이트 호스팅` 허용하기**
。`Amazon S3 -> 버킷 -> 속성 -> 정적 웹 사이트 호스팅 편집`에서 `정적 웹 사이트 호스팅 활성화` 하기
![](/assets/images/velog/8acf991ae24bbda7ecde73c910cc4f27cab87ac52bc2e7c737f6bd0ff9cd447e.png)
▶ `인덱스 문서`를 설정해서 `웹 사이트`의 `기본 페이지`를 지정
<SPAN>
。이후 `활성화` 된 경우 다음처럼 `버킷 웹 사이트 엔드포인트`를 통해 `S3 버킷`에 접근 가능
▶ `브라우저`가 `엔드포인트`로 접근 시 해당 `S3 버킷` 내 `정적 웹 컨텐츠 파일` ( `React 프로젝트` 등 )을 기반으로 `브라우저`에 `렌더링`
![](/assets/images/velog/41c8f93e58d0a1e3339350f4e76ba6ae70e3782650bfa949f0d5e8745ed51719.png)
<br>
>- **해당 `S3 버킷`에 `정적 컨텐츠`를 `업로드` 하기**
。해당 `버킷` 내 `프론트엔드 프로젝트`와 관련된 `정적 웹 컨텐츠 파일` ( `HTML / CSS / JS` )을 `업로드`
![](/assets/images/velog/46a7be3282c14076ce9ace7058ed34e782e497ca7c688ac518a62f577ef508bd.png)
<BR>
>- **`정적 호스팅`의 `엔드포인트`로 접근 시 다음처럼 `호스팅` 중인 `S3 버킷` 내 `객체`를 조회**
。해당 `S3 버킷`이 `호스팅` 중인 `정적 컨텐츠`를 기반으로 `브라우저`로 `렌더링`한 `웹사이트`가 도출
![](/assets/images/velog/75d92cfadc0ea0efb7e2220c16e1f627a6cfa9cd9b1e20589e32a6610124e821.png)
。`S3 버킷`에서 `정적 호스팅` 중인 `웹 사이트`는 `엔드포인트`를 통해 `외부 익명사용자`에 의해 접근 가능
▶ 추가적으로 해당 `S3 버킷`의 `정적 호스팅 엔드포인트`에 대해 `DNS`와 `HTTPS`를 적용하기 위해서는 `CloudFront`와 `Route53`을 사용






