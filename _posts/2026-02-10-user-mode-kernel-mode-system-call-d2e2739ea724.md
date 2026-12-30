---
title: 운영체제 모드 ( User Mode, Kernel Mode ) / System Call
date: 2026-02-10 13:16:04 +0900
categories:
- 운영체제
tags: []
permalink: /posts/user-mode-kernel-mode-system-call-d2e2739ea724/
math: true
render_with_liquid: false
velog_id: 7bd22228-b4ac-4b87-a009-f8bc3dd33286
last_modified_at: 2026-12-11 14:21:29 +0900
image:
  path: /assets/images/velog/a2a7bcc9f18fa6e25c4e680c30565aaf9e252a6ce0a7b09dde77d88942e4c8a0.png
fa50_velog: true
fa50_links: {"운영체제-운영체제-개념-및-구조": "/posts/velog-91e2da9f8554/"}
---

> **`운영체제`에서 구분되는 두가지 모드 ( Mode Of Operation )**   
    。`보안위협` 또는 `프로세스`의 부적절한 작업실행으로 인한 오작동을 방지하기 위한 용도로 `2가지 모드` ( `User Mode` / `Kernel Mode` )를 구분
    ▶ `커널`에서는 중요한 자원을 관리하므로 사용자가 `자원`에 쉽게 접근하지 못하도록 `Kernel Mode`로 따로 구분
    <span>
    。`프로세스`가 실행되는 동안 **`System Call`을 통해 `유저 모드`와 `커널 모드`를 반복적으로 넘나든다.**
  ▶ `프로세스`가 입출력명령어 실행 시 `System Call`을 호출하여 `OS`가 대리로 `커널모드`로 진입하여 작업을 수행
  ![](../images/a2a7bcc9f18fa6e25c4e680c30565aaf9e252a6ce0a7b09dde77d88942e4c8a0.png)
>![](../images/f664e7dbaf59064031559f8d2d72b29a2ffff637384191d04b26b3f4dfa6cd71.jpg)
 >- **`사용자 모드` ( User Mode )**
        。사용자가 `일반 응용프로그램`들을 사용하기 위해 접근하는 `영역`
  ▶ `코드작성` , `프로세스 실행 명령`등의 한정된 행위만 수행 가능
  <SPAN>
        。 `제한된 권한`으로 작동하여 `시스템 자원`에 접근이 불가능
      ▶ `HW`( `HDD` , `RAM` 등 )에 직접 접근 불가능
    <SPAN>
      。`오류`가 발생해도 `OS` 전체에 영향을 주지 않는다.
                  <SPAN>
 。`System Call`을 호출하여 `Kernel Mode`로 진입가능
    <BR>
      >- **`커널 모드` ( Kernel Mode )**
      。[Kernel](https://velog.io/@wjdtn747/%EC%9A%B4%EC%98%81%EC%B2%B4%EC%A0%9C-%EC%9A%B4%EC%98%81%EC%B2%B4%EC%A0%9C-%EA%B0%9C%EB%85%90-%EB%B0%8F-%EA%B5%AC%EC%A1%B0)을 통해 모든 `메모리`와 `명령어`에 접근이 가능하며 `시스템`을 제어하는 용도의 실행모드
     ▶ `CPU Schedulling` , `Memory Management` 등의 업무를 수행
   <SPAN>
     。모든 `시스템 자원`에 접근이 가능하는 `높은 권한`으로 동작
     ▶ `HW`( `HDD` , `RAM` 등 )에 직접 접근이 가능하며 입출력 작업 시 `커널모드`로 진입
     <span>
  。`User Mode`에서 `System Call`을 호출하여 접근 및 `System Call`을 처리할 경우 `User Mode`로 복귀

       
       
> **`특권 명령` ( = System Call )**
    ![](../images/87e1c027fe580ce5c35726b1e2e68cdad88f5b1bf01b2dfde01ba7caf9a43ab8.jpg)
  。`User Mode`의 `일반 프로그램`이 `커널 모드`에서만 사용가능한 `시스템 기능`을 안전하게 사용할 수 있도록 `OS`에게 `요청`하는 역할의 `표준 입출력 함수`
       <span>
。 `User Mode`의 `일반 프로그램`이 `Kernel`의 `함수`를 `System Call`을 통해 호출
▶ `System Call`은 `API`와 유사한 역할을 수행
     <BR>
>- **각 `OS`의 `System Call` 종류**
  ![](../images/e39238a05134bc8e1a8635b3293ad307a7d5fdf78a084926eaaf50321e0b8a9a.jpg)
     <BR>
      >- **기존 `System Call` 호출 방식**
  ![](../images/0e4bb8accf30cd8e8edc4ee5e0a35d6db5266e3d9afb01abedcf39e1aa6690c8.jpg)
    。`User Mode`에서 `Application`이 작업처리를 위해 `System Call : Open()`을 `System Call Interface`에 전달하여 `Kernel Mode`에 진입 후 `Kernel Mode`에서 제공하는 데이터와 기능을 활용해 코드에 명기된 작업을 처리 후 `System Call`이 처리 된 경우 `User Mode`로 복귀
     ▶ **일일이 프로그램의 작업처리할때마다 `Kernel Mode`로 진입 후 처리하고 `User Mode`로 복귀하는 과정을 코드로 기입하기에는 복잡하므로 보통 `라이브러리`를 사용한다.**
     <span>
  ex ) 파일을 `READ`하는 경우 `open()`을 통해 `Kernel Mode`로 진입 및 코드에 의한 작업을 수행하고 `close()`를 통해 `User Mode`로 복귀
     <br>
     >- **`standard C Library`를 이용한 `System Call` 처리**
![](../images/4286c1e2cf3f4d498ba3ebbc21bde883e14b208ca30db39187953203df1bb189.jpg)
  。기능을 구현하기위해  `User Mode`와 `Kernel Mode`를 진입 시 `System Call Interface`를 통한 `시스템 콜`을 일일이 코드를 작성하기보다, `standard C Library`의 함수를 사용하여 손쉽게 처리 가능
>>- **`standard C Library`**
       。`ANSI C Standard`에 의해 정의된 함수 모음
       <span>
       。기본적인 입출력, 문자열처리, 수학계산, 메모리관리, 에러처리 등 **다양한 기능을 수행하는 함수**를 제공
       ▶ 표준 라이브러리를 활용하는 경우 `User Mode`와 `Kernel Mode`에 진입하기위해`System Call Interface`를 통한 복잡한 `시스템 콜`을 일일이 구현하지 않고도 `standard C Library` 함수를 통해 프로그램 개발이 가능
       <span>
       。라이브러리의 이미 구현된 함수를 사용하여 개발시간 단축 및 코드품질을 증진
    <br>
>>- **`API` ( Application Programming Interface ) **
      。개발자가 프로그래밍에 필요한 사용가능한 `매개변수`와 `반환값`을 포함한 `함수`들의 집합을 명시
 ▶ 개발자는 `OS`에서 제공하는 코드라이브러리를 통해 `API`를 활용
      <span>
     。`API`를 구성하는 함수들은 개발자를 대신하여 실제 `System Call`을 호출
    ▶ `API 함수`호출과 `System call`을 호출하는 것은 강한 상관관계가 존재
  ▶ `System Call`을 호출하는 것 보다 `API`로 작업하는 것이 더 간단.
        <SPAN>
ex ) `Windows API` , `Java API` 등