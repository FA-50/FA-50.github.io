---
title: 'Encoding / Hashing / Encryption /  대칭키암호화( AES ) / 비대칭키암호화 ( RSA ) '
date: 2025-10-25 21:25:16 +0900
categories:
- Spring Security
tags: []
permalink: /posts/encoding-hashing-encryption---aes---rsa-8d293588b763/
math: true
render_with_liquid: false
velog_id: 5f86eaae-0bcc-4ac3-9f0e-8d1056519e84
last_modified_at: 2026-12-30 22:18:37 +0900
image:
  path: /assets/images/velog/2e29c11266f1585f8b43ce761ec6dfa7db4675100766d0eedbe452115bbda83f.png
fa50_velog: true
fa50_links: {"HTTPS": "/posts/https-504f334f3406/", "해시법-Hashing": "/posts/hashing-19a24914e53d/"}
---
 > **`암호화`**       
 。수학적인 과정으로 어떤 정보를 읽을 수 없는 `데이터`로 변환하는 행위


> **`암호화` 기술에 따른 `암호화 종류`**
。`서버 데이터 암호화` / `전송 중 암호화` 방식으로 분류
<br>
>- **`서버 측 저장된 데이터 보호` ( Server-Side Encryption At Rest )**
![](../images/2e29c11266f1585f8b43ce761ec6dfa7db4675100766d0eedbe452115bbda83f.png)
![image.png](/assets/images/ink/31ab4ab55d43b41d0c213844db31ac321404b447dd677cd6c14cecce1970a19c.png)
。`서버`에서 수신된 `데이터`를 `암호화`한 후 `서버 DB`에 저장하여 보호하는 방식
▶ `암호화`와 `복호화`가 모두 `서버측`에서 수행됨
ex ) `Amazon S3`
<SPAN>
 。주로 물리적인 기기의 저장공간에 보안을 적용하기 위해 사용
  ▶ `HDD 탈취` 시 `데이터 보호`
  <SPAN>
 。주로 `키 파일` / `암호`를 사용하여 `암호화 / 복호화`
<BR>
>- **`Client-Side Encryption`**
![image.png](/assets/images/ink/08194e10391c3c479af30c8512d1882786a8061e648e938ac24e861c92ad8259.png)
。`클라이언트`에서 `데이터`를 `암호화`한 후 `서버 DB`에 전송하여 저장하고 해당 `암호화 데이터`를 수신 시 `복호화`하는 방식
▶ `암호화`와 `복호화`가 모두 `클라이언트 측`에서 수행되며 `서버`는 `복호화`가 불가능.
<span>
。신뢰성이 없는 `서버`에 `데이터 저장` 시 활용하는 방식
<br>
>- **`전송 중 데이터 보호`( Encryption At Transit ) **
![image.png](/assets/images/ink/ece0776bcbdad3f9e3f5eeafabf01fb5e740e5e6c910ed79fb9df388bed54d17.png)
。`데이터 송수신` 과정에 `In-Flight 상태`의 `데이터`에 `암호화`를 적용하여 송수신 중 `외부`에서 `데이터`가 탈취되지 않도록 보호하는 방식
▶ `송신측`에서 `암호화`를 수행하고 `수신측`에서 `복호화`하는 방식
▶ `중간자 공격` ( `MITM` : man in the middle attack )을 방지
    ex ) [`SSL / TLS`](http://127.0.0.1:47831/?post=2025-10-25-https-504f334f3406.md) , `HTTPS` 등



 > **`암호화` 방법에 따른 종류**
    <BR>
 >- **`단방향 암호화`**
      。`암호화` 시 `평문`으로 `복호화` 불가능한 `암호화 기법`
      ▶ `DB`에 `비밀번호` 저장 시 `해싱` 
 <br>
 >- **`양방향 암호화`**
      。`암호화` 시 `평문`으로 `복호화`가 가능한 `암호화 기법`
      ▶ `HTTPS 통신` / `JWT 토큰` : `대칭키 / 비대칭키 암호화` 
      
 
 
 
 >- **`평문` ( Planetext )**
 。`암호화` 이전의 데이터
 <br>
 >- **`암호문` ( Ciphertext )**
 。`평문`을 `암호키`와 `알고리즘`을 사용해 `암호화`한 `데이터`
 <br>
 >- **`키` ( Key )**
 。`평문`을 `암호화`하거나 `암호문`을 `평문`으로 돌리기위한 `알고리즘`의 `핵심 가변정보 값`
 <br>
>- **`암호화 알고리즘`**
。`암호화 / 복호화`를 위해 사용되는 `알고리즘`
 <br>
>-  **`암호화` ( Encryption )**
  。데이터의 기밀성을 보호하도록 `암호문`에 `키`와 `암호화 알고리즘`을 적용하여 데이터를 안전하게 `암호화`하여 `암호문`으로 만드는 과정
    ▶ `Encryption`된 데이터는 **암호화 key** 없이는 원본데이터를 알 수 없게 구축.
  <span>
     。`Encoding`과 동일하게 `Decryption`을 수행하여 원본값으로 `복호화`가 가능하지만 암호키가 필요.
    <span>
   。주로 보안목적으로 활용됨.
      <span>
> **`Encryption` 예시**
  。`대칭키 암호화` , `비대칭키 암호화`
 <BR>
   >- **`복호화` ( Decryption )**
   。`암호문`에 `키`를 적용하여 `평문`으로 복구하는 과정

 
   
   
   
   

   
   
   
        
 
 > **`Encoding`** :
。데이터를 특정 `Data type`으로 변환하는 과정.
    ▶ 주로 미디어 데이터를 압축 및 `Streaming`하거나, `Text` 데이터를 안전하게 전송하거나 저장할 수 있도록 `Data type`을 `Binary`로 변경할 때 사용.
   <span>
 。`Encoding`은 `Decoding`을 통해 원래의 데이터로 복원이 가능.   
  。데이터의 호환성을 보장하며, 주로
     >> **`Encoding` 대표 예시** : ( `Base64` , `Wav` , `MP3` )
     >>- **`base64`** 
       。이진 `Binary Data`를  64개로 구성된 `ASCII` 문자 데이터로 `Encoding`하여 변환.
              ▶ **데이터( `JSON` , `XML` , `Binary Data` 등 )를 `TEXT`로 변환하여 안전하게 전송이 가능.**
              <span>
    。단순 `Encoding` 방식이므로, **보안성이 없어 암호화 목적으로는 사용하지 않음**.
                ▶ `Basic Authentication`의 `header`를 획득 시 `decoding`하여 쉽게 사용자의 `ID`와 `PW`를 획득할 수 있으므로.
                <span>
       。**양방향변환**으로서 `Base64`로 `Encoding`한 `Text` 데이터는 다시 `Decoding`하면서 원본으로 복원 할 수 있다.
  >>> **`Base64` 활용**
 >>>-  `image`, `file` Data의 `binary data`를 `Text`로 `Encoding` 후 전송하여 다시 `binary data`로 `Decoding`하여 활용.
              <BR>
 >>>- `HTTP Basic Authentication` : `Basic Base64인코딩한ID:PW`
      。`JavaScript`에서 생성 시 `window.btoa(문자열)` 사용. ( `Binary to ACSII` )
        `const ba = 'Basic ' + window.btoa(ID + ':' + PW)`
              ▶ 현재는 `JWT` 사용.  

                
 > **`Hashing 암호화`** [해싱](https://velog.io/@wjdtn747/%ED%95%B4%EC%8B%9C%EB%B2%95-Hashing)
  。Data를 고정된 길이의 고유한 `Hash`로 변환하는 과정으로 **복원이 불가능한 단방향 변환**. 
  ▶ **주로 보안 및 데이터 무결성 검증에 사용**
  <span>
  。**단방향변환**으로 `원본`으로 `복호화`가 불가능
    <span>
  。`입력값` 크기에 관계없이 **고정된 길이의 `Hash`** 생성. ( `SHA-256` : 64자 )
      <span>
  。`충돌방지`를 예방하기 위해 서로 다른 `입력값`으로 `Hasing` 시 **동일한 `해시값`을 가지지 않도록 설계**
▶ 다른 `해시값`이 도출되지만, `Decoder`를 통해 동일한 `원본 문자열`임을 `검증` 가능.
        <span>
 。`Bcrypt` , `Scrypt`을 통한 암호화 알고리즘을 사용하여 보안성 존재.
    ▶ 현재는 `SHA-256`을 사용하지 않는다.
<br>
  **`암호화 도구`**
          <br>
>- **`Bcrypt`** : 
。`암호화 도구`로 사용되는 `해싱 암호화 함수`
▶ `Salting`을 통해 `원본 문자열`로 복원은 불가능
          <span>
     。`평문`을 5번 `해싱`하여 `암호화`를 수행
  ▶ `new BCryptPasswordEncoder(강도)`를 통해 `Encoder`를 구현 후 `Hashing`을 수행
          <span>
  。`Bcrypt`는 `$알고리즘버전식별자$작업비용`으로 시작
<span>
`$2a$10$yhXF30ayO7qXyz9x2mNM5.nIwU.fAb/Ad1wRlbj13GNZ6adDaXqYW`
       **`$2a`** : `BCrypt 알고리즘`의 `버전 식별자`
      **`$10`** : `강도`
 ▶ `강도`가 높을 수록, `암호화 시간`이 많이 소요되므로, `Trade off`를 고려해야한다.        
▶ `강도`는 `new BCryptPasswordEncoder(10);`로 설정    
    <br>
 > **`Hashing` 활용**
            <br>
>- **비밀번호 저장용도**
    。`DB`에 비밀번호를 특정 `Hash` 알고리즘으로 `Hashing`하여 `Hash`값으로 저장 및 로그인 시 DB에 저장된 `Hash`값을 참조하여 입력된 비밀번호를 `Hashing`하여 비교를 통해 검증 수행.
    。**`Hash`값은 원본으로 복원이 불가능**하므로, `DB`에 저장 시 공격자가 `DB`에 Access 하더라도 **`Hash`값만 참조가능하고 원본 `PW`은 확인 불가능**. 
    <br>
>- **데이터 무결성 검증**
    。파일이 변조되었는지 확인하는 용도로 사용
    ▶ **데이터와 데이터의 Hash를 함께 전송하여 전송후의 데이터의 Hash가 서로 일치하는지 확인.**
    <br>
>- **디지털 서명 및 인증서**

    
    


        
 > **`대칭키 암호화 방식` ( Symmetric Encryption )** : `DES` , `AES` , `RC4` , ...
  ![](../images/6118812edf924b16bc801c65816acfa1ea33a6fc6df88cc0131a02ed27bc7b39.png)
      。단일 `대칭키`( `Secret Key` )로 `암호화`, `복호화`를 모두 수행
      ▶ **`Encryption`, `Decryption`에서 `발신자`( `Client` )와 수신자( `Server` )가 동일한 `암호화 키`**를 사용하여 `암호화 / 복호화`
      <span>
      。**구현이 간단하고 연산속도가 빠르지만, `대칭키`를 안전하게 공유하는 것이 어렵다**
        ▶ `암호문`을 타인과 공유 시 `공유키`를 적절하게 공유할 방법도 찾아야한다.
        ▶ **`대칭키`가 탈취되는 경우 해당 `데이터`를 `대칭키`를 가진 제 3자가 `데이터`에 접근할 수 있으므로.**
  >> **`AES` ( Advanced Encryption Standard )** : 
    。동일한 `대칭키`로 **`암호화`와 `복호화`가 수행되는 `대칭키 암호화` 방식**

 > **`비대칭키 암호화 방식` ( Asymmetric Encryption )** : `RSA` , `ECC` , `DSA` , ..
  。`공개키` ( `Public Key` )와 `비밀키` ( `Private Key` ) 한 쌍을 사용하여 `암호화`와 `복호화`를 수행하는 방식
        ▶ `발신자가` **`Encryption` 시 `공개키`를 사용하고**, `수신자`는 **`Decryption` 시 `비밀키`를 사용**
        <SPAN>
   。`공개키 ( Public Key )`와 `비밀키 ( Private Key )` : 각각 `암호화 / 복호화`만 수행할 수 있는 `키쌍`
          ▶ `공개키`로 `암호화` 시 `비밀키`로 `복호화`
          ▶ `비밀키`로 `암호화` 시 `공개키`로 `복호화`
   ![](../images/b0b0823dc8f45ed97415a7d51f6ba6b5902434103fe682ab1ef13370f93a3d10.png)
▶ `공개키`로 `암호화`한 경우 오직 `비밀키`로만 `복호화`가 가능하며 동일한 `공개키`로는 `복호화`가 불가능.
        <span>
 。`대칭키 암호화` 방식에 비해 데이터를 안전하게 공유가 가능하지만 복잡한 연산을 수행하므로 연산속도가 느리고, `키 길이`가 길어야 보안이 보장.
           <SPAN>
  。데이터를` 위조`할 수 없도록 보장하므로 `디지털 서명`이 가능. 
>> **`RSA` ( Rivest-Shamir-Adleman )** : 
    。**공개키( `Public Key` )로 데이터를 암호화하고 비밀키( `Private Key` )로 복호화하는 비대칭키 암호화 방식**
      ▶ `JWT Token`에서 활용하는 방식.

             
> **`비대칭키 암호화 방식` 키 종류**
![](../images/2dff915c789aca70b133bd6d93065a795bf910e3e56bedd015e317e7172c6a8b.png)
 。**`공개키` ( `Public Key` )** : `Encryption` 시 활용하며 모두에게 공개되어있는 키
            <SPAN>
。**`비밀키` ( `Private Key` )** : `Decryption` 시 활용하며 오직 본인만 알 고 있어야한다.
          ▶ `비밀키`는 반드시 안전하게 보관해야한다.
              <BR>
 >- **`공개키` / `비밀키`의 `암호화` 여부에 따른 장점**
                [HTTPS - CA](https://velog.io/@wjdtn747/HTTPS)
 >>- **`공개키 암호화`** : 
  。`공개키`로 `암호화` 시 `비밀키`로만 `복호화` 가능
 ▶ `비밀키`를 공유할 필요가 없으므로 안전
<SPAN>
ex) `HTTPS`에서 `클라이언트`에서 `인증서` ( = `서버 공개키` )로 `세션키`를 `암호화` 
  ▶ `서버`에서 `암호화`된 `세션키`를 `서버 비밀키`로 `복호화`
<br>
 >>- **`비밀키 암호화`** :
  。`비밀키`로 `암호화` 시 `공개키`로 `복호화`
  ▶ `공개키`는 모두에게 공개 및 인증된 기관에서 `암호화`한 것임을 지시하여 `신뢰성` 보장
  <span>
ex ) `HTTPS`에서 `서버`가 `CA`에게 `공개키`를 전달 시 `CA 비밀키`로 `공개키`를 `암호화`한 `인증서` 생성
    ▶ `클라이언트`에서 해당 `인증서`를 `CA 공개키`를 다운로드하여 `복호화`
>>> **`암호화 서명`( Signing )**
  。**`비밀키`를 사용해서 `데이터`의 `생성자`가 해당 `데이터`를 생성했음을 보장하는 방법**
  ▶ `데이터` 생성 후 `비밀키`를 사용하여 `서명`
             <span>
    。이후 `사용자`가 해당 **`생성자` 출처의 `데이터`인지 확인하기 위해 `공개키`를 통해 `복호화` 시도**
       ▶ `복호화`가 되는 경우 해당 `생성자`가 만든 `데이터`.
               <span>
     。 주로 `어플리케이션`이 가진 `비밀키`로 `서명`한 `URL`을 통해 `AWS` 내 `자원`에 접근 시 사용되는 방식.
