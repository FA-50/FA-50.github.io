---
title: 행위 패턴 - 반복자 패턴 ( Iterator Pattern )
date: 2026-05-01 08:32:08 +0900
categories:
- 객체지향 / 디자인 패턴 / 웹아키텍처
tags: []
permalink: /posts/iterator-pattern-69f80fd5580d/
math: true
render_with_liquid: false
velog_id: 6e0db624-5ea9-48c6-a7bf-b139aa431da3
last_modified_at: 2026-06-26 08:33:34 +0900
image:
  path: /assets/images/velog/cd833416784af52c980fa5690e035f82274729e1ce8df31ef5fe8897a6a64a2c.png
---

> **`반복자 패턴` ( Iterator Pattern )**  
> 。`컬렉션 객체`의 `내부 구조`를 노출하지 않고 `캡슐화`하여 순차적으로 `요소`에 `순회`하는 방법을 제공하는 `디자인패턴`
>
> 。`배열` 등과 달리, `Hash`, `Tree` 등의 `Collection 자료구조`의 경우 `데이터 저장 순서`가 정해지지않고 적재되므로 어떤 기준으로 `순회`해야할지 알 수 없다.  
> ▶ `Tree 구조`의 경우 `DFS / BFS` 등으로 `순회 방법`을 설정해야함  
> ▶ 이런 `순회 알고리즘 전략`을 `반복자 패턴`에서 정의
>
> 。`Interface 인터페이스` 정의 및 다양한 `자료구조`에 대해 `Iterator 구현체`를 구현하여 `일관된 순회 인터페이스`를 제공하여 `다형성` 충족  
> ▶ `java.util.Collection`에서 다양한 `Collection`을 순회할 수 있는 이유도 사전에 `반복자 패턴`으로 구현되어 있으므로.

> **`이터레이터 패턴` 구조**
>
> ![](/assets/images/velog/cd833416784af52c980fa5690e035f82274729e1ce8df31ef5fe8897a6a64a2c.png)
>
> > **`Aggregate 인터페이스` : `Collection`**  
> > 。`iterator()` 정의  
> > ▶ `Iterator 구현체`를 생성하는 `메서드`
>
> > **`Aggregate 구현체` : `Collection 객체`**  
> > 。`데이터 요소` 저장 및 `iterator() 메서드 오버라이딩` 및 `요소`를 추가 및 삭제할 `add() / remove()` 정의
> >
> > 。   `데이터 요소` `순회` 시 `Iterator()`을 통해 `Iterator 객체` 생성 후 순회 수행
>
> > **`Iterator 인터페이스`**  
> > 。`hasNext()`, `next()` 정의  
> > ▶ `hasNext()` : `순회`할 다음 `요소`가 있는지 확인 후 `boolean` 반환  
> > ▶ `next()` : 해당 `요소` 반환 및 다음 `요소`로 `커서`를 이동
>
> > **`Iterator 구현체`**  
> > 。`Collection 객체` 역할의 `Aggregate 구현체`에 의해 생성 및 해당 `Aggregate 구현체 요소`를 `순회`하는 역할을 수행
> >
> > 。`hasNext()`, `next()`를 `메서드 오버라이딩`하여 `집합체` 내 `요소`들을 순서대로 검색하기 위한 `로직` 작성

> **코드구현**
>
> > **`Iterator`**
> >
> > ```java
> > // Iterator
> > interface Iterator {
> >     boolean hasNext();
> >     Object next();
> > }
> > // Iterator 구현체
> > class ConcreteIterator implements Iterator{
> >     Object[] arr;
> >     private int cursor = 0;
> >     public ConcreteIterator(Object[] arr){
> >         this.arr = arr;
> >     }
> >     @Override
> >     public boolean hasNext() {
> >         return cursor < arr.length;
> >     }
> >     @Override
> >     public Object next() {
> >         return arr[cursor++];
> >     }
> > }
> > ```

> > **`Aggregate`**
> >
> > ```java
> > interface Aggregate{
> >     Iterator iterator();
> > }
> > class ConcreteAggregate implements Aggregate{
> >     Object[] arr;
> >     private int idx = 0;
> >     public ConcreteAggregate(int size){
> >         this.arr = new Object[size];
> >     }
> >     public void add(Object o){
> >         if (idx < arr.length){
> >             arr[idx++] = o;
> >         }
> >     }
> >     @Override
> >     public Iterator iterator() {
> >         return new ConcreteIterator(arr);
> >     }
> > }
> > ```

> **활용 례**
>
> ```java
> public class Practice {
>     static void main() {
>         ConcreteAggregate aggregate = new ConcreteAggregate(5);
>         aggregate.add(1);
>         aggregate.add(2);
>         aggregate.add(3);
>         aggregate.add(4);
>         aggregate.add(5);
>         Iterator iter = aggregate.iterator();
>         while(iter.hasNext()){
>             System.out.println(iter.next());
>         }
>     }
> }
> ```