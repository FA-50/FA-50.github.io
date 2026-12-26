---
title: 병합정렬 - 버블소트 프로그램 ( 미완성 )
date: 2025-08-26 15:54:26 +0900
categories:
- 백준 코딩테스트 문제 풀이
tags: []
permalink: /posts/velog-bf8ea047afce/
math: true
render_with_liquid: false
velog_id: b1919ad9-04bc-4b1a-8f7e-b310b9a1a94a
last_modified_at: 2026-12-20 01:47:42 +0900
---

> > **버블소트 프로그램 2**  
> > [백준 온라인 저지 1517번](https://www.acmicpc.net/problem/1517)  
> > [병합정렬](/posts/velog-8716c8ae0f01/)
>
> > **문제분석**  
> > 。시간제한 : 1초  
> > 。`N : 500,000`이므로 $O(N^2)$의 `버블정렬`을 사용할 수 없음.  
> > ▶ `병합정렬`에서 `버블정렬`의 `swap`을 카운트
>
> > **코드구현**
> >
> > ```java
> > import java.io.BufferedReader;
> > import java.io.InputStreamReader;
> > import java.io.IOException;
> > import java.util.StringTokenizer;
> > class Sort{
> > 	static int[] buffer;
> > 	static int count = 0;
> > 	public static void swap(int[] A, int idx1 , int idx2) {
> > 		int temp = A[idx1] ; A[idx1] = A[idx2]; A[idx2]= temp;
> > 	}
> > 	public static void mergeSort(int[] A) {
> > 		int N = A.length;
> > 		buffer = new int[N];
> > 		__mergeSort(A,0,N-1);
> > 		buffer = null;
> > 	}
> > 	public static void __mergeSort(int[] A, int left, int right) {
> > 		if ( right - left < 1 ) return;
> > 		if ( left < right ) {
> > 			int center = (left + right)/2;
> > 			__mergeSort(A,left, center);
> > 			__mergeSort(A,center+1,right);
> > 			int p = 0; int i;
> > 			for(i = left; i <= center ; i++) {
> > 				buffer[p++] = A[i];
> > 			}
> > 			int j = 0; int k = left;
> > 			while( i <= right && j < p ) {
> > 				if ( A[i] <= buffer[j] ) {
> > 					count = count + p - j; // swap 횟수 측정
> > 					A[k++] = A[i++];
> > 				}else {
> > 					A[k++] = buffer[j++];
> > 				}
> > 			}
> > 			while( j < p ) A[k++] = buffer[j++]; 
> > 		}
> > 	}
> > }
> > public class testcase1 {
> > 	public static void main(String[] args) throws IOException {
> > 		BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
> > 		StringTokenizer st = new StringTokenizer(br.readLine());
> > 		int N = Integer.parseInt(st.nextToken());
> > 		int[] A = new int[N];
> > 		st = new StringTokenizer(br.readLine());
> > 		for( int i = 0 ; i < N ; i++ ) A[i] = Integer.parseInt(st.nextToken());
> > 		Sort.mergeSort(A);
> > 		System.out.println(Sort.count);
> > 	}
> > }
> > ```
> >
> > ▶ 오류가 나오는데 이유를 모르겠음.