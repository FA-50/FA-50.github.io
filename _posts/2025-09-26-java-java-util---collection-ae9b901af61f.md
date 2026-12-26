---
title: JAVA - java.util 패키지 - Collection 관련
date: 2025-09-26 15:32:48 +0900
categories:
- 자바 ( JAVA )
tags: []
permalink: /posts/java-java-util---collection-ae9b901af61f/
math: true
render_with_liquid: false
velog_id: 99a6a5ca-d58a-4c22-9015-35820ddf2837
last_modified_at: 2026-11-26 07:24:05 +0900
---

> **배열( `Array` )** ex ) `int[]` , `String[]`..  
> 。`n`개의 요소로 저장된 정수형 배열의 경우 `int[] a = new int[n]`  
> ▶ `[ 0 , 0 , 0 , 0 , 0 ]`의 정수형 배열 생성  
> 。배열 : `new int[n]`
>
> 。배열변수( `array variable` ) : `a`  
> ▶ 배열을 참조하는 참조변수
>
> 。이때 `new`는 `initializer`를 의미
>
> > **`array initializer`로 배열 선언**  
> > 。배열 초기화를 통해 각 구성요소를 특정값으로 초기화 가능.
> >
> > `int[] a = { 1 , 2,3,4,5 }`  
> > 。 `int[] a = new int[]{ 1, 2, 3, 4, 5 }` 와 같은 의미  
> > ▶ `[ 1,2,3,4,5 ]`의 정수형 배열 생성
>
> > **`배열.clone()`** :  
> > 。배열을 복제하여 복제한 배열에 대한 참조를 생성
> >
> > ```java
> > int[] a = {1,2,3,4}
> > int[] b = a.clone() 
> > // 배열 {1,2,3,4}에 대한 참조가 아닌 새로운 배열 {1,2,3,4} 생성 후 참조
> > ```

> **`Java`에서 구현된 전체 자료구조**  
> 。크게 `List` , `Set` , `Queue` , `Map`으로 구별  
> ▶ `List` : 순서가 존재  
> ▶ `Set` : 순서가 존재하지 않음  
> ▶ `Queue` : `FIFO`  
> ▶ `Map` : `Key-Value` 쌍으로 저장
>
> 。`List` , `Set` , `Queue`는 `Collection Interface`를 확장한 `Interface`  
> ▶ `Map`은 별도로 `java.util.Map`으로 `Interface`로서 선언됨
>
> ![](/assets/images/velog/a4a97b50f945d0beab52ff45710498d50bcc6dee77b22d92042c3bf710bc9e72.png)

> ![](/assets/images/velog/d451886e909074b17bc50ce0c25bed357caf3ffdb444de6e1ab04148c5ac7e5c.png)
>
> **`Collection`** : `java.util.Collection`  
> 。여러개의 `객체`를 단일 `객체`에 담아 저장 및 처리 시 공통적으로 사용되는 여러 `Method`를 선언한 `Interface`  
> ▶ `Java`에서 기본적으로 제공하는 `자료구조`( `List` , `Set` , `Queue` 등 )가 확장
>
> **`public interface Collection<E> extends Iterable<E>`**  
> 。`Iterable Interface` 를 확장  
> ▶ 데이터를 순차적으로 가져올 수 있다.
>
> > **`자료구조.of( 데이터 요소 )`**  
> > 。`static method`로서 `final 키워드`만으로 `불변특성`을 부여하지 못하는 `자료구조 불변객체`를 생성 시 사용.  
> > ▶ 생성된 List는 수정이 불가능 ( 수정, 삭제, 변경 불가능 )  
> > ▶ `병렬 프로그래밍`에서 주로 활용
> >
> > 。`Null` 요소 포함이 불가능.
> >
> > 。`불변 List객체` : `List<데이터타입> = List.of(데이터1, 데이터2, ... )`  
> > 。`불변 Set객체` : `Set<Key타입, Value타입> set = Set.of(Key1 , Value1 , Key2 , Value2 ,... )`
>
> > **`Collection` 주요 Method**  
> > 。`Collection`을 확장하는  `자료구조`( `List` , `Set` , `Queue` 등 )에서 사용
> >
> > > **`자료구조객체.add(E e)`**  
> > > 。`자료구조 객체`에 요소를 추가 후 `boolean`을 return
> >
> > > **`자료구조객체.clear()`**  
> > > 。`자료구조 객체` 내 데이터 모두 삭제
> >
> > > **`자료구조객체.contains( E e )`**  
> > > 。`자료구조 객체` 내 해당 `요소 객체`가 존재하는지 확인 후 `boolean` return.
> >
> > > **`자료구조객체.remove( E e )`**  
> > > 。`자료구조 객체` 내 해당 `요소 객체`를 삭제 후 `boolean`을 return.
> >
> > > **`자료구조객체.size()`**  
> > > 。`자료구조 객체` 내 `요소 객체`의 갯수를 return.
> >
> > > **`자료구조객체.isEmpty()`**  
> > > 。`자료구조 객체`가 비어있는지 확인 후 `boolean`을 return.
> >
> > > **`자료구조객체.clear()`**  
> > > 。`자료구조 객체` 내 데이터 모두 삭제
> >
> > > **`자료구조객체.toArray( new T[] )`**  
> > > 。`Collection` 내 데이터들을 지정된 `자료형`의 `배열`로 복사  
> > > ▶ 이때 `T`는 `int` 등의 `primitive type`이 아닌 `Integer` 같은 `Class Type`만 허용됨.

> **`Set`** : `java.util.Set`  
> 。`Collector Interface`를 확장하는 `Interface`로서 **순서에 상관없이 특정 데이터가 존재여부를 확인하기 위한 용도로 사용되는 `자료구조`**
>
> 。`순서`를 보장하지 않으며 **`중복데이터`**를 허용하지않는 특성이 존재
>
> 。`Set Interface`를 구현한 `Class` : `HashSet` , `TreeSet` , `LinkedHashSet`
>
> > **`HashSet`** : 순서가 필요없는 데이터를 `Hash Table`에 저장  
> > ▶ `해시법`을 활용
> >
> > 。정렬이 수행되지 않으므로 `Set`을 구현한 `클래스` 중 가장 성능이 좋다.
>
> > **`TreeSet`** : 저장된 데이터 값에 따라서 정렬이 수행되는 `Set`  
> > ▶ `HashSet`보다 성능이 약간 느리다.
> >
> > 。`red-black`의 `트리 자료구조`로 데이터가 저장.

> **`HashSet`** : `java.util.HashSet`
>
> `HashSet<T> h = new HashSet<T>();`
>
> 。`Set Interface`를 구현하는 `자료구조 클래스`  
> ▶ `중복`이 존재하지 않는다.
>
> 。`정렬`이 수행되지 않으므로 순서가 필요없는 데이터를 저장 시 활용

> **`List`** : `java.util.List`  
> 。**`배열`처럼 요소의 순서가 존재하면서 `Collection Interface`를 확장하는 `자료구조` `interface`**
>
> 。`배열`과 다르게 `동적`으로 데이터 삽입 및 삭제가 가능
>
> 。`List Interface`를 구현하는 `클래스`  
> ▶ `ArrayList` , `Vector` , `Stack` , `LinkedList` 등
>
> 。 **`List` 자체는 `inteface`이므로, instance를 생성할 수 없으며**, 이를 구현한 `ArrayList` , `LinkedList` 등의 Class의 instance를 이용해서 `List` instance 생성  
> ex) `List`의 instance 생성 시 `List<Type> 변수 = new List<Type>()`은 적용이 안되며, `List<Type> 변수 = new ArrayList<Type>();`으로 선언해야한다.
>
> > **List Method**  
> > 。`Collection`에 정의된 `Method`를 사용하거나 `메소드 오버라이딩`하여 수정하여 사용
> >
> > > **`list객체.add(인덱스, 데이터)`**  
> > > 。순서대로 `리스트`에 `데이터`를 추가  
> > > ▶ `리스트 사이즈`를 초과한 경우 자동으로 사이즈 증가  
> > > ▶ `인덱스`를 추가 지정 시 해당 `인덱스`에 데이터 삽입
> >
> > > **`list객체.get(index)`** :  
> > > 。해당 index의 `List` 요소를 반환.
> >
> > > **`list객체.forEach((요소)->{코드})`** :  
> > > 。`람다식`을 활용하여 `List`요소를 하나씩 추출하여 함수사용.
> > >
> > > ▶ 일반 배열( `int[] a` )의 경우 `for(int i : a)`로서 요소추출
> >
> > > **`list객체.removeif( predicate객체 )`** :  
> > > 。해당 List객체의 모든 각 요소에대해 `predicate`를 실시한 후 해당 조건에 대해 true이면 remove

> **`ArrayList`**  : `java.util.arraylist`
>
> `ArrayList<K> A = new ArrayList<K>();`
>
> 。`ArrayList`는 `List interface`를 구현하는 `자료구조 클래스`  
> ▶ `List`를 확장하므로 순서가 존재하며 내부적으로 `배열`을 사용하여 데이터를 저장하는 구조로서 동적으로 크기조절이 가능.
>
> 。`List Inteface`에 구현된 `메소드`들을 사용
>
> ▶ 실제 개발에서는 `List<Type> 변수 = new ArrayList<Type>();`를 선언하여 `List`를 사용.

> **`Stack`** : `java.util.Stack`  
> [스택](https://velog.io/@wjdtn747/%EA%B0%9C%EB%85%90-%EC%8A%A4%ED%83%9D)  
> 。`LIFO` 구조의 자료구조를 구현한 class  
> ▶ `List Interface`를 구현한 `Vector Class`를 확장.

> **`Stack<자료형> st = new Stack<>();`**
> >
> > > **`st.pop()`**  
> > > 。현재 `스택 객체`의 top의 데이터를 삭제 및 확인하는 연산
> >
> > > **`st.push(객체)`**  
> > > 。현재 `스택 객체`의 top에 새로운 데이터를 삽입하는 연산
> >
> > > **`st.peek()`**  
> > > 。현재 `스택 객체`의 top의 데이터를 단순 확인하는 연산
> >
> > > **`st.size()`**  
> > > 。현재 `스택 객체`의 저장된 데이터수를 반환
> >
> > > **`st.isEmpty()`**  
> > > 。현재 `스택 객체`의 비어있음 여부를 `boolean`으로 반환

> **`Queue`** : `java.util.Queue`  
> [큐](https://velog.io/@wjdtn747/%EA%B0%9C%EB%85%90-%EC%8A%A4%ED%83%9D)  
> 。`FIFO` 구조의 `자료구조`를 구현한 `Interface`  
> ▶ 대표적인 구현체로 `LinkedList`와 `ArrayDeque`가 존재
>
> `Queue<Integer> myQueue = new LinkedList<>();`
> >
> > > **`myQueue.add(객체)`**  
> > > 。`rear`가 지시하는 인덱스에 새로운 데이터를 삽입하는 연산
> >
> > > **`myQueue.poll()`**  
> > > 。`front`가 지시하는 인덱스에 해당하는 데이터를 삭제 및 확인하는 연산
> >
> > > **`myQueue.peek()`**  
> > > 。`Queue`의 `front`가 지시하는 인덱스의 데이터를 확인하는 연산
> >
> > > **`myQueue.size()`**  
> > > 。현재 `Queue객체`의 저장된 데이터수를 반환
> >
> > > **`myQueue.isEmpty()`**  
> > > 。현재 `Queue객체`의 비어있음 여부를 `boolean`으로 반환

> **`LinkedList`** : `java.util.LinkedList`  
> [연결리스트](https://velog.io/@wjdtn747/%EC%9E%90%EB%A3%8C%EA%B5%AC%EC%A1%B0%EC%95%8C%EA%B3%A0%EB%A6%AC%EC%A6%98-%EB%A6%AC%EC%8A%A4%ED%8A%B8)  
> 。`List Interface` ,  `Queue Interface` , `Dequeue Interface`를 구현하는 `Class`  
> ▶ `List`와 `Queue`의 특성을 모두 가짐
>
> `LinkedList<E> ll = new LinkedList<E>()`
>
> 。`연결리스트`의 특성을 지니므로 `배열`과 달리 `데이터`를 지속적으로 삭제 또는 추가하는 경우 훨씬 유리함.  
> ▶ 단순하게 지운 데이터 기준 앞 뒤의 데이터를 연결하면 되므로 `배열`과 달리 `인덱스`를 조정할 필요는 없다.

> **`우선순위큐`( PriorityQueue )** : `java.util.PriorityQueue`  
> [우선순위큐](https://velog.io/@wjdtn747/%EA%B0%9C%EB%85%90-%EC%8A%A4%ED%83%9D)  
> 。데이터가 들어간 순서와 상관없이 **우선순위가 높은 데이터가 먼저 추출**되는 `Heap` 자료구조  
> ▶ 특정 조건을 통해 우선순위의 기준을 설정하여 `데이터 추출` 시 우선순위의 최댓값 또는 최솟값을 도출
>
> 。`Method`는 `Queue`와 유사.
>
> `PriorityQueue<Integer> pq = new PriorityQueue<>();`  
> ▶ 낮은수가 우선순위를 가짐
>
> `new PriorityQueue<>(Collections.reverseOrder());`  
> ▶  높은수가 우선순위를 가짐.
>
> `new PriorityQueue<>(람다식);`  
> ▶  사용자정의의 정렬 기준으로 우선순위를 설정
> >
> > > **`우선순위 큐` 정렬기준 설정 예시**  
> > > 。`o1, o2`를 매개변수로 전달하는 `람다식` 구현  
> > > ▶ `PriorityQueue<Integer>` 일 경우 해당 `o1, o2`는 `int type`  
> > > ▶ `PriorityQueue<>` 일 경우 `Object type`
> > >
> > > ```java
> > > PriorityQueue<Integer> pq = new PriorityQueue<>((o1,o2) -> {
> > > 			int i1 = Math.abs(o1);
> > > 			int i2 = Math.abs(o2);
> > > 			if ( i1 == i2 ) {
> > > 				return o1 > o2 ? 1 : -1; // 절댓값이 동일할 경우 음수 우선정렬
> > > 			} else {
> > > 				return i1 - i2;
> > > 			}
> > > 		});
> > > ```

> > > **정렬방식**  
> > > 。`o1.age - o2.age < 0` : 정렬 상 o1 객체가 작으므로 앞에 와야함.  
> > > 。`o1.age - o2.age == 0` : 정렬 상 순서 유지  
> > > 。`o1.age - o2.age > 0` : 정렬 상 o1 객체가 크므로 뒤에 와야함.  
> > > ▶ `return - ( o1.age - o2.age );`로 설정 시 내림차순으로 정렬 수행

> ![](/assets/images/velog/10c75bcca34c49437ba7e5257bdb0b7fb2631882c505eb77bb79ffb3a723f72e.png)
>
> **`Map` : `java.util.Map`**  
> 。`Key - Value` 쌍으로 된 데이터를 저장하는 `자료구조 Interface`  
> ▶ `자료구조`에서 `Key` 를 활용해 `Key`에 해당하는 `Value`를 검색 시 활용
>
> 。`Map Interface`를 구현하는 `Class`  
> ▶ `HashMap` , `TreeMap` , `LinkedHashMap` 등
>
> 。`데이터`를 `Key` 기준으로 `정렬`이 필요한 경우 `TreeMap`을 사용
>
> > **`Map` 특징**  
> > 。`Map 자료구조` 내 모든 데이터 는 `Key`와 `Value`가 존재  
> > ▶ `Key` 없이 `Value`만 저장할 수 없다.
> >
> > 。`Map 자료구조` 내 `Key`는 `유일`하여 구별되어야한다.  
> > ▶ `DB`의 `Primary Key`와 동일 개념
> >
> > 。**`Map`의 경우 `타입안정성`이 부족**  
> > ▶ 동적으로 요소를 추가하거나 제거할 수 있으므로 `컴파일 시점`에서 `타입 검사`가 수행되지않아서 잘못된 `Type`을 사용할 수 있어 `런타임오류`가 발생 할 수 있음.  
> > ▶ 이러한 이유로 현업에서는 `Pair`을 사용
>
> > **`Map.Entry<K,V>`**  
> > 。`Map 인터페이스` 내 선언된 `Static Interface`
> >
> > 。`Map 자료구조`에 저장된 `Key, Value` 쌍을 하나의 `객체`로 다루기위한 `인터페이스`  
> > ▶ 단일 `Map.Entry 객체`는 `Key`와 `Value`를 함께 포함  
> > ▶ 주로 `Map`을 구성하는 요소로서 `Map객체.entrySet()`이 반환하는 요소로 활용됨
> >
> > > **`Entry객체.getKey()`**  
> > > 。`Entry`의 `Key`를 return
> >
> > > **`Entry객체.getValue()`**  
> > > 。`Entry`의 `Value`를 return
> >
> > > **`Entry객체.setValue( Value값 )`**  
> > > 。해당 `Entry`의 값을 update
>
> > **`Map` 주요 메소드**
> >
> > > **`Map<Key타입, Value타입> m =  Map.of(Key1 , Value1 , Key2 , Value2 ,... )`**  
> > > 。해당 `Key - Value` 데이터를 저장한 `Map 객체`를 생성하여 반환하는 메소드
> > >
> > > 。`Map.of()`로 생성된 `Map 객체`는 `불변객체`로서 생성 후 수정이 불가능
> > >
> > > 。`new HashMap<>()`와 달리 `Key`와 `Value`에 대한 `타입안전성`을 제공
> >
> > > **`자료구조객체.put( K key , V value )`**  
> > > 。`Map 자료구조 객체`에 `Key-Value` 데이터 저장
> >
> > > **`자료구조객체.get( K key )`**  
> > > 。`Map 자료구조 객체`에서 `Key`에 해당하는 `Value`를 return
> >
> > > **`자료구조객체.remove( K key )`**  
> > > 。`Map 자료구조 객체`에서 `Key`에 해당하는 데이터를 삭제
> >
> > > **`자료구조객체.keySet()`**  
> > > 。`Map 자료구조 객체`내 `Key` 목록을 `Set<K>` 자료구조로 return
> >
> > > **`자료구조객체.values( K key )`**  
> > > 。`Map 자료구조 객체`내 `Value` 목록을  `Collection<V>`로 return
> >
> > > **`자료구조객체.size()`**  
> > > 。`Map 자료구조 객체`의 데이터 갯수를 return
> >
> > > **`자료구조객체.clear()`**  
> > > 。`Map 자료구조 객체` 내 데이터를 모두 삭제
> >
> > > **`자료구조객체.containsKey( K key )`**  
> > > 。`Map 자료구조 객체` 내에 해당 `Key`를 가지는 `데이터`가 존재하는지 조회 후 여부를 `boolean`으로 반환
> >
> > > **`자료구조객체.entrySet()`**  
> > > 。`Map`의 `Key`, `Value`를 한꺼번에 포함한 `Map.Entry<K,V> 객체`의 `Set`을 반환  
> > > ▶ `Set<Map.Entry<K,V>>`
> > >
> > > 。`Map 자료구조`를 `stream`으로 활용하는 경우 `Map객체.entrySet().stream()`으로 `Stream<Map.Entry<K,V>>`으로 변환해야한다.

> **`HashMap`** : `java.util.HashMap`
>
> `HashMap<K,V> map = new HashMap<K,V>();`
>
> 。`Key` , `Value` 쌍의 데이터를 저장하는 `Map Interface`를 구현하는 `클래스`
>
> 。`해시법`을 기반으로 구현  
> [해시법](/posts/hashing-19a24914e53d/)  
> ex ) 검색 예시
>
> ```java
> HashMap<String,Integer> map = new HashMap<String,Integer>();
> 		map.put("orange", 1);
> 		String key = "orange";
> 		if ( map.containsKey(key) ) {
> 			System.out.print(map.get(key));
> 		} else {
> 			// 예외처리
> 		}
> ```

> **`TreeMap`** : `java.util.TreeMap`
>
> `TreeMap<K,V> map = new TreeMap<K,V>();`
>
> 。`Key` , `Value` 쌍의 데이터를 저장하는 `Map Interface`를 구현하는 `클래스`로서 `Key`를 기준으로 데이터를 정렬  
> ▶ 추가적으로 `SortedMap Interface`를 구현하였으므로 `Key`를 기준으로 정렬을 수행.