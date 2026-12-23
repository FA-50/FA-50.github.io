---
title: 컴퓨터 네트워크 - 데이터 전송방식 ( Circuit vs Packet )
date: 2026-01-26 10:52:44 +0900
categories:
- 컴퓨터네트워크
tags: []
permalink: /posts/circuit-vs-packet-0ddd7072e340/
math: true
render_with_liquid: false
velog_id: a2caedb1-f4a3-43f4-9113-128ad5b7c073
last_modified_at: 2026-12-17 09:00:46 +0900
image:
  path: /assets/images/velog/c8fecd6c4419b11f5ad925dc63810475286a7a1b591e59c1c30478ef7b3e1447.png
---

> **`통신링크`와 `스위치` 간 데이터 이동방식**
 。`서킷 교환` / `패킷 교환`이 존재
 ▶ 현대에는 `패킷교환`을 많이 사용
 
  > **`Circuit Switching`과 `Packet Switching`의 비교**
      <span>
  。동일한 `Comm link Resource`에서 `active`와 `idle`을 반복하는 `User`일 경우 `Circuit Switching`보다 **`Packet Switching`방식이 `Resource Sharing`이 훨씬 효율적**
  ▶ 단 `Packet Switching`의 경우 `Queueing Delay`로 인한 `Congestion`이 발생할 가능성이 존재.
   <br>
  >- **예시**
   。`통신링크 전송용량` : `1 Mbit / s` 
   。`사용자` : `active` 상태인 경우 `100 kb/s`를 사용하며 총 사용시간 비율은 90%의 `idle`, 10%의 `active`일때
        <span>
    。`Circuit Switching`의 경우 `Call Setup`을 통한 자원분할로 오직 **10명의 `사용자`만 수용**할 수 있다.
          <span>
      。`Packet Switching`의 경우 **35명의 `사용자`**를 수용할 경우 약 `0.004%`의 확률로 10명이 동시에 `자원`을 사용하는 경우가 발생
▶ `Packet Switching`방식이 훨씬 많은 수의 `User`를 효율적으로 수용
 
        
> **`회선 교환` ( Circuit Switching )**
![](/assets/images/velog/a1c22cb04a871414f0f0bf48d41cd209a3b6e2e94cf8236552d989bbebe55869.png)
。`데이터`를 전송하기 전 `송 수신자` 간 `고정된 통신경로`( = `Circuit` )를 설정 후 해당 `Circuit`으로 `데이터`를 전송
<span>
。송신 `End System`이 `Call`을 호출하여 `Call SetUp`을 설정하여 수신 `End System`으로의 **`통신링크 자원`을 예약하여** 하나의 `Circuit`을 구축 한 후 `비트`를 전달하는 방식
  ▶ `패킷 교환`은 `통신링크 자원`을 예약하여 사용하지 않음.
 <br>
  > **`회선 교환 방식` 특징**
>-  `Call Set Up`을 통해 `경로`를 결정 후 경로상의 `통신링크` 자원 예약 시 **`통신링크`가 독점되지않고 여러 사용자에 의해 자원을 사용될 수 있게끔 `Multiplexing`을 통해 자원( = 전송용량 )을 분할하여 예약**하여 `Circuit`을 구축
  → `FDM`, `TDM`의 방식이 존재
            <br>
  >- **`전화 네트워크`에는 적합하지만 `인터넷` 등의 `데이터 네트워크`에는 부적합**
  。 사전에 `Call`을 통한 `Call Setup`을 통해 한 사용자가 `통신링크 자원`을 예약하여 점유시간동안 사용하는 방식이므로 `전화`에는 좋은 방식
  ▶ `데이터`가 순서대로 전달되며 `손실`이 거의없음.
    <span>
。 할당된 `데이터 교환`의 경우 즉흥적으로 발생하므로 **사전에 `Circuit`을 구축하는 방식은 부적합하여 `현대`에는 `패킷 교환` 방식을 사용**
     ▶ `패킷 교환` 방식은 `통신링크 자원`을 예약하지 않고 네트워크로 곧바로 전송이 가능
 <br>
  >- ** 장점**
。`회선`을 선점하여 `데이터`를 전송하므로 `데이터 손실`이 거의 없어 `안정적`이고 `신뢰성`이 높음.
   <br>
   >- **단점**
      。 할당된 `Circuit`의 `비활용기간` ( silent period )에는 자원이 다른 사용자에 의해 사용될 수 없어 다수의 `사용자`가 사용 시 비효율적.    
>>- **`회선` ( Circuit )**
 。송신자가 정보를 보내기위한 용도의 네트워크 상의 송/수신자 간 연결
     ▶ 송신자와 수신자 간 경로상에 있는 `스위치`들이 연결상태를 유지해야하는 연결
            <br>
>>- **`Call SetUp`** : 
     。`Source`로부터 `Destination`까지 `경로`를 결정
    。경로상 `통신링크` 자원( = 전송용량 )을 예약하여 점유 ( `Resource Reservation` )
   ▶ 한 사용자가 `통신링크`의 자원을 점유하는 경우 다른 사용자는 사용하지 못한다.
          <br>
 >>- **`경로` ( Route )**
    。`패킷`이 `송신 End System`에서 `수신 End System`에 도달하는 동안 경유한 일련의 `통신링크`와 `패킷 스위치`

              
 > **`회선 교환` 방식에서 `Circuit` 구현방법**
 。`다중화`( Multiplexing )을 통한 `통신링크 자원` 분할방법으로서 `FDM`과 `TDM`으로 구분하여 `Circuit`을 구현
        >- **주파수 분할 다중화 ( `FDM` : Frequency - Division Multiplexing )**
     ![](/assets/images/velog/05c86fbcf36b0ca57028042750a052b2bd220b3196a0c2b14ddffcd9e6e72c46.png)
。`통신링크`의 **전체 `주파수 스펙트럼`을 사용자별로 주파수 대역폭을 분할 후 각 사용자에게 `분할된 주파수 대역`을 할당**하여 `통신링크` 자원을 분할
            ▶ **사용자는 각 `FDM`으로 구현된 회선을 통해 지속적으로 대역폭의 일부를 획득**
          <BR>
        >- **시분할 다중화( `TDM` : Time - Division Multiplexing )**
![](/assets/images/velog/f83f6c5dc88be5ec85e304d79eff5d0df0599da30b4ea71bd7ce2497930b2787.png)
。`통신링크`의 전체 `주파수 스펙트럼`을 시분할하여 각 사용자들이 `전체 주파수 대역`에서 주기적으로 `분할된 시간대`로 `통신링크` 자원을 분할
          ▶ **사용자는 각 `TDM`으로 구현된 회선을 통해 짧은 시간동안 주기적으로 전체 대역폭을 획득**
            
            
            
            
            
            
            
> **`패킷 교환` ( Packet Switching )** 
            。`데이터`를 작은단위 ( = `패킷`) 으로 분할 전송하며 각 `패킷`이 독립적으로 `네트워크`를 통해서 `목적지`로 전송되는 방식
            <span>
            。`통신링크 자원`의 예약없이도 필요가 발생할때마다 즉시 `자원`을 사용하여 `Packet`을 전달하는 방식
              <span>
   ex ) `TCP/IP 기반 통신`, `이메일`, `웹브라우징` 등 존재
              <br>
   > **`패킷 교환 방식` 특징**
     >- **`데이터 분할`** : 
           ![](/assets/images/velog/c8fecd6c4419b11f5ad925dc63810475286a7a1b591e59c1c30478ef7b3e1447.png)
              。`데이터`를 작은 `패킷`으로 분할.
  ▶ `통신링크`의 전체 자원을 활용하므로 독점을 방지하고자 긴 `Message`를 전달하는 경우 `Packet` 단위로 분할하여 전송
              <span>
      。`패킷` 전송 시 `통신링크`의 전체 주파수 대역( `full link capacity` )을 사용하므로 전송용량의 이점이 존재
     ▶ `통신링크`가 이미 점유중인 경우 대기 후 `패킷`을 전송
              <br>
>- **`경로 동적 선택`** : 
           。각 `패킷`이 `네트워크 상태`에 따라서 서로 다른 경로로 전송가능
                <br>
    >- **`효율성`** : 
                。`네트워크 자원`을 필요할 때만 사용하여 `자원`을 공유
    <br>
    >- **`재조립 필요`** : 
                。`수신 Host`에서 여러 `사용자`들로부터 수신한 여러 종류의 `패킷`을 조립하여 `원본 데이터`로 복원
<br>
 >- **`패킷 교환 방식` 장점**
      。여러 `사용자`가 동시에 `네트워크`를 이용 가능하며 `선점`을 하지 않아 `네트워크 자원`을 효율적으로 사용
                <span>
      。`데이터 전송 경로`를 유연하게 선택
<br>      
 >- **`패킷 교환 방식` 단점**
   。`회선 교환`에 비해 효율적이지만, `통신링크 자원`을 선점하지않으므로 **`Queueing Delay` , `Packet Loss` 등이 발생**하는 단점이 존재
                  <span>
      。`데이터 재조립` 시간 소요
>> **`IP 패킷` = `IP 데이터그램`( Packet )**
  。`End System` 간 데이터를 전달 시 해당 데이터를 `Segment`로 분할 후 `라우터`에서 각 `Segment`에 `Header`를 붙여서 구성한 `패키지`
  ▶ 네트워크를 통해 `수신 End System`으로 전달 및 목적지에서 원본데이터로 재조립
    <span>
 。`패킷 교환` 방식을 통해 긴 `Message`가 `통신링크`를 독점하는것을 방지하기위해 `Packet` 단위로 분할하여 전송
  <span>
  。각 `패킷`은 `목적주소`를 포함하여 `라우터`에 의해 `Store and Forward`를 통해 `목적지 End System`으로 전달됨
                    
                    
                    

  >- **`Store and Forward`**
 ![](/assets/images/velog/a94e6ab7d32f63438eb8813f5b26f34d3cd3d4ba795fba0c1f7fdbb73afeb5ea.png)
   。`패킷 교환` 방식은 `Circuit`이 구축되어있지않으므로 각 `패킷`에는 `목적주소`를 포함
   <span>
 。`Router`에서 **전체 `패킷`을 수신하는 동안 `Store` **후 `Parsing`을 통해 `패킷`의 `목적주소`를 파악 후 해당 방향의 **`통신링크`를 결정 후 `패킷`을 `Forwarding`**  
▶ `통신링크 자원`이 점유중인 상태일 경우 `Buffer`에 `Store`된 상태로 대기
     <span>
。`통신링크의 자원`을 선점하지 않으므로 `Packet`들이 적체되는 **`Queueing Delay`**가 발생할 수 있음
     <span>
    。`라우터` 경유 시 패킷전송 소요시간 ( end - end delay ) :   $\displaystyle \frac{2L}{R}$
       <span>
 ex ) `패킷 크기` : `7.5 Mbits` , `통신링크 Capacity` : `1.5 Mbps`일때
   `라우터`까지의 `one-hop transmission delay =` $\frac{7.5}{1.5}=5 sec$
  ▶ 따라서 총 `목적지`까지의 소요시간은 $2*5=10sec$
 >>- **패킷 전송 소요시간**
    。`L bit` 크기의 `패킷`을 `Host`에서 `S bps` `capacity`의 `통신링크`를 통해 `Access Network`로 내보내는데 소요시간
    <span>
  `transsmission delay =`  $\displaystyle \frac{L\ (bits)}{R\ (bits/sec)}$ (초)
 >- <br>
      <br>
>- **Queueing Delay**
  ![](/assets/images/velog/6d8b8d85c78602a2fd5e39167c70486eb6db9e22caa5865892fddce218cf771c.png)
 。짧은 시간 내 `라우터`로 유입되는 `패킷`이 `통신링크`로 배출되는 `패킷`에 비해 상대적으로 많아 `Queue` 자료구조의 `Buffer`에 적체되는 현상
    ▶ `Congestion` 을 유발한다.
      <span>
   。`패킷교환`에서 `통신링크 자원`을 선점하지 않아 발생하는 문제
        <span>
    。`Buffer`는 저장한도가 유한하므로 `패킷`의 수는 한정됨 
  >>- **`Congestion`**
   。`Buffer`가 꽉찰 경우 더이상 저장이 불가능하여 `패킷손실` ( Packet Loss )이 발생하는 현상
  >- <br>
<br>
>- **`패킷 스위치` ( Packet Switch )**
 。`End System`으로부터 `통신링크`를 통해 `패킷`을 받아 `통신링크`로 전달하면서 목적지 방향의 `End System`으로 `패킷`을 전달하는 장치
       <span>
。`패킷` 수신 시 저장 후 `Parsing`을 통해 `패킷`의 `목적지 주소`를 파악 후 해당 방향의 `통신링크`를 결정 후 `패킷`을 `Forwarding`
>> **`패킷스위치` 종류**
         <br>
>>- **`링크계층스위치`( link layer switch )**
。`IP 2계층`( DataLink ) `패킷스위치`
  ![](/assets/images/velog/2f139b2a6ad741e7b587512c306ff854cd6209f72007e7abcdb80b56fc7365b7.png)
 。`Data Link` , `Physical Link` 계층의 `프로토콜` 포함
    ▶ `Network` 계층의 `프로토콜`을 포함하지 않으므로 `라우팅` 기능이 없이 단순히 `상위 계층`에서 전달된 `패킷`을 `Physical` 계층으로 전달하여 다음 `노드`로 전달
           <SPAN>
  。`Access Network`에서 주로 활용
    <BR>
>>- **`라우터`( router )** : 
。`IP 3계층`( Network ) `패킷스위치`
![](/assets/images/velog/5f6e088b7710353c014080daa3f73e7bb04499b1784d24fe4676036095bd7dbc.png)
  。`Network` , `Data Link` , `Physical` 계층의 `프로토콜` 포함
  ▶ `Network` 계층의 `프로토콜`을 포함하므로 목적지 `Host`까지의 `라우팅` 기능과 함께 `상위 계층`에서 전달된 `패킷`을 `Data Link`와 `Physical` 계층으로 전달하여 다음 `노드`로 전달
        <SPAN>
 。 `Network Core`에서 주로 활용



            
      
> **`패킷교환방식`을 사용하는 Network에서 `패킷` 전달 시 발생하는 현상**
  。`Packet Delay` , `Packet Loss` , `Throughput`
            <br>
>- **`패킷 지연`( Packet Delay )**
       。`패킷`을 `경로`상의 `노드` 에서 다음 `노드`로 전송 시마다 각각 발생하는 다양한 `Delay`
   ▶ `노드` = `Router` , `Host` 등의 `패킷 스위치` 
 ![](/assets/images/velog/5f4f889526d901fda820732b6856ac65fd19197e188b2c24d1b67fb6dc64217b.png)
            ▶ 해당 `Delay`들이 쌓여서 `전체노드지연`($d_{nodal}$)을 발생
            <span>
  。**`큐잉 지연`만 가변적으로 변화하며 나머지 지연은 고정**됨.
            <span>
$d_{nodal}$ = $d_{proc}$ + $d_{trans}$  + $d_{queue}$ + $d_{prop}$
    >> **`패킷교환방식`에서 발생하는 4가지 `지연`**
              ![](/assets/images/velog/e93e35d13e475f1b5e198f217c84167a749c8dd9d96aef731f57e2980cb077f6.png)
     。주로 `큐잉 지연`과 `전파 지연`이 발생하며 `트래픽`이 몰리는 경우 `큐잉 지연`이 발생하고, `수신 Host`까지 거리가 먼 경우 `전파 지연`이 발생한다. 
              <br>
            >>- **`노드 처리 지연` $d_{proc}$ ( nodal processing delay )**
     。`노드` ( = `패킷 스위치` )가 수신된 `패킷`을 `Processing` 시 소요시간
    ▶ `패킷`의 `Header`를 확인 및 `패킷`을 전달할 `목적지`로의 `output comm link`를 결정 및 `오류 검사`를 수행할때까지의 소요시간
              <SPAN>
   。보통  $d_{proc}$ < `msec` 의 `delay`가 발생
       ▶ `마이크로초 단위`로서서 매우 짧음.
       <br>
            >>- **`큐잉 지연` $d_{queue}$ ( queueing delay )**
        。`패킷`이 `노드`( = `패킷 스위치` )의 `Queue`에서 대기하면서 `통신링크`로 전송까지의 소요시간
         ▶ `네트워크 장치`로 들어오는 `패킷`이 많아 `대기열`이 길때 발생
                <span>
      。`큐잉 지연`은 상황에 따라 가변적으로 변화
      ▶ `traffic`이 적어 `Queue`가 비어있고 다른 `패킷`이 `통신링크`를 사용중이 아닌 경우 $d_{queue}=0$ 이지만 `traffic`이 많아지면 의 경우 $d_{queue}$는 매우 길어짐
       <SPAN>
   。보통 $\mu sec$ < $d_{queue}$ < $msec$ 의 `delay`가 발생
 >>> **`노드`로 유입되는 `트래픽` 수에 따른 `큐잉지연`의 가변적 변화**
         <br>
  >>>- **`트래픽 강도`( Traffic Intensity ) **
        。`큐잉 지연`의 정도를 측정하는데 사용
        ▶ `통신링크`의 사용률( `Utilization` )으로 볼 수 있다.
         <span>
        `트래픽강도` $\displaystyle= \frac{L*a}{R}$
         <span>
    。$L$ : `패킷길이` , $R$ : `통신링크` `전송률`( `bps` ) , $a$ : 단위시간 당 유입되는 `패킷`의 수
    ▶ $L*a$ : 단위시간 당 유입되는 `traffic`의 수
    ![](/assets/images/velog/16375624b9b3a1b29555a3ea72771820ce240023276c35e71b3a56e009b823be.png)
**` traffic intensity < 1 `**
   。`트래픽` 유입이 유출보다 적어 `Congestion`이 작은 상태
  <span>
     。**`0.78`을 넘는 순간 `큐잉 지연`이 급격하게 증가하면서 `Congestion`이 매우 커진다**
      ▶ `Queueing Delay`이 발생되기 시작함
           ▶ `0.78` 시점을 초과하는 순간부터 `Delay`가 `수 msec`에서 `수 minute`으로 급격하게 증가
           <span>
**` traffic intensity = 1 `** : 
    。 `트래픽` 유입과 유출이 동일한 상태
    ▶ 평균 `큐잉지연`이 매우 큰 상태
    ▶ $a$는 평균이므로 짧은 시간동안 `traffic`이 증가하여 적체될 수 있으므로 `큐잉지연`이 크게 도출
           <span>
**` traffic intensity > 1 `** : 
    。 `트래픽` 유입이 유출보다 커서 `Congestion`이 압도적으로 큰 상태
           >>- <br>
         <br>
            >>- **`전송 지연` $d_{trans}$ ( transmission delay )**
        。`패킷`의 모든 `데이터`( = `비트`)를 `Queue`에서 `통신링크`로 전달하는데까지의 소요시간
             <span>
    。`통신 링크 속도`가 낮거나 `패킷 크기`가 클 경우 `전송지연` 증가
        <span>
          $\displaystyle d_{trans}=\frac{L}{R}$
          <span>
     。$L$ : `패킷길이` , $R$ : `통신링크` 전송률( `bps` )
  ▶ `패킷 크기`와 `통신링크`의 `대역폭`에 따라 결정
            <br>
            >>- **`전파 지연` $d_{prop}$ ( propagation delay )**
          。`통신링크`의 처음부터 `전달될 라우터`까지 전파의 소요시간
    ▶ `패킷`이 `통신링크`를 통해 실제로 전달되는 시간
            <span>            
  $\displaystyle d_{prop}=\frac{d}{s}$
          <span>
     。$d$ : `라우터 간 거리` , $s$ : 전파속도
▶ `통신링크`의 `물리적 길이`에 따라서 결정되며 `대역폭`과 상관없음.
            <span>
     。`전파속도`( $s$ )는 `통신링크`의 `Physical Material`( `fiber` , `coax` 등 )에 따라 변화
      ▶ 보통 $2*10^8$ ~ $3*10^8$ $\frac{m}{sec}$로서 `빛의속도`에 준하므로 실제 `전파 지연`에는 큰 영향을 주지않는다.
  >- <br>
              <br>
   >- **`패킷손실` ( Packet Loss )**
 。`네트워크`를 통해 전송되는 `패킷` 중 일부가 목적 `End System`에 도달하지 못하는 현상         ![](/assets/images/velog/3a63258cd362eb9738e441d51e1e55a6db4b315e29fcbf70eaed2d45de1b0a4f.png)
  。`노드`( = `패킷 스위치 ` )의 `Queue`가 `Queueing Delay`로 인해 한정된 capacity를 초과하여 적체 시 `Lost`하는 현상 발생
    ▶ 이전 `노드`로부터 `패킷`을 재전송하는 과정을 수행하게되어 자원을 낭비
<br>
>- **`처리량`( Throughput )**
  。`sender`와 `receiver`간 단위시간 당 전송한 `Traffic`의 양 ( `bits/sec` )
              ▶ `통신링크` 성능 비교 시 주로 사용 
              <span>
     。높은 `Throughput`은 빠른 데이터 전송을 의미
 >>- **`병목링크`( Bottleneck Link )**
。전체 시스템에서 최소 `Throughput`을 가지는 `통신링크`를 `Bottleneck link`라고 한다.
             ▶ `sender`와 `receiver`간 2개의 `통신링크`가 존재하는 경우 **`end-to-end`의 `Throughput`은 `Capacity`가 작은 `Bottleneck link`의 `Throughput`으로 결정**
  ![](/assets/images/velog/7ba153fd8229e27d77eee7a88cc117baf2c635476b9faae8b9dc43cdfbb22e7e.png)
        ▶ 위 사진의  각각의 `bottleneck link`의 `Throughput`인 $R_S$ , $R_C$가 전체 `end-to-end`의 `Throughput`으로 결정
![](/assets/images/velog/1ed8ae273b8684dd12e7ff822af85a05675fd102d316c09ce0dd9b60d15524d7.png)
▶ `인터넷`과 같은 다중 `통신링크`에서는 `R`의 `throughput`보다 $R_S$ , $R_C$등의 입출력 통신링크가 작으며, 이중 $min(R_S,R_C)$의 `통신링크`를 `bottle link`로 설정
                <br>
 >>- **Throughput 종류**
  >>>- **`instantaneous`**
  。주어진 시점의 순간 `Throughput`
<br>
  >>>- **`average`**
。주어진 시간동안의 평균 `Throughput`
