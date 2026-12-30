---
title: 사설망(Private Network), NAT
date: 2026-01-31 11:44:31 +0900
categories:
- 컴퓨터네트워크
tags: []
permalink: /posts/private-network-cidr-b9eae213a6fc/
math: true
render_with_liquid: false
velog_id: 293d624f-4745-4b65-9cab-30e935941b27
last_modified_at: 2026-12-11 16:17:22 +0900
image:
  path: /assets/images/velog/1c8b83567b05d0f4a27d0c2f2d988fdc97dca80d37870e7b9e28a48d68009ab9.png
fa50_velog: true
fa50_links: {"CIDR-서브넷-Subnet": "/posts/cidr---subnet-71e30e8b203e/", "IP-CIDR-Subnet-Mask-ARP-Port": "/posts/ip-cidr-subnet-mask-arp-port-5d8bca0b40f9/"}
---
> **`사설망` ( Private Network )**
。전세계에서 사용하기에는 한정된 [IPv4 주소](https://velog.io/@wjdtn747/IP-CIDR-Subnet-Mask-ARP-Port)를 최대한 활용하기 위해 `Public IPv4 주소`를 세분화하고자 만든 개념
▶ `사설망`에는 `Public IP주소`를 부여하고 `사설망` 내부 통신용도의 `Private IP주소`로 구분하여  `Publie IP주소`의 소모를 방지
<span>
。`사설망`은 [CIDR Notation](https://velog.io/@wjdtn747/CIDR-%EC%84%9C%EB%B8%8C%EB%84%B7-Subnet)을 통해 구분
<SPAN>
 。`Private IP주소`는 `외부 인터넷`과 직접 통신은 불가능
  ▶ `Gateway`의 `NAT`을 통해 변환이 필요
  <SPAN>
 。보통 하나의 `사설망`에는 `Private IP주소`를 부여받은 하나 이상의 `기기`와 `NAT 기능`을 갖춘 `Gateway`로 구성 
    
    
> **`사설 IP` ( Private IP )**
   。`Public IP주소`에 의해 식별되는 `Private Network` 내에서 식별하는 `식별자`
       ▶ `외부 인터넷`과 직접 통신은 불가능하고 `NAT`을 통해 `Private IP주소`를 `Public IP주소`로 변환하여 사용
    <br>
   >- **`Private IP 영역`**
    。해당 `IP 대역`을 사용하는 `IP주소`는 `Private IP주소`로 식별하도록 따로 구분되는 `IP대역`
   ![](../images/875cb626eabd5992a62a028ad99db54f7cee002a2514698f65b7b2bbfd42acc9.png)
  `Class A` : `10.0.0.0 ~ 10.255.255.255`
    ▶ `10`으로 시작하는 `IPv4 주소`는 모두 `Private Network`
  `Class B` : `172.16.0.0 ~ 172.31.255.255`
    `Class C` : `192.168.0.0 ~ 192.168.255.255`
    ▶ `Class C`는 일반적으로 소규모에서 사용되는 `Private IP 영역`

    
    
 > **`NAT` ( Network Address Translation )**
 。`IP 주소`를 변환하는 기술
▶ **`Private IP주소`가 `Public IP주소`를 통해 통신할 수 있도록 `주소`를 변환하여 `매핑`시키는 용도로 활용**
<BR>
 >- **`Dynamic NAT`** : `1:1`
  。1개의 `Private IP주소`를 `Public IP Group`( = `NAT Pool` )에서 `Public IP주소`를 `동적`으로 가져와서 연결
  ▶ `NAT Pool`에서 현재 가용가능한 `Public IP주소`를 가져와서 연결
 ![](../images/1c8b83567b05d0f4a27d0c2f2d988fdc97dca80d37870e7b9e28a48d68009ab9.png)
 。 `사설망` 내 `Private IPv4 주소` ( `192.168.0.5` )에서 `NAT Pool`에서 현재 사용가능한 `Public IPv4 주소`( `181.227.3.43` )를 동적으로 가져와서 `매핑` 후 `외부 Host`와 통신
 ▶ 사용이 끝난 경우 반환
    <BR>
 >- **`Static NAT`** : `1:1`
      。하나의 `Private IP주소`를 고정된 단일 `Public IP주소`로 연결
    ▶ `AWS Internet Gateway`에서 사용하는 방식
     ![](../images/6e62668fd4d832ef2d46477e9663bd30ff9165bf764029e8f908de36c2e15530.png)
。 `사설망` 내 `Private IPv4 주소` ( `192.168.0.2` )를 `Public IPv4 주소` ( `181.227.3.33` )과 `매핑`
▶ `NAT`은 단순히 `매핑`하는 역할만 수행
    <br>
 >- **`PAT`( Port Address Translation )** : `N:1`
      。많은 `Private IP주소`를 **`Gateway`**를 통해 단일 `Public IP주소`로 연결    
    ▶ `NAT Gatewat` / `NAT Instance`가 사용하는 방식
    <SPAN>
    。다수의 `Private IP주소`가 단일 `Public IP주소`를 통해 `매핑` 시 `Gateway`에 의해 임의의 `포트번호` 별로 구분하여 사용하도록 설정
  ![](../images/9adf9fbf186c6691100402bbc85158fba3d4f0f508ad509f343f3de2eb56ab94.png)
。 `사설망` 내 `Private IPv4 주소` ( `192.168.0.2` )를 `Gateway`를 통해 `Public IPv4 주소` ( `181.227.3.33` )의 `50001 포트`를 통해 `외부 Host`와 통신하도록 설정 
      
    
    
    
    
    
    
    
    
    