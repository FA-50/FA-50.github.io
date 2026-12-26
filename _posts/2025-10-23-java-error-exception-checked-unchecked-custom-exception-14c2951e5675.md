---
title: Java - Error, Exception( Checked, Unchecked ) , Custom Exception , 예외 처리
date: 2025-10-23 22:28:07 +0900
categories:
- 자바 ( JAVA )
tags: []
permalink: /posts/java-error-exception-checked-unchecked-custom-exception-14c2951e5675/
math: true
render_with_liquid: false
velog_id: ae935aa9-1c90-42ff-abfa-f7c5ca795a68
last_modified_at: 2026-08-11 16:06:14 +0900
image:
  path: /assets/images/velog/7212c7723d3533cb783af4c1731fcca0cbc92934ce851d30a71e71038f5929cc.png
---

> **`java`의 모든 `예외`**
>
> ![](/assets/images/velog/7212c7723d3533cb783af4c1731fcca0cbc92934ce851d30a71e71038f5929cc.png)
>
> 。`JAVA`의 `모든 예외`는 `Throwable 클래스`를 최상위로 하는 `계층 구조`를 가진다.  
> ▶ `Throwable 클래스`를 `상속`하면서 `Java`에서 발생하는 `예외` : **`Error`, `Exception`**  
> ▶ 모두 `java.lang`에 포함된 `패키지`

> **`Error`**  
> 。`소스코드` 문제가 아닌 `HW, VM, Memory` 등의 외적인 문제로서 비정상적 상황 발생시 발생하는 `클래스`  
> ▶ `Throwable 클래스`를 상속  
> ex ) `OutOfMemory`
>
> 。주로 `WAS` ( `톰캣` ) 등에서 발생하는 `Exception`을 `Error`이라고 한다.
>
> 。`개발자`가 `Error`가 발생하는 것을 알 수 없으므로 **`코드`를 통한 방지가 불가능**  
> ▶ `코드`가 아닌 다른 해결방안을 모색해야함.
>
> > **`OutOfMemoryError`** :  
> > 。`Java Application`의 `HEAP 메모리`가 부족할 때 발생하는 오류  
> > ▶ `JVM`이 `Application` 작업 시 더 이상 활용할 수 있는 `메모리`를 더 이상 할당할 수 없을때 발생.
>
> > **`StackOverflowError`**  
> > 。`DFS` 등 `재귀함수` 호출 시 주로 발생하는 `Error`

> **`Exception`**  
> 。`비정상`적인 `소스코드 동작`에 대해 `프로그램`이 `비정상`적으로 종료되는 것을 방지하는 `예외 클래스`  
> ▶ `개발자가` 구현한 `소스코드`에서 발생하는 `오류`를 방지  
> ▶ `Error`과 동일하게 `Throwable 클래스`를 상속  
> ex ) `ArithmeticException`
>
> 。`try ~ catch` 등의  `예외 처리 코드`를 통해 `예외`를 방지하는 `로직`을 작성 가능
>
> 。모든 `Exception`의 `최상위 클래스`로서 위계적으로 가장 상위에 위치  
> ▶ `try ~ catch문`에서 `Exception e` 설정 시 모든 `예외`를 가져오므로 좋지않음!  
> ▶ `구체화`된 `케이스`의 `Exception`만 가져와서 해당 `Exception`에 맞는 대처법으로 설정하도록 하는게 이상적.
>
> 。`보안 위협`의 이유로 `클라이언트`에게 `예외`를 노출시키면 안되며, `예외` 발생 시 `예외` 대신 정해진 `템플릿` 대로 `응답`하도록 설정
>
> > **```Exception```** :  
> > 。**```Checked Exception```**에 속하는 Exception.  
> > ▶ 개발자가 강제로 반드시 처리해야하는 Exception.
>
> > **`RuntimeException`** :  
> > 。**`런타임` 중 발생하는 `Unchecked Exception`** 에 속하는 Exception.  
> > ▶ 반드시 처리안해도 되는 Exception  
> > ▶ **`Custom Exception`**를 정의 시 `Runtime Exception`을 상속하여 구현
> >
> > 。`Exception 클래스`의 `자식클래스`지만 `Checked Exception`에 해당하지 않음을 유념
>
> > **Exception의 하위 Class**  
> > 。 **`IndexOutOfRangeException`** : 런타임 생성 오류의 기본 class
> >
> > 。 **`DivideByZeroException`** : 0으로 나누게 될 경우 throw.
> >
> > 。 **`OverflowException`** : 메모리 Overflow가 발생될 경우 throw.
> >
> > 。 **`ArithmeticException`** : 산술과 관련된 err 발생 시 throw.
> >
> > 。 **`RuntimeException`** : `.

> **`예외 처리` ( Exception Handling )**  
> 。 예외 발생( `throw` or `raise` )시 현재 실행되고 있는 `메소드`의 동작은 멈추게 되고 `예외`가 처리되지 않을 경우, `Exception Handler`를 접할 때 까지 현재 `메소드`를 호출한 `메소드`까지 되돌아가면서 `예외`를 처리
>
> **`예외 처리 방법` :  
> 。`try ~ catch ~ finally` , `try ~ with` , `throws`**가 존재
>
> > **`try ~ catch ~ finally`**  
> > 。`catch block`에 존재하는 `Exception` 부분이 `필터` 역할을 수행하는 `예외처리 기법`
> >
> > 。**`try`** : `예외`가 발생할 가능성이 있는 `코드`를 작성  
> > ▶ `예외` 발생 시 그 이후의 `코드`는 실행되지않고, 즉시 `catch 블록`으로 이동
> >
> > 。**`catch`** : 특정 `예외`가 발생 시 `예외처리`할 코드를 작성  
> > ▶ `다중 catch`를 통해 여러 `catch`를 정의할 수 있음.
> >
> > 。**`finally`** : `예외 발생 여부`와 관계 없이 무조건 실행하는 `코드`  
> > ▶ 주로 `자원 반납` 시 사용
> >
> > 。`catch block`에서 발생하는 모든 `Exception`을 catch하려면 괄호안에 exception type을 정의 안하면 되지만, 발생하는 `Exception`에 대한 정보를 알 수 없다.
> >
> > 。`Catch` 문 작성 시 위계적으로 하위의 `exception type`부터 차례로 작성.
> >
> > ```java
> > internal class Program
> > {
> >     static void Main(string[] args)
> >     {
> >         try
> >         {
> >             int var1 = 5, var2 = 0;
> >             var1 /= var2;
> >         } catch ( OverflowException e )
> >         {
> >             Console.WriteLine(e.Message);
> >         } catch ( DivideByZeroException e )
> >         {
> >             Console.WriteLine(e.Message);
> >         } catch ( ArithmeticException e )
> >         {
> >             Console.WriteLine(e.Message);
> >         } catch ( Exception e )
> >         {
> >       // 위에서 처리하지 못한 나머지 모든 예외를 해결
> >   			Console.WriteLine(e.Message);
> >         }
> >     }
> > }
> > ```
> >
> > 。`OverflowException`은 해당 예외를 처리할 수 있는 filter가 아니다.  
> > 。`DivedeByZeroException -> ArithmeticException -> System.Exception` 순으로 위계 구성.
>
> > **`try-with-resources`**  
> > 。`소괄호` 내 코드를 정의하여 `자원`을 자동으로 해제하는 `예외처리 기법`  
> > ▶ `DB 연결` 등 유지 시 `비용`이 많이 소요하는 `객체`에서 많이 사용
> >
> > 。`finally` 없이도 안전하게 `비용`이 높은 `자원`이 정리되는 특징이 존재  
> > ▶ `Connection객체.close()`할 필요가 없다.
> >
> > ```java
> > try (
> > 			Connection connection = DriverManager
> > 				.getConnection(
> > 					URL,
> > 					USERNAME,
> > 					PASSWORD
> > 				);
> > 			) {
> >    //
> >    // 실행코드 정의
> >    //
> > 		} catch (SQLException e) {
> >    // 예외처리
> > 		}
> > ```

> > **`메소드명 throws 예외`** :  
> > 。`예외`가 발생할 `메서드` 내부에서 `예외`를 처리하지 않고, `호출자`에게 `예외 처리`를 위임하는 방식  
> > ▶ `호출자`는 반드시 `try ~ catch` 또는 `throws`로 다시 위임하여 `예외처리`를 수행해야함.
> >
> > 。 선언된 `Method`에서 **특정 `예외`가 발생할 수 있음을 알려주는 역할**을 수행.
> >
> > ```java
> > public class ExceptionStart2 {
> >     // 메서드 옆에 throws를 붙여 예외가 발생할 수 있음을 알림
> >     public static void calculate() throws ArithmeticException {
> >         int result = 10 / 0;
> >         System.out.println(result);
> >     }
> >     //
> >     public static void main(String[] args) {
> >     // 호출자에서 예외처리 구문 작성
> >         try {
> >             calculate(); // 코드 호출
> >         } catch (ArithmeticException e) {
> >             System.out.println("메인에서 대신 처리함: " + e.getMessage());
> >         }
> >     }
> > }
> > ```

> **`예외`를 의도적으로 발생하는 방법** : **Exception Throwing**
>
> > **`throw keyword`** :  
> > 。사용자가 의도적으로 `Exception` Instance를 생성 및 `예외` 발생.  
> > ▶ **`throw new 예외클래스()`**를 통해 `예외` 발생
> >
> > ```java
> > // push method
> >     public int push(int x) throws OverflowIntStackException{
> >         if ( ptr >= capacity ){ // 최대용량보다 stack pointer가 많을 경우 예외 호출
> >             throw new OverflowIntStackException(); 
> >         }
> >         return stk[ptr++] = x;
> >     }
> > ```

> **`Standard Exception`, `Custom Exception`**

> **`Standard Exception`** :  
> 。`Java`에서 기본적으로 `Exception 처리`를 위해 제공하는 `Exception Class`  
> ▶ `Checked Exception`, `Unchecked Exception` 로 구분
>
> ![](/assets/images/velog/56e7dc1e0de0378f87541038f49ecb01051117116318c27315a40d490076a697.png)
>
> > **```Checked Exception```** :  
> > 。`개발자`가 예측가능한 범주의 `Exception`으로서 **`컴파일` 시 `개발자`에 의한 반드시 `예외 처리`를 강제하는 `Exception`**  
> > ▶ ```Exception 클래스```을 상속하는 `Exception 클래스`에 해당
> >
> > 。**`Checked Exception`의 발생이 예상되는 `메서드`에서 `컴파일 시점`에서 `try~catch` , `throws` 등의 `예외처리`를 반드시 선언하도록 강제**  
> > ▶ 주로 `파일입출력` / `네트워크 연결` 등에서 발생
> >
> > ```java
> >  public static void kk() {
> > 		try {
> > 			throw new Exception();
> > 		} catch(Exception e) {
> > 			// 예외처리
> > 		}
> > 	}
> > ```
> >
> > ```java
> >  public static void kk() throws Exception {
> > 	throw new Exception();	
> > }
> > ```
> >
> > 。 `Checked Exception`에 해당하는 `Exception`을 호출 시 반드시 `예외처리구문`을 적용해야하므로 불편하여 실무에서 주로 `Unchecked Exception`을 사용.  
> > ▶ 단 **`로직` 내에서 해당 `Exception`을 처리할 수 있는 방법이 명확하게 규정되어있는 경우에만 해당 방식대로 `예외처리코드`를 작성하여 `Checked Exception`을 통해 `예외처리`를 강제**텍스트
>
> > **```Unchecked Exception```** :  
> > 。**`예외 처리`를 강제하지 않는 `Exception`**  
> > ▶ `RuntimeException 클래스`를 상속하는 `Exception 클래스` 또는 `Error`에 해당
> >
> > 。 주로 `Compile 시점`에서 인지할 수 없고, `Rumtime 환경`에서 실행되는 과정에서 발생하는 유형의 `Exception`  
> > ▶ `개발자`가 미리 예측하여 처리할 수 없으므로 해당 `Exception`에 대한 `예외처리`를 강제하지 않는다.
> >
> > 。단. `예외처리`를 강제하지 않을뿐, `try ~ catch` 등의 `예외처리`를 적용이 가능.
> >
> > 。**실무에서 `Checked Exception` 정의 시 주로 `RuntimeException`을 `상속`한 `Unchecked Exception`을 주로 활용**한다. [활용례](/posts/exception-d633530239ee/)  
> > ▶ 만약 `Checked Exception` ( ex. `Exception` )을 `상속` 시 해당 상속한 `커스텀 Exception`을 발생하는 `메서드`에 항상 `예외처리 구문` ( `try ~ catch`, `throws` 등 )을 선언해야하므로 불편하고 `코드`가 복잡해지는 단점이 존재.
> >
> > ```java
> > @Getter
> > public class CustomException extends RuntimeException {
> > 	private HttpStatus status;
> > 	private String message;
> > 	public CustomException(String message) { super(message); }
> > 	public CustomException(ErrorCode errorCode) {
> > 		super(errorCode.getMessage());
> > 		this.message = errorCode.getMessage();
> > 		this.status = errorCode.getStatus();
> > 	}
> > }
> > ```

> > **`Checked Exception`, `Unchecked Exception`은 `컴파일` / `런타임` 시점의 발생의 구분이 아니다.**  
> > 。`JAVA`에서 발생하는 `Exception`의 경우 모두 `Runtime` 시점에서 발생하며 단지 `Checked Exception`은 `컴파일` 시 `예외 처리`를 강제하는 차이만 존재.
> >
> > 。`Checked Exception`은 `컴파일 시점`에서 `예외처리`를 강제하는 `Exception`  
> > 。`Unchecked Exception`은 `예외처리`를 강제하지않는 `Exception` 임을 유념.

> **`Custom Exception`**  
> 。`Java`에서 제공하는 `Standard Exception`을 `상속`하여  `개발자`가 임의로 생성한 `Exception Class`

      [활용례](/posts/exception-d633530239ee/)

> > **`RuntimeException`을 사용하기보다, 구체화한 `CustomException`을 직접 정의하여 사용하는 것이 좋다.**  
> > 。`실무`에서는 `DDD`에 의해 `Exception Class명`을 통해 `예외`를 확인하기 위해 `커스텀 Exception`을 정의하여 `에러발생`을 구체화  
> > ▶ `개발자`가 정의한 `고정된 상수`를 반환하도록 설정하여 `템플릿화`
> >
> > ```java
> > public class CouldNotFindSuchOrderException extends RuntimeException {
> >     private static final String MESSAGE = "해당 주문은 존재하지 않습니다.";
> >     public CouldNotFindSuchOrderException() {
> >         super(MESSAGE);
> >     }
> >     public CouldNotFindSuchOrderException(Throwable cause) {
> >         super(MESSAGE, cause);
> >     }
> > }
> > ```
> >
> > ▶ `RuntimeException` 을 상속하므로, `Unchecked Exception`  
> > 。`결제 시 잔액 부족`, `로그인 실패` 등 `구체적인 예외` 생성 시 `Custom Exception`을 정의하여 생성  
> > ▶ `Exception 클래스`를 상속해서 `예외` 생성
> >
> > 。`try ~ catch 구문`에서 `Exception 발생` 시 `Exception 원본 객체`를 `생성자`에 전달할 수 있도록 구현하는게 좋다.  
> > ▶ `Exception`의 발생 이유는 다양하므로, `원본 Exception 객체`를 통해 하나하나 확인 할 수 있으므로.
>
> > **`Custom Exception` 활용 예시**
> >
> > > **`Custom Exception` 정의**
> > >
> > > ```java
> > > public class NotEnoughMoneyException extends RuntimeException {
> > > //    
> > >     // 예외 발생 시 함께 전달하고 싶은 구체적인 데이터
> > >     private int errorCode;       // 에러 코드 (예: 4001)
> > >     private int currentBalance;  // 현재 잔액
> > >     private int requestAmount;   // 출금 요청 금액
> > > //
> > >     // 매개변수가 4개 생성자 (자유롭게 정의 가능)
> > >     public NotEnoughMoneyException(String message, int errorCode, int currentBalance, int requestAmount) {
> > >         super(message); // 문자열 메시지는 부모 쪽으로 올려보냄
> > >         this.errorCode = errorCode;
> > >         this.currentBalance = currentBalance;
> > >         this.requestAmount = requestAmount;
> > >     }
> > > //
> > >     // 에러를 처리하는 곳에서 값을 꺼내볼 수 있도록 Getter 제공
> > >     public int getErrorCode() { return errorCode; }
> > >     public int getCurrentBalance() { return currentBalance; }
> > >     public int getRequestAmount() { return requestAmount; }
> > > }
> > > ```

> > > **`Custom Exception` 적용**
> > >
> > > ```java
> > > public class Account {
> > >     private int balance = 10000;
> > > //
> > >     public void withdraw(int amount) {
> > >         if (balance < amount) {
> > >             // 예외를 던짐 -> 해당 메서드를 호출하는 측에서 try-catch로 처리해야함.
> > >             throw new NotEnoughMoneyException("잔액 부족 에러 발생", 4001, balance, amount);
> > >         }
> > >         balance -= amount; // 위에서 throw로 예외 발생 시 그 아래 코드는 생략됨.
> > >     }
> > > }
> > > ```