---
title: Spring Security -  httpBasic
date: 2025-11-18 22:08:09 +0900
categories:
- Spring Security
tags: []
permalink: /posts/spring-security-formlogin-httpbasic-02928d5e76b0/
math: true
render_with_liquid: false
velog_id: 64b41ec4-6a87-4ae9-b416-dc63634a6512
last_modified_at: 2026-12-03 16:07:43 +0900
fa50_velog: true
---

>- **`httpBasic()`**
         。`Http Protocol`에서 정의한 기본인증방식.
        。`REST API`에서 `HTTP Request`로 Application의 Resource에 접근 시 `Authorization Header`를 요구.
         ▶ **`REST API`에서 매 `HTTP Request`마다 `Authorization Header`에 ID와 PW를 포함하여 전송하여 인증하는 방식.**
       ▶ 접근인증방식은 브라우저에서 Client가 Username과 Password를 ```Authorization Header```를 통해 전송하면 됨.
                    <SPAN>
         。**`Basic Authentication`** : 웹브라우저의 인증 팝업으로 `Authorization Header`의 `ID/PW` 입력 기능 제공.
         ![](../images/764ce8f7320b7f06e579036730eefe4d45d8c6d9ad9aaa2bd16cce6fb4f5a095.png)
> **`HTTP Basic Authentication`** : `Basic Base64인코딩한ID:PW`
            。**`REST API`의 보안에서 사용되는 가장 간단한 `Authentication` 방식**.
    。`session`을 사용하지 않는 `stateless` 특징으로 `HTTP Request`마다 `Authentication` 정보를 포함해야한다.
            ▶ `ID:PW`를 `Base64`로 인코딩하여 앞에 `Basic`을 명시한 `Base64코드` ( `Basic Base64코드` )을 `HTTP Request`의 `Authorization Header`로 포함하여 Authentication을 수행.  
            <span>
           。 `Javascript`에서는 `window.btoa(id + ":" + pw)`로 `ID : PW`를 `Base64`로 인코딩한 `Base64코드`를 생성한다.          
            <SPAN>
             。`Basic Authentication`은 `expire date`이 없으며, 사용자 정보도 포함하지않아 권한을 확인할 수 없다.
          。`Base64 Encoding`을 사용하여 `Decoding`이 가능하며 암호화가 되지않아서 보안에 매우 취약.
              ▶ 현재는 `REST API`보안 시 주로 `JWT` 사용