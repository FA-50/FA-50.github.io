---
title: Linux - 권한 ( chown / chmod / umask / SetUID / SetGID / Sticky Bit )
date: 2026-12-08 13:56:45 +0900
categories:
- 리눅스
tags: []
permalink: /posts/linux---chown-chmod-umask-setuid-setgid-sticky-bit-fa9d3f9468b6/
math: true
render_with_liquid: false
velog_id: 31a8e2b8-d8d1-43b2-ae5b-4f0107a429fc
last_modified_at: 2026-12-21 08:29:46 +0900
---

> **`권한`**
。`파일` 또는 `디렉터리`에는 `권한 관리`를 통해 `특정 user`나 `그룹`에 속한 `user`가 `파일` 또는 `디렉터리`로 접근할 수 있는 권한을 지정할 수 있다.
         <span>
    。`ls -l`를 통해 목록조회 시 일반적으로 다음과 같은 양식이 도출
    `drwxrwxrwx  1 vagrant vagrant          0 Oct  1 05:36 vagrant`
 ▶ `파일타입` `권한정보` `링크수` `소유자` `소유그룹` `파일용량` `생성날짜` `파일명`
<span>
。`권한 대상`의 `파일/디렉토리` 여부에 따라서 `파일 권한`의 `첫 글자 : -`, `디렉토리 권한`의 `첫 글자 : d`로 시작.
▶ `파일 : -rwxrwxrwx`, `디렉토리 : drwxrwxrwx`
<span>
。`파일/디렉토리` 생성 시 기본적으로 `파일 : 666 (rw-rw-rw-)`, `디렉토리 : 777 (rwxrwxrwx)`의 `권한` 부여
▶ `umask`를 설정 시 해당 `권한 부여` 정도를 설정 가능
<br>
>- **권한정보**
         。해당 `파일 / 디렉터리`에 대한 `user/group/others`의 `권한정보`를 지시
         ▶ 총 9자리로 `3자리` 씩 끊어서 구분
         <span>
      ex ) `rwxr-xr-x`
           ▶ `파일소유자(user)권한` : `rwx`
           ▶ `그룹(group) 소속 사용자에 대한 권한` : `rx`
           ▶ `모든 사용자(other)에 대한 권한` : `rx`
           <span>
  ex)  `chmod 755 파일` 을 수행 시 `권한`이 `rwxr-xr-x`로 설정됨
     ▶ `user`에게는 모든 권한( `rwx` )을 부여하고 `group , other`에게는 `읽기 & 실행`( `rx` ) 기능만 부여
 >> **권한종류**
     。**`r`** ( Read ) : `파일`을 읽을 수 있는 권한
     。**`w`** ( Write ) : `파일`을 작성할 수 있는 권한
     。**`x`** ( Execute ) : `파일`을 실행할 수 있는 권한


> **`chmod` ( Change Mode )**
。대상 `파일` , `디렉토리`에 대한 `권한 주체`의 `사용권한`( `rwx` )을 변경 시 사용하는 명령어
  ▶ `권한`을 부여하는 방법으로 `숫자적 표기법`과 `기호적 표기법`이 존재
 ![](/assets/images/velog/c975c8df1fb5f60a5efab393a0d466fb2fefac78f34abb85bf0ebd74a263acce.png)
。 `chmod 444` 부여 시 `r--r--r--`로 부여됨을 확인가능
  ▶ `user`, `group`, `others` 모두 읽기만 가능하며 삭제가 불가능하여 `삭제`를 수행 시 `root 권한`으로 삭제를 수행해야함. 
<br>
>- **숫자적 표기법** 
。해당 `파일`에 대한 `소유자 / 그룹 / 기타`의 `권한`을 설정
▶ `r : 4` , `w : 2` , `x : 1`
<span>
`chmod {소유자}{그룹}{기타} {파일/디렉토리}`
ex ) `chmod 754 a.txt`
▶ `소유자` : `7` : `rwx`의 권한 획득
▶ `그룹` : `5` : `r-x`의 권한 획득
▶ `기타` : `4` : `r--`의 권한 획득
  <span>
 ex ) `user` , `group` , `other` 모두 모든 권한( `rwx` )을 부여
  ▶ **`chmod 777 파일명`** : `rwxrwxrwx`
<br>
>- **기호적 표기법**
。해당 `파일`에 대한 `권한주체`의 `권한`을 변경
▶ `연산자 + / - / =`를 통해 권한 제어
    <span>
`chmod {권한주체}{연산자}{권한} {파일/디렉토리}`
    ▶ `권한주체` : `u : user` , `g : group` , `o : others`
    ▶ `연산` : `+ : 권한추가` , `- : 권한제거` , `= : 권한설정`
    ▶ `권한` : `r : read`, `w : write` `x : execute`
<span>
  ex )  `group`에게 `read` 권한 제거
  ▶ **`chmod g-r 파일명`**
  ex )  `user`에게 `rwx`로 정확히 설정
  ▶ **`chmod u=rwx 파일명`**
![](/assets/images/velog/030aa50f760cd14955fcd2fe3258a58019e1e7ddb21ee9b854d49053ea26caed.png)
▶ `others`에 `read 권한`이 제거됨을 확인 가능

   
  >**`chown` ( Change Owner )**
。`파일/디렉토리`의 `소유자 / 소유그룹`을 설정하는 `명령어`
<span>
。 `소유자명`을 `/etc/passwd`, `그룹명`을 `/etc/group`에서 찾아서 `번호`( `UID/GID` )로 변환 후 적용
<span>
`chown {옵션} {소유자}{:소유그룹} {파일/디렉토리}`
  ex ) 
`소유자` 설정 시 : `chown user1 test.txt`
`소유그룹` 설정 시 : `chown :group1 test.txt`
`소유자/소유그룹` 설정 시 : `chown user1:group1 test.txt`
 >> **`chown` 옵션**
>>- **`-R`**
。해당 `디렉터리`의 `하위 디렉터리/파일` 까지 `재귀적`으로 변경하는 `옵션`
 `chown -R user1 userFolder`
<BR>
>>- **`-h` ( Symbolic Link )**
。`심볼릭 링크` 자체의 `소유권` 변경
<span>
。`Symbolic Link` : `원본파일`이나 `디렉토리`의 `경로`를 참조하는 `특수 파일`
  
 
  
  
  
  
> **`chgrp` ( Change Group )** 
  。해당 `파일`의 `소유그룹`을 설정하는 `명령어`
▶ `chown : 소유자/소유그룹 설정` 과 달리, `소유그룹`만 변경
<span>
`chgrp {옵션} {소유그룹} {파일/디렉토리}`



> **`umask` ( User Mask )**
。`파일/폴더` 생성 시 부여될 `기본 권한`에서 `회수`할 `권한`을 설정하는 `명령어`
<span>
。`파일/디렉토리` 생성 시 기본적으로 `파일 : 666 (-rw-rw-rw-)`, `디렉토리 : 777 (drwxrwxrwx)`의 `권한` 부여
▶ `umask`를 설정 시 해당 `권한 부여` 정도를 설정 가능
<span>
`umask {회수할권한}`
<span>
ex ) `umask 022`
`파일 / 디렉토리` 생성 시 `기본 권한`에서 `그룹 / 기타`의 `쓰기 권한`을 회수 
▶ `파일` : `666 - 022 = 644` : `-rw-r--r--`
▶ `디렉토리` : `777 - 022 = 755` : `drwxr-xr-x`

  
  
  
>**`특수권한`**
。`일반 권한` (`r / w / x`)만으로 부족할 때 사용하는 `추가 권한`
▶ `실행권한 승격` / `그룹 상속` / `삭제 제한` 등의 `예외 규칙` 설정 시 사용
<SPAN>
。`s` : `특수권한` ( `SetUID / SetGID` )과 `실행권한` ( `x` ) 모두 존재
<span>
。 `S` : `특수권한`만 존재하며 `실행권한`이 존재하지 않음.
  <br>
>- **`SetUID` : `4`**
。`파일`에 설정하여 `파일 소유자 권한`으로 동작하도록 설정
▶ `실행한 사용자 권한`이 아닌, `파일 소유자 권한`으로 동작
<SPAN>
。`사용자 권한`의 `x 위치`에 `s / S`가 존재하면 `SetUID`가 적용된 상태
▶ `-rwsr-xr-x`
<br>
>- **`SetGID` : `2`**
。`파일/디렉토리`에 설정하여 `그룹 권한`으로 동작하도록 설정
<span>
。`디렉토리`에 설정 시 내부에서 생성한 `파일/디렉토리`의 `그룹`을 `부모 디렉토리 그룹`으로 `상속`하도록 설정
<SPAN>
。`그룹 권한`의 `x 위치`에 `s / S`가 존재하면 `SetUID`가 적용된 상태
▶ `-rwxr-sr-x`
<br>
>- **`Sticky Bit` : `1`**
。`파일/디렉토리`에 설정하여 `파일 삭제`를 제한하도록 설정
▶ 오직 `파일/디렉토리 소유자`, `root 계정`만 삭제 가능하도록 설정
<span>
。`기타 권한`의 `x 위치`에 `t / T`가 존재하면 `Sticky Bit`가 적용된 상태
▶ `drwxrwxrwt`
>> **`특수 권한` 부여 방법**
>>- **`숫자적 표기법`** 
`chmod {특수권한}{사용자}{그룹}{기타} {파일/디렉토리}` 
<span>
 ex ) `chmod 4755 /usr/password`
▶ `SetUID : 4`를 설정하여 `일반 사용자`도 `비밀번호 변경` 가능하도록 설정
<SPAN>
ex ) `chmod 2775 /project`
▶ `SetGID : 2`를 설정하여 내부에서 생성된 `파일`의 `그룹`을 `/project`의 `그룹`으로 자동으로 `상속`하도록 설정
 <span>
ex ) `chmod 1777 /tmp`
▶ `Sticky Bit : 1`을 설정하여 `/tmp`에서 타인의 파일에 대한 `삭제` 방지
<span>
ex ) `chmod 3770 /project`
▶ `3 = 2 + 1`로 `SetGID / Sticky Bit` 설정
<br>
>>- **`기호적 표기법`** 
  。`SetUID` : `chmod u+s 파일명` 
。`SetGID` : `chmod g+s 파일/디렉토리명`
。`Sticky Bit` : `chmod +t 디렉토리명`
