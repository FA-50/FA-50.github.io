---
title: Spring Bean 설정 - @Lazy , @Scope , @PostConstruct , @PreDestroy
date: 2025-10-23 15:34:30 +0900
categories:
- Spring
tags: []
permalink: /posts/lazy-scope-postconstruct-predestroy-afcb233c3d33/
math: true
render_with_liquid: false
velog_id: d6805cd4-8745-42c0-960a-dd7cec3f6019
last_modified_at: 2026-12-08 16:18:24 +0900
fa50_velog: true
---
>- **`Spring Bean`의 초기화 방식**
。`@Lazy`
<br>
>- **`Spring Bean`의 Scope**
。`@Scope`
<br>
>- **`Spring Bean`의 생성 및 파괴 시 `메서드 호출` 시**
。`@PostConstruct` , `@PreDestroy`
        
        
        
        
        
    
> **`@Scope`**
    。`Spring Bean`은 각각 다른 `Scope`를 가질 수 있다.
    ▶ `@Scope 어노테이션`을 통해 설정이 가능
>- **`Singleton`** : `default`
    `@Scope(value= ConfigurableBeanFactory.SCOPE_SINGLETON)`
            <br>
>- **`Prototype`**
 `@Scope(value = ConfigurableBeanFactory.SCOPE_PROTOTYPE)`
            
        
        
> **`@Lazy`**
 。선언된 `Spring Bean`을 `Lazy Initialization` 적용
 ▶ 해당 `Spring Bean`이 호출되는 시점에서 초기화하는 기법으로 권고 X
       
    
        
  > **`Spring Bean` `Life Cycle` 어노테이션**
  >- **`@PostConstruct`** : 
。`Spring Bean` 생성 및 의존성 주입이 완료된 직후 자동으로 호출할 `Spring Bean`의 `초기화 메서드`에 선언하는 `어노테이션`
 ▶ `@PostConstruct`가 선언된 `메서드`는 `Spring Bean`을 참조하기 전에 먼저 호출
          <span>
。`초기화 메서드`는 주로 `Spring Bean`의 `resource`, `default value`, `logging` 을 설정하는 코드를 작성
   <br>
>- **`@PreDestroy`** :
。`Spring Context`에서 `Spring Bean`을 `파괴`하기전 자동으로 호출할 `cleanup method`에 선언하는 `어노테이션`
            <span>
。`cleanup method`는 `Spring Context`가 보유하고 있는 Resource를 해제하는 용도로 사용
▶ `Spring Bean`이 삭제되기 전 `@PreDestory`로 선언된 `cleanup method`를 수행하여 활성화된 `연결`들을 모두 닫아야한다.
<span>
  `cleanup 메서드`는 주로 `Spring Bean`의 `DB Connection` 해제 , `Resource 해제`하는 코드를 작성
    
    
    
    