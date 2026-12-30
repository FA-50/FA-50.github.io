---
title: DFS , BFS - DFS와 BFS를 활용해 탐색한 결과를 출력하는 프로그램 작성
date: 2025-08-30 18:57:21 +0900
categories:
- 백준 코딩테스트 문제 풀이
tags: []
permalink: /posts/dfs-bfs-dfs--bfs-eb4705ddf1a5/
math: true
render_with_liquid: false
velog_id: a3680d4f-ce10-4b57-ba8c-2018f23415f3
last_modified_at: 2026-11-03 11:53:04 +0900
fa50_velog: true
fa50_links: {"검색-알고리즘-깊이-우선-탐색-DFS": "/posts/dfs-6d5c8afb7a27/", "검색-알고리즘-너비-우선-탐색-BFS": "/posts/bfs-b575bd2854b6/"}
---
>- **연결요소의 개수 구하기**
[백준 온라인 저지 1260번](https://www.acmicpc.net/problem/1260)
[깊이우선탐색](https://velog.io/@wjdtn747/%EA%B2%80%EC%83%89-%EC%95%8C%EA%B3%A0%EB%A6%AC%EC%A6%98-%EA%B9%8A%EC%9D%B4-%EC%9A%B0%EC%84%A0-%ED%83%90%EC%83%89-DFS)
[너비우선탐색](https://velog.io/@wjdtn747/%EA%B2%80%EC%83%89-%EC%95%8C%EA%B3%A0%EB%A6%AC%EC%A6%98-%EB%84%88%EB%B9%84-%EC%9A%B0%EC%84%A0-%ED%83%90%EC%83%89-BFS)

>- **문제분석**
。`노드 수 N = 1,000`
。`링크 수 M = 10,000`
。`무방향 그래프`
<SPAN>
。작은번호의 `노드`를 우선 탐색하므로 각 `노드`의 정렬 수행
  ▶ `ArrayList 객체` 정렬 시 `Collections.sort(ArrayList객체)` 사용
  ▶ `Array 객체`는 `Arrays.sort(Array객체)`
 
  >- **코드 구현**
 。`DFS` : 재귀함수 구현 / `BFS` : `Queue 자료구조` 이용 구현
 >```java
import java.io.BufferedReader;
import java.io.InputStreamReader;
import java.io.IOException;
import java.util.StringTokenizer;
import java.util.Queue;
import java.util.ArrayList;
import java.util.LinkedList;
import java.util.Collections;
public class testcase1  {
	static ArrayList<Integer>[] A;
	static boolean[] visited1, visited2;
	static int N,M,V;
	static StringBuffer sb1, sb2;
	static Queue<Integer> queue = new LinkedList<>();
	public static void main(String[] args) throws IOException {
		BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
		StringTokenizer st = new StringTokenizer(br.readLine());
		N = Integer.parseInt(st.nextToken());
		A = new ArrayList[N+1];
		visited1 = new boolean[N+1];
		visited2 = new boolean[N+1];
		sb1 = new StringBuffer();
		sb2 = new StringBuffer();
		M = Integer.parseInt(st.nextToken());
		V = Integer.parseInt(st.nextToken());
		for( int i = 1 ; i <= N ; i++ ) A[i] = new ArrayList<Integer>();
		for( int i = 0 ; i < M ; i++ ) {
			st = new StringTokenizer(br.readLine());
			int start = Integer.parseInt(st.nextToken());
			int end = Integer.parseInt(st.nextToken());
			A[start].add(end);
			A[end].add(start);
		}
		for( int i = 1 ; i <= N ; i++ ) {
			Collections.sort(A[i]);
		}
		DFS(V);
		BFS(V);
		System.out.println(sb1.toString());
		System.out.println(sb2.toString());
	}
	public static void DFS(int node) {
		visited1[node] = true;
		sb1.append(node + " ");
		for(int i : A[node]) {
			if (!visited1[i]) {
				DFS(i);
			}
		}
	}
	public static void BFS(int node) {
		queue.add(node);
		visited2[node] = true;
		while ( !queue.isEmpty() ) {
			int curr = queue.poll();
			sb2.append(curr + " ");
			for(int i : A[curr] ) {
				if ( !visited2[i] ) {
					visited2[i] = true;
					queue.add(i);
				}
			}
		}
	}
}
 >```
 。`BFS`에서 `Queue`에서 `poll`한 `노드`를 통해 `인접리스트`에서 `인접노드`를 `forEach()`한 후 `방문배열`에서 `false`인 경우 `방문배열`에 `true`로 기록하면서 `Queue`에 삽입을 반복
      ▶ `Queue`가 빌때까지 반복