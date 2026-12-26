---
title: AWS - AWS 접근 방식 ( 콘솔 / AWS CLI / AWS SDK ) , Access Key
date: 2025-12-15 15:03:52 +0900
categories:
- 클라우드 / AWS
tags: []
permalink: /posts/aws-------access-key-aa37f7531bd8/
math: true
render_with_liquid: false
velog_id: 1d899f11-9419-4742-82d0-563f19f54ec2
last_modified_at: 2026-12-04 12:09:40 +0900
image:
  path: /assets/images/velog/d4d8396b5f0bf3ad663824edc0656ba0c53bf33eee6e592a0ecaa8ab0f2e3378.png
---

> **`AWS`에서 `Authentication`을 수행하여 `AWS 자원 / 서비스`에 접근 시 보통 `AWS 웹콘솔` / `AWS CLI` / `AWS SDK` 방식이 존재.**

> **`AWS 웹 콘솔`** :  
> 。`AWS Console`에 로그인하여 `패스워드 + MFA`를 활용하여 `AWS 서비스`에 접근

> **`AWS CLI` ( Command Line Interface )** :  
> 。`사용자 터미널`에서 `AWS CLI`를 통한 `Access Key`로 `AWS 자원 / 서비스`의 `API`에 접근 시 사용하는 기능  
> ▶ 주로 `자동화` 구현 시 사용
>
> 。`Access Key`에 해당하는 `AWS IAM User`에 부여된 `권한`을 `로컬 터미널`에서 `AWS CLI`를 통해 수행  
> ▶ `AWS 콘솔`에 접속하지않아도 `AWS 서비스`를 사용
>
> > **[AWS CLI 설치](https://docs.aws.amazon.com/cli/latest/userguide/getting-started-install.html)**  
> > `리눅스`의 경우 `unzip`을 따로 설치
> >
> > ```
> > sudo apt update
> > sudo apt install unzip -y
> > ```
> >
> > 。설치 후 `aws --version`을 통해 설치여부 확인
> >
> > ![](/assets/images/velog/8f4e9809bb1f02f4fcf75dd8394a0aa660757e8b905c1656f68232a1153b26ce.png)
>
> > **`AWS Access Key` 생성**  
> > 。`IAM User`의 `Access Key` 발급 및 `AWS CLI` 용도로 발급하기
>
> > **`aws configure 명령어`를 통해 `AWS CLI`에 `AWS Access Key` 등록**
> >
> > ![](/assets/images/velog/2ad9f01e60d59fe93b0ba5c9375ef696189930b7e6c5c738b35233bdd1f08009.png)
> >
> > ```
> >   aws configure
> >   AccessKey입력
> >   SecretAccessKey입력
> >   리전명입력
> > ```

> > **등록한 `AWS Access Key`를 통해 `AWS CLI`로 `AWS 서비스` 호출**  
> > 。`aws iam list-users`를 통해 `AWS 계정` 내 `IAM User` 조회
> >
> > ![](/assets/images/velog/ce3094cd2bf99988ae455e9a4a73061d1c86fd1253a3b0cb10c1da1f653ec4da.png)

> **`AWS SDK` ( Software Development Kit )** :  
> 。`어플리케이션`내 에서 `AWS SDK`를 통해 `Access Key`로 `AWS 자원 / 서비스`의 `API`에 접근 시 사용  
> ▶ `JS, JAVA, ...` 등의 여러 `프로그래밍 언어`에 대해 지원

> **`Access Key`**  
> 。`AWS`에서 `CLI` 또는 `SDK`를 사용 시 필요한 `자격증명`  
> ▶ `터미널`에서 `AWS 자원 / 서비스`에 대한 접근을 허용
>
> 。**`Access Key ID`와 `Secret Access Key`를 포함하여 `Github Repository`에 업로드하지않도록 주의**
>
> 。단일 `IAM User` 당 2개의 `Access Key Pair` ( `<Access Key ID, Secret Access Key>` ) 발급 가능  
> ▶ 2개를 모두 사용하는게 아닌, 해당 `AccessKey`를 교체하기위한 `Rotation` 용도
>
> **`Access Key ID`** : `IAM User ID`에 해당하는 `Key`  
> **`Secret Access Key`** : `패스워드`에 해당하는 `Key`
>
> > **`Profile`**  
> > 。`자격증명 단위`  
> > ▶ 서로 다른 `자격증명`에 `명칭`( `prod`, `dev`, ... )을 부여하여 각각의 `IAM USER`에 에 부여된 권한이 필요할때마다 `스위칭`하는 기능
> >
> > 。`Cloud Shell`에 `aws configure --profile 프로필명`을 입력 후 해당 `프로필`에 설정할 `IAM User`의 `AccessKey`의 `<Access Key ID, Secret Access Key>`와 `리전ID` 를 입력하여 생성  
> > ▶ 특정 `권한`이 필요한 작업을 수행할때마다 해당 `권한`을 가진 `IAM User`의 `Profile`로 `스위칭`해서 활용

> **`자격증명` 관리 방법**  
> 。`IAM User`를 `어플리케이션` 별로 생성 후 `Access Key`를 전달
>
> 。별도 파일에 `자격증명`을 저장 후 `런타임` 시 `자격증명`을 인증하는 방식으로 사용

> **`AccessKey` 발급**  
> 。`IAM - 액세스 관리 - 사용자`에서 생성된 `IAM User 계정`을 클릭 후 `보안 자격 증명 - 액세스 키`에서 `액세스키` 생성  
> ▶ 해당 `IAM User 계정`에 대해서 총 2개까지의 `액세스 키`를 생성할 수 있음.
>
> ![](/assets/images/velog/d4d8396b5f0bf3ad663824edc0656ba0c53bf33eee6e592a0ecaa8ab0f2e3378.png)
>
> 。 생성된 `AccessKey`의 `Pair` `<Access Key ID, Secret Access Key>`를 확인가능  
> ▶ `Secret Access Key`는 `Token`처럼 다시 확인이 불가능하므로 `비활성화 - 삭제` 후 `Access Key`를 재발급해야한다.
>
> ![](/assets/images/velog/4b868d5f0ff18ae15a78366b920cd3d27bc4942011827bb062e4e0cce9b00811.png)
>
> ▶ `작업` 버튼을 눌러서 해당 `AccessKey`의 `활성화 / 비활성화 / 삭제`가 가능