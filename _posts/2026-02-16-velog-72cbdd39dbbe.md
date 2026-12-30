---
title: 자기참조형 클래스
date: 2026-02-16 14:13:50 +0900
categories:
- 자바 ( JAVA )
tags: []
permalink: /posts/velog-72cbdd39dbbe/
math: true
render_with_liquid: false
velog_id: 273aa185-e4fc-4047-9554-5f964c86bec1
last_modified_at: 2026-12-14 13:11:35 +0900
fa50_velog: true
---
> **`자기참조형` ( Self-Referential Type )**
  。`객체`가 `자기자신`을 `참조`하거나, 같은 `Class Type 객체`를 `참조`하는 용도로 활용되는 `클래스 구조`
  <span>
    。`재귀적구조` 또는 `연결자료구조`를 구축 시 주로 활용
  ex ) `연결리스트`는 각 `노드`가 동일한 `Type`을 가지는 다음 `노드`를 지시하는 `포인터`를 포함하므로 `자기참조형`
    <span>
。`Node<E>`는 `Generic`으로 구현되므로 모든 Class Type에 대해 활용할 수 있음
    >```java
class Node<E>{
    E data;
    Node<E> next;
    public Node (E data, Node<E> next) {
        this.data = data;
        this.next = next;
    }
}
    >```