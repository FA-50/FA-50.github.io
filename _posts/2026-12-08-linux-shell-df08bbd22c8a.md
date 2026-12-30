---
title: Linux - Shell
date: 2026-12-08 19:41:38 +0900
categories:
- 리눅스
tags: []
permalink: /posts/linux-shell-df08bbd22c8a/
math: true
render_with_liquid: false
velog_id: d30ca2d7-60e8-4117-9956-56a810f81e3b
last_modified_at: 2026-12-20 08:12:23 +0900
fa50_velog: true
fa50_links: {"Linux-파일-시스템": "/posts/linux-77c5565e5bd3/", "운영체제-운영체제-개념-및-구조": "/posts/velog-91e2da9f8554/"}
---




> **`Shell`**
 。사용자와 `Kernel` 간 `인터페이스` 역할을 수행하는 `프로그램`
<span>
  。 `사용자`는 `Shell`에 `명령`을 전달 시 `shell`은  `명령`을 해석하여 [Kernel](https://velog.io/@wjdtn747/%EC%9A%B4%EC%98%81%EC%B2%B4%EC%A0%9C-%EC%9A%B4%EC%98%81%EC%B2%B4%EC%A0%9C-%EA%B0%9C%EB%85%90-%EB%B0%8F-%EA%B5%AC%EC%A1%B0)로 전달  
▶ `명령어 해석기` 역할을 수행
<span>
。`shell 프로그램`마다 `명령어`의 다소 차이 존재.
<span>
。`Shell 실행파일`은 [/bin 디렉토리](https://velog.io/@wjdtn747/Linux-%ED%8C%8C%EC%9D%BC-%EC%8B%9C%EC%8A%A4%ED%85%9C)에 저장됨
<span>
。`셸` 발전 순서
▶ `sh -> csh -> tcsh -> ksh -> bash -> zsh`
   <span>
  。`echo $0`을 통해 현재 사용중인 `shell 프로그램`을 확인가능
   ![](../images/9b65e693bcabb96dcb1edb0f1b401e561a67dcd122e39f46b04101d304365ad1.png)
<span>
。`본셸 $ 계열`과 `C셸 % 계열`로 분리
▶ `root user`는 두 `계열` 모두 `#`

  
  
  
> **`shell`의 4대 기능**
<br>
>- `자동 완성` : 
。`tab 키`로 `자동 완성`
<br>
>- `명령행 편집` : 
。입력 중인 `명령행`을 `커서`의 `이동/삽입/삭제`로 편집 수행
  <br>
>- `명령어 히스토리` : 
。`위/아래 방향키`로 `이전 명령` 호출
>>- **`!!`** : 가장 마지막에 실행했던 `명령문`을 실행
>>- **`!문자열`** : 가장 최근에 `문자열`로 시작한 `명령문`을 실행
>>- **`!?문자열`** : 가장 최근에 `문자열`을 포함하고 있는 `명령문`을 실행
ex ) `!?al` : `al`을 포함하는 `명령`을 실행
>>- **`!n`** : 현재 `명령어`에서 `n번째` 이전의 `명령어`를 실행
>>- **`!-n`** : 현재 `명령어`에서 `n번째` 이전의 `명령어`를 실행
>>- **`history N`** : 최근 `명령어 N개` 출력
>- <br>
<br>
>- `앨리어스` : 
。자주 사용하는 `명령`을 `짧은 별명`으로 등록 가능
▶ `alias/unalias`로 관리
<span>
。`alias 별명='명령어 정의'`로 지정
>>- **`alias`** : 설정되어있는 `별명`을 확인
>>- **`unalias 별명`** : 지정된 `별명` 해제
>>- **`\명령어`** : 설정된 `alias`를 무시하고 원래 `명령`을 실행




  
  
> **`본셸` ( Bourne shell ) 계열 `Shell`**
。`$ : 본셸 계열`
>- **Bourne shell : `sh` : `/bin/sh`**
。`UNIX`의 기본 `shell`
▶ `벨 연구소`의 `스티븐 본`이 개발
<span>
。 아주 최소화된 `기능`들만 가지고 있으므로 주로 `shell`은 `bash`를 사용
<span>
       。주로 `Shell Script`의 `파일 형식`으로 많이 작성
<br>
>- **korn shell : `ksh` : `/bin/ksh`**
。`본셸`의 확장 버전
▶ `AT&T`의 `데이비드 콘`이 개발
<BR>
>- **Bash shell ( Bourn Again Shell ) : `bash` : `/bin/bash`**
。`GNU 프로젝트`에 의해 개발된 `본셸` 기반 `리눅스 표준 Shell`
▶ `브라이언 폭스`가 개발
<span>
。 `시스템 요구`에 적합한 많은 기능을 제공하여 기존의 `sh`를 대체
<span>
。`POSIX`와 호환
>> **`Bash`의 `Command Line` 단축키**
  。`Tab` : 명령자동완성
  。`Ctrl + c` : `Interrupt Signal`을 전달하여 실행중인 `프로세스`를 중단 
  `SIGINT`를 의미
   。`Ctrl + a` : `라인` 맨 앞으로 `커서` 이동
  。`Ctrl + e` :  `라인` 맨 뒤로 `커서` 이동
   。`Ctrl + r` : `history` 검색
>- <BR>
<br>
>- **Z shell : `zsh` : `/bin/zsh`**
。강력한 `히스토리` 기능을 제공하는 `Shell`
<br>
>- **Dash shell : `dash` : `/bin/dash`**
。`sh`의 대체품으로 사용되는 `POSIX 호환 Shell`
▶ `폴 팔스타드`가 개발
<SPAN>
。`debian / ubuntu 계열 리눅스 OS`의 `기본 시스템 Shell`




> **`C셸 계열`**
  。 `c언어 문법` 기반으로서 `% : C셸 계열`
>- **C shell : `csh` : `/bin/csh`**
 。`C언어 기반`의 `Shell`
▶ `빌 조이`가 개발
<br>
>- **tc shell : `tcsh` : `/bin/tcsh`**
。확장 `C Shell`로서 `Ken Greer`가 개발
<span>
。`BSD 계열`에서 사용





> **`시스템 계정` 용 `특수 Shell`**
<br>
>- **`/sbin/nologin`** : 
  。`로그인`을 차단하기 위한 `용도`로 사용되는 `특수 Shell`
▶ `시스템 계정` ( `데몬 계정` 등 )에 지정되는 `Shell`
<br>
>- **`/bin/false`**
。아무 동작도 하지 않고 즉시 종료하는 `로그인 차단 용도`의 `특수 Shell`






> **`shell 명령어`**
<br>
>- **`echo $SHELL`**
。`로그인` 시 부여받은 `Shell` 정보를 확인하는 `shell`
<br>
>- **`cat /etc/shells`**
。현재 `시스템`에서 사용할 수 있는 `셸`을 확인
<br>
>- **`chsh` ( change shell )**
。일반 `사용자`가 자신의 `Shell`을 변경하는 `명령어`
<span>
`chsh -l` : `list` : `/etc/shells`에 지정된 `Shell`들을 나열
`chsh -h -u` : `help/usage` : `명령어 사용법`과 가능한 `옵션` 설명 제공 
`chsh -s {셸경로}` : `shell` : `사용자`의 기본 `로그인 셸`을 `특정 셸`로 변경
▶ `chsh -s /bin/csh`
`chsh -v` : `version` : `shell`의 `버전`을 확인
<br>
>- **`usermod`**
。`root 계정`이 특정 `사용자 계정`의 정보를 변경 시 사용하는 `명령어`
▶ `관리자`가 특정 `사용자 계정`의 `shell` 변경 시 사용
<span>
`usermod -s {셸경로} {사용자계정명}`
ex ) `usermod -s /bin/bash user1`
▶ `user1`의 `기본 shell`을 `bash shell`로 전환




> **`Shell` `환경변수`**
>- **`SHELL`** : 현재 `로그인 셸 경로` ( `/bin/bash` 등 )
>- **`USER` / `LOGNAME`** : 현재 `로그인` 한 `사용자명`
>- **`HOME`** : 현재 `사용자`의 `홈 디렉토리` 경로
>- **`PATH`** : `명령어 검색 디렉토리` 목록 ( `:`로 구분 )
>- **`PWD`** : 현재 `작업 디렉토리`
>- **`MAIL`** : `사용자`에게 도착하는 `메일 파일 경로` ( `/var/spool/mail/사용자명` )
>- **`MAILCHECK`** : `메일`의 `수신 확인 시간 간격` ( `초 단위` )
>- **`TERM`** : `터미널 종류의 이름`
>- **`TMOUT`** : `로그아웃` 관련 시간 제어
>- **`LANG`** : `프로그램` 사용 시 기본 지원 언어
>- **`PS1`** : 
。`셸 기본 프롬프트`의 모양을 결정하는 `환경변수`
▶ `주프롬프트` - `사용자명`, `호스트명`, `현재 디렉토리` 등의 정보를 표시
>- **`PS2`** : `추가 입력`을 받기 위한 `보조 프롬프트`를 설정하는 `환경변수`
>- **`PROMPT`** : 현재 `프롬프트 형식`을 지정하는 `csh`에서 사용하는 `환경변수`
>- **`HISTSIZE`** : 현재 `Shell Session`의 `메모리`에 저장되는 `history 명령어` 갯수
>- **`HISTFILE`** : `History 파일`의 위치 ( 보통 `~/.bash_history`에 저장 )
>- **`HISTFILESIZE`** : `~/.bash_history`에 저장되는 `history 명령어` 갯수
  


> **`Shell`의 `환경설정파일`**
>- **`전역 환경설정 파일` : `/etc`**
<span>
> **`/etc/profile`**
。모든 `사용자`에 적용되는 `환경변수` 및 `시작 관련 프로그램`을 설정하는 `파일`
<span>
> **`/etc/bashrc`**
。모든 `사용자`에 적용되는 `alias`와 `함수`를 설정하는 `파일`
<span>
> **`/etc/profile.d`**
。몇몇 `응용 프로그램`들을 시작 시 자동 실행할 `스크립트 파일 경로`
<br>
>- **`지역 환경설정 파일` : `~/`**
<span>
**`~/.bash_profile`** :
。`일반 사용자`가 `PATH`와 같은 `환경변수`를 변경 시 사용하는 `지역 설정 파일`
<SPAN>
**`~/.bashrc`** : 
  。`별칭` ( alias )과 `bash`가 수행 시 실행되는 `함수`를 `지역적`으로 제어하는 `파일`
<span>
**`~/.bash_history`**
。`사용자`가 `명령`이나 `키보드`로 입력한 내용들을 `파일`로 모두 기록하는 `파일`
<span>
**`~/.bash_logout`**
。`로그아웃` 시 자동으로 실행되는 `스크립트`


