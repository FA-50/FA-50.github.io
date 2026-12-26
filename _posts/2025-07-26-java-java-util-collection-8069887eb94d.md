---
title: JAVA - java.util 패키지
date: 2025-07-26 14:17:43 +0900
categories:
- 자바 ( JAVA )
tags: []
permalink: /posts/java-java-util-collection-8069887eb94d/
math: true
render_with_liquid: false
velog_id: 3ffe408c-dafd-41c1-bd7e-ca848b8c4b36
last_modified_at: 2026-12-19 10:23:06 +0900
---

> **`java.util`**  
> 。`Java`에서 기본적으로 제공하는 Package로서 `Stack`, `Queue` 등의 다양한 `Collection`, 배열에 대한 처리 , 날짜 및 시간 , `Random` Class 등을 제공하는  package

> **`UUID` ( Universally Unique Identifier )**  
> `import java.util.UUID;`  
> 。`128bit` 크기의 고유 식별자  
> ▶ `-`로 구분된 5개 그룹의 총 36자리( `8-4-4-4-12` 구조 ) 문자열로 구성.
>
> 。`xxxxxxxx-xxxx-Mxxx-Nxxx-xxxxxxxxxxxx`  
> `M` : `UUID Version` ( `4` : Random 기반을 의미. )  
> `N` : `UUID` 변형값 ( `8 , 9 , a , b` 중 하나. )
>
> > **`UUID.randomUUID()`** :  
> > 。`UUID`를 Random으로 생성하는 Method.  
> > ▶ `SecureRandom`을 사용하여 난수를 기반으로 생성.  
> > ▶ 중복될 가능성이 거의 없으므로 , 유일한 ID를 생성시 활용.

> **`Scanner`** : `import java.util.Scanner`  
> 。다양한 `Source`로부터의 입력을 읽기위한 Class
>
> 。`키보드`에서 입력이 발생한 즉시 한 문자씩 `Buffer`로 전송  
> ▶ `Buffer`가 가득차거나 `띄어쓰기` 또는 `개행문자`( ex . `\n` )을 접하면 그전까지 `Buffer`의 내용을 한번에 전달.
> >
> > > **`java.io.BufferedReader`와 차이**  
> > > 。**`Scanner`**의 경우 `띄어쓰기`와 `개행문자`를 경계로 하여 입력값을 인식  
> > > ▶ `BufferedReader`는 오직 `개행문자`를 경계로 인식
> > >
> > > 。 `Scanner`의 경우 `스캐너객체.nextInt()`등을 통해 다양한 type의 입력값을 받을 수 있다.  
> > > ▶ `BufferedReader`는 `BufferedReader객체.readlLine()`을 통해 오직 `String`만 입력받을 수 있다.  
> > > ▶ `int`를 받을 경우 `Interger.parseInt()`로 형변환 수행
> > >
> > > 。입력값이 많으면 `BufferReader`가 유리하며 처리속도가 더 빠르다.  
> > > ▶ `Scanner`의 `Buffer Size = 1024 char`  
> > > ▶ `BufferedReader`의 `Buffer Size = 8192 char`
> >
> > > **`Scanner` 객체 생성**
> > >
> > > > **`new Scanner(standard input stream)`**  
> > > > 。`Scanner` 객체 생성하여 `scanner객체.close()`가 실행될때까지 콘솔에서 `InputStream`으로부터 input을 받는 역할을 수행  
> > > > ex ) `Scanner scanner = new Scanner(System.in);`
> >
> > > **`Scanner` method**  
> > > 。`nextBoolean()` / `nextByte()` / `nextShort()` / `nextInt()` / `nextLong()` / `nextFloat()` / `nextDouble()` / `next()` / `nextLine()` 이 존재
> > >
> > > > **`scanner객체.next()`**  
> > > > 。공백 , 줄바꿈문자로 구분된 문자열을 문자열변수로 전달
> > >
> > > > **`scanner객체.nextLine()`**  
> > > > 。`Scanner` 객체에서 입력된 문자열 1줄을 문자열변수로 전달
> > >
> > > > **`scanner객체.nextInt()`**  
> > > > 。`Scanner` 객체에서 입력된 정수를 정수변수로 전달  
> > > > 。[-2147483648,+2147483648]까지의 정수값을 받을 수 있음.
> > > >
> > > > ```java
> > > > Scanner scanner = new Scanner(System.in);
> > > > System.out.print("이름을 입력하세요: ");
> > > > String name = scanner.nextLine();
> > > > System.out.print("나이를 입력하세요: ");
> > > > int age = scanner.nextInt();
> > > > ```
> > > >
> > > > ▶ `scanner객체.close()`가 도출될때까지 다음 입력을 받도록 유도
> > >
> > > > **`scanner객체.close()`**  
> > > > 。실행되고있는 `Scanner` 객체를 종료

> **`Random`** : `java.util.Random`  
> 。일련의 **의사난수**를 생성하는 용도의 Class
>
> 。**의사난수** : 난수처럼 보이지만 컴퓨터의 특정 규칙에 따라 `seed`를 기반으로 고정적으로 생성되는 난수  
> ▶ 의사난수를 기반으로 난수 생성 시 생성된 값을 예측가능하지만, 진짜난수를 기반으로 난수 생성 시 예측 불가능
> >
> > > **`Random` 객체 생성**  
> > > **`Random rand = new Random(seed)`** :  
> > > 。`Random` 객체는 특정 48비트의 `seed`를 기반으로 생성되며, 해당 `seed`를 기반으로 난수가 생성됨.
> >
> > > **`Random method`**  
> > > 。`nextBoolean()` / `nextByte()` / `nextShort()` / `nextInt()` / `nextLong()` / `nextFloat()` / `nextDouble()` / `next()` / `nextLine()` 을 통해 생성됨.
> > >
> > > ex) `rand객체.nextInt(n-1)` : `0 ~ n-1`까지의 정수를 난수로 생성.


> **`Arrays`** : `java.util.Arrays`  
> 。`배열`을 정렬, 검색, 복사, 출력 시 유용한 `static method`를 제공
>
> > **`Arrays`의 `static method`**
> >
> > > **`Arrays.asList(배열객체)`** :  
> > > 。배열객체( `int[]` 등 )를 `List<T> instance`( `List<Integer>` 등 )로 변환.
> >
> > > **`Arrays.stream(배열객체)`** :  
> > > 。배열객체( `int[]` 등 )를 `Stream instance`로 변환.
> >
> > > **`Arrays.equals(배열객체1,배열객체2)`**  
> > > 。두 배열이 동일한 지 판별후 `boolean`을 return
> > >
> > > ```java
> > > int[] arr1 = {1, 2, 3};
> > > int[] arr2 = {1, 2, 3};
> > > int[] arr3 = {3, 2, 1};
> > >  System.out.println(Arrays.equals(arr1, arr2)); // true     System.out.println(Arrays.equals(arr1, arr3)); // false (순서 다름)
> > > ```
> > >
> > > .
> >
> > > **`Arrays.copyOf(배열,복사할요소수)`**  
> > > 。배열을 복사
> > >
> > > ```java
> > >  int[] original = {1, 2, 3};
> > >  int[] copy1 = Arrays.copyOf(original, 3);  // 그대로 복사
> > > int[] copy2 = Arrays.copyOf(original, 5);  // 길이 늘리면 나머지는 0
> > > System.out.println(Arrays.toString(copy1)); // [1, 2, 3]
> > > System.out.println(Arrays.toString(copy2)); // [1, 2, 3, 0, 0]
> > > ```
> > >
> > > .
> >
> > > **`Arrays.fill(배열객체,시작인덱스,끝인덱스, 채울값)`**  
> > > 。배열의 요소를 특정 값으로 값을 채우는 역할을 수행
> > >
> > > ```java
> > > int[] numbers = new int[5];
> > > Arrays.fill(numbers, 7);
> > > System.out.println(Arrays.toString(numbers)); // [7, 7, 7, 7, 7]
> > > Arrays.fill(numbers, 1, 4, 9);
> > > System.out.println(Arrays.toString(numbers)); // [7, 9, 9, 9, 7]
> > > ```
> > >
> > > .
> >
> > > **`Arrays.toString(배열객체)`** :  
> > > 。배열객체를 `[ 요소1, 요소2 , ... ]`의 문자열로 변환 후 return  
> > > 。1차원 배열에만 사용가능.
> > >
> > > ```java
> > > int[] a = {1,2,3,4,5};
> > > String b = Arrays.toString(a);
> > > System.out.println(b);
> > >  // b=[1, 2, 3, 4, 5]로 반환
> > > ```
> > >
> > > .
> >
> > > **`Arrays.deepToString(2차원배열객체)`**  
> > > 。2차원 배열객체( `int[][]` )를 `[ [요소1], [요소2] , ... ]`의 문자열로 변환 후 return
> > >
> > > ```java
> > > int[][] matrix = {{1, 2}, {3, 4}};
> > > System.out.println(Arrays.deepToString(matrix));  // 출력: [[1, 2], [3, 4]]
> > > ```
> > >
> > > .
> >
> > > **`Arrays.binarySearch( 배열, 검색Key)`**  
> > > 。배열에서 이진검색을 수행하는 Method.
> > >
> > > ![](/assets/images/velog/3e066748674efa6154b2bd6a0153c5615a5fd99231f77c916932d230145cba4b.png)
> > >
> > > 。같은 Method의 동일한 명으로 `Method Overloading` 처리되어있어 배열요소의 자료형과 관계없이 Method 사용이 가능
> > >
> > > 。검색성공 시 `key`와 일치하는 배열요소의 `index`를 반환
> > >
> > > ![](/assets/images/velog/7e74eab073f61e79e99ccc62adc477ca2c37a79b25d95bbd9d12010cb379fc0d.png)
> > >
> > > 。검색에 실패한 경우 배열 내 key값이 위치해야할 index의 `-index -1`를 반환.  
> > > ▶ index : 5에 위치가 예상될 경우 `-5 -1=-6`을 반환
> > >
> > > ```java
> > > 		int[] a = {1,2,3,4,5,7,8,9};
> > >         int key = 5;
> > >         int predict = Arrays.binarySearch(a,key);
> > >         if ( predict < 0 ){ // 배열 내 없는 경우
> > >             System.out.println((( predict+1) * (-1) )); // 위치해야할 index 번호
> > >         } else{ // 배열 내 존재 시
> > >             System.out.println(predict);
> > >         }
> > > ```

> > -
> > >
> > > > **`static int binarySearch(형식[] a, 형식 key)`**  
> > > > 。자연정렬( natural ordering )된 배열에서 요소와 key 간 대소관계를 판단하여 Key에 해당하는 요소를 검색하는 method.  
> > > > ▶ `int[]` , `string[]`에서 검색 시 적당
> > >
> > > > **`static <T> int binarySearch(T[] a, T key, Comparator<? super T> c)`**  
> > > > 。자연정렬이 아닌 순서로 나열된 배열에서 검색하는 method.  
> > > > ▶ 자연정렬을 논리적으로 갖지 않는 클래스의 배열에서 검색할때 적당.
> > >
> > > > **자연정렬 ( Natural Ordering )**  
> > > > 。인간친화적인 방식으로 데이터를 정렬  
> > > > ▶ 숫자문자열을 숫자로 인식하여 정렬을 수행
> > > >
> > > > 。 컴퓨터정렬( `lexicographical sort` )의 경우 숫자의 문자열을 `ASCII`의 코드값을 기반으로 정렬을 수행.
> > > >
> > > > ex ) `"1" , "2" , "10"`의 문자열을 정렬 시  
> > > > 。자연정렬 : `"1", "2", "10"`  
> > > > 。컴퓨터정렬 : "1", "10", "2" ▶ `ASCII` 기준

> > > **`Arrays.sort(배열)`** or **`Arrays.sort( 배열, int fromidx, int toidx)`**  
> > > 。**`Quick Sort` 또는 `Merge Sort`** 알고리즘을 기반으로 1차원 배열을 오름차순정렬  
> > > ▶ 기본 자료형배열의 정렬 시 `Quick Sort` / 클래스 객체배열의 정렬 시 `Merge Sort`
> > >
> > > 。`fromidx = toidx` : 정렬범위 0  
> > > 。`fromidx > toidx` : `IllegalArugmentException` 발생  
> > > 。`fromidx < 0` or `toidx > 배열길이` : `ArrayIndexOutOfBoundsException` 발생
> > >
> > > ![](/assets/images/velog/511cf6257b214c4a81928e80adc82b6ea9e4a870b97ec1cce4f3f44b355b5600.jpg)
> > >
> > > ▶ 동일 Method의 동일한 명으로 `Method Overloading` 처리되어있어 배열요소의 자료형과 관계없이 Method 사용이 가능
> > >
> > > > **기본 자료형 배열( ex `int[]` )의 정렬**  
> > > > **`Arrays.sort(자료형배열)`**  
> > > > 。**`Quick Sort`** 알고리즘을 기반으로 기본 자료형 배열을 오름차순정렬  
> > > > ▶ **불안정정렬**로서 동일 값 사이 순서가 바뀔 수 있음
> > > >
> > > > ```java
> > > > int[] a = { 1,3,6,3,2,1,3,4 };        
> > > > Arrays.sort(a);
> > > > ```
> > > >
> > > > ▶ 단순하게 `Arrays.sort(배열)`을 선언하는것으로 정렬됨
> > >
> > > > **클래스 객체 배열( ex `Person[]` )의 정렬**  
> > > > **Comparable<T>의 경우 : `Arrays.sort(객체배열)`**  
> > > > **Comparator<T>의 경우 `Arrays.sort(객체배열, Comparator객체)`**
> > > >
> > > > 。**`Merge Sort`** 알고리즘을 기반으로 배열을 오름차순정렬  
> > > > ▶ **안정정렬**로서 동일값 간 순서가 변화하지는 않는다.
> > > >
> > > > 。`Comparable<T>` 또는 `Comparator<T>`를 활용하여 `T` Class의 instance의 정렬을 수행.
> > > >
> > > > > **`Comparable<T>`을 활용한 객체배열정렬**  
> > > > > 。정렬할 `instance`가 속하는 `Class`에 `Comparable<T>`와 구현메소드 `compareTo(T o)`를 상속 후 `Arrays.sort(객체배열)` 사용
> > > > >
> > > > > 。단일 `field`를 기준으로 정렬할 경우 활용.
> > > > >
> > > > > ```java
> > > > > class Person implements Comparable<Person> {
> > > > >     String name;
> > > > >     int age;
> > > > >     public Person(String name, int age){
> > > > >         this.age = age;
> > > > >         this.name = name;
> > > > >     }
> > > > >     public int compareTo(Person o){
> > > > >         return this.age - o.age;
> > > > >     }
> > > > > }
> > > > > class Main{
> > > > >     public static void main(String[] args) {
> > > > >         Person[] pg = new Person[]{
> > > > >             new Person("lee",26),
> > > > >             new Person("kim",24),
> > > > >             new Person("go",28),
> > > > >         };
> > > > >         Arrays.sort(pg);
> > > > > 	}
> > > > > }
> > > > > ```

> > > > > **`Comparator<T>`을 활용한 객체배열정렬**  
> > > > > 。`Comparator<T>` 및 `compare(T o1, T o2)`를 상속 및 구현하여 특정 `field`를 기반으로 정렬을 수행하는 `Comparator` 생성
> > > > >
> > > > > 。다양한 `field`를 기준으로 정렬이 필요할 경우 각각 담당하는 `Comparator`를 구현
> > > > >
> > > > > ```java
> > > > > class Person{
> > > > >     String name;
> > > > >     int age;
> > > > >     public Person(String name, int age){
> > > > >         this.age = age;
> > > > >         this.name = name;
> > > > >     }
> > > > > }
> > > > > // Person[]를 name field 기반 정렬 시 활용
> > > > > class NameComparator implements Comparator<Person>{
> > > > >     public int compare(Person p1, Person p2){
> > > > >         return p1.name.compareTo(p2.name);
> > > > >     }
> > > > > }
> > > > > // Person[]를 age field 기반 정렬 시 활용
> > > > > class AgeComparator implements Comparator<Person>{
> > > > >     public int compare(Person p1, Person p2){
> > > > >         return p1.age - p2.age;
> > > > >     }
> > > > > }
> > > > > class Main{
> > > > >     public static void main(String[] args) {
> > > > >         Person[] pg = new Person[]{
> > > > >             new Person("lee",26),
> > > > >             new Person("kim",24),
> > > > >             new Person("go",28),
> > > > >         };
> > > > >         Arrays.sort(pg, new NameComparator());
> > > > >         for(Person p : pg){
> > > > >             System.out.print(p.name+" ");
> > > > >         }
> > > > >         Arrays.sort(pg, new AgeComparator());
> > > > >         for(Person p : pg){
> > > > >             System.out.print(p.age+" ");
> > > > >         }
> > > > >     }
> > > > > }
> > > > > ```

> **`StringTokenizer`** : `java.util.StringTokenizer`  
> 。`String`을 특정 `Delimiter` 기준으로 분할하여 `Token` 단위로 분리하는 `Class`
>
> `new StringTokenizer(String객체, "구분자")`
> >
> > > **`StringTokenizer객체.nextToken()`**  
> > > 。`StringTokenizer 객체`의 `문자열`을 `Delimiter` 기준으로 분할한 `문자열`을 순차적으로 가져오는 역할을 수행.

> **`Optional<T>`** : `java.util.Optional`  
> 。`JAVA 8`에서 등장하여 `NPE` 발생을 사전에 방지하고자 `Null`이 올 수 있는 값을 감싸는 `Wrapper 클래스`  
> ▶ `Null`인 값이 왔을때 대응을 `메소드`로 정의
>
> 。`Generic`에는 `Optional 객체`가 어느 `Type`의 `데이터`를 저장해야 하는지 제약하여 `타입안전성` 확보  
> ▶ 정의를 안하는 경우 `get()`호출 시 `Object Type`으로 반환
>
> 。`Spring JPA`에서 주로 활용하는 type으로 `Repository객체`를 통해 `CRUD`를 수행 시 `Optional 객체`로 반환
>
> > **`NPE`( `NullPointerException` )** :  
> > 。현업에서 `개발` 시 가장 많이 발생하는 `예외`  
> > ▶ `Optional<T>`를 통해 방지
>
> > **`Optional 객체` 생성하는 `static` 메소드**  
> > ex ) `Optional<Integer> i = Optional.ofNullable(1)`
> >
> > > **`Optional.empty()`**  
> > > 。값이 없는 `Optional 객체` 생성
> >
> > > **`Optional.of(데이터)`**  
> > > 。`Optional`로 감쌀 `데이터`가 절대 `Null`이 아닌 경우 `Optional 객체`를 생성하는 `메소드`  
> > > ▶ `Optional.of(Null데이터)`을 수행 시 `NPE` 발생
> > >
> > > ![](/assets/images/velog/299aa211f771fbaee32c0c86a5497334d3053fa6e2c8244b182f623b549b2e76.png)
> >
> > > **`Optional.ofNullable(데이터)`**  
> > > 。 `Optional`로 감쌀 `데이터`에 `Null`이거나 아닐 수 있는 경우 `Optional 객체`를 생성하는 `메소드`  
> > > ▶ `null`인 경우 `Optional.empty()`로 변환
>
> > **`Optional` `인스턴스 메소드`**  
> > 。`Optional 객체`의 `데이터`가 `null`일 경우 실행하는 `인스턴스메소드`에 전달하는 `람다식`은 `매개변수`가 없도록 정의  
> > ▶ `null`이 아닌경우의 `메소드`의 `람다식`은 `매개변수`를 정의
> >
> > > **`Optional객체.get()`**  
> > > 。`Optional객체`의 `데이터`를 return  
> > > ▶ `Generic`이 명시가 안된 경우 `Object`로 반환
> > >
> > > 。`Optional객체.getAsInt()` 등의 메소드 존재
> > >
> > > 。`Optional.empty() 객체`에 `get`을 수행하는 경우 `NoSuchElementException` 발생  
> > > ▶  반드시 `Optional 객체`가 `Null`이 없을때를 보장하는 상황에서만 사용하며 `Optional 객체`가 `Null`이 포함될 수 있는 가능성이 있는 경우 `orElse()`를 통해 안전성을 확보
> >
> > > **`Optional객체.isPresent()`**  
> > > 。`Optional객체`의 데이터의 존재여부를 `boolean`으로 return
> >
> > > **`Optional객체.orElseGet(람다식)`** :  
> > > 。`Optional객체`의 데이터가 `null`인 경우 `람다식`을 활용해 `특정값`으로 반환  
> > > ▶ `객체`의 데이터가 `null`이므로 `람다식 매개변수`를 정의하지 않는다.
> >
> > > **`Optional객체.orElse(변수)`**  
> > > 。`Optional객체`의 데이터가 `Null`인 경우 매개변수에 입력된 `특정값`을 반환
> > >
> > > ```java
> > > 		Optional<SomeClass> op1 = Optional.of(null); 
> > > 		SomeClass output1 = op1.orElseGet(() -> new SomeClass(1));
> > > 		SomeClass output2 = op1.orElse(new SomeClass(1)); 
> > > ```

> > > **`Optional객체.ifPresent(람다식)`**  
> > > 。`Optional객체`의 데이터를 포함하는 경우 `람다식`을 수행하며 `Null`인 경우 실행되지 않음  
> > > ▶`Optional객체`의 데이터가 존재하므로 `람다식 매개변수`를 정의하여 `Optional객체`의 데이터를 전달
> > >
> > > 。`void`로서 `반환값`이 없음
> > >
> > > ```java
> > > 		Optional<SomeClass> op = Optional.of(new SomeClass(1));
> > > 		op.ifPresent((obj)->{
> > > 			System.out.println(obj.age); // 1 출력
> > > 		});
> > > ```

> > > **`Optional객체.ifPresentOrElse( null 아닌 경우 람다식 , null인 경우 람다식 )`** :  
> > > 。`Optional 객체`의 `데이터`가 `null`이 아닌 경우와 `null`인 경우 실행할 `람다식`을 모두 정의하여 2가지 경우를 모두 대응
> > >
> > > 。 `Optional 객체`의 `데이터`가 존재하는 `람다식`은 `매개변수`를 정의하고 존재하지 않는 `람다식`은 `매개변수`를 정의하지 않는다.
> > >
> > > 。`void`로서 `반환값`이 없음
> > >
> > > ```java
> > > 		Optional<SomeClass> op1 = Optional.ofNullable(null);
> > > 		op1.ifPresentOrElse((obj)->{
> > > 			System.out.println(obj.age); 
> > > 		} , ()->{
> > > 			System.out.println("null"); // null 출력
> > > 		});
> > > ```

> > > **`Optional객체.orElseThrow(람다식)`**  
> > > 。`Optional 객체`의 `데이터`가  `Null` 인 경우 `람다식`을 통해 `Exception 객체`를 return하여 `예외`를 `throw`  
> > > ▶ 현업에서 제일 많이 사용하는 경우
> > >
> > > 。`매개변수`에 정의하는 `람다식`은 `Exception 객체`를 생성하여 return하도록 정의  
> > > ▶ `생성자참조`를 통해 `람다식`을 축약할 수 있음  
> > > ▶ `Throwable 인터페이스` ( = 최상위 부모 )를 구현하는 `Exception 클래스 객체`를 생성하여 return 하도록 설정
> > >
> > > 。`void`로서 `반환값`이 없음
> > >
> > > ```java
> > > 		Optional<SomeClass> op1 = Optional.ofNullable(null);
> > > 		op1.orElseThrow(()->{
> > > 			return new IllegalArgumentException();
> > > 		}); // IllegalArgumentException 발생
> > > ```
> > >
> > > ```java
> > > // 생성자참조로 람다식 축약
> > > Optional<SomeClass> op1 = Optional.ofNullable(null);
> > > op1.orElseThrow(IllegalArgumentException::new);
> > > ```

> **`Concurrent`** : `java.util.concurrent`  
> 。`JAVA`에서 `동시성`( Concurrency ) 프로그래밍을 지원하기위한 패키지  
> ▶ `멀티스레드` 환경에서 안전하고 효율적인 작업 수행가능.
>
> > **`Atomic`** : `java.util.concurrent.atomic`  
> > 。 `멀티스레드` 환경에서 `명령어`를 단일 `CPU Clock`내 `원자적`으로 처리할 수 있도록 하여 `데이터 불일치`로부터 안전하게 값을 처리할 수 있도록 도와주는 `클래스`  
> > ▶ `동기화` 없이도 안전하게 사용
> >
> > 。복수의 `스레드`가 `공유자원`에 대해 `Concurrent`하게 작용하여 `Race Condition`이 발생할 수 있는 경우 활용
> >
> > 。`원자성`을 보장하여 `인터럽트`없이 단일 동작으로 수행
> >
> > > **`AtomicBoolean`** : `java.util.concurrent.atomic.AtomicBoolean`  
> > > 。`멀티스레드` 환경에서 `boolean`을 `원자적`으로 처리할 수 있도록하는 `클래스`  
> > > ▶ `boolean`값을 `동기화` 없이도 안전하게 사용가능.
> >
> > > **`AtomicBoolean` 메서드**
> > >
> > > > **`AtomicBoolean객체.get()`**  
> > > > 。현재 객체의 `Boolean` 값을 반환
> > >
> > > > **`AtomicBoolean객체.set(boolean)`**  
> > > > 。현재 객체의 `Boolean` 값을 설정
>
> > **`ExecutorService`** : `java.util.concurrent.ExecutorService`  
> > 。`자바`의 `비동기 처리`에 관한 `Business Logic`을 제공하는 `동시성 API`  
> > ▶ `스레드 풀`( Thread Pool )의 `스레드 생명주기`를 관리하면서 `스레드`의 `작업`을 실행
> >
> > 。`java.util.concurrent.Executors 클래스`의 `static factory method`를 통해 `스레드풀 객체`를 통해 선언
> >
> > `ExecutorService es = Executors.newFixedThreadPool(5);`  
> > ▶ 최대 5개까지의 `스레드`를 할당받는  `ExecutorService 객체` 생성
> >
> > 。생성된 `ExecutorService 객체`는 `CompletableFuture`를 통한 `비동기 처리`에 활용
> >
> > 。해당 `ExecutorService` 등을 통한 `비동기 처리`는 `Spring`에서 더 쉽게 구현이 가능하므로 더 이상 사용하지않는다.  
> > ▶ `Spring Webflux`의 `Reactive Java`에서 `비동기 처리`의 개념을 학습하기위한 용도로 활용
> >
> > ```java
> > 		// Executors의 팩토리메서드를 통해 5개의 스레드를 갖는 스레드풀 객체 생성 후
> > 		// ExecutorService 객체로 선언
> > 		ExecutorService es = Executors.newFixedThreadPool(5);
> > 		// 해당 ExecutorService 객체로 비동기 작업 수행 후
> > 		// 결과를 CompletableFuture객체로 Wrapping하여 반환
> > 		var c1 = CompletableFuture.supplyAsync(() -> {
> > 			try {
> > 				Thread.sleep(2000); // 2초 대기 후 반환
> > 			} catch (InterruptedException e) {
> > 			}
> > 			return 20;
> > 		}, es);
> > 		var c2 = CompletableFuture.supplyAsync(() -> {
> > 			try {
> > 				Thread.sleep(4000); // 4초 대기 후 반환
> > 			} catch (InterruptedException e) {
> > 			}
> > 			return 40;
> > 		}, es);
> > 		// 결과로 도출된 2개의 CompletableFuture객체의 연산 결과를 Wrapping하여 반환
> > 		var c3 = c1.thenCombine(c2, (x, y) -> x + y);
> > 		var c4 = c1.thenCombine(c2, (x, y) -> x * y);
> > 		System.out.println(c3.join()); 
> > 		// c2의 결과가 도출되는 4초 후 다음 구문이 수행
> > 		// 60 출력
> > 		try {
> > 			System.out.println(c4.get()); // 800 출력
> > 		} catch (Exception e) {}
> > ```
> >
> > 。`System.out.println(c3.join());`에서 실제 작업이 수행되며 그 이전까지는 `비동기`의 `콜백`을 등록한 것으로서 실제 작업이 수행되지는 않음.
>
> > **`Executors`** : `java.util.concurrent.Executors`  
> > 。`Executor` , `ExecutorService` 과 같은 `동시성 API`에서 사용되는 `스레드풀 객체`등 을 생성하는 `Factory Method`를 포함하는 `유틸리티 클래스`  
> > ▶ `동시성 API`를 보조
> >
> > > **`newFixedThreadPool( 생성할 스레드 수 )`**  
> > > 。`매개변수`로 전달한 `고정 크기`의 `스레드`를 유지하는 `스레드풀 객체`를 생성  
> > > ▶ `Task` 수행 시 설정된 `스레드 수`까지 `스레드`들을 생성하여 수행 및 그 이상은 `LinkedBlockingQueue`에 대기
>
> > **`CompletableFuture`** `java.util.concurrent.CompletableFuture`  
> > 。`비동기 작업`에 대한 `결과값`을 감싸서 받을 수 있는 `클래스`  
> > ▶ `비동기 결과값`을 포함하는 `Wrapper Class`  
> > ▶ `비동기` 처리를 위한 `Non-Blocking Callback Chain`을 구성할 수 있음.
> >
> > 。몇초 이내 `응답`이 오지않으면 기본값을 반환하는 `타임아웃` 기능이 존재
> >
> > > **`static method`**
> > >
> > > > **`CompletableFuture.supplyAsync(람다식 , ExecutorService객체)`**  
> > > > 。내부 `람다식`을 통해 `비동기`적으로 값을 생성하는 `Supplier` 작업을 실행 후 결과값을 `CompletableFuture<T> 객체`로 `Wrapping`하여 return하는 `static Factory Method`  
> > > > ▶ `비동기적`으로 작동하므로, 내부 연산이 끝날때까지 값을 반환하지 않고 끝난 경우 값을 반환  
> > > > ex ) `Thread.sleep(ms)`를 통해 연산 대기 시 해당 대기시간이 끝난 후 결과를 반환
> >
> > > **`instance method`**
> > >
> > > > **`CompletableFuture객체1.thenCombine( CompletableFuture객체2 , 람다식)`**  
> > > > 。두개의 `CompletableFuture 객체`의 결과값들을 `람다식`을 통한 연산의 `결과값`을 합성한 값을 통해 새로운 `CompletableFuture객체`를 생성  
> > > > ▶ `람다식`은 `함수형 인터페이스`를 반환하며 이는 `메소드 참조`로 `Integer::sum`등이 올 수 있다.
> > > >
> > > > 。두 `객체` 중 하나라도 `Exception` 발생 시 `CompletionException` 발생
> > > >
> > > > ```java
> > > > CompletableFuture<Integer> a = CompletableFuture.supplyAsync(() -> 2);
> > > > CompletableFuture<Integer> b = CompletableFuture.supplyAsync(() -> 3);
> > > > CompletableFuture<Integer> product = a.thenCombine(b, (x, y) -> x * y);
> > > > ```

> > > > **`CompletableFuture객체.get()`** :  
> > > > 。`CompletableFuture`의 결과값을 반환
> > > >
> > > > 。작업 도중 `Exception` 발생 시  `ExecutionException` , `인터럽트` 발생 시 ``InterruptedException`` 발생  
> > > > ▶ 반드시 `try ~ catch`를 사용하여 값 인가.
> > >
> > > > **`CompletableFuture객체.join()`**  
> > > > 。`CompletableFuture`의 결과값을 반환  
> > > > ▶ `get()`과 달리 `Exception`이 발생하지 않으므로 `try ~ catch`를 사용하지않아도됨.