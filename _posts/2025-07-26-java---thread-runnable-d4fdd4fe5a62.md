---
title: JAVA - 스레드 ( Thread, Runnable )
date: 2025-07-26 14:27:32 +0900
categories:
- 자바 ( JAVA )
tags: []
permalink: /posts/java---thread-runnable-d4fdd4fe5a62/
math: true
render_with_liquid: false
velog_id: c58a460d-94f0-4d8e-984f-a2096d4c0339
last_modified_at: 2026-11-09 01:17:26 +0900
image:
  path: /assets/images/velog/86ed3c495dbd496e7d819cc1238c23ee7cb86de233f9b66d2f50c42e0ba11872.png
fa50_velog: true
fa50_links: {"JAVA-Data-type": "/posts/java-data-type-f55718d35df9/", "운영체제-스레드": "/posts/velog-ec36bd5630fb/"}
---




  


> **`Java`에서의 `스레드`** [운영체제 - 스레드](https://velog.io/@wjdtn747/%EC%9A%B4%EC%98%81%EC%B2%B4%EC%A0%9C-%EC%8A%A4%EB%A0%88%EB%93%9C)
   。`Java`는 `스레드` 기반으로 개발한 언어
  ▶ `자바`로 구축한 `Application`은 기본적으로 **`스레드`기반으로 실행**하며 `메인 스레드`에서 `main()`를 실행하여 시작
<SPAN>
  。기본적으로 `Java 프로그램`은 `메인 스레드` ( = `main()` ) 1개로 실행하지만, `멀티스레딩`을 지원
  ▶ `Thread / Runnable` 사용 시 여러 작업을 `Concurrently`하게 실행
  ▶ `main()`의 `메인스레드`만 실행 시 만약 `Thread.sleep(5000)`을 설정하는 경우 해당 `sleep 기간`동안 다른 작업의 수행이 불가능.
  <span>
。여러종류의 `스레드 API`를 지원
  ▶ 각 `스레드`의 생성 및 관리가 용이
    <span>
    。`멀티스레드`  : `물리적 스택`을 늘리는 것
  ▶ `new Thread()` : `메모리` 상에 `스레드`가 생성되어 `CPU`를 할당받고 실행
<SPAN>
 。`JAVA`는 `User Thread`를 생성 및 관리
      ▶ `OS`에 의해 관리되지 않으며 `JAVA`에 의해 `스레드`가 관리됨
▶ `JVM`에 의해 특정 `OS`의 `kernel thread`( `pthreads` 등 )와 `Many to One Model` 등의 관계를 맺어서 운용
  <br>
  >- **`JAVA`에서 `스레드`를 생성하는 방법**
    。`java.lang.runnable` , `java.lang.thread`, `ExecutorService`, `ThreadPool`, `@Async` 활용
  ▶ 모두 `Runnable` 기반으로 발전
    [java.lang](https://velog.io/@wjdtn747/JAVA-Data-type)
  
  
 
        
  > **`스레드 생명주기`**
![](../images/4d240afca01496930bfdbc64d76a2b8f3c4a003c78b14a9769fc501c5b3f7383.png)
>- **`NEW`** : 
  。`스레드 객체`가 생성됬지만, `start()`가 호출되지 않은 상태
  <br>
>- **`RUNNABLE`** :
  。`CPU 할당`을 대기하면서 실행 가능한 `상태`
  <BR>
>- **`RUNNING`** :
  。`스레드`가 `CPU`를 점유하여 실제로 작업을 처리중인 `상태`
<BR>
  >- **`BLOCKED`** :
  。`스레드`가 `synchronized 키워드 블록`의 진입을 대기하는 상태
  <br>
  >- **`WAITING`** :
  。`스레드`가 `join()`에 의해 다른 `스레드`의 작업 완료를 대기하는 상태
  <br>
  >- **`TIMED_WAITING`**
 。`스레드`가 `sleep()`에 의해 일정 시간 대기중인 상태
  <br>
  >- **`TERMINATED`**
  。`스레드`의 실행이 완료된 상태 실행이 완료된 상태
  
  
  
> **`Thread`** :   `java.lang.thread`
  。`자바 프로그램`에서 `멀티스레딩`을 위해 사용하는 `클래스`
  ▶ `비동기 작업`에서 중요하게 사용
  <span>
  。`메인스레드`(= `main()`)에서 `Thread 클래스객체`를 활용하여 여러 `작업`을 동시에 처리 가능  
    <span>
  。`Thread`를 객체로서 직접 생성 및 제어하는 기능이 존재
   ▶ 해당 `Class`를 상속한 `Class 객체`를 `스레드`로서 조작
    <span>
    。단. `JAVA`의 Class는 **`다중상속`이 안되는 특징이 존재하므로 보통 `Runnable Interface`를 구현하는 방식을 사용**
      ▶ `Thread`를 상속하는 `클래스`에서 다른 `클래스`를 상속할 수 있음
  <br>
 > **`Thread 메서드` / `Runnable 메서드`**
  >- **`스레드객체.start()`** 
    。해당 `스레드객체`를 실행하여 새로운 `스레드`를 생성 및 `run()`를 호출
<br>
    >- **`run()`**
    。해당 `스레드`가 실행할 작업을 정의하는 `메서드`
    ▶  `Thread` 또는 `Runnable`을 상속한 `Class`에 해당 메소드를 `Override`하여 작업을 정의
   <span> 
    。`start()`에 의해 생성된 `스레드`에서 호출
     ▶ `메인스레드`에서 직접 `run()`을 호출하는 경우 `일반 메서드 호출`
    <br>
    >- **`스레드객체.sleep(ms)`**
     。지정한 `milisec` 만큼 현재 `스레드`를 일시중지
     <br>
     >- **`스레드객체.join()`**
   。`스레드` 실행을 `Block`하여 다른 `스레드`가 종료될 때까지 대기
     ▶ `부모스레드`에서 `자식스레드객체.join()`을 실행 시 `자식스레드`의 `작업`이 모두 끝날 때까지 대기
      <span>
      。`프로세스`의 `System Call : wait()`과 동일한 역할
     <br>
>- **`스레드객체.currentThread()`**
     。현재 실행중인 `스레드 객체`를 반환
          <br>
>- **`스레드객체.interrupt()`**
     。현재 실행중인 `스레드`에서 `인터럽트` ( `InterruptedException` )를 발생시켜서 `스레드`를 `Termination`
     ▶ `스레드객체.stop()` 의 경우 동기화문제로 deprecated.
     >```java
public class StreamApi {
	public static void main(String[] args) throws InterruptedException {
		ThreadByClass t = new ThreadByClass("영상.mp4 ");
		t.start(); // 스레드 생성 및 run() 실행
		t.join(); // t 스레드가 끝날 때 까지 main 스레드 대기
     	t.interrupt(); // t 스레드에 인터럽트예외를 발생시켜서 종료
	}
}
     >```
     
    
     
    
  > **`Thread 클래스`를 활용하여 `스레드` 생성**  
  >- **`Thread Class`를 `상속`한 `스레드 클래스`를 생성**
  。임의의 `Java Class`를 생성 및 `Thread Class`를 상속 후 `public void run()` 메소드를 `오버라이딩`
  <spam>
  。이후 `메인스레드`( `main()` )에서 **해당 `Java Class`의 객체를 생성 후 `Thread Class`의 `start()`를 호출하여 해당 `스레드`로 `Context Switching`**
   ▶ `run()`을 직접 호출하면 안되며, `Thread Class`의 `start()`를 호출하여 `Java Class`에 `Override`한 `run()`을 실행해야한다.
>```java
class ThreadByClass extends Thread {
	private final String file;
	public ThreadByClass(String file) {
		this.file = file;
	}
    // Thread Class에서 메소드 오버라이딩
	@Override
	public void run(){
		try {
			while(true){
				System.out.println(file + "스레드 실행중");
				Thread.sleep(500);
			}
		} catch(InterruptedException e){
			e.printStackTrace();
		}
	}
}
public class StreamApi {
	public static void main(String[] args) {
		ThreadByClass t1 = new ThreadByClass("영상.mp4 ");
		ThreadByClass t2 = new ThreadByClass("음악.mp3 ");
		ThreadByClass t3 = new ThreadByClass("문서.hwp ");
		// 메인스레드( main() )에서 다른 스레드( t1 )으로 Context Switch 발생
		t1.start(); // run() 구동
		t2.start();
		t3.start();
		// Context Switch 이 완료되기전이므로 우선 실행
		System.out.println("메인스레드 : 다운로드 중에도 다른 작업 가능");
	}
}
>```
>```java
MyThread t = new MyThread();
//
t.run();   // 그냥 메서드 호출 → 새 스레드 생성 안 됨, 메인 스레드에서 실행됨
t.start(); // 새 스레드를 생성하고 그 스레드에서 run()을 실행함
>```
▶ `스레드객체.start()`를 통해 호출되며, `run()`을 직접 호출 시 그냥 `메서드 호출`로서 `메인스레드`에서 실행 
 ![](../images/86ed3c495dbd496e7d819cc1238c23ee7cb86de233f9b66d2f50c42e0ba11872.png)
  。`메인스레드`에서 `main()` 메소드를 실행 시 `ThreadByClass` 객체 생성 및 `thread.start()`를 통해 해당 `스레드`로 `Context Switch`가 완료되기 전 **`Non-Blocking`으로 `System.out.println("Thread started");`이 먼저 출력**
    <span>
  。`메인스레드`로부터 `Context Switch`가 완료된 경우 `ThreadByClass`에서 `Method Overriding`한 `run()`에 구현된 코드를 실행
 
      
      
      
      
> **`Runnable`** :   `java.lang.runnable`
 。`스레드`가 실행할 `작업`( = `run()` )을 정의하는 `인터페이스`
  ▶ 실무에서 `스레드` 생성 시 `Thread 클래스`를 대신해서 주로 활용
        <span>
  。`Runnable 인터페이스`를 구현한 `Java Class 객체`를 생성자로 전달하여 `Thread Class 객체` 생성 후 활용
`Thread thread = new Thread(new Runnable구현클래스())`
      <br>
  > **`Runnable`을 활용하는 이유**
   >- **`상속 제한` 해결**
      。`Thread 클래스`는 `단일 상속`의 문제가 존재하므로, `상속`이 제한되어 `Runnable 인터페이스`를 통해 `다중 상속`
>```JAVA
class A extends SomeClass implements Runnable
>```
 >- **`역할 분리`**
   。`Thread 클래스`는 `작업 내용`을 정의하면서 동시에 `실행 주체`로서 사용되지만, `Runnable 인터페이스`는 내부에 `작업 내용`만 정의하여 활용가능
      ▶ `작업`(= `Runnable`)과 `스레드`(= `Thread`)를 분리하여 `재사용성`이 높음.
      
      
      
      
      
      
      
      
> **`Runnable Interface`를 `구현 클래스`를 정의하여 `스레드` 생성**
    。가장 많이 활용하는 방식
    <span>
   。임의의 `Java Class`에서 `Runnable Interface`를 구현 후 부모 Class의 `public void run()` 메소드를 `오버라이딩`
      <span>
。 해당 **`구현체`를 `Thread Class`의 `생성자`로 전달하여 `스레드` 생성** 및 `start()`를 호출하여 `Context Switching`
  >```java
class ThreadByInterface implements Runnable{
    // Thread Class에서 method override
    public void run(){
        try{
            while(true){
                System.out.println("Thread");
                Thread.sleep(500); // 0.5초 간격
            }
        }
        // 스레드 종료 관측 시
        catch(InterruptedException ie){
            System.out.println("interrupted");
        }
    }
}
public class MyThread {
    // 메인스레드 실행
    public static void main(String[] args) throws Exception {
        // ThreadByInterface객체를 활용해 Thread 객체 생성
        Thread thread = new Thread(new ThreadByInterface());
        thread.start(); // 메인스레드에서 다른 스레드로 Context Switch 발생
        System.out.println("Thread started"); // Context Switch 이 완료되기전이므로 우선 실행
    }
}
  >```
  
        
        
   > **`익명 스레드` : `람다표현식` ( Lambda Expression )을 활용하여 `Runnable`을 통한 `스레드` 생성** 
        。`JAVA 1.8`부터 사용가능
        <SPAN>
        。`람다 표현식`을 통해 `Runnable 구현체` 생성 후 `Thread Class` 생성자로 전달하여 `스레드 객체` 생성 및 `start()`를 호출하여 `Context Switching`
    ▶ `람다 표현식`을 통해 `Runnable`을 `상속`하는 `클래스`를 정의할 필요가 없다.
        <span>
    。 임의의 `Java Class`를 선언하는 방식보다 간결하게 표현 가능
  >```java
public class MyThread {
    // 메인스레드 실행
    public static void main(String[] args) throws Exception {
        Runnable task = () -> {
            try{
                while(true){
                    System.out.println("Thread");
                    Thread.sleep(500); // 0.5초 간격
                }
            }
            // 스레드 종료 관측 시
            catch(InterruptedException ie){
                System.out.println("interrupted");
            }
        };
        Thread thread = new Thread(task);
        thread.start(); // 메인스레드에서 다른 스레드로 Context Switch 발생
        System.out.println("Thread started"); // Context Switch 이 완료되기전이므로 우선 실행
    }
}
 >```
          
  > **`Java`에서 `Non-Blocking`을 방지하기위해 `부모 스레드`의 실행을 대기시키는 방법**  
   。`스레드객체.join()` 을 통해 해당 `스레드`가 실행이 완료될때까지 `부모스레드`를 `Block`하여 대기.
   ▶ `프로세스`에서 `fork()`를 통해 `자식프로세스` 생성 시 **`부모 프로세스`의 `System Call : wait()`과 같은 개념**
          <span>
 。 `부모 스레드`의 `Non-Blocking`을 통한 동시처리 방지
   ▶ `자식스레드`의 모든 실행이 끝나면 `메인스레드` 실행 재개
>```java
public class MyThread {
    // 메인스레드 실행
    public static void main(String[] args) throws Exception {
         // 자식스레드가 실행할 코드 정의 
        System.out.println("메인스레드 실행");
        Runnable task = () -> {
            System.out.println("자식스레드 실행");
        };
        Thread thread = new Thread(task);
        thread.start(); // 메인스레드에서 다른 스레드로 Context Switch 발생
        try{
            System.out.println("메인스레드 실행 Block");
            thread.join();
            System.out.println("자식스레드 실행완료 / 메인스레드 실행 재개");
        }
        // 스레드 종료 관측 시
        catch(InterruptedException ie){
            System.out.println("interrupted");
        }
        // Non-Blocking으로 자식스레드 모두 실행 시 메인스레드 실행
        System.out.println("부모스레드 실행완료");
    }
}
>```
![](../images/2496ad0356854fd8c56cef074df55515bd4a4cc29f59e8f7f37e9b6ae68f3064.png)
  。 `스레드객체.join()`을 통해 해당 `스레드` 작업이 완료될때까지 `부모스레드`(= `메인스레드` ) 의 실행을 `Block`

            
   > **`Java`에서 실행중인 `스레드`를 `Termination`하는 방법**  
      。`스레드객체.interrupt()`를 통해 `인터럽트`를 발생시켜서 `스레드`를 종료
       >```java
public class MyThread {
    // 메인스레드 실행
    public static void main(String[] args) throws Exception {
        Runnable task = () -> {
            try{
                while(true){
                    System.out.println("Thread");
                    Thread.sleep(500); // 0.5초 간격으로 반복
                }
            }
            // 스레드 종료 관측 시
            catch(InterruptedException ie){
                System.out.println("interrupted");
            }
        };
        Thread thread = new Thread(task);
        thread.start(); // 메인스레드에서 다른 스레드로 Context Switch 발생
        Thread.sleep(2000); 
        thread.interrupt(); // 2초후 스레드 객체에 인터럽트 발생
        System.out.println("메인스레드 실행완료");
    }
}
       >```
  ![](../images/b07cbd3f388b6ffaca4df88f2ae08f6739953242a108df482eb389083dda8ea1.png)

            
