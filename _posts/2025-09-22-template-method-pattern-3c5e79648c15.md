---
title: '행위패턴 : 템플릿 메소드 패턴 ( Template Method )'
date: 2025-09-22 23:22:08 +0900
categories:
- 객체지향 / 디자인 패턴 / 웹아키텍처
tags: []
permalink: /posts/template-method-pattern-3c5e79648c15/
math: true
render_with_liquid: false
velog_id: 16ab3316-ed0b-4df8-a96c-7edd2320cfe6
last_modified_at: 2026-12-18 02:15:02 +0900
image:
  path: /assets/images/velog/cc4e21f82b42326bb4485157a80423f8a804635ff7ee6eb5ea276830c466eb65.png
fa50_velog: true
fa50_links: {"Java-JDBC-Template": "/posts/java-jdbc-template-a58469390226/"}
---
>**`템플릿 메소드 패턴` ( Template Method Pattern )**
。여러 `클래스`에서 `공통`으로 사용하는 `메서드`를 `템플릿화`하여 `부모 클래스`에서 `뼈대`로서 정의하고 `자식 클래스`에 `메서드 오버라이딩`을 통해 용도에 맞게 각각 다르게 구현하는 `디자인 패턴`
▶ 변하지 않는 기능(`템플릿`)은 `부모 클래스`에 구축하고, 변경되는 기능은 `자식 클래스`에서 구현
<span>
  。대표적으로 [JdbcTemplate](https://velog.io/@wjdtn747/Java-JDBC-Template)이 존재
<span>
 。 `상속`하는 `자식클래스`에서 `뼈대` 역할의 `템플릿 메소드`에 해당하는 `메소드`는 변경하지않고 다른 `추상메소드`를 `메소드 오버라이딩`을 통해 `알고리즘`을 `구체화`하여 재정의하여 구현
    ▶ `템플릿 메소드`에 정의된 `알고리즘 뼈대`를 수정하지않고 그대로 이행하며 세부내용만 재정의. 
<span>
  。 **반드시 `추상클래스` 내부에 `final`을 선언한 `템플릿 메소드`를 정의**하여 `메소드 오버라이딩`을 통한 수정을 방지
  <span>
。`추상클래스`의 `템플릿 메소드`는 `알고리즘 뼈대`만 정의하는 용도로서 실행할 `단계`( 다른 `메소드` )를 정의
  ▶ `자식클래스`에서 `메소드 오버라이딩`이 수행될 `메소드`는 `추상메소드`로 선언하고 , `템플릿 메소드`처럼 수정이 되면 안되는 `메소드`는 그냥 `메소드`로 선언
  <br>
  >- **`템플릿 메소드 패턴`의 구조**
  ![](../images/cc4e21f82b42326bb4485157a80423f8a804635ff7ee6eb5ea276830c466eb65.png)
>。**`템플릿 클래스` ( Template Class )** 
    `Abstract Class`로 정의하고 내부에 `템플릿 메소드` 역할의 `메소드`와 내부단계를 정의할 `추상메소드`를 구현
    <SPAN>
   。**`템플릿 메소드` ( Template Method )** : 
    ▶ 내부에 실행할 단계를 `템플릿`으로서 정의하며 `자식클래스`에서도 정해진 `템플릿`대로 반드시 실행되도록 `메소드 오버라이딩`을 방지하기위해 `final` 선언한 `일반 메소드`로 선언
  <span>
  。**`구체화 클래스`** : 
    내부 단계 역할의 `추상 메소드`들을 `메소드오버라이딩`을 통해 재정의하여 `구체화`를 수행
    <span>
>。 **`클라이언트`** : 
     `템플릿클래스 c = new 구체화된자식클래스();` 의 `업캐스팅` 형태로 `템플릿클래스 객체`를 생성해서 활용
      ▶ `자식클래스`에서 `템플릿 클래스`를 `상속`하여 동일한 `카테고리` 내에 있으므로 `업캐스팅`이 가능
      ▶ `템플릿클래스 객체`를 통해 `템플릿 메소드`를 실행하여 `자식클래스`에서 `구체화`된 `알고리즘`을 정해진 `템플릿`대로 실행
      >> **`템플릿메소드` 실제 용례**
      。`단계`에 따른 `조건문`을 통해 `파일`을 로드한 다음 `파일형식`이 올바른지 판단하는 용도로서 사용가능
      >>```java
public final void TemplateMethod(){
		loadData(data);
		if (isValidData(data)) {
			processData(data);
			saveData(data);
		} else {
			System.out.println("데이터 오류로 인한 중단");
		}
	}
      >>```
      
      
      
 > **`템플릿 메소드 패턴` 예시**
    >```java
// 추상클래스
abstract class Template{
	// 템플릿 메소드 : 
	// 자식클래스에서 메소드 오버라이딩을 통한 수정이 불가능하고
	// 단계가 고정되어 정해진 템플릿대로 반드시 실행
	final void TemplateMethod(){
		act1(); // 단계 1
		act2(); // 단계 2
		act3(); // 단계 3
	}
	// 단계를 정의할 메소드
	void act1() {} // 자식클래스에서 메소드 오버라이딩 불가능
	abstract void act2(); // 자식클래스에서 메소드 오버라이딩 가능
	abstract void act3(); // 자식클래스에서 메소드 오버라이딩 가능
}
// 구체화 자식클래스 : 템플릿 클래스의 추상메소드를 메소드오버라이딩하여 구체화
class SpecializationClass1 extends Template{
	void act2() {
		// 재정의
	}
	void act3() {
		// 재정의
	}
}
class SpecializationClass2 extends Template{
	void act2() {
		// 재정의
	}
	void act3() {
		// 재정의
	}
}
// 클라이언트
public class testcase1  {
	public static void main(String[] args) {
		// 템플릿 클래스 객체 생성 및 템플릿 메소드 실행
		Template c = new SpecializationClass1();
		c.TemplateMethod();
	}
}
      >```