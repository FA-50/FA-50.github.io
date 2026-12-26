---
title: Spring Test 실습 ( JUnit , Mockito )
date: 2025-11-14 19:56:43 +0900
categories:
- Application Test
tags: []
permalink: /posts/spring-test---junit-mockito-bd33626eb3b7/
math: true
render_with_liquid: false
velog_id: 04298e08-e4ad-4a33-9dda-f26c8e487630
last_modified_at: 2026-12-15 21:59:18 +0900
---

> **`JUnit` 실습**  
> 。`Intellij` 환경에서 `JUnit`을 활용해보기.
>
> > **`JUnit 5` Dependency 정의**
> >
> > ```xml
> > <dependency>
> >         <groupId>org.junit.jupiter</groupId>
> >         <artifactId>junit-jupiter-api</artifactId>
> >         <scope>test</scope>
> > </dependency>
> > ```

> > **`src/test` directory 생성 및 test폴더  설정.**
> >
> > ![](/assets/images/velog/7ef0fedf5e8a4bcd723b49e87a8d1fb040c54065b7781357c945b140137fda7f.png)
> >
> > ![](/assets/images/velog/1dea1d1e186011db91ff0f41436233c1f255b83d8f241b20e7b2b24a209bf0a7.png)
> >
> > 。`Project Directory 우클릭` → `Open Module Settings` → `Modules` → `Mark as`에서 `Tests`를 선택 후 `test폴더`로 지정할 Package를 선택
> >
> > ![](/assets/images/velog/237384200975cf979b1f4cd48a39a0c3381cc67a073216624eef677af57d3034.png)
> >
> > ▶ `Test 폴더`가 지정된 경우 다음처럼 초록색 폴더 `Icon`으로 지정된 것을 확인 가능.
>
> > **`src/main/하위Package`에서 `Java Class` 생성 후 `JUnit Test`를 수행할 Method 정의**
> >
> > ```java
> > public class MyMath {
> >     int sum=0;
> >     // 가변 매개변수로 가져오기
> >     public int calculateSum(int... params){
> >         for(int i=0;i<params.length;i++){
> >             sum+=params[i];
> >         }
> >         return sum;
> >     }
> > }
> > ```

> > **`src/test/하위Package`에 `Test Code`를 정의할 `Java Test Class` 작성하기**
> >
> > ![](/assets/images/velog/2bda946da33ef4a81264952d5afa7c1fb188a70d58f9f991e3570b042c993475.png)
> >
> > ![](/assets/images/velog/e42dcc7d33be28587ebb4d23d8b352e696b76a7f4b0328074d08d9fbc729dd29.png)
> >
> > 。Test를 수행할 `Java Class`의 `Class명`을 우클릭 → `Go To` → `Test`를 통해 `src/test` Package 하에서 `src/main/하위Package`와 동일한 `하위Package`에 `Test Code`를 정의하는 Class 생성.
> >
> > ![](/assets/images/velog/63d6c7b9183f55fd2e91a70508445164fead33d089e22e1038752aa90b317514.png)
> >
> > ▶ `src/test` Package에서 테스트를 수행할 `Java Class` 파일이 위치한 `src/main/하위Package`의 동일한 Package 위치에 `Java Test Class` 파일이 생성.
> >
> > 。`Test Code`를 정의한 `Java Class`파일은 `src/test`의 package 하에서 `Test`를 수행할 `Java Class`파일과 동일한 `Package`에 저장.  
> > ▶ `Test Code`의 파일명은 `Class명Test`로 정의.
>
> > **`Java Test Class` 파일에 `Test Code` 작성**
> >
> > ```java
> > package com.wjdtn747.rest.webservices.juit_test.junittesting;
> > import org.junit.jupiter.api.Test;
> > import static org.junit.jupiter.api.Assertions.*;
> > class MyMathTest {
> >     @Test
> >     void testMyMath1() {
> >         MyMath myMath = new MyMath();
> >        // 정답 예측값
> >         assertEquals( myMath.calculateSum(1,2,3,4,5) , 15 );
> >     }
> >     @Test
> >     void testMyMath2() {
> >         MyMath myMath = new MyMath();
> >        // 틀린 예측값
> >         assertEquals( myMath.calculateSum(1,2,3,4,5) , 20 );
> >     }
> > }
> > ```
> >
> > 。`Test`를 수행할 `Class instance`를 생성 및 해당 instance의 `Method`를 Test.
> >
> > 。`Spring`에서의 **`JUnit Test Method`는 `@Test`를 선언 및 반환값이 `void`이며 , 매개변수를 가지지 않음.**  
> > ▶ `@Test` 선언 시 `JUnit`에서 `Test Method`로 인식하여 자동으로 실행.
> >
> > 。 `assertEquals( 예측값 , 실제값 )` :  
> > `Test`를 수행할 Method의 실제반환값과 예측반환값을 설정하여 비교하는 Testing을 수행 후 **두 값이 동일하면 성공 및 다른 경우 실패로 도출하여 판별**.
> >
> > ![](/assets/images/velog/3b443f414abcfcc480e44f4aed43b479cd873bd8d47e06d16cb8db3a969771a9.png)
> >
> > 。 해당 코드를 `Test Class`에 정의 후 `Run`을 할 경우 **`Method` 별로 예측 반환값과 실제 반환값을 비교하는 Testing을 수행 후 성공 및 실패 여부를 지시**.  
> > ▶ 실제 개발에서의 `Unit Test`는 개발자중 한명이 실수로 코드 변경 시 코드가 **지속적통합(`CI`)** 방식으로 `Github Repository`에 `Commit` 되자마자 전체적으로 `Unit Test`를 수행하여 통과를 못해 발생한 `Error`을 검출하여 개발자에게 전달하는 예방용도로 사용됨.
> >
> > **지속적 통합 ( `CI` : `Continuous Integration` )**  [REST API-Versioning](/posts/spring-boot-3-spring-framework-6-section-12-rest-api-786652b2c3ea/)  
> > 。 `Versioning System`에 대한 새로운 코드를 작성하는 등의 변경 사항을 정기적으로 `Repository`에 `Commit`하여 통합함으로써 모든 사람에게 동일 작업 기반을 제공.

> **`Mockito` 실습**
>
> > **`Mockito` Dependency 정의**
> >
> > ```xml
> > <dependency>
> >     <groupId>org.mockito</groupId>
> >     <artifactId>mockito-core</artifactId>
> >     <scope>test</scope>
> > </dependency>
> > ```

> > **`Mockito`를 활용한 Test를 수행할 Dependecy가 존재하는 `Java Class` 생성 후 Method 구현**  
> > 。`src/main/java/하위패키지`에 위치
> >
> > ```java
> >   // src/main/java/com/wjdtn747/rest/webservices/mockito_test/findMaxValue.java
> > interface DataService{
> >     int[] retrieveAllData();
> > }
> > public class findMaxValue {
> >     DataService dataService;
> >     // Constructor-based Dependency Injection
> >     findMaxValue(DataService dataService){
> >         this.dataService = dataService;
> >     }
> >     public int findMaxValueFromData() {
> >         int[] data = dataService.retrieveAllData();
> >         int maxvalue = Integer.MIN_VALUE; // 초기값 설정
> >         for (int value : data) { // data 배열의 요소를 하나씩 추출하여 value 변수로 인가
> >             if (value > maxvalue) {
> >                 maxvalue = value;
> >             }
> >         }
> >         return maxvalue;
> >     }
> > }
> > ```
> >
> > 。 해당 Class에서 `DataService interface`의 instance에 **생성자의존성주입**을 수행하므로 `dependency`가 구현됨.  
> > ▶ 의존성주입을 구현하지 않으면 해당 instance에서 **`java.lang.NullPointerException` 오류 발생**.
> >
> > `integer.MIN_VALUE` :  
> > 。`Java`의 정수형 `int type`이 가질 수 있는 가장 작은값을 지시하는 상수.
>
> > **`Stub`으로 `Java Class Method`를 Testing하는 `Java Test Class` 생성 및 `Test Method` 구현**  
> > 。`src/main/java/하위패키지경로`의 `Java Class`와 동일한 `src/main/test`의 하위package경로에 `Test Class` 생성 후 `Test Method` 생성.
> >
> > 。`Test Method`에서 `Java Class` instance 생성 시 해당 Class의 의존성주입으로 인해 생성자에 `DataService interface`의 instance를 넣어야하므로, **`DataService interface` 역할을 가상으로 수행할 `Stub`을 생성**.
> >
> > ```java
> >     // src/test/java/com/wjdtn747/rest/webservices/mockito_test/findMaxValueTest.java
> > import org.junit.jupiter.api.*;
> > import static org.junit.jupiter.api.Assertions.*;
> > class findMaxValueTest {
> >     @Test
> >     void test(){
> >         findMaxValue findMaxValue = new findMaxValue(new DataServiceStub());
> >         int result = findMaxValue.findMaxValueFromData();
> >         assertEquals(9,result);
> >     }
> > }
> > class DataServiceStub implements DataService{
> >     @Override
> >     public int[] retrieveAllData(){
> >         return new int[]{1,2,3,4,5,6,7,8,9};
> >     }
> > }
> > ```
> >
> > 。`DataService interface`의 역할을 가상으로 수행하기위한 `Stub` 생성 시 원본 interface를 상속하고 기본 Method를 구현한 Class를 구현.  
> > ▶ `Stub`은 **사전에 고정된 정의된 행동을 수행하는 가짜 객체**로서 해당 Method가 실행될 내용을 사전에 정의하여 정의된 행동을 수행하도록 설정.
>
> > **`Mock`으로 `Java Class Method`를 Testing하는 `Test Method` 구현**  
> > 。`mock( Dependency대상.class )`으로 해당 `DataService interface`의 역할을 가상으로 수행할 `Mock instance`를 생성
> >
> > 。`when( Mock객체.실행할 Method ).thenReturn(해당 Method가 반환값)`을 통해 `DataService interface`에 구현 Method `retrieveAllData()` 를 실행 시 반환값을 설정.  
> > ▶ `Mock`은 dummy객체로 구현하지 않으면 `Null`을 반환.  
> > ▶ `stub`의 다른 반환값을 설정하기위해서 `Class`를 하나 더 생성해야하는 불편함을 해결할 수 있다.
> >
> > ```java
> > 	@Test
> >     void test2(){
> >         // DataService interface의 Mock instance 생성
> >         DataService dataServiceMock = mock(DataService.class);
> >         // Mock의 retrieveAllData() method 실행 시 반환값을 정의.
> >         when(dataServiceMock.retrieveAllData()).thenReturn(new int[] {1,2,3,4,5,6,7,8,9});
> >         findMaxValue findMaxValue = new findMaxValue(dataServiceMock);
> >         int result = findMaxValue.findMaxValueFromData();
> >         assertEquals(9,result);
> >     }
> > ```

> > **Annotation으로 구현된 `Mock`으로 `Java Class Method`를 Testing하는 `Test Method` 구현**
> >
> > ```java
> > @ExtendWith(MockitoExtension.class)
> > class findMaxValueTest {
> >     // Mock 객체 생성
> >     // DataService dataServiceMock = mock(DataService.class); 와 같은역할 수행
> >     @Mock
> >     private DataService dataServiceMock;
> >     // dataServiceMock이 의존성 주입.
> >     // findMaxValue findMaxValue = new findMaxValue(dataServiceMock); 와 같은 역할 수행.
> >     @InjectMocks
> >     private findMaxValue findMaxValue;
> >     @Test
> >     void test3(){
> >         when(dataServiceMock.retrieveAllData()).thenReturn(new int[] {1,2,3,4,5,6,7,8,9});
> >         int result = findMaxValue.findMaxValueFromData();
> >         assertEquals(9,result);
> >     }
> > ```
> >
> > 。`@Mock`으로 `DataService Interface`의 `Mock instance` 생성.  
> > 。`@InjectMocks`로 테스트대상 객체인 `findMaxValue` instance에 `Mock instance`를 의존성주입.  
> > 。`@ExtendWith(MockitoExtension.class)`를 `Test Class`에 선언하여 `Mockito Annotation`을 사용할 수 있도록 설정.
>
> > **`Mockito` 실습**
> >
> > > **하나의 반환값이 필요한 경우**
> > >
> > > ```java
> > > import java.util.List;
> > > import static org.junit.Assert.*;
> > > import static org.mockito.Mockito.when;
> > > @ExtendWith(MockitoExtension.class)
> > > class findMaxValueTest {
> > >     // mock(List.class) 와 동일
> > >     @Mock
> > >     List listMock;
> > >     @Test
> > >     void test(){
> > >         // Mock객체.size() 요청 시 Null이 아닌 3을 반환하도록 설정.
> > >         when(listMock.size()).thenReturn(3);
> > >         assertEquals(3, listMock.size());
> > >     }
> > > }
> > > ```

> > > **여러개의 반환값이 필요한 경우**
> > >
> > > ```java
> > > import java.util.List;
> > > import static org.junit.Assert.*;
> > > import static org.mockito.Mockito.when;
> > > @ExtendWith(MockitoExtension.class)
> > > class findMaxValueTest {
> > > 	@Mock
> > >     List listMock2;
> > >     @Test
> > >     void test2(){
> > >         when(listMock2.get(0)).thenReturn(3).thenReturn(4).thenReturn(5);
> > >         assertEquals(null, listMock2.get(1));
> > >         assertEquals(3, listMock2.get(0));
> > >         assertEquals(4, listMock2.get(0));
> > >         assertEquals(5, listMock2.get(0));
> > >         assertEquals(5, listMock2.get(0));
> > >     }
> > > }
> > > ```
> > >
> > > 。각각 반복해서 `listMock2.get(0)` 호출 시 `3` , `4` , `5` , `5` 도출.  
> > > 。`listMock2.get(1)` 호출 시 `null` return.  
> > > ▶ **``when(listMock2.get(Mockito.anyInt())).thenReturn(3).thenReturn(4).thenReturn(5);``** 을 설정할 경우, `listMock2.get(1)` 호출 시 `3`을 return.