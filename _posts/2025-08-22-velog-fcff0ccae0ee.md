---
title: 우선순위큐를 활용한 절댓값 힙 구현하기
date: 2025-08-22 18:46:00 +0900
categories:
- 백준 코딩테스트 문제 풀이
tags: []
permalink: /posts/velog-fcff0ccae0ee/
math: true
render_with_liquid: false
velog_id: 0356f8b1-09f3-44d6-9407-3f8fba882aa6
last_modified_at: 2026-10-30 22:43:06 +0900
image:
  path: /assets/images/velog/e82963482614470bcb5c5970a9d6ee20ea09f10eab31fb0e094b718674213281.png
---

> > **절댓값 힙 구현하기**

> [백준 온라인 저지 11286번](https://www.acmicpc.net/problem/11286)
>
> > **문제 분석**
> >
> > ![](/assets/images/velog/e82963482614470bcb5c5970a9d6ee20ea09f10eab31fb0e094b718674213281.png)
> >
> > 시간제한 : `2초`  
> > `N = 100,000`
> >
> > 。`시간복잡도` $O(Nlog(N))$의 알고리즘으로 구현  
> > ▶ `Java`의 위 조건을 통해 `우선순위`의 기준을 설정하여 `데이터 추출` 시 우선순위의 최솟값을 우선 도출하는 `우선순위큐`로 구현  
> > ▶ 본 문제에서는 사용자 임의 설정이 들어가므로 `람다식`을 활용해 표현  
> > [java.util](/posts/java-java-util-collection-8069887eb94d/)
> >
> > 。`x = 0` : `Queue`가 비어있으면 `0`을 출력하고 비어있지않으면 `절댓값`이 최소인 값을 출력  
> > ▶ `절댓값`이 동일할 경우 음수를 우선해서 출력
> >
> > 。`x != 0` : `Queue`에 x를 추가하고 `우선순위 큐` 정렬기준으로 자동정렬
>
> > **코드구현**
> >
> > ```java
> > import java.util.Scanner;
> > import java.util.PriorityQueue;
> > public class Main {
> > 	public static void main(String[] args) {
> > 		Scanner sc = new Scanner(System.in);
> > 		PriorityQueue<Integer> pq = new PriorityQueue<>((o1,o2) -> {
> > 			int i1 = Math.abs(o1);
> > 			int i2 = Math.abs(o2);
> > 			if ( i1 == i2 ) {
> > 				return o1 > o2 ? 1 : -1; // 절댓값이 동일할 경우 음수 우선정렬
> > 			} else {
> > 				return i1 - i2; // 최솟값을 우선순위로 도출
> > 			}
> > 		});
> > 		int N = sc.nextInt();
> > 		int[] A = new int[N];
> > 		for(int i = 0 ; i < N ; i++) {
> > 			A[i] = sc.nextInt();
> > 		}
> > 		for(int i = 0 ; i < N ; i++) {
> > 			if ( A[i] != 0 ) {
> > 				pq.add(A[i]);
> > 			} else {
> > 				if ( pq.isEmpty() ) {
> > 					System.out.println(0);
> > 				} else {
> > 					System.out.println(pq.poll());
> > 				}
> > 			}
> > 		}
> > 		sc.close();
> > 	}
> > }
> > ```
> >
> > 。`절댓값`이 동일할 경우 `음수` 우선정렬
