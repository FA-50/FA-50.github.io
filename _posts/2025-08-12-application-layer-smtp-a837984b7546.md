---
title: '컴퓨터 네트워크 - Application Layer : SSH, FTP, SMTP'
date: 2025-08-12 17:01:44 +0900
categories:
- 컴퓨터네트워크
tags: []
permalink: /posts/application-layer-smtp-a837984b7546/
math: true
render_with_liquid: false
velog_id: 98ce08ae-9524-422d-bd26-df746792f3bf
last_modified_at: 2026-12-19 03:26:15 +0900
image:
  path: /assets/images/velog/f6494c6cfaabff3985836f047fcdb04364127256d14d3ad7ce186ff5ce2a856d.png
---

> **`SSH` ( Secure Shell Protocol )**  
> 。`사용자`의 `Command Line`을 `원격지`( Remote )의 `Shell`에 원격접속하여 실행하기 위해 사용되는 `네트워크 프로토콜`  
> ▶ `SSH`를 사용 시 `원격 컴퓨터`에 안전하게 접속이 가능
>
> 。`사용자`의 `CLI`를 주로 `Vagrant` 또는 `AWS EC2`의 `VM`의 `Shell`로 `원격접속` 시 활용하는 `프로토콜`  
> ▶ `Powershell`에 `vagrant ssh`, `ssh SSH기본유저명@IP주소`
>
> 。기본적으로 `Port:22`를 사용

> **`FTP` ( File Transfer Protocol )**  
> 。`파일 공유`를 위한 `파일 업로드` 시 활용되는 `프로토콜`
>
> 。`포트 : 20, 21` 사용  
> ▶ `20 : 데이터 전송` / `21 : 명령`
>
> 。`익명 계정` 접속 가능 / `FTP 서버` 필요
>
> > **`FTP` 명령**  
> > `get / put` : `1개 파일`의 `다운로드 / 업로드`  
> > `mget / mput` : `여러 파일`의 `다운로드 / 업로드`  
> > `hash` : `전송 진행 상태`를 `#`으로 표시  
> > `ascii` / `binary` : `전송 모드` 전환  
> > `open / bye` : `접속 / 종료`
>
> > **`SFTP` ( Secure File Transfer Protocol )**  
> > 。`SSH`를 활용하여 `파일 업로드` 시 활용되는 `프로토콜`  
> > ▶ 기본적으로 `포트 : 22` 사용

> **`전자메일` ( Electronic Mail )**  
> 。`Mail Message`는 `User Agent`에서 작성되어 `송신자`의 `Mail Server`를 거쳐 `수신자`의 `Mail Server`의 `Mailbox`로 저장됨.
>
> > **`전자메일`의 주요 3요소**  
> > 。`User Agent` , `Mail Server` , `Mail Protocol`
> >
> > ![](/assets/images/velog/f6494c6cfaabff3985836f047fcdb04364127256d14d3ad7ce186ff5ce2a856d.png)
> >
> > > **User Agent**  
> > > 。`Mail Message`를 작성 , 편집 , 읽는 역할을 수행하는 `프로그램`  
> > > ex ) `Gmail`
> > >
> > > 。`Mail Message`를 `Mail Server`로 전송 및 `Mail Server`의 `Mailbox`에서 `Mail Message`를 가져오는 역할을 수행
> >
> > > **Mail Server**  
> > > 。`Electronic Mail Structure`의 중심
> > >
> > > 。`송/수신자 Mail Server` 간 `User Agent`를 통해 작성된 `Mail Message`의 전송 및 저장을 수행  
> > > ex ) `Naver` , `학교` 등
> >
> > > **`Mail Server`의 두가지 자료구조**
> > >
> > > > **`Mailbox`** :  
> > > > 。`송신자 Mail Server`에서 전송한 `Mail Message`를 저장하는 저장소  
> > > > ▶ 각 `사용자`는 `Mail Server` 내 고유의 `Mailbox`를 포함
> > >
> > > > **`Message Queue`**  
> > > > 。다른 `수신자 Mail Server`에게 송신할 `Mail Message`를 발송 시 임시로 보관하는  저장소  
> > > > ▶ `Mailbox`와 달리 사용자 구분이 없음.
> > > >
> > > > 。`수신자 Mail Server`가 고장나서 수신이 불가능한 경우 임시로 `Message Queue`에 저장하여 약 30분의 간격으로 재시도
> >
> > > **`Mail Protocol`**
> > >
> > > ![](/assets/images/velog/5fefdf6b1ec473e6e0a778ed0b48d3af84777e03c3d2c1aa3d7d67b45188df44.png)
> > >
> > > 。`송신자` 쪽에서 `User Agent`를 통해 `Mail Message`를 작성하면서 `송신자 Mail Server` - `수신자 Mail Server`로 전달( `push` )하는 방식은 **`SMTP 프로토콜`**을 통해 정의
> > >
> > > 。`수신자 Mail Server`의 `Mailbox`에 저장된 `Mail Message`에 `수신자`의 `User Agent`를 통해 가져오는 방식( `pull` )은 **`Mail Access Protocol` ( `POP , IMAP , HTTP 프로토콜` 등 )**을 통해 정의

> **`SMTP` ( Simple Mail Transfer Protocl )** `[RFC 5321]`  
> 。**전자메일을 위한 `어플리케이션 계층 프로토콜`**
>
> 。` Mail Server`의 `송신자 / 수신자 프로세스` 간 `Client-Server Architecture`를 가진다.  
> **`SMTP Client`**: `SMTP`를 사용하는 `송신자 Mail Server 프로세스`  
> **`SMTP Server`** : `SMTP`를 사용하는 `수신자 Mail Server 프로세스`  
> ▶ `Message Mail` 전송 시 `SMTP Client`로 동작 , `Message Mail` 수신 시 `SMTP Server`로 동작
>
> 。**`트랜스포트 계층 프로토콜`로서 ``TCP``를 사용**  
> ▶ `SMTP Server 프로세스`의 `Port번호 : 25`
>
> 。`SMTP`의 `Mail Message`는 `7 bit ASCII`를 사용하므로 전송용량이 제한.  
> ▶ 현재는 다른 `Mail Protocol`을 통해 `대용량 파일`이나 `이미지` 등을 전송가능
>
> 。**`SMTP`는 `Push 프로토콜`로서 전송만 가능**  
> ▶ `Mail Server`에서 `Mail Message`를 가져올때는 `Pull 프로토콜`인 `Mail Access Protocol` ( `POP , IMAP , HTTP 프로토콜` 등 )을 사용
>
> > **`HTTP`와 `SMTP` 차이점**  
> > 。둘다 `ASCII` 기반 `command / response`를 가지며 `Response`는 `status code & status phrase`를 가지지만 아래부분에서 차이가 발생.
> >
> > > **`HTTP : pull 프로토콜`**  
> > > 。`HTTP Client`가 `HTTP Server`로부터 직접 `데이터 객체`를 `pull` 하는 방식이므로
> >
> > > **`SMTP : push 프로토콜`**  
> > > 。`SMTP Client`가 `SMTP Server`로 `Mail Message`를 `push` 하는 방식이므로

> **`SMTP` 원리**
>
> ![](/assets/images/velog/ed8f4d5130f580e8be66ffb61a8ca037a756899245d07d023dcd3afce81393fe.png)
> >
> > > **송신자는 `User Agent`를 통해 `Mail Message`를 작성후 `수신자 전자메일 주소`로 전송하도록 명령**
> >
> > > **`송신자 User Agent`는 `Mail Message`를 `송신자 Mail Server`의 `Message Queue`로 전송**
> >
> > > **`송신자 Mail Server`의 `SMTP Client`는 `수신자 Mail Server`의 `SMTP Server`로 `TCP Connection`을 수행**  
> > > 。`SMTP Server 프로세스`는 `Port번호 : 25`로 `SMTP Client 프로세스`와 `TCP Connection` 수행  
> > > ▶ `TCP Connection`이 설정된 경우 `SMTP Server`와 `SMTP Client` 간 `SMTP Handshaking`이 수행됨.
> >
> > > **`SMTP Handshaking`이 될 경우 `SMTP Client`에서  `송신자 Mail Server Message Queue`의 `Mail Message`를 `TCP 소켓`으로 전송**  
> > > 。전송이 모두 끝난 경우 `SMTP Command : QUIT`를 통해 `TCP Connection`을 종료
> >
> > > **`수신자 Mail Server`의 `SMTP Server`가 수신한 `Mail Message`를 `Mailbox`에 저장**

> **`SMTP Interaction` 시 3가지 전송절차**  
> 。`SMTP Client`의 `Mail Message`는 `Command`를 포함  
> ▶ `SMTP Command` : `ASCII` `명령문` ( `HELO` , `MAIL FROM` , `RCPT TO` , `CRLF` , `DATA` , `QUIT` ,... )
>
> 。`SMTP Server`의 `Mail Message`는 `Response`를 포함  
> ▶ `SMTP Response` : `ASCII` `Status code & Status phrase`로 구성
>
> > **`telnet 호스트이름 25`를 통해 `SMTP Server`와 `TCP 연결` 이후 다음 `Command`와 `Response`를 입력하면서 `SMTP Interaction` 수행**  
> > 。`telnet 호스트이름 25`를 선언한 경우 `호스트이름`의 `원격 Mail Server`와 `Local Host` 간 `TCP Connection`이 수행됨.
> >
> > ex ) `telnet hamburger.edu 25`
> >
> > ![](/assets/images/velog/b852279f0b1cecb0c1e9edc39536451304b93907b7dfc8692d237ab65c82c7e8.png)  
> > ▶ `C : SMTP Client` , `S : SMTP Server`

> > > **가정**  
> > > 。`SMTP Client Host name` : `crepes.fr`  
> > > 。`SMTP Server Host name` : `hamburger.edu`
> > >
> > > 。`Do you like ketchup? How about pickles?`이라는 `Mail Message` 전송
> >
> > > **`Handshaking` = `greeting`**  
> > > 。`STMP Server`와 `SMTP Client` 간 소개를 통해 `송/수신자` 간 `Host name`를 소개
> > >
> > > ![](/assets/images/velog/09d60bc0fe2ede640128a64bf5ae4898d80059bcec15e8b732efac9a22b66df2.png)
> > >
> > > 。`220 hamburger.edu` : `SMTP Server`의 `Host name`  
> > > ▶ `Response`는 `Status code & Status phrase`로 구성
> >
> > > **transfer of messages**  
> > > 。`SMTP Handshaking` 이후 `SMTP Client`에서 `SMTP Server`로 `Mail Message`를 `TCP Connection` 상에서 송신
> > >
> > > ![](/assets/images/velog/b946d83020ade02eb7db5cb328eac6d5b1ec22ad8bcfd29a8d349d1da47fb729.png)
> > >
> > > 。`TCP Connection`이 지속연결 되는동안 `.`을 통해 구분하면서 `Mail Message`의 연이은 전송이 가능  
> > > ▶ `SMTP Client`가 `QUIT`를 전송하는 경우 `TCP Connection`이 종료
> >
> > > **closure**  
> > > 。전송할 `Mail Message`가 없는 경우 `TCP`에게 `TCP Connection`을 종료하도록 명령
> > >
> > > ![](/assets/images/velog/a6fccac3aa848f66845f77fea51849aaec1e40c71c157926ed1814bd51b1fdb9.png)

> **Mail Access Protocol**  
> 。`수신자 User Agent`에서 `수신자 Mail Server`의 `Mail Message`를 가져올때 사용하는 `Pull 프로토콜`이자 `애플리케이션 계층 프로토콜`  
> ▶ `SMTP`는 `Mail Message`의 전송 및 저장만 가능한 `Push 프로토콜`로서 `Mail Message`를 가져오는 기능은 없다.
>
> > **Mail Access Protocol 종류**
> >
> > > **`POP` ( Post Office Protocol )** `[RFC 1939]`
> >
> > > **`IMAP` ( Internet Mail Access Protocol )** `[RFC 1730]`
> >
> > > **`HTTP`**