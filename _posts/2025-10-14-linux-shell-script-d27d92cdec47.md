---
title: Linux - Shell Script
date: 2025-10-14 12:47:23 +0900
categories:
- 리눅스
tags: []
permalink: /posts/linux-shell-script-d27d92cdec47/
math: true
render_with_liquid: false
velog_id: 47a2f78c-9a3f-4e10-b186-bab85c89af0a
last_modified_at: 2026-12-11 16:24:45 +0900
image:
  path: /assets/images/velog/f707e49661516adafcfdbb8130aba5fbf2afc71ac3ab54ca65acec580c1227aa.png
---

> **`Shell Script`**  
> 。`Shell` 또는 `CLI` 상에서 일련의 작업들을 한번에 실행하기 위한 `Linux 명령어`들을 포함하는 `Script`  
> ▶ `Script` 단위로 실행이 가능
>
> 。`Shell Script` 실행 시 `shell`에 해당 `/경로/script파일`만 입력  
> ▶ `현재 경로 : ./script파일`
>
> 。`if , else` 등의 `분기처리 / 반복`이 가능
>
> 。`shell script` 내 `변수` 선언 및 사용 시 `"$변수명"`을 통해 호출  
> ▶ `변수 선언` 시 `변수명=값`으로 붙여서 선언  
> ▶ `변수값 변경` 시 `let 변수명=값`
>
> ```shell
> file_name="test.txt"
> // 파일이면 true
> if [ -f "$file_name" ]; then
> ```

> **`Shell 변수` 사용법 ( 선언 / 참조 / 해제 )**
>
> > **변수 선언 : `변수명=값`**  
> > 。`공백`을 넣으면 안됨.
> >
> > 。`지역변수` : `변수명=값`  
> > ▶ `set 명령어`로 확인 가능  
> > 。`전역변수` : `export 변수명=값`  
> > ▶ `env 명령어`로 확인 가능
>
> > **변수 참조 : `echo $변수명`**  
> > 。`변수명` 앞에 `$`를 붙여서 `값 출력`
>
> > **변수 해제 : `unset 변수명`**

> **`Shell 변수` 관련 `명령어`**
>
> > **`set`**  
> > 。선언된 `변수` 및 `함수`를 출력하는 `명령어`  
> > ▶ `-o` / `+o` : `셸 옵션` 활성화 / 비활성화
> >
> > 。`지역 Shell 변수` / `전역 환경 변수` / `함수`를 모두 출력
>
> > **`env`**  
> > 。현재` Shell Session`의 `전역 환경변수` 출력 및 변경된 환경에서 `명령`을 실행하는 데 사용하는 `명령어`
>
> > **`printenv 환경변수명`**  
> > 。현재 `Shell 환경`의 `환경변수`들을 출력하는 `명령어`
>
> > **`export 변수명=값`**  
> > 。`Shell 변수`를 `환경변수`로 등록하는 `명령어`
>
> > **`unset 변수명`**  
> > 。지정된 `Shell 변수`를 제거하는 데 사용하는 `명령어`
>
> > **`readonly 변수명`**  
> > 。`변수`를 `읽기 전용`으로 선언  
> > ▶ `값 변경` 불가

> **`예제`**
>
> ```
>   vim testpractice.sh
>   -----------------------
> echo "script practice start"
> mkdir ~/mydir
> cd ~/mydir
> echo "hello world1" > file1.txt
> echo "hello world2" > file2.txt
> cp file1.txt file1_backup.txt
> mv file2.txt ./file2_rename.txt
> echo "script practice complete"
> ```
>
> ![](/assets/images/velog/bb2889bfaa9f448dfcc597f6060a33026ef992a2ea3a835fa281d0039cc76cdd.png)

> **`조건문`**  
> 。`[ 조건 ]`처럼 조건 양옆에 띄어쓰기를 해야하고, `];`로 처리.
>
> ```
> if [ 조건 ]; then 
>   실행할명령
> elif [ 조건 ]; then 
>   실행할명령
> else 
>   실행할명령
> fi
> ```
>
> ```shell
> filename="file1.txt"
> if [ 3 -lt 2 ];
> then echo "success1"
> elif [ -f "$filename" ];
> then
> echo "success2"
> cat "$filename"
> else
> echo "process end"
> fi
> ```
>
> ▶ `현재디렉터리/file1.txt` 내용 출력
>
> > **`조건`** :
> >
> > > **`대소비교`** :  
> > > 。`"$파일명1" -gt "$파일명2"` : `파일명 1 > 파일명2` ,  
> > > 。`"$파일명1" -lt "$파일명2"` : `파일명 1 < 파일명2`
> >
> > > **`Type여부`** :  
> > > 。`-f : 파일` , `-d : 디렉터리`  
> > > ▶`파일`이면 `true` : `-f "$파일명"`

> **`반복문`**
>
> ```shell
> for 변수 in {항목들}
> do
> 반복할명령들
> done
> ```
>
> 。`항목` : `{1..100}` : 1부터 100까지
>
> ```shell
> rm -f /home/vagrant/result.txt
> filename="/home/vagrant/result.txt"
> sum=0
> for i in {1..10}
> do
> let sum=sum+i
> echo "hello world$i" >> "$filename"
> done
> echo "sum : $sum"
> ```
>
> ![](/assets/images/velog/3ede438e28848c57758c791cb1489d58dea6d454991ca2c020fbcae51478cba6.png)

> **`현재디렉터리`의 `파일 / 폴더 / 그외 파일` 갯수 출력하기**
>
> ```shell
> file_count=0
> dir_count=0
> other_count=0
> for i in *
> do
> if [ -f "$i" ]; then
> let file_count=file_count+1
> elif [ -d "$i" ]; then
> let dir_count=dir_count+1
> else
> let other_count=other_count+1
> fi
> done
> echo "$file_count , $dir_count , $other_count"
> ```
>
> ▶ 현재 디렉터리의 `파일 수, 폴더 수, 그외 파일 수` 출력