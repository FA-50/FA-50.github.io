---
title: '컴퓨터 네트워크 - Application Layer : DNS'
date: 2025-08-12 23:52:27 +0900
categories:
- 컴퓨터네트워크
tags: []
permalink: /posts/application-layer-dns-64775d251c94/
math: true
render_with_liquid: false
velog_id: b6359848-318e-471c-95af-ad1fabf8a087
last_modified_at: 2026-12-11 17:07:48 +0900
image:
  path: /assets/images/velog/a118ef63055b1b40fa8de4376907216f976c967982e421c81cc7e60278a3aca0.png
fa50_velog: true
fa50_links: {"IP-CIDR-Subnet-Mask-ARP-Port": "/posts/ip-cidr-subnet-mask-arp-port-5d8bca0b40f9/"}
---
> **`host name`**
。`인터넷` 상에서 `Host`를 식별하는데 사용하는 `식별자` 중 하나
▶ 일반적으로 `웹서버명` / `도메인` / `IP Address`를 사용 
ex ) `www.facebook.com`
<span>
。`host name`는 사람이 기억하기 용이하지만, 위치에 대한 정보를 제한적으로 제공하며 가변길이의 `알파뉴메릭`으로 구성되어 `라우터`에서 처리하는데 어려움이 존재.
  ex ) `www.eurecom.fr`의 `host name`는 `프랑스`에 존재하는것 외의 자세한 위치정보를 제공하지 않음. 
▶ 이러한 이유로 **`인터넷` 상 `Host`는 `32bit`의 `IP Address`를 통해 식별**
    
  
> **`DNS` ( Domain Name System )**
。`Host name`을 `Domain name`으로서 [IP주소](https://velog.io/@wjdtn747/IP-CIDR-Subnet-Mask-ARP-Port)로 `Mapping`하는 `어플리케이션 계층 프로토콜`
 ▶ 사용자가 `Domain name`을 `브라우저`에 입력 시 이를 `네트워크`가 자동으로 `매핑`된 `IP주소`로 변환하여 `브라우저`에게 제공하여 해당 `IP주소`로 접속하도록 설정
<SPAN>
。`DNS`는 `UDP 프로토콜`을 활용
  <SPAN>
  。`Host name`을 기반으로 `매핑`된 `IP 주소`를 `DNS Query` 하는 경우 여러 `DNS 서버`를 거쳐서 `책임 DNS 서버`에서 찾은 후 `사용자`에게 `응답`
    ▶ `Local DNS name server -> Root DNS Server -> TLD DNS Server -> 책임 DNS Server` 를 거친다.
    <span>
  。각 `DNS Server`는 `DNS`의 `분산 계층 데이터베이스`로서 구현
     ▶ 각각의 `DNS Server`는 `Host name`를 `IP Address`로 `Mapping` 하기위한 `DNS 레코드` ( Resource Record )를 저장
    <span>
 。`DNS 프로토콜`은 `Port 번호 : 53`으로서 `트랜스포트 계층 프로토콜`로서 `UDP`를 사용
    <span>
 。사용자가 `웹브라우저`의 `주소`에 `Host name`을 입력하면 `DNS`에 의해 `Mapping`된 `IP Address`로 변환되어 `Port번호 : 80`과 함께 해당 `HTTP Server`의 `웹페이지`로 이동
       <br>
            >- **`DNS Query`**
      。제시된 `도메인`에 해당하는 `IP 주소` 정보를 요청하는 `질의`
  <BR>
  >- **`Domain name`**
 。**`Host name` $\in$ `domain name`**
   <span>
    ex ) `Host name` ( = `www.google.com` )은 `Domain name` ( = `google.com` )에 속한다.
     <BR>
>-  **`서브 도메인`** :
       。`Domain` 앞에 추가적으로 붙은 추가문자열 `Domain`
        ( `prod.example.com`,  `dev.example.com`에서 `prod, dev`에 해당 )
<span>
。보통 `브라우저`에 `도메인주소` ( `naver.com` )으로 접속 시 자동으로 `www.naver.com`으로 접속
▶ `브라우저`는 암묵적으로 `www`가 축약되었다고 판단.
<br>
  >- **`APEX 도메인`**
  。`Domain name` 중 `서브 도메인`이 없는 순수한 `최상위 도메인`
    ex ) `example.com`

      
     
     
     
     
     
     
     
     
     

       

          
 > **`DNS`가 제공하는 서비스**
      >- **`Domain name`를 `IP Address`로 변환**
      。`Domain name`으로 mapping한 `IP Address`로 변환.
      <br>
      >- **Host Aliasing**
      。복잡한 `host name`를 가진 `Host`에게 `별칭`( alias name )을 부여
      ex ) `relay1.west--coast.enterprise.com`의 `host name`을 가진 `Host`에게 `www.enterprise.com`이라는 별칭을 부여
      ▶ `별칭`으로 접속 시 원본 `Host name`로 `transfer`
      <span>
       。`별칭` 부여 시 원본 `host name`는 `canonical hostname`라고 한다.
 <br>
        >- **MailServer Aliasing**
  。복잡한 `Host name`를 가진 `Mail Server`에 `별칭`을 부여
       <br>
>- **Load Distribution**
       。동일 서비스를 제공하는 **여러개의 `Server Host`의 각각의 `IP Address`를 단일 `Host name`으로 설정**하여 `Traffic`을 분산
        ▶ 복수의 `Client`가 `Host name`를 입력하여 `HTTP Request` 하면, `DNS Server`는 동일한 `Host name`를 가지는 `IP Address 집합`의 `IP Address`를 각각 순환하면서 `Client`에게 응답하여 `Traffic`을 분산
      
        
   

      
        
        
      
> **`DNS`의 `분산 계층 데이터베이스` 구조**
 。각 `DNS Server`는 `DNS`의 `분산 계층 데이터베이스`로서 구현되어 `최상위 도메인`으로부터 차례대로 `계층구조`로 구성
        <span>
    。**`Host name`를 `IP Address`로 `Mapping` 하기위한 `DNS 레코드` ( Resource Record )은 마지막 `계층` ( = `Authoritative DNS Server` )에 보관**
▶ `Local DNS name server`로부터 전달된 `DNS Query`를 최상위 `DNS Server`에서 시작하여 하위 `DNS Server`로 차례로 전달하여 `IP Address`를 획득하는 구조로 설정됨
![](../images/62d1f7c8b63a4ca05856e74642273467b55be1f778024665a5523b9cae5c1e37.png)
 。`DNS Server`는 3개 계층의 `Name Server`들로 `계층적 구조`로 구분
          <br>
 > **`DNS`가 `분산계층 DB`인 이유?**
>- **모든 `HTTP 요청`에 포함되는 `domain name`에 대해 `매핑`되는 각각의 `IP주소`를 `응답`하므로 매우 큰 규모의 `요청`이 전세계적으로 동시 수행됨**
    。현재 약 `3억 6천만개`의 도메인이 존재.
          ▶ `데이터베이스`를 `계층적 구조`로 구분하여 `트래픽`을 효율적으로 처리하도록 설계
       <BR>
     >- ** `Single point of failure`**
      。`DNS`는 `Network Application`에서 필수적인 `프로토콜`
 ▶  `Centralized DB`인 경우 고장 발생 시 `Host name to IP Address`가 되지않아 어떠한 `Network Application`도 실행할 수 없다
      <br>
      >- **`Centralized DB`인 경우 모든 `Request`와 `Response`가 한 곳으로 집중되어 `traffic volume`이 매우 커진다**   
          
         
         
> **`DNS`의 `분산 계층 데이터베이스` 구조**
  > **`Name Server`( NS )**
       。`DNS Resolver`에서 전달된 `DNS Query`를 `Zone File` 기반으로 검색 후 `IP주소`를 응답하는 용도의 서버 
<span>
  。`Domain name` : `lecture.aws.kr.{}`
       ▶ `{}` : `DNS Root` : `DNS Root Server`에서 확인
       ▶ `kr` : `Top Level Domain` : `TLD DNS Server`에서 확인
       ▶ `aws` : `도메인` : `Authoritative DNS Server`에서 확인
       ▶ `lecture` : `서브도메인` 
<span>
。**하나의 `도메인주소`에 대해서 여러 `서브도메인`을 정의함으로써, 여러 `IP 주소`를 등록하는 `확장성`을 가질 수 있다.**
▶ `big-interger.com`의 `도메인주소`는 `www.big-integer.com` / `dev.big-integer.com` / `prod.big-integer.com` / ... 의 다양한 `도메인주소`를 가질 수 있음.
▶ `단일 도메인 주소`에 대해서 `수백개 IP`를 정의할 수 있다.
  ![](../images/545297e12dac6dafc1285afea662318f229d50393c8a74bd2d003d6fb70acc31.png)
<span>
>- **`Root DNS Server`**
 。최상위 `DNS Server`로서 모든 `최상위 레벨 도메인`별 `TLD DNS Server`의 `Hostname`를 가진 `Zone File`을 저장
  ▶ 전세계에 13개의 논리적 큰범위로 구성
        <span>
。`Local Network`의 `Local DNS name server`로부터 `DNS Query`를 전달받은 후 `Host name`의 `최상위 레벨 도메인`( = `TLD` )에 해당하는 `TLD DNS Server`의 `IP 주소`를  `DNS Resolver`에게 return
![](../images/f926026fe12813706b49ec72ae545ac0623df5c092306d364866c5e451b02cd6.png)
   ex ) `host name : google.com`에 대한 `DNS Query`를 전달 받은 후 `.com`을 관리하는 `TLD Server`의 `IP Address`를 return.
<br>
>-  **`TLD DNS Server` ( Top Level Domain )** 
      。`.com` , `.org` , `.edu` , `.kr , .uk , .fr` 같은 기업 , 기관 및 국가별 `최상위 레벨 도메인`에 대한 각각의 `DNS Server`
    ▶ 해당 `TLD`들은 해당 `기관`에서 관리
 ex) `.kr`은 `KISA`에서 관리
        <span>
。**`TLD DNS Server`는 해당 `최상위 레벨 도메인`의 기관별 `Authoritative DNS Server`의 `Hostname`를 가진 `DNS Record`( `Type = NS` )를 저장**
     ![](../images/7fe821e94b18348c7e53b59c06fe02a5894eca1a21b21e671cdee10305a38f49.png)
 ▶ `DNS Query`의 `Domain name`에 대한 `Domain`을 가지는 `Authoritative DNS Server`의 `IP 주소`를 `DNS Resolver`에게 반환하는 역할을 수행
        <SPAN>
     。`최상위 레벨 도메인 : .com`을 관리하는 `TLD Server`들은 `Network Solution`에 의해 관리
       ▶ `.edu : Educause` , `.kr : 한국인터넷정보센터`
        <br>
>- **`Authoritative DNS Server`**
     。 기관별로 가지는 특정 도메인 ( `yahoo.com` 등 )을 담당하는 `DNS Server`로서 실제 `DNS Record`가 저장되는 `Name Server`
   ▶ ``TLD DNS Server``에 `책임 DNS 서버`를 등록 시 `Client`에서 `DNS Query`를 통해 도달 가능
          <span>
  。 `기관 네트워크` 내에 속한 모든 `Host`의 `Hostname-to-IP Mapping` 정보를 포함하는 `DNS Record`( `Type = A` )를 저장
            ![](../images/43768d4db71e48ef0700313b128c0b35767917db633cd9d2058b494facb2b282.png)
     ▶ 최종적으로 `DNS Query`에 해당하는 `Host name`에 해당하는 `DNS Record`를 `Client`에게 전달하여 `IP Address`를 제공
       <span>
      ex ) 서울시립대의 `책임 DNS Server`는 `www.uos.ac.kr` 을 담당    
   >>- **`Local DNS name server = default name server = proxy`**
        。`DNS 3가지 계층구조`에 속하지 않는 `DNS name Server`
      <span>
        。각각의 `Local Network` ( ex. `residential ISP` , `company` 등)에 하나 씩 설치되어 **`Local Network` 내 모든 `Host`에서 `DNS Query`를 해당 `Local DNS name server`로 전송하도록 설정**
  ▶ 이후 해당 `DNS name server`가 `DNS Query`의 `Host name`에 대한 `Mapping` 정보를 가진 경우 해당하는 `IP Address`를 return
 ▶ `Mapping` 정보를 가지지 않는 경우 `DNS Query`를 `DNS Server 계층`으로 전달
        <span>
  。`Web Cache`와 유사한 역할을 수행
       <BR>
 >>- **`DNS Resolver`**
     。`클라이언트`와 `Name Server` 사이에 위치한 `서버`로서 `클라이언트 요청`에 따라 `IP주소` 등의 정보를 확보하는 역할을 수행
    ▶ 일반적으로 `ISP`에서 관리
          <SPAN>
     。각 `DNS Resolver`에는 `Root DNS Server`들의 `IP 주소`가 `하드코딩` 
          

          
          
          
> **`DNS Query`를 처리하는 방식**
  。어떤 `Host`가 `Local DNS name server`를 통해 `Host name : www.amazon.com`의 `DNS Query`를 `DNS Server 계층`으로 전달하는 경우
          <span>
    >0.  **`클라이언트`가 `DNS Resolver`에 `DNS Query`를 전달**
          <span>
     >1. **`DNS Cache` 확인**
。`Host`가 최근에 방문한 `host name`의 `IP 주소`를 `Local DNS name server`의 `캐시`에 저장했는지 확인
      ▶ `캐시`에 없는 경우 다음 방법들을 수행
          <br>
   >2-A **Iterative Query**
 。각 `DNS Query` 전송 시 `DNS 계층 서버` 별로 한번 씩 `송수신`하면서 `Root DNS Server IP주소` -> `TLD DNS Server IP주소` -> `Authoritative DNS Server IP주소` -> `Domain name에 해당하는 IP주소` 순서대로 각각 `IP 주소`를 획득 및 접근
![](../images/ea10ef28a9d23cd35e93d5f7b65c9b6d36803dc40e2f05dd6b12ff74236c35c7.png)
1. `Local DNS name server`가 우선 `Root DNS Server`에 `DNS Query` 전달 시 **`.com`을 관리하는 `TLD DNS Server`의 `IP Address`를 `DNS Resolver`에게 return**
        <br>
2. 이후 `Local DNS name server`가 해당 `TLD DNS Server`에 `DNS Query` 전달 시 **`amazon.com`의 `도메인`을 가지는 기관의 `Authoritative DNS Server`의 `IP Address`를 `DNS Resolver`에게 return**
        <br>
3. 이후 `Local DNS name server`가 해당 `Authoritative DNS Server`에 `DNS Query` 전달 시 **`www.amazon.com`에 대해 `Mapping`된 `IP Address`를 return**
          <br>
 4. 최종적으로 `IP Address`를 획득한 `Local DNS name server`는 `Host`에게 `IP Address`를 전달
          <BR>
    >2-B **Recursive Query**
![](../images/a2e9589973cc21bb6e03dd32a309ad84936df78110f101c0d540fbfedca3fc7d.png)
。`Local DNS name server`가 `Root DNS Server`로 `DNS Query` 전달 시  `TLD DNS Server -> Authoritative DNS Server` 순으로 하위 `DNS Server`에 직접 접근하여 `IP Address`를 획득하여 `Local DNS name server`에게 return.
<span>
  。`Recursive Query`의 경우 상위 `DNS Server`일수록 `Work Load`가 더욱 큰 단점이 존재 
  <BR>
>3 **`Host`로 `응답`된 `IP 주소`를 받아서 연결**
        
> **`DNS 캐싱`( DNS Caching )**
  。`DNS`는 각 `DNS 구조`를 통하여 `DNS Query`가 전달되면서 발생하는 `Delay`를 감소시키기 위해 `Caching`을 사용
  <SPAN>
 。`Local DNS name server`의 경우 보통 각 `최상위 도메인` 별 `TLD DNS Server`의 `IP Address`를 `Caching`하여 차후 `DNS Query`를 수행 시 해당 정보를 참조
  ▶ `Root DNS Server`를 거치지 않고 바로 `TLD DNS Server`로 `DNS Query`를 전달가능
  <span>
 。보통 `Authoritative DNS Server`에서 `IP Address`를 `DNS Client`에게 `DNS 레코드`를 응답 시 `TTL`를 마킹하여 전달
   ▶ `캐싱`한 `IP Address`가 `Outdated`되는것을 방지하기위해 `TTL` 시점까지만 `캐싱`하도록 설정
    
    
    
     
              
              
    
 > **`DNS 레코드`( `RR` : DNS Resource Record )** 
    。각 `DNS Server`는 `Domain name`을 `IP Address`로 `mapping` 하기위한 **`레코드`**를 저장하며 하나 이상의 `레코드`를 가진 `DNS Message`로 `DNS Client`에게 응답
    <br>
  >- **`Domain Zone`**
     。`Domain`의 정보를 포함하는 `DNS Record 집합`
       ▶ `www.practice.kr` , `lecture.aws.kr` 등
      <br>
       >- **`Zone File`**
        。`Domain Zone` 정보를 저장한 `DB` 역할의 `텍스트 파일`
    <BR>
>- **`DNS 레코드` 종류**
    <SPAN>
`DNS 레코드 Format` : `( Name, Value, Type, TTL )`
    <SPAN>
    。`DNS 레코드`는 `필드`를 포함하는 4개의 `Tuple`로 구성
      ▶ `Name`과 `Value`는 `Type`에 의해 정의됨
   >> **`DNS 레코드` Field 종류**
    >>- **`TTL` ( Time To Leave )**
      。`레코드`의 생존기간
      ▶ `캐시`에서 제거되는 시간을 설정
    <br>
      >>- **`Type`**
      。`DNS 레코드`의 `Type`을 지정하여 `Name`과 `Value`를 결정
      >>>- **`Type = A`**
		`Name = 호스트이름` , `Value = IP Address`
      <SPAN>
        。`Host name`에 대한 `IPv4 주소`의  `Mapping`을 제공
        ▶ 주로 `Authoritative DNS Server`에서 사용하는 `DNS 레코드`
        <br>
    >>>- **`Type = NS`**
		`Name = 도메인이름` , `Value =  Authoritative DNS Server의 호스트이름`
        <span>
      。`Domain`에 대한 해당 도메인을 관리하는 기관의 `Authoritative DNS Server`의 `Host name`를 제공
      ▶ 주로 `TLD DNS Server`에서 사용하는 `DNS 레코드`
      <br>
   >>>- **`Type = CNAME`**
    `Name = 별칭 호스트이름` , `Value = 정식 호스트이름`
          <SPAN>
      。해당 `Alias Hostname`를 지닌 `Host`에 대한 실제 `Canonical Hostname`를 제공
            <br>
   >>>- **`Type=MX`**
`Name = 메일서버의 별칭 호스트 이름` , `Value = 메일서버의 정식 호스트이름`
            <SPAN>
  。`메일서버`에서 해당 `Alias Hostname`를 지닌 `Host`에 대한 실제 `Hostname`를 제공
    
              
              

              
              
              
              
              
              
              
              
              
 > **`DNS Message Format`**
    。 `DNS Query`와 `DNS Reply`는 동일한 `메시지 포맷`을 사용
   ![](../images/96b977bcbc3bda294a4da9e240726d40e519c5b8459c7e0e29e2b911f8a58cdc.png)
 >- **Header Section**
  **`identification`**  : 
    。`16bit`의 `식별자`로서 `DNS Query`와 `DNS Reply` 간 일치를 식별 
    <span>
**`flag`** : 
    。`Message`가 `DNS Query`인지 `DNS Reply`인지 구분 
    。`Recursive Query`의 수행 여부를 표시
    。`DNS Reply`가  `Authoritative DNS Server`로부터의 `Reply`인지 여부를 표시
<span>
 **`number`**
              。4개의 `Number Field`로서 다음 4가지 `Secton`의 발생횟수를 지시
  <br>
            >- **Question Section**
              。수행할 1개 이상의 `DNS Query`를 정의하는 구간
              ▶ `DNS Record`의 `Name`과 `Type` Field를 기입
              ex ) `Name = 도메인이름` , `Type = MX`
              <BR>
         >- **Answer Section**
       。`Question Section`의 `DNS Query`에 대한 `DNS 레코드`를 정의하는 구간
         ▶ `Name`과 `Type`의 `DNS Query`를 전달하여 도출된 `Name` , `Value` , `Type` , `TTL`를 포함하는 `DNS 레코드`를 ㅈㅇ의
                <span>
      。단일 `DNS Query`에 대해 여러개의 `DNS 레코드`로 응답할 수 있음
 ▶ `Hostname`는 `Load Distribution`의 이유로 여러 `IP Address`를 가질 수 있으므로.
                  <br>
   >- **Authority Section**
      。다른 `Authoritative DNS Server`의 `DNS 레코드`를 포함
                  <br>
  >- **Additional Section**
        。다른 도움이 되는 `DNS 레코드`를 포함
                  <span>
   ex ) `Type=MX`에 대해 `DNS Query`를 하여 특정 `Authoritative DNS Server`의 `Hostname`를 획득 시 부가적인 `IP Address` 정보는 `Additional Section`에서 기입
               
                    
                    
                    
                    
                    
                    
                    
                    
                    
                    
   > **`도메인` 등록**
        。`DNS Registrar`의 `NS 서버`에 `DNS Record`를 등록
                    <SPAN>
      。**`도메인 등록 대행`( DNS Registrar )**  : `ICANN`에게 인증 및 `TLD DNS Server`의 관리기관과 협의하여 `도메인 등록`의 권한을 지닌 주체
      ▶ `AWS Route53`이 해당 기능이 존재
                    <SPAN>
  > **`DNS DB`에 `DNS Record` 삽입**
      。새로 설립된 기관의 `Web Server`에 접근하기위해 `DNS Record`를 추가하는 경우
![](../images/466895e2ae58f0e7a9b9ca7f5d92a2c3f58578fefdc6498981e0eed3e4c6e240.png)
         >- **기관 고유의 `Authoritative DNS Server` 구입 및 `DNS 레코드` 저장**
       。`서버 Host name`과 `IP Address`를 `Mapping`한 `type = A`의 `DNS 레코드` 저장
                    <span>
       。`Mail Server`를 추가하는 경우 해당 `Mail Server`에 대한 `type = MX`와 `type = A`의 `DNS 레코드`를 추가
   <BR>
     >- **`Authoritative DNS Server`의  `Domain name`를 `DNS Registrar`에 등록**
    。`Authoritative DNS Server`의 `Domain name`과 `IP Address`를 `DNS Registrar`에 제공하여 등록.
    ex ) `networkuptopia.com`의 경우 `DNS Registrar`인 `Network Solutions`에 등록한다.
     <br>
 >- **`DNS Registrar`는 관리하고 있는 `TLD DNS Server`에 해당 `Authoritative DNS Server`의 `DNS 레코드`를 삽입**
   。`Authoritative DNS Server`에 대한 **`Type = A` , `Type = NS`의 `DNS 레코드`를 `TLD DNS Server`로 삽입**
  ex ) 
>```
Type = NS DNS레코드 
(networkuptopia.com, dns1.networkuptopia.com, NS)
Type = A DNS레코드 
(dns1.networkuptopia.com, 212.212.212.1, A)
>```
▶ `Authoritative DNS Server`의 `Domain name`과 `IP Address`를 2개의 `DNS 레코드`에 포함하여 `TLD DNS Server`로 포함