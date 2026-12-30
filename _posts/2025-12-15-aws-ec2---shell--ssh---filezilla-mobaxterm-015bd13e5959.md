---
title: AWS - EC2 인스턴스 Shell에 SSH 원격접속 ( Filezilla / MobaXterm )
date: 2025-12-15 20:40:32 +0900
categories:
- 클라우드 / AWS
tags: []
permalink: /posts/aws-ec2---shell--ssh---filezilla-mobaxterm-015bd13e5959/
math: true
render_with_liquid: false
velog_id: c4c44984-21f0-44f2-9874-bdc6b0451b14
last_modified_at: 2026-12-14 03:34:17 +0900
image:
  path: /assets/images/velog/0d97f240224d8e9269dc4f32fa52837db988f4e94edf920f6eb50f3fc133b27e.png
fa50_velog: true
fa50_links: {"AWS-EC2로-웹서버-구축해보기": "/posts/aws-ec2-d75798c6097d/", "컴퓨터-네트워크-Application-Layer-SMTP": "/posts/application-layer-smtp-a837984b7546/"}
---
> `클라이언트`에서 `EC2 인스턴스`의 `Shell`에 `SSH` 방식으로 `Access Key`를 통해 `원격접속`하는 방식
>。 `SSH  연결` + `FTP`
。 `EC2 인스턴스 연결`
。`EC2 직렬 콘솔`


> **`SSH / FTP 연결`**
。`FTP 연결`의 경우에도 동일하게 `SSH`를 통해 연결 및 인증을 수행
<BR>
>- **연결방식 : [SSH](https://velog.io/@wjdtn747/%EC%BB%B4%ED%93%A8%ED%84%B0-%EB%84%A4%ED%8A%B8%EC%9B%8C%ED%81%AC-Application-Layer-SMTP) ( Secure Shell Protocol )**
<br>
>- **인증방식 : `SSH Key Pair`**
  。`EC2 인스턴스`에 안전하게 연결을 위한 `자격증명 집합`으로서 `EC2 인스턴스` 생성 시 `Key Pair`를 부착.
          <SPAN>
  。`비대칭키` 방식으로서 `Private Key`와 `Public Key`로 구성되며 재발급이 불가능.
            <span>
    。 설정된 `암호화` 방식의 `Key Pair` 파일을 생성하여 `Public Key`는 `EC2 인스턴스`에 저장되며 `Private Key`는 `클라이언트`의 `Local Machine`에 다운로드하여 보관
    ▶ 이후 `SSH`를 통해 `EC2 인스턴스`에 접속 시 `Private Key`를 통해 `인증`하여 접속 
   <span>
  。`리전단위`로 사용
     ▶ 다른 `리전`에서 사용 시 `import`가 필요
     <BR>
   >- **`AMI` 별 `SSH 기본유저명`**
    。`Amazon Linux` : `ec2-user`
       。`ubuntu` : `ubuntu`
      
       
       
       
 > **실습 : `FTP 연결`**
       。`FileZilla` 설치
       <span>
       。`FTP`로 `index.html 파일` 전송하여 확인
  <BR>
 >- **`EC2 인스턴스` 생성 및 `웹서버` 구축**
    [EC2 인스턴스 생성 및 웹서버 구축](https://velog.io/@wjdtn747/AWS-EC2%EB%A1%9C-%EC%9B%B9%EC%84%9C%EB%B2%84-%EA%B5%AC%EC%B6%95%ED%95%B4%EB%B3%B4%EA%B8%B0)
   。이때, `보안그룹` 설정 시 `포트 22, 80` ( `SSH`, `HTTP` )에 대해 허용하도록 설정
    <BR>
  >- **`FileZilla` 실행 및 사이트 추가**
   。`프로비저닝`중인 `EC2 인스턴스`의 정보를 입력
![](../images/5a7c22210b09c10faa270be2ceab29d59d4c4a724663ccd5766c79e9cb3edff0.png)
。`프로토콜` : `SMTP`
。`호스트` : `EC2 인스턴스`의 `Public IPv4 Address`
。`로그인 유형` : `카 파일` 설정 후 `EC2 인스턴스`의 `로컬`에 저장된 `Private Key`( = `.pem파일` )을 추가
。`사용자` : `IAM : Amazon Linux`이므로 `ec2-user` 설정
![](../images/43dcd16b088ba5b343a6a892d7146bc33aea9a4f24a097f2570bb4e435b8c154.png)
。 다음처럼 `SSH`를 통해 연결됨을 확인가능하며 `Filezilla`를 통해 `SFTP 프로토콜`을 이용하여 `로컬`과 `EC2 인스턴스` 간 `파일 공유`가 가능.
      ▶ `로컬`의 `index.html`을 `EC2 인스턴스`로 전송이 가능.
      <BR>
  >- **`로컬`에서 전송받은 `html 파일`을 `EC2 인스턴스`의 `Apache 웹서버`에서 도출하기**
  。`로컬`에서 `Filezilla`를 통해 `EC2 인스턴스`의 `/home/ec2-user`에 `SFTP 프로토콜`을 통해 `HTML파일` 전송
        ▶ 다음 `명령어`를 통해 `EC2 인스턴스 콘솔`에 입력하여 `/var/www/html 디렉토리`로 복사를 수행
   `cp ./index.html /var/www/html`
     ![](../images/521eaa5f43bfe4d097992ef734ab68fc4f3c1e17effe65c2d9d07cf1643c1bc7.png)
▶ 이후 `Public IPv4 Address`에 접속 시 `Apache Webserver`를 통해 해당 `index.html`이 도출
       

> **`윈도우`에서 연결하는 방법** :
。`ssh -i ./public-key.pem 슈퍼계정명@EC2아이피주소`
▶ `슈퍼계정명` : `ec2-user` or `ubuntu`
        ![](../images/0d97f240224d8e9269dc4f32fa52837db988f4e94edf920f6eb50f3fc133b27e.png)

        
  > **실습 : `MobaXterm`을 통해 `EC2 인스턴스 콘솔`에 `원격접속`**
        。`세션`을 새로 생성 후 다음처럼 `Filezilla`와 마찬가지로 `EC2 인스턴스`의 `Private Key` 등을 기반으로 설정
  ![](../images/032b8d1da69bf1cb3b52d39cc283b9b8756a641227e2cd61420a317714997dcc.png)
 ▶ `username`은 `EC2 인스턴스` 이름으로 지정
        ex ) 기본 유저명 : `Amazon EC2 : ec2-user` / `ubuntu : ubuntu`
        ![](../images/fbfa63d50e17be95625412bc4d047ed53bb16df9c1d77a8cc034ad7f412b76ba.png)
▶ 다음처럼 `EC2 인스턴스 콘솔`에 `SSH`를 통해 `원격접속` 되었음을 확인가능