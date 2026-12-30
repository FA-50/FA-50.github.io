---
title: 'IP ( 루프백 IP ), ARP , Port  '
date: 2026-01-27 19:40:59 +0900
categories:
- 컴퓨터네트워크
tags: []
permalink: /posts/ip-cidr-subnet-mask-arp-port-5d8bca0b40f9/
math: true
render_with_liquid: false
velog_id: 4f0c5236-efd3-4094-af15-3d6d8ace8bff
last_modified_at: 2026-12-11 16:17:12 +0900
image:
  path: /assets/images/velog/7333b8da76ca0e48e48db02014d8a06bdd1fd438ef3d712dfdf7731709dcaacc.png
fa50_velog: true
fa50_links: {"Private-Network-CIDR": "/posts/private-network-cidr-b9eae213a6fc/", "컴퓨터네트워크-네트워크-계층": "/posts/velog-438af2e0e633/", "컴퓨터네트워크-데이터링크-계층": "/posts/velog-7233ff631dd3/"}
---
    
 > **`IP` (Internet Protocol )**
  。**`네트워크`( = `인터넷` ) 상 특정 `통신 Host`를 `식별`하기 위해 `라우터`에 의해 식별되는 `고유 식별자`**
  ex ) `웹페이지`를 호스팅하는 `Server Host`의 주소
  <SPAN>
 。`Public IP`는 `ISP`로부터 할당되어 제공됨
        <SPAN>
          。`장치 네트워크 인터페이스`를 구별하며 `고유값`으로 고정된 [MAC 주소](https://velog.io/@wjdtn747/%EC%BB%B4%ED%93%A8%ED%84%B0%EB%84%A4%ED%8A%B8%EC%9B%8C%ED%81%AC-%EB%8D%B0%EC%9D%B4%ED%84%B0%EB%A7%81%ED%81%AC-%EA%B3%84%EC%B8%B5)와 달리 **`IP 주소`는 수시로 변동이 가능**
  <span>
    。`IP Address`는 `계층구조`이므로 왼쪽에서 오른쪽으로 조사하면서 `IP Address`에 해당하는 `Host`가 어느 `네트워크`에 존재하는지의 정보를 획득가능.
    ▶ `CIDR Block`에서 좌측이 `네트워크 비트`, 우측이 `호스트 비트`로 구성된 이유
   <BR>
     **`IP` 종류**
     >- **`IPv4`** 
     ![](../images/7fd9231da53bc7c643f0a597e00063cd14ad6829fed5aab57c8ddab392674f8a.png)
    。`32 bits` = `4 byte`로 구성된 고정길이의 계층구조를 가지므로 되기 용이함
    ▶ `216.3.128.12`에서 각 `0 ~ 255`의 `1 byte`를 `.`으로 구분하며 약 $2^{32}$ = 43억개가 존재
     <span>
   。현재 전세계에서 거의 전부 사용중이므로 `Public IP`가 할당된 [사설망(Private Network)](https://velog.io/@wjdtn747/Private-Network-CIDR)와 `Private Network`내에서 통신용도의 `Private IP`로 구분하여 사용
       <span>
    。`IPv4 주소`와 `서브넷 IP주소`의 마지막 `byte`의 `0, 255`는 사용할 수 없다.
         ▶ `0 : 네트워크 주소`, `255 : 브로드캐스트 주소`로 할당되어 있으므로, 만약 `서브넷`이 `/28`인 경우, $2^4-2=14$개의 `IP주소`만 사용가능
>>- **`Public IP`**
       。`네트워크 계층`에서 `라우터`에 의해 `인터넷` 상에서 `Host`를 식별하는 `인터넷` 상의 `고유한 식별자`
       <span>
      。`Public IP`는 `유동 IP`로서 수시로 변화하는 특징이 존재
       <span>
   。`Public IP`를 통해 `호스트`의 지리적인 위치를 추정 가능
      <SPAN>
  **`A클래스`** : `0.0.0.0 ~ 127.255.255.255`
     。`네트워크 수`는 적고, `호스트 수`가 가장 많으므로, `대기업` 등에서 주로 사용   
        ▶ `네트워크 주소 : 8 bit`, `호스트 주소 : 24 bit`으로 구성
        ▶ `기본 서브넷 마스크` : `255.0.0.0`
        <span>
 **`B클래스`** : `128.0.0.0 ~ 191.255.255.255`
     。`네트워크 수`와 `호스트 수`가 적절히 균형되어 있으며, 중규모 조직에서 사용
        ▶ `네트워크 주소 : 16 bit`, `호스트 주소 : 16 bit`으로 구성
        ▶ `기본 서브넷 마스크` : `255.255.0.0`
          <span>
 **`C클래스`** : `192.0.0.0 ~ 223.255.255.255`
    。`네트워크 수`가 많고, `호스트 수`가 적으며, `소규모 조직`에서 사용
        ▶ `네트워크 주소 : 24 bit`, `호스트 주소 : 8 bit`으로 구성
        ▶ `기본 서브넷 마스크` : `255.255.255.0`
  <br>
 >>- **`Private IP`**
      。`Public IP주소`에 의해 식별되는 `Private Network` 내에서만 유일하게 식별되어 접근 가능한 `식별자`
       ▶ `외부 인터넷`과 직접 통신은 불가능하고 [NAT](https://velog.io/@wjdtn747/Private-Network-CIDR)을 통해 `Private IP주소`를 `Public IP주소`로 변환하여 사용
         <SPAN>
    。`Private IP`는 다른 `Private Network`의 `Private IP`와 동일한 `IP 주소`를 가질수도 있다.
           <SPAN>
     。`Private IP주소`는 고정된 `IP 대역`을 지님
             ![](../images/920707929221ab5b7cac294c9bb1bc4e47870efb6b34cea713c71da8d91e3165.png)
  >- <br>
       <BR>
>- **`IPv6`**
     ![](../images/d68b30e53d896441376ed5b79dbc45b83744bbf6696fc709cd5e121e1ce4a998.png)
       。`128 bits = 16 byte`로 구성된  고정길이의 계층구조
       <SPAN>
       。`IPv4`보다 약 $2^{96}$배 더 많으므로 `Private IP주소`가 따로 존재하지 않음.

   

> **`루프백 IP` ( Loopback IP )**
。자기 자신을 지칭하는 `IP 주소`
▶ 자신의 `컴퓨터`와 통신 시 사용하는 `IP 주소`로서 실제 `네트워크`를 통해 통신하지 않고, 내부 `Private Network`를 통해 통신 
<SPAN>
。대표 `루프백 IP` : `127.0.0.1`
  <BR>
 >- **`루프백 주소`**
  。`127.x.x.x`로 시작하는 `IP주소`
<BR>
  >- **`Localhost`**
  。`루프백 IP 주소`의 `도메인 이름`
           
           
           
   > **`ARP` ( Address Resolution Protocol )**
  。`IPv4 주소`를 기반으로 `MAC 주소`를 찾는 `프로토콜`
  ▶ `ARP`는 [라우터](https://velog.io/@wjdtn747/%EC%BB%B4%ED%93%A8%ED%84%B0%EB%84%A4%ED%8A%B8%EC%9B%8C%ED%81%AC-%EB%84%A4%ED%8A%B8%EC%9B%8C%ED%81%AC-%EA%B3%84%EC%B8%B5)의 `Routing Table`을 통해 결정된 다음 `hop`의 `IP 주소`에 대응되는 `MAC 주소`를 `조회`하는 역할을 수행
           >- **`ARP` 원리**
    ![](../images/9d5f1d4bdee0436c478f327b141b7b856294376f72a64d369d1f520c1736de54.png)
。`수신 Host`의 `IPv4` ( = `123.123.1.223` )에 해당하는 `Host`가 존재하는지 [링크 계층 스위치](https://velog.io/@wjdtn747/%EC%BB%B4%ED%93%A8%ED%84%B0%EB%84%A4%ED%8A%B8%EC%9B%8C%ED%81%AC-%EB%8D%B0%EC%9D%B4%ED%84%B0%EB%A7%81%ED%81%AC-%EA%B3%84%EC%B8%B5)에 `Frame`을 전송 
           <span>
 。이후 `스위치`에서 `네트워크 비트 : 123.123.1`에 해당하는 모든 `Host`에  `Broadcast`를 수행
           <br>
![](../images/54c1b15281785c5cba992da6472ea2eb2663c0df0757b9e800784e054e3b7980.png)
。수신한 `Host`가 `IP주소`에 해당되는 경우 `스위치`를 통해 송신한 `Host`에 `MAC 주소`와 함께 응답
           
           
           
           
>**`포트` ( Port )**
     ![](../images/7333b8da76ca0e48e48db02014d8a06bdd1fd438ef3d712dfdf7731709dcaacc.png)
    。`IP 주소`에 해당하는 단일 `호스트` 내 에서 실행되는 여러 `프로세스` 中 올바른 `프로세스`에게 `세그먼트`를 전달하고자 식별용도의  `16비트 숫자 주소`( `0 ~ 65535` )
   ▶ `전송계층`에서 수신한 `IP 패킷`을 `역캡슐화`하여 도출한 `세그먼트`의 `포트번호`를 통해 해당하는 `프로세스`의 `소켓`으로 전달
 EX ) `IP주소:포트번호` -> `127.0.0.1:8080`
             <span>
。 `OS - IPC`에서 `소켓`의 `파이프` 역할을 수행
<span>
  。 `도커 컨테이너`에서 `Port`는 `서비스`의  단위로 해석할 수 있다
   ▶ 단일 `IP Address`를 가지면서 각각 다른 `Port`를 가지는 다수의 `도커 컨테이너`를 가질 수 있으므로
<span>
。`TCP 포트`와 `UDP 포트`로 구분되며 각각 독립적
  ▶ `TCP:80`과 `UDP:80`은 서로 다른 `소켓`
<BR>
>- **`Well-Known Port`**
  。주로 ` 프로토콜` 별로 **사전에 지정되어 고정된 `포트`**
  ▶ `포트번호`가 불규칙적으로 변하면 사용자입장에서 사용이 어려우므로 **잘 알려진 `포트번호`**로 고정.
  <SPAN>
  。 `0 ~ 1023 포트` 까지는 `규약`으로서 주요 `프로토콜`이 선점하여 독점적으로 사용
   `HTTP : 80` / `HTTPS : 443` / `SSH, SFTP : 22` / `FTP : 20` / `SMTP : 25`
 <span>
   。`Default`로 설정된 값으로 사용자가 임의로 변경가능.
   <BR>
>- **`Registered Port`**
     。주로 `서버`로서 사용하는 `어플리케이션`에게 사전에 할당되어 고정된 `포트 번호`
     ▶ `1924 ~ 49151`
     <span>
    `MYSQL : 3306` / `톰캣 : 8080` / `React : 3000` / `pgsql : 5432` / `Vue : 5173`
  <br>
>- **`Ephemeral Port`**
   。`클라이언트`에서 사용하는 `포트번호`로 연결 시 마다 임의로 지정
   ▶ **`임시 포트`**로서 `포트번호`가 불규칙적으로 변경
   <span>
   。주로 `EC2 인스턴스`에서 `Host`로 `트래픽`을 전송 시 `Ephemeral Port`로서 임의의 `포트`를 선택하여 전송.
   
   
   
   
    
 > **`URI` 상 `포트번호`를 생략해도 되는 경우**
   。`웹 브라우저`는 보통 `http 프로토콜`에 대해서 `80 포트`, `https 프로토콜`에 대해서 `443 포트`로 전송하도록 기본적으로 설정되어 **해당 `포트`로 접근하는 경우 `포트번호`를 생략하고 `IP주소`만 입력하여 접근이 가능.**
▶ `https://www.naver.com:443/` = `https://www.naver.com/`
▶ `http://localhost:80/` = `http://localhost/`
 <SPAN>
   。단. `IP 주소` 상 `Host`의 다른 `서비스`의 `포트번호`로 접근할 필요가 있는 경우 별도로 명시
 ex ) `http://localhost:8080/`
  
> **`소켓`에서의 `포트`**
   。네트워크 통신을 수행할 **각 `프로세스`는 하나의 `소켓`**을 가진다
     ▶ `소켓`을 생성하는 경우 `Port Number`가 식별자로서 각각의 `소켓`에 할당됨
           ![](../images/be9a261f64aa6ed3101bdc957e4519b6072f8e68bca54e70c424c35d267609c2.png)
  。**`Socket` = `IP Address` + `Port`**
   ▶ **`IP Address` 번호**와 각 `Host`의 `프로세스`를 연결하는 `파이프` 용도의 **`Port`의 번호**를 조합하여 `네트워크`로 연결된 `Host`를 식별 후 `IPC`를 수행 
▶ `Pipe` = `Message Box` = `Port`
           <SPAN>
    ex) `www.google.com:8080`의 경우 `도메인 주소`를 `IP Addrss`로 변환 후 식별한 `서버컴퓨터`에서 `Port`를 통해 데이터를 요청 

           
           
           
           
           
           
           
           
           
           