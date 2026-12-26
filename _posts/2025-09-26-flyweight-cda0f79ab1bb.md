---
title: '구조패턴 : 플라이웨이트 패턴 ( Flyweight )'
date: 2025-09-26 00:03:59 +0900
categories:
- 객체지향 / 디자인 패턴 / 웹아키텍처
tags: []
permalink: /posts/flyweight-cda0f79ab1bb/
math: true
render_with_liquid: false
velog_id: 827141b0-b9e4-4384-8396-c9a642e6817b
last_modified_at: 2026-11-09 19:03:26 +0900
image:
  path: /assets/images/velog/838214280022b6559da1246f8bbcb4849f30bd01f2000c46451025647b378b1b.png
---

> **`플라이웨이트 패턴` ( Flyweight Pattern )**  
> 。특정 `클래스`( `Flyweight Class` )를 **매번 새로운 `객체`를 생성하지않고, `Factory Class`의 `자료구조 객체`에 해당 `객체`를 저장 및 `식별자`로 구분되도록 하여 이미 생성되어 존재하는 경우 `Factory Class`에서 해당 `객체`를 공유함**으로써 `자원`을 효율적으로 활용하기위한 `구조 디자인 패턴`  
> ▶ **`식별자`가 동일한 `Flyweight 객체`**는 재사용하도록 하여 많은 `객체`를 생성하지 않으므로 `메모리`의 `Heap 영역`을 절약
>
> 。`싱글톤 패턴`처럼 `클래스 객체` 자체가 유일하게 존재하는게 아닌, **특정 `식별자`를 가진 `클래스 객체`가 유일하게 존재하는 것**이라고 해석할 수 있겠다.  
> ▶ `Factory Class`에 저장된 `Flyweight 객체`의 `식별자`가 동일한 경우 새로 생성하지 않고 그대로 재활용

> **`플라이웨이트 패턴` 구조**
>
> ![](/assets/images/velog/838214280022b6559da1246f8bbcb4849f30bd01f2000c46451025647b378b1b.png)
>
> > **`Flyweight Interface`**  
> > 。`Flyweight Class`를 `추상화`한 `고수준 인터페이스`
>
> > **`Concrete Flyweight Class`**  
> > 。`구현체 클래스`로서 `객체` 생성 시 `Flyweight Factory`에 의해 **`식별자`를 가진 `객체`가 유일하게 존재**하도록 관리됨  
> > ▶ 유일한 `클래스 객체`가 아닌 , 유일한 `식별자`를 가진 `클래스 객체`
>
> > **`Flyweight Factory Class`**  
> > 。`Flyweight Class 객체`를 생성 및 저장하여 관리하는 `클래스`
> >
> > 。`Flyweight Class 객체` 생성 시 `Factory Class`의 `Map 자료구조 객체`에 해당 `객체`를 저장  
> > ▶ `클라이언트`가 요구하는 `식별자`의 `Flyweight Class 객체`가 이미 존재하는 경우 `Map 자료구조`에서 해당 `객체`를 가져와서 return  
> > ▶ 없는 경우 새로 생성하여 `Map 자료구조 객체`에 저장 및 return
> >
> > 。 `Map 자료구조`는 유일한 `키`를 가지는 특징이 존재하므로 `Map<식별자타입, 플라이웨이트타입>`으로 특정 `식별자`를 가진 `클래스 객체`가 유일하도록 설정 가능
> >
> > 。`Map 자료구조 객체`와 해당 `객체`에서 `Flyweight`를 가져오는 `메소드`는 `클래스 변수`로서 `static`으로 선언하여 `인스턴스` 없이도 가져올 수 있도록 설정
>
> > **`클라이언트`**  
> > 。`Flyweight Factory`의 `static 메소드`를 통해 `Flyweight 객체`를 가져와서 활용
>
> > **코드구현**
> >
> > ```java
> > import java.util.HashMap;
> > import java.util.Map;
> > import java.util.Optional;
> > // FlyWeight Interface
> > interface IFlyWeight{
> > 	void print();
> > }
> > // Concrete FlyWeight Class
> > class FlyWeight implements IFlyWeight{
> > 	private final String id; // 불변변수
> > 	public FlyWeight(String id) {
> > 		this.id = id;
> > 	}
> > 	@Override
> > 	public void print() {
> > 		System.out.println(id);
> > 	}
> > }
> > // FlyWeight Factory Class
> > class FlyWeightFactory{
> > 	// static으로 자료구조 객체를 선언하여 사저에 인스턴스 생성 없이도가 해당 저장소를 공유하도록 설정
> > 	private static final Map<String, FlyWeight> map = new HashMap<>(); 
> > 	public static FlyWeight getFlyWeight(String id) {
> >   		// Map에 저장된 플라이웨이트 객체를 키를 통해 검색
> >   		// 없으면 Null 반환
> > 		FlyWeight someFlyweight = map.get(id);
> > 		Optional<FlyWeight> of = Optional.ofNullable(someFlyweight);
> > 		if( !of.isPresent() ) {
> > 			// 검색한 Flyweight 가 Null 인 경우 새로운 플라이웨이트 객체 생성 및 map에 저장
> > 			someFlyweight = new FlyWeight(id);
> > 			map.put(id , someFlyweight);
> > 			System.out.println("새로운 FlyWeight 객체 생성");
> > 		} else {
> > 			System.out.println("기존 객체 반환");
> > 		}
> > 		return someFlyweight;
> > 	}
> > }
> > // 클라이언트
> > public class testcase1  {
> > 	public static void main(String[] args) {
> > 		FlyWeight flyWeightObj1 = FlyWeightFactory.getFlyWeight("일정수"); // 새로운 FlyWeight 객체 생성
> > 		FlyWeight flyWeightObj2 = FlyWeightFactory.getFlyWeight("이정수"); // 새로운 FlyWeight 객체 생성
> > 		FlyWeight flyWeightObj3 = FlyWeightFactory.getFlyWeight("일정수"); // 기존 객체 반환
> > 	}
> > }
> > ```