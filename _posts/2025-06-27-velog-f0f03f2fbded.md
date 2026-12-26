---
title: 알고리즘 - 재귀알고리즘
date: 2025-06-27 19:05:40 +0900
categories:
- 알고리즘
tags: []
permalink: /posts/velog-f0f03f2fbded/
math: true
render_with_liquid: false
velog_id: 6cfdaa24-69d7-4f67-ab33-2afc9c04e5f8
last_modified_at: 2026-03-22 11:46:32 +0900
image:
  path: /assets/images/velog/2e4e0eca250e00d5cd94c5b0afedcbf5813241be222992fb3399826e9a4630f1.png
---

> **재귀( Recursion )**  
> 。동일 형태의 작은입력은 지닌 Method가 자기 자신을 호출하는 것  
> 。어떤 사건이 자기 자신을 포함하거나 자기 자신을 사용하여 정의 시 **재귀적( Recursive )**라고 표현.
>
> 。`Recursive Call` : `Method`를 재귀적으로 호출하는 경우
>
> > **직접재귀 ( Direct Recursion )**  
> > 。자신과 동일한 method를 호출하는 경우  
> > ex ) 팩토리얼 구하기
>
> > **간접재귀 ( Indirect Recursion )**  
> > 。다른 Method를 계속 호출하는 경우  
> > ex ) `method` a 가 `method` b를 호출하고, `method` b가 `method` c를 호출하는 과정을 반복

> **간단한 재귀 예제**
>
> > **팩토리얼 구하기**  
> > 。`0! = 1`  
> > 。`n > 0` 이면 `n! = n * (n-1)!`
> >
> > ```java
> > class Factorial{
> >     static int factorial(int x){
> >         return x > 0 ? x * factorial( x-1 ) : 1;
> >     }
> > }
> > ```
> >
> > ▶ 다음과 같은 Method 호출과정을 **`Recursive Call`**이라고 지칭.
>
> > **유클리드 호제법( Euclidean method of mutual division )**  
> > 。두 정수의 최대공약수를 재귀적으로 구하는 방법
> >
> > ![](/assets/images/velog/7f12c4f3c634662f4a8185eff41bf305f84ae5085e74728f86e0727f37398bba.png)
> >
> > 。두 정수를 직사각형 두변의 길이로 간주 시  
> > **짧은 변의 길이를 한변으로 하는 정사각형으로 직사각형을 채우는 과정을 완전한 정사각형으로 채워질때까지 반복.**  
> > ▶ 완전한 정사각형으로 구성 시의 변의 길이가 **최대공약수**
> >
> > ```java
> > class EuclidGCD{
> >     static int gcd(int x, int  y){
> >         if (y==0) return x;
> >         else return gcd(y , x % y);
> >     }
> > }
> > ```
> >
> > 두 정수 `x`, `y`가 주어지고 `x > y`일때  
> > 。`x/y`가 나누어 떨어질 경우( `x % y = 0` ) 의 값은 **최대공약수**  
> > 。`x/y`가 나누어 떨어지지 않는 경우( `x % y != 0` ) 같은 과정을 재귀적으로 반복

> **재귀 알고리즘 분석**
>
> ```java
> class Recur{
>     static void recur(int x){
>         if(x > 0){
>             recur(x-1);
>             System.out.println(x);
>             recur(x-2);
>         }
>     }
> }
> public class Main {
>     public static void main(String[] args){
>         Recur.recur(4);
>     }
> }
> ```
>
> ▶ 1 → 2 → 3 → 1 → 4 → 1 → 2
>
> > **하향식 분석( Top-Down Analysis )**  
> > 。호출트리( `call tree` )를 그리면서 상단에 위치한 method를 호출하는 것부터 시작하여 하향으로 계단식으로 조사하는 분석기법  
> > ▶ 재귀구조를 따라가면서 분석하므로 직관적.
> >
> > 。 `recur(1)`등의 동일한 `Method`의 호출이 여러번 발생할 수 있으므로 반드시 효율적이라고 할 수 없다.
> >
> > ![](/assets/images/velog/c39032cf3ec446efddced20661feac1ad0a3bb8e3a26677fee61261427a552f9.png)
> >
> > ▶ 1 → 2 → 3 → 1 → 4 → 1 → 2
>
> > **상향식 분석( Bottom-Up Analysis )**  
> > 。아래쪽으로부터 쌓아올리면서 분석하는 방법  
> > ▶ 가장 작은문제부터 출발하면서 큰 문제를 해결하는 방식
> >
> > 。가장 작은 숫자부터 재귀함수에 넣어가면서 test  
> > `recur(-1)` : 출력 X  
> > `recur(0)` : 출력 X  
> > `recur(1)` : `recur(0)` + 1 출력 `recur(-1)`  
> > `recur(2)` : `recur(1)` + 2 출력 `recur(0)`  
> > `recur(3)` : `recur(2)` + 3 출력 `recur(1)`  
> > `recur(4)` : `recur(3)` + 4 출력 `recur(2)`  
> > ▶ 1 → 2 → 3 → 1 → 4 → 1 → 2
> >
> > > **연습문제 Q4**
> > >
> > > ```java
> > > class Recur{
> > >     static void recur(int x){
> > >         if(x > 0){
> > >             recur(x-2);
> > >             System.out.println(x);
> > >             recur(x-1);
> > >         }
> > >     }
> > > }
> > > public class Main {
> > >     public static void main(String[] args){
> > >         Recur.recur(4);
> > >     }
> > > }
> > > ```
> > >
> > > `recur(0)` : 출력 X  
> > > `recur(1)` : `recur(-1)` + 1 출력 `recur(0)`  
> > > `recur(2)` : `recur(0)` + 2 출력 `recur(1)`  
> > > `recur(3)` : `recur(1)` + 3 출력 `recur(2)`  
> > > `recur(4)` : `recur(2)` + 4 출력 `recur(3)`  
> > > ▶ 2 → 1 → 4 → 1 → 3 → 2 → 1

> **재귀알고리즘의 비재귀적 구현**
>
> ```java
> class Recur{
>     static void recur(int x){
>         if(x > 0){
>             recur(x-1);
>             System.out.println(x);
>             recur(x-2);
>         }
>     }
> }
> public class Main {
>     public static void main(String[] args){
>         Recur.recur(4);
>     }
> }
> ```
>
> ▶ 다음 `Recur.recur` method를 비재귀적으로 구현
>
> > **꼬리재귀( tail recursion ) 제거**  
> > 。 재귀 method  `if`를 `while`로 변환
> >
> > ```java
> >     static void recur(int x){
> >         while ( x > 0 ){
> >             recur( x-1 );
> >             System.out.println(x);
> >             x-=2;
> >         }
> >     }
> > ```
> >
> > .
>
> > **재귀 제거**  
> > 。꼬리재귀와 달리 변수 `x`값 출력 전 우선 재귀 `recur(x-1)`를 먼저 호출하므로 꼬리재귀제거처럼 변수 `x`를 바로 변경시킬 수 없음.  
> > ▶ `Stack`을 생성하여 변수 `x`값을 잠시 저장하도록 설정.
> >
> > ```java
> >  class Instack{
> >     private int[] stk;
> >     private int ptr;
> >     private int capacity;
> >     public Instack(int maxlen){
> >         ptr = 0;
> >         capacity = maxlen;
> >         try{
> >             stk = new int[capacity];
> >         } catch( OutOfMemoryError e ){
> >             capacity = 0;
> >         }
> >     }
> >     public class EmptyIntStackException extends RuntimeException{
> >         public EmptyIntStackException(){};
> >     }
> >     public class OverflowIntStackException extends RuntimeException{
> >         public OverflowIntStackException(){};
> >     }
> >     public int push(int x) throws OverflowIntStackException{
> >         if ( ptr >= capacity ){
> >             throw new OverflowIntStackException();
> >         }
> >         return stk[ptr++] = x;
> >     }
> >     public int pop() throws EmptyIntStackException{
> >         if ( ptr <= 0 ){
> >             throw new EmptyIntStackException();
> >         }
> >         return stk[--ptr];
> >     }
> >     public boolean isEmptry(){
> >         return ptr <= 0;
> >     }
> > }
> > class Recur{
> >     static void recur(int x){
> >         Instack s = new Instack(x);
> >         while(true){
> >             if ( x > 0 ){
> >                 s.push( x-- );
> >                 continue;
> >             }
> >             if( s.isEmptry() != true ){
> >                 x = s.pop();
> >                 System.out.println(x);
> >                 x-=2;
> >                 continue;
> >             }
> >             break;
> >         }
> >     }
> > }
> > public class Main {
> >     public static void main(String[] args){
> >         Recur.recur(4);
> >     }
> > }
> > ```
> >
> > ![](/assets/images/velog/55eefc8f5e9c9cf7cfbbc30158a1acb2cc69088270c16e71ff09614044f3c690.png)
> >
> > > **예제 : 다음 method를 비재귀적으로 구현하기**
> > >
> > > ```java
> > > class Recur{
> > >     static void recur(int n){
> > >         if ( n>0 ){
> > >             recur(n-1);
> > >             recur(n-2);
> > >             System.out.println(n);
> > >         }
> > >     }
> > > }
> > > ```
> > >
> > > `recur(0) = recur(-1) = ""`  
> > > `recur(1) = recur(0)  recur(-1)  1 = 1`  
> > > `recur(2) = recur(1)  recur(0)  2 = 1\n2`  
> > > `recur(3) = recur(2) + recur(1) + 3 = 1\n2\n1\n3\n`  
> > > `recur(4) = recur(3) + recur(2) + 4 = 1\n2\n1\n3\n1\n2\n4`  
> > > ▶ 1 → 2 → 1 → 3 → 1 → 2 → 4
> > >
> > > ```java
> > > import java.util.Scanner;
> > > class Recur3 {
> > >     //--- 메서드 recur의 비재귀적 구현 ---//
> > >     static void recur3(int n) {
> > >         int[] nstk = new int[100];
> > >         int[] sstk = new int[100];
> > >         int ptr = -1;
> > >         int sw = 0;
> > >         while (true) {
> > >             if (n > 0) {
> > >                 ptr++;
> > >                 nstk[ptr] = n;
> > >                 sstk[ptr] = sw;
> > >                 if (sw == 0)
> > >                     n = n - 1;
> > >                 else if (sw == 1) {
> > >                     n = n - 2;
> > >                     sw = 0;
> > >                 }
> > >                 continue;
> > >             }
> > >             do {
> > >                 n  = nstk[ptr];
> > >                 sw = sstk[ptr--] + 1;
> > >                 if (sw == 2) {
> > >                     System.out.println(n);
> > >                     if (ptr < 0)
> > >                         return;
> > >                 }
> > >             } while (sw == 2);
> > >         }
> > >     }
> > >     public static void main(String[] args) {
> > >         Scanner stdIn = new Scanner(System.in);
> > >         System.out.print("정수를 입력하세요 : ");
> > >         int   x = stdIn.nextInt();
> > >         recur3(x);
> > >     }
> > > }
> > > ```

> **메모화 ( Memorization )**  
> 。특정 재귀메소드의 출력값을 기록 한 후 해당 메소드가 다시 호출 시 **메모한 문자열을 출력하여 중복연산을 방지**;  
> ▶ 재귀메소드에서 동일 method( ex. `recur(1)` )를 여러번 호출하면서 동일한 연산의 중복을하지않고 1번만 수행.
>
> ```java
>  class Recur{
>     static String[] memo;
>     static void recur(int x){
>         if ( memo[x+1] != null ){
>             System.out.print( memo[x+1] );
>         } else{
>             if ( x > 0 ){
>                 recur( x-1 );
>                 System.out.println( x );
>                 recur( x-2 );
>                 memo[x+1] = memo[x] + x + "\n" + memo[x-1];
>             }else{
>                 memo[x+1] = "";
>             }
>         }
>     }
> }
> public class Main {
>     public static void main(String[] args){
>         Recur.memo = new String[4 + 2];
>         Recur.recur(4);
>     }
> }
> ```
>
> 。 `memo[x + 1] != null`로 기록된 경우가 존재하는 경우 `recur` method를 호출하지 않고 배열에서 불러와서 출력.
>
> `memo[0] = ""`  
> `memo[1] = ""`  
> `memo[2] = memo[1] + "1\n" + memo[0] = "1\n"`  
> `memo[3] = memo[2] + "2\n" + memo[1] = "1\n2\n"`  
> `memo[4] = memo[3] + "3\n" + memo[2] = "1\n2\n3\n1\n"`  
> `memo[5] = memo[4] + "4\n" + memo[3] = "1\n2\n3\n1\n4\n1\n2\n"`
>
> ▶ 2 → 1 → 4 → 1 → 3 → 2 → 1

> **하노이의 탑 ( towers of Hanoi )**  
> 。작은원반이 위에, 큰원반이 아래에 위치하도록 쌓은 원반을 3개의 기둥사이에서 옮기는 문제  
> ▶ 쌓아놓은 **원반을 재귀알고리즘을 통해리즘을 통해 최소횟수로 옮기기 위한 알고리즘**
>
> > **원반을 옮기는 조건**  
> > 。한번에 움직일 수 있는 원반은 기둥 맨위의 원반 하나뿐이다.  
> > 。어떤 원반 위에 원반보다 더 큰 숫자의 원반을 쌓을수 없다.
>
> > **문제 정의**  
> > 。원반의 이동횟수를 최소화하면서 원반을 옮기는 모든 순서를 출력하는 함수 `hanoi(n)` 정의  
> > ▶ `hanoi(n)` : 원반 갯수 `n`을 입력받아 모든 원반을 `c`막대로 옮기는 각 움직임을 출력
> >
> > ▶ `hanoi(3)`일때
> >
> > ![](/assets/images/velog/7250f23062c059966d833e8253d4aac0d5dd92a1d4fb95e07629e986da831f38.png)
> >
> > ```
> >  1번 원반을 A기둥에서 C기둥으로 이동
> >  2번 원반을 A기둥에서 B기둥으로 이동
> >  1번 원반을 C기둥에서 B기둥으로 이동
> >  3번 원반을 A기둥에서 C기둥으로 이동
> >  1번 원반을 B기둥에서 A기둥으로 이동
> >  2번 원반을 B기둥에서 C기둥으로 이동
> >  1번 원반을 A기둥에서 C기둥으로 이동 
> > ```
> >
> > > **재귀**  
> > > `hanoi(n)` : `n`개의 원반을 중간과정을 통해 특정 기둥으로 옮기는 함수  
> > > `hanoi(n-1)` : `n-1`개의 원반을 중간과정을 통해 특정 기둥으로 옮기는 함수
> > >
> > > > **`hanoi(n)`의 과정에서 `hanoi(n-1)`이 2번 관측**  
> > > > 。`hanoi(3)`일때,
> > > >
> > > > 。`3`번 원반을 `C`기둥으로 옮기기 전 `1 , 2`번 원반을 `B`기둥에 이동  
> > > > ▶ 첫번째 재귀 : `n-1`개의 원반을 `A`에서 `B` 기둥으로 이동
> > > >
> > > > 。 `3`번 원반을 `C`기둥으로 옮긴 후 `1 , 2`번 원반을 `C`기둥에 이동  
> > > > ▶ 두번째 재귀 : `n-1`개의 원반을 `B`에서 `C` 기둥으로 이동
> > > >
> > > > `1, 2`번 원반의 이동이 2번 발생 ( 2번의 `hanoi(2)` )  
> > > > ▶ `hanoi(3)`은 2번의 `hanoi(2)` 재귀과정을 수반하는 것을 확인가능.
> > >
> > > > **`hanoi(n)`에서 발생하는 두번의 재귀( `hanoi(n-1)` )는 원반의 갯수는 동일하지만 출발지와 목적지가 다른 특징이 존재**  
> > > > 。원 함수 `hanoi(n)`에서 원반갯수 뿐만 아니라, 출발지, 도착지, 경유지 까지의 매개변수를 추가로 반영하도록 설정.
> >
> > > **재귀식 구축**  
> > > **`hanoi(원반갯수, 출발기둥, 도착기둥, 경유기둥)`**
> > >
> > > 。`hanoi(3,"A","C","B")`  
> > > ▶ `A`에서 `B`를 거쳐 `C`로 총 `N`개의 원반을 운반 시 각 이동과정을 출력.
> > >
> > > $\displaystyle hanoi(N,start,to,via)={{move(1,start,to)\ \ \ \ \ if\ N=1}\brace{hanoi(N-1,start,via,to)+move(N,start,to)+hanoi(N-1,via,to,start)\ \ \ \ \ else}}$
> > >
> > > $start$ : 출발기둥 , $to$ : 목표기둥 , $via$ : 경유기둥
> > >
> > > $move(N,from,to)$ : $N$개의 원반을 $from$에서 $to$로 옮김을 출력  
> > > ▶ 실제로 원반이 이동했음으로 간주.
> > >
> > > ![](/assets/images/velog/17c88390ed5fe244fb4bf781a908f570fc75cd9bd51f954617405369f6ed7643.png)
> > >
> > > **절차**

 1. **첫번째 재귀**에서 출발기둥( $start$ )에서 $N$번째 원반을 제외한 $N-1$개의 원반을 경유기둥( $via$ )으로 옮긴다.
   $hanoi(N-1,start,via,to)$

 2. $N$번째 원반을 목표기둥( $to$ )로 옮긴다.

  3. **두번째 재귀**에서 경유기둥( $via$ )에 있는 $N-1$개의 원반을 목표기둥( $to$ )으로 옮긴다.
     $hanoi(N-1,via,to,start)$  

> > > **코드구현**  
> > > 。재귀호출 종료조건 : $n&#60;=1$  
> > > ▶ `n=1`이면 재귀식을 호출하지 않아도 되므로.
> > >
> > > ```java
> > > class Hanoi{
> > >     static void move( int n, String from, String to ){
> > >         System.out.printf("원반 %d 기둥 %s => 기둥 %s\n",n,from,to);
> > >     }
> > >     static void hanoi( int n, String start, String to , String via ){
> > >         if ( n<=1 ){ // n이 1에 달했을 경우 재귀 종료
> > >             move(1,start,to);
> > >             return;
> > >         }else{
> > >             // 첫번째 재귀 : 출발지의 n-1개의 원반을 경유지로 이동
> > >             hanoi(n-1, start,via,to);
> > >             // n번째 원반을 목표지로 이동
> > >             move(n,start,to);
> > >             // 두번째 재귀 : 경유지의 n-1개의 원반을 목표지로 이동
> > >             hanoi(n-1, via,to,start);
> > >         }
> > >     }
> > > }
> > > public class Main {
> > >     public static void main(String[] args){
> > >         Hanoi.hanoi(3,"A","C","B");
> > >     }
> > > }
> > > ```
> > >
> > > ![](/assets/images/velog/cabd641ff4833017b1b8bf1675795824c13d75fc680c346c3bbe1ef03530aa4c.png)
> > >
> > > ![](/assets/images/velog/1efddaaccd537f91205c769feb49d4f6c1ee41a73cf2f4ce187a6f39b46123af.png)
> > >
> > > > **`no`개의 원반을 `x`번 기둥에서 `y`번 기둥으로 옮기는 경우**  
> > > > 。기둥번호 : `1` , `2` , `3`  
> > > > ▶ 기둥번호 합이 6이므로, 경유기둥 = `6-x-y`
> > > >
> > > > ```java
> > > > class Hanoi{
> > > >     static void move( int no, int x, int y ){
> > > >         if ( no > 1 ) move(no-1, x, 6-x-y);
> > > >         System.out.printf("원반 %d 기둥 %d => 기둥 %d\n",no,x,y);
> > > >         if ( no > 1 ) move( no-1 , 6-x-y, y);
> > > >     }
> > > > }
> > > > public class Main {
> > > >     public static void main(String[] args){
> > > >         Hanoi.move(3,1,3);
> > > >     }
> > > > }
> > > > ```
> > > >
> > > > 。절차

 1. 바닥원반(`no`)을 제외한 원반그룹( `1` ~ `no-1` )를 시작기둥( `x` )에서 중간기둥( `6-x-y` )으로 옮김.
      2. 바닥원반(`no`)를 시작기둥( `x` )에서 목표기둥( `y` )으로 옮김을 출력
      3. 원반그룹( `1` ~ `no-1` )를 중간기둥에서 목표기둥으로 옮김
 ![](/assets/images/velog/c595a1081a44cd3aee0ccee152d74ddc94fff5e9d818181816916763eca7d37f.png)
  ![](/assets/images/velog/3583e98cdeb08c79536e9b99676a6b5355c0118a95d2779e59d949bd26342e9e.png)

> **8퀸문제 ( 8-Queen Problem )**  
> 。`8*8` 체스판 상의 `8`개의 퀸을 서로 공격하여 잡을 수 없도록 배치하는 문제  
> ▶ 체스판에서 퀸은 가로&세로&대각선 방향으로 직선이동.  
> ▶ 총 92가지의 해결방법을 도출.
>
> > **제약조건 설정**  
> > 。`8*8=64`의 배열에서 총 8개의 퀸을 배치 시 도출되는 경우의 수의 경우 `64 * 63 * 62 * 61 * 60 * 59 * 58 * 57 = 178,462,987,637,760`의 조합이 도출.  
> > ▶ 다음 조합들의 조건을 만족하는지 check하기에는 너무 많아 비현실적이므로 **퀸의 특성을 이용해** 다음 조건들을 설정하여 도출될 수 있는 경우의 수를 최소화
> >
> > **퀸의 경우 동일 행, 열, 대각선에 존재하는 퀸을 공격할 수 있음**  
> > 규칙 1. 각 열에 퀸을 1개만 배치  
> > 규칙 2. 각 행에 퀸을 1개만 배치  
> > 규칙 3. 대각선에 퀸을 배치하지 않는다.
>
> > **분할정복법( Divide and Conquer )**  
> > 。전체 문제를 작은 문제로 분할 후 세분화된 작은 문제의 풀이를 결합하여 전체문제를 풀이하는 기법을 얻는 방법.  
> > ▶ 전체문제를 세분화 시 조립 시 원래 문제의 풀이가 쉽게 도출될 수 있도록 설계해야한다.
> >
> > 。 **분기조작 ( `branching` )** : 차례대로 가지가 뻗어나가듯이 배치조합을 열거하는 방법
> >
> > 。**한정조작 ( `bounding` )** : 필요하지 않은 분기를 없애 불필요한 조합을 줄이는 방법
> >
> > 。**분기한정법( `Branching and Bounding Method` )** : **분기조작과 한정조작을 결합**하여 문제를 해결하는 방식.
> >
> > > **규칙.1에 의해 각 열에 퀸 1개만 배치하도록 설정**  
> > > 。규칙 1. 각 열에 퀸을 1개만 배치
> > >
> > > ![](/assets/images/velog/0289a174c8d73073f6c106f6a32f7a5b327c47b6289ec9b201de4b18aa055ff0.png)
> > >
> > > 。도출되는 경우의수 : `8 * 8 * 8 * 8 * 8 * 8 * 8 * 8 = 16,777,216`
> >
> > > **분기조작을 통한 모든 조합을 나열하는 프로그램 구축**  
> > > 분기조작 ( `branching` ) : 차례대로 가지가 뻗어나가듯이 배치조합을 열거하는방법
> > >
> > > ```java
> > > class Queen8 {
> > >     // 각 열에 존재하는 퀸의 위치
> > >     static int[] pos = new int[8];
> > >     // 각 열의 퀸의 위치를 출력
> > >     static void print(){
> > >         for (int i = 0; i < 8 ; i++){
> > >             System.out.printf("%2d",pos[i]);
> > >         }
> > >         System.out.println();
> > >     }
> > >     static void set(int i){
> > >         for (int j=0 ; j < 8 ; j++ ){
> > >             // 퀸을 j행에 배치
> > >             pos[i] = j;
> > >             if ( i == 7 ){ // 퀸이 모든 열에 배치가 된 경우
> > >                 print();
> > >             }else{ // 다음 열의 퀸을 행배치
> > >                 set(i+1);
> > >             }
> > >         }
> > >     }
> > > }
> > > class Main{
> > >    public static void main(String[] args) {
> > >        Queen8.set(0);
> > >     }
> > > }
> > > ```
> > >
> > > ![](/assets/images/velog/7d9bc6f10cfeccc923634a1f9612680f3e8bb742b3bc08b99ca439186e29b00d.png)
> > >
> > > ▶ 실행 시 `16,777,216` 조합의 값들이 콘솔에 출력.
> > >
> > > `int[] pos` :  
> > > 。퀸의 배치를 나타내는 배열
> > >
> > > ex ) `pos[i] = j` : 퀸이 `i`열의 `j`행에 배치된 상태.

    `set(i+1)` : 
         。`pos[i]`에 `pos[i]=k` $k=[0,7]$의 `k`값을 순서대로 대입하여 `i`열에 퀸 1개만 배치하는 8가지 조합을 만드는 재귀메소드 
         。초기값으로서 `pos[0]`에서 `k`값이 설정 된 후 나머지 $i=[1,7]$의 열들의 `k`값이 설정되어야하므로 `i+1`로 정의하여 재귀호출

> > > **한정조작( `bounding` )으로 분기를 한정하기**  
> > > 。**한정조작 ( `bounding` )** : 필요하지 않은 분기를 없애 불필요한 조합을 줄이는 방법
> > >
> > > 。기존 분기조작으로 퀸을 배치하는 조합을 나열할 수 있지만, 경우의 수가 너무 많아 정답을 도출할 수 없으므로, 분기를 한정하기 위해 규칙을 추가
> > >
> > > 。규칙 2. 각 행에 퀸을 1개만 배치
> > >
> > > ```java
> > > class Queen8 {
> > >     // 각 열에 존재하는 퀸의 위치
> > >     static int[] pos = new int[8];
> > >     // 다른 열의 동일한 행에 퀸이 이미 배치되었는지 확인용도
> > >     static boolean[] flag = new boolean[8];
> > >     // 각 열의 퀸의 위치를 출력
> > >     static void print(){
> > >         for (int i = 0; i < 8 ; i++){
> > >             System.out.printf("%2d",pos[i]);
> > >         }
> > >         System.out.println();
> > >     }
> > >     static void set(int i){
> > >         for (int j=0 ; j < 8 ; j++ ){
> > >             if ( flag[j] == false ){ // 다른 열의 j행에 퀸이 아직 배치되지 않은 경우
> > >                 // i열의 퀸을 j행에 배치
> > >                 pos[i] = j;
> > >                 if ( i == 7 ){ // 퀸이 모든 열에 배치가 된 경우
> > >                     print();
> > >                 }else{ // 다음 열의 퀸을 행배치
> > >                     flag[j] = true;
> > >                     set(i+1);
> > >                     flag[j] = false;
> > >                 }
> > >             }
> > >         }
> > >     }
> > > }
> > > class Main{
> > >    public static void main(String[] args) {
> > >        Queen8.set(0);
> > >     }
> > > } 
> > > ```
> > >
> > > ![](/assets/images/velog/61ee9f0161d41e1f1d162e27c0369c38d87f641aeff35413a813f7f7c6bfe558.png)
> > >
> > > ▶ 분기조작때에 비해 동일 행에서 중복되지않은 값들이 도출.

> `boolean[] flag` : 동일 행에 중복하여 퀸이 배치되는것을 방지하기 위한 `flag`.
>
> 。 `flag[j] = false;` : `set(i+1)`가 끝난 경우 퀸을 `j`행에서 제거하기 위해 `false`를 대입.  
> ▶ 재귀함수 `set()`은 퀸이 아직 배치하지 않은 행( `flag[j]=false`인 행 )에만 퀸을 배치하므로.
>
> 。 해당 과정이 끝난 경우 행방향과 열방향이 겹쳐지지 않는 조합인 `8Rook`문제를 해결.  
> ▶ 대각선방향으로 해결하기 위한 `8 Queen` 문제 해결하기
> >
> > > **8퀸문제 해결 프로그램**  
> > > 。대각선방향 한정조작을 추가
> > >
> > > ```java
> > > class Queen8 {
> > >     // 각 열에 존재하는 퀸의 위치
> > >     static int[] pos = new int[8];
> > >     // 다른 열의 동일한 행에 퀸이 이미 배치되었는지 확인용도
> > >     static boolean[] flag_a = new boolean[8];
> > >     // 대각선 / 방향으로 퀸을 배치했는지 확인용도
> > >     static boolean[] flag_b = new boolean[15];
> > >     // 대각선 \ 방향으로 퀸을 배치했는지 확인용도
> > >     static boolean[] flag_c = new boolean[15];
> > >     // 각 열의 퀸의 위치를 출력
> > >     static void print(){
> > >         for (int i = 0; i < 8 ; i++){
> > >             System.out.printf("%2d",pos[i]);
> > >         }
> > >         System.out.println();
> > >     }
> > >     static void set(int i){
> > >         for (int j=0 ; j < 8 ; j++ ){
> > >             if (flag_a[j] == false &&
> > >             flag_b[i+j] == false &&
> > >             flag_c[i-j+7] == false){
> > >                 pos[i] = j;
> > >                 if ( i == 7 ) print();
> > >                 else{
> > >                     flag_a[j] = flag_b[i+j] = flag_c[i-j+7] = true;
> > >                     set(i+1);
> > >                     flag_a[j] = flag_b[i+j] = flag_c[i-j+7] = false;
> > >                 }
> > >             }
> > >         }
> > >     }
> > > }
> > > class Main{
> > >     public static void main(String[] args) {
> > >         Queen8.set(0);
> > >     }
> > > }
> > > ```
> > >
> > > ▶ 92개의 조합이 도출.
> > >
> > > 。`boolean[] flag_b` : `/` 방향 대각선 위에 퀸이 배치되었는지 확인하는 배열  
> > > 。`boolean[] flag_c` : `\` 방향 대각선 위에 퀸이 배치되었는지 확인하는 배열
> > >
> > > ▶ **대각선 방향에 퀸이 배치되었다면, 다른 칸에는 더 이상 배치할 수 없도록 set 함수 내부의 조건문은 실행되지 않게됨**
> > >
> > > ▶ `i`열 `j`행에서 각각 대각선 방향에 퀸이 배치되었는지 체크하는 인덱스 : `flag_b[i+j]` , `flag_c[i-j+7]`
> > >
> > > ```java
> > > static void print(){
> > >         for (int i = 0; i < 8 ; i++){
> > >             for (int j = 0; j<8 ; j++){
> > >                 if ( pos[i] == j ) System.out.print("■");
> > >                 else{ System.out.print("□");}
> > >             }
> > >             System.out.println();
> > >         }
> > >         System.out.println();
> > >     }
> > > ```
> > >
> > > ▶ `print()` 함수를 다음처럼 수정해서 8Queen문제를 시각화
> > >
> > > ![](/assets/images/velog/f7bc6313d9650ed69c1f488f8f893500b71a0c81abf5e29219126f07849fccb1.png)
