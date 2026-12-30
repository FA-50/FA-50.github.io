---
title: Java - Garbage Collector
date: 2025-12-11 21:21:52 +0900
categories:
- 자바 ( JAVA )
tags: []
permalink: /posts/java-garbage-collector-5c574d29a48a/
math: true
render_with_liquid: false
velog_id: a804cbb4-9dea-4f83-824f-785b143fd925
last_modified_at: 2026-12-11 16:26:38 +0900
image:
  path: /assets/images/velog/bab919b0077c08ff8dc697ba0e34a1c8ae00e0144f5b54b4bb15b16a687c7df4.png
fa50_velog: true
fa50_links: {"운영체제-메모리-할당-방식-연속할당": "/posts/velog-7ba903ce088b/"}
---
> **`Garbage Collector`** :
。사용하지않는 `HEAP 영역` 상의 `자바 객체`를 `JVM`에 의해 자동으로 `메모리 해제`하는 기능
        ▶ `STACK 영역`의 `변수`는 `메서드 호출`이 끝난 경우 자동으로 `메모리 해제`되지만 `HEAP 영역`의 `객체`는 언제까지 사용되는지 예측이 어려우므로 `GC`에 의해 해제
<span>
。사용하지 않는 `Class 객체`의 경우 `객체=null;`로 설정하여 `참조 해제`된 이후 `GC`에 의해 참조되어 `JVM`이 `메모리 해제`를 수행
      ▶ `개발자`가 `메모리 해제`를 수행하지 않아도 `GC`에 의해 자동으로 수행
      <SPAN>
    。`HEAP 영역`에 존재하는 `자바 객체` 중 **더 이상 참조되지 않는 `자바객체`를 정리대상으로 판단**
▶ `JVM`의 `Garbage Collector`에 의해 `GC` ( Garbage Collection )이 발생하여 `메모리`를 자동으로 해지
       <BR>
  >- **`Garbage Collection 대상 자바객체` 판단 기준**
     。`Root 객체`부터 시작하여 참조가능한 객체를 추적 및 더이상 `Root객체`에 의해 참조되지 않는 `자바객체`를 `Garbage`로 판단하여 `GC`를 수행
![](../images/bab919b0077c08ff8dc697ba0e34a1c8ae00e0144f5b54b4bb15b16a687c7df4.png)
** 위 그림에서 `E`, `F`는 더이상 `Root 객체`에 의해 참조되지 않으므로 `GC 대상`이 된다.**
  >> **`Root Object` 예시**
。`Thread Stack`에 존재하는 `지역 변수` ( ex. 메서드 내부 변수, 매개변수 등 )           
  <span>
。`Method Area`에 저장된 `static 변수`
  <span>
  。`Native Method Stack`에서 참조 중인 `자바 객체`  
  
    
    
> **``Garbage Collection`` 동작 구분**
    <BR>
      >- **`Stop-the-World`**
    。`Garbage Collector`에 의해 `GC`가 실행 시 `JVM`에 의해 `어플리케이션` 실행을 중단하는 현상
      ▶ `GC`가 완료될 때까지 모든 실행중인 `스레드`가 중단되어 대기
      <span>
  。`Stop-the-World` 소요시간이 길어질 경우 `어플리케이션` 성능에 악영향
        ▶ `Major GC`에서 `HEAP 영역` 전체 스캔에 따른 `GC 소요시간` 증가에 따라 `Stop-the-World`의 소요시간이 길어지므로 `GC 튜닝`을 통해 `Major GC`의 발생빈도를 감소시켜야한다.
      <BR>
        >- **`Mark and Sweep`**
        。`GC`의 기본 동작 방식으로서 참조되지않는 `자바 객체`를 식별 및 제거하는 과정
        
        
        
        
  > **`Mark and Sweep` : `GC` 기본 동작 과정**
        。`HEAP 메모리 영역` 상 `GC`가 수행되어 참조되지않는 `자바 객체`를 식별 및 제거하는 과정
        ![](../images/711272ca4e9ac5a9ade1f0789d4f5949806f5d34670775542c863a9a9aeb35da.png)
>- **1. `자바 객체` 생성**
        。`new 키워드`로 `HEAP 영역`에서 `자바 객체` 생성 시 `Young Generation`의 `Eden 영역`에 위치
        <br>
        >- **2. `Mark 단계`**
        。`자바 객체`의 생존여부 확인
        <span>
          。`자바객체`와 사용되지않는 `자바객체`를 구분하는단계
          ▶ `Root 객체`로 부터 참조가 확인되지 않는 `자바객체`는 `GC대상`으로 확인
          <BR>
            >- **3. `Sweep 단계`**
            。더 이상 참조되지않아 사용되지않는 `자바객체`에 대해 `GC`를 수행하여 `메모리 해제` 후 `메모리 회수`
            <BR>
    >- **4. `Compaction 단계`**
     。`자바객체`를 `GC`한 후 남은 `자바객체`를 압축하여 [메모리 단편화](https://velog.io/@wjdtn747/%EC%9A%B4%EC%98%81%EC%B2%B4%EC%A0%9C-%EB%A9%94%EB%AA%A8%EB%A6%AC-%ED%95%A0%EB%8B%B9-%EB%B0%A9%EC%8B%9D-%EC%97%B0%EC%86%8D%ED%95%A0%EB%8B%B9) 방지
              ▶ `디스크 조각모음` 같은 느낌
  
      
      
       
      
      
    
 > **`HEAP 영역` 내 `자바객체`의 `Life Cycle`**
 ![](../images/e8ba371d6ef367f1470eec18b978a0dfc63866e541a6425ff5c4b6853cca57e9.png)
    >- **1. 초기 `Eden 영역`에서 `자바객체` 생성**
。`어플리케이션` 내 `new`로 `자바객체`를 생성하는 경우 `Eden 영역`에서 생성.
    <br>
    >- **2. `Minor GC` 수행 및 `Survivor 영역` 내 이동**
    。`Eden 영역`이 꽉찬 경우 `Minor GC`가 발생
  ▶ `Eden 영역` 내 `자바객체`가 적체되어 `Minor GC`가 발생 시마다 반복   
              <span>
。생존한 `자바객체`만 `S0` or `S1`영역으로 복사 및 이동
    ▶ 죽은 `자바객체`의 경우 `메모리 해제`
<span>
。기존 `Survivor 영역` 내 남아있는 `자바객체`들은 다른 `Survivor 영역`으로 복사 및 이동 ( `S0 <-> S1` )
      ▶ `자바객체`의 복사가 수행될때마다 해당 `자바객체`의 `age값`( = 생존횟수 )이 증가
<br>
  >- **3.  `Old Generation`으로 `Promotion`**
  。`Survivor 영역` 내 `자바객체`의 `age값`이 `특정 임계값`에 도달하는 경우 `Old Generation`으로 `승격`( Promotion )되어 `Major GC`의 대상이 됨.   
      
      
      
  > **`HEAP 영역` 구분**
  <BR>
>- **`Young Generation`** : 
      。`Minor GC`가 수행되는 `HEAP 영역`
      <SPAN>
    。`Eden 영역`, `Survivor 영역` ( `S0` , `S1` )으로 구성
    <BR>
>- **`Old Generation` **
      。`Major GC`가 수행되는 `HEAP 영역`
  >> **`HEAP 영역`을 구분하는 이유**
  >>- **자주 사용하는 `자바객체`에 대해서만 `Old Generation 영역`으로 이동하여 `GC`의 부하를 감소**
      。대부분의 `자바객체`는 생성 후 다시 사용되는 경우의 빈도가 매우 적으므로 `Minor GC`에 의해 주기적으로 청소
      ▶ 자주 사용되는 `자바객체`에 대해서만 `Old Generation 영역`으로 `Promotion`하여 `Young Generation 영역`에서 제외

      
> **`Garbage Collection` 종류**
<BR>
  >- **`Minor GC`**
  。`Young Generation`에서 발생하는 `GC`
  <SPAN>
    。`Young Generation`에 해당하는 `HEAP 영역`에 한정해서 `스캔`하므로 빠르게 실행되며 `Stop-the-World` 시간이 짧음.
  <BR>
  >- **`Major GC`**
    。`Old Generation`에서 발생하는 `GC`
   <SPAN>
     。`HEAP 영역` 전체를 검사하므로 실행시간이 길어 `Stop-the-World` 소요시간이 길어지므로 `Minor GC`에 비해 성능에 악영향을 부여
    ▶ **`GC 튜닝`을 통해 `Major GC`의 최소화가 중요**
    
    
  > 참고
   [인프런 - 말이 트이는 자바와 객체지향](https://www.inflearn.com/course/%EC%9E%90%EB%B0%94%EC%99%80-%EA%B0%9D%EC%B2%B4-%EC%A7%80%ED%96%A5-%EA%B6%81%EA%B7%B9%EC%9D%98-%EB%A9%B4%EC%A0%91-%EB%8C%80%EB%B9%84/dashboard)
