---
title: Spring Boot - Profile ( @Profiles, @ActiveProfiles )
date: 2025-10-18 19:52:25 +0900
categories:
- Spring Boot
tags: []
permalink: /posts/spring-boot-profile-configurationproperties-441097acea69/
math: true
render_with_liquid: false
velog_id: a3486c29-ee0c-4494-87a9-980ee9213438
last_modified_at: 2026-12-15 12:40:22 +0900
image:
  path: /assets/images/velog/46320b2808c2e1bef1c4622f3ab25906fa06df3b1d16d6a870f77f91779b2b4e.png
---

>**`Profiles`**
。`어플리케이션`의 다양한 `환경`(Environments) 별 `설정`(Configuration)을 제공하는 기법.
▶ 각 `환경`에 대한 별도의 `profile`을 생성하여 `profile` 별 다른 `Configuration`을 제공
<span>
。`application-환경명.yml`의 `환경`을 사용하도록 설정 시 기존 `application.yml`의 환경과 병합해서 환경이 구성
  ▶ **`application-환경명.yml`의 우선순위가 더 높다.**
<span>
。`어플리케이션`은  여러개의 `yml 파일`을 생성하여 `환경`별 `Profile`을 정의할 수 있음.
  ▶ **`profile` 양식 : `application-환경명.yml`**
  ▶ `Spring`은 `bootstrap.yml -> application.yml -> application-프로필.yml`순으로 `설정파일`을 읽는다.
   <span>
 。`Spring Boot` 는 활성화된 `Profile`(`application-{profile}.yml`)을 다음 위치에서 찾음
▶ `src/main/resources`, `src/test/resources`
ex) ![](/assets/images/velog/523de02ade3af71216b57f3331c04fb6533630cc4dbc09fd18246d285f5326e8.png)
 。 `Dev Environments`는 `Dev DB`와 통신하며 , `Test Environments`는 `Test DB`와 통신
▶ `Profile`을 통해 각개 다른 `환경`에 대해 다른 `Configuration`을 제공
<br>
> **`프로필`로 설정하는 `환경`( Environment ) 종류**
 >- **`local`** : `로컬 서버`
  。현재 `개발자`의 `로컬컴퓨터` 환경
  <br>
 >- **`dev`** : `개발서버`
  。`개발자` 간 `운영서버`로 `배포` 전 `테스트` 목적으로 활용
  <br>
 >- **`qa`** : `품질검증서버`
  。실제 `운영환경`과 동일한 환경에서 최종 테스트를 수행
  <br>
>- **`prod`** : `운영서버`
  。실제 `클라이언트`들이 사용하는 `서버`
  <br>
  >- **`test`** : `테스트서버`
  。`테스트`를 수행하는 환경
  
  
>실습 : **`dev 환경`의 `로깅수준`을 `trace` , `prod 환경`의 `로깅수준`을 `info` 수준으로 설정해보기**
。profile 양식 : **`application-환경명.yml`**
 ▶ `src/main/resources`에 각 `환경`에 맞는 `프로필`을 각각 생성하여 property을 명기하여 각 `환경` 별 `Configuration`을 설정.
```yml
# application.yml
spring:
  profiles:
    active: dev
logging:
  level:
    org:
      springframework: debug
```
```yml
# application-dev.yml
logging:
  level:
    org:
      springframework: trace
```
```yml
# application-prod.yml
logging:
  level:
    org:
      springframework: info
```
。 각 `profile`의 `로깅수준`을 설정.
▶ `dev 환경`의 `프로필`을 활성화하여 `configuration`으로 구성하도록 설정
![](/assets/images/velog/24ab5888ffc00c9a55dd329c9300a80ed349499e3eca8dd6b43a66ebea370589.png)
▶ `dev 환경`의 `프로필`에 정의된 `TRACE` 수준으로 `로깅`


  > **특정 `환경`의 `프로필`을 `활성화`하는 방법**
 >- **`spring:profiles:active: 환경명`** : 
 >```yml
 spring:
  profiles:
    active: dev
 >```
  。`application.yml 파일`에서 특정 `환경`의 `profile`( `application-prod.yml` )을 `active` 상태로 설정하여 `configuration`을 사용하도록 설정.
▶  `profile`을 설정하지 않으면 `application.yml`에 정의된 `configuration`을 사용.
        <span>
。 특정 `환경`의 `profile`( = `prod`)을 `active`하도록 설정 시 **`application.yml`과 `application-prod.yml`의 `configuration`이 병합**
    ▶ 이때 `application-prod.yml`의 우선순위가 더 높다.         
   <br>
   >- **`Intellij` : 
      `edit configurations - > Active profiles`**
  。해당 `Active profiles` 부분에 `환경명`을 입력 시 해당 `환경`의 `프로필`이 활성화
   ![](/assets/images/velog/46320b2808c2e1bef1c4622f3ab25906fa06df3b1d16d6a870f77f91779b2b4e.png)
     <br>
 >- **`환경변수`로 제어**
   。 `운영서버`로 `배포`하기위해 `JAR 빌드` 시 `환경변수`를 통해 `환경`을 `prod`로 설정하여 `빌드`
 ex )  `java -jar -Dspring.profiles.active=prod -Ddb.url=~~~~ -Ddb.schema=~~~ xxx.jar`
          
          
          
          
          
          
          
          
  > **`@Profile`**
。특정 `환경`( `dev`, `qa` 등 )의 `프로필`이 `활성화`된 경우에만 선언된 `Spring Bean`을 등록하도록 조건을 설정하는 `어노테이션`
  ▶ `Spring Bean`으로 등록할 `클래스`에 선언
 >```java
@Component
@Profile({"test", "qa"})
class Runner implements CommandLineRunner {
	private MappedByConfig mc;
	public Runner(MappedByConfig mc) {
		this.mc = mc;
	}
	public void run(String[] args) {
		System.out.println(mc.toString()); // id=1, name=lee, age=28
	}
}
 >```
  ▶ `qa`, `test` `환경`의 `프로필`인 경우에만 `Spring Bean`으로 등록하여 `CommanLineRunner` 실행
          <br>
 >- **선언방법**
 **`@Profile("환경명")`** : 
    。해당 `환경`의 `프로필`이 `활성화`된 경우 `Spring Bean`으로 등록
          <span>
   **`@Profile({"환경명1", "환경명2", ... })`** : 
    。정의된 `환경`의 `프로필`이 `활성화`된 경우 `Spring Bean`으로 등록
            <span>
    **`@Profile("!환경명")`**
    。해당 `환경`의 `프로필`이 `활성화`되지 않은 경우 `Spring Bean`으로 등록
              
              
              
> **동일한 `인터페이스`를 갖는 `구현체`가 `Spring Bean`에 등록된 경우 특정 `활성화`된 `프로필`에 따라서 특정 `구현체`가 `Spring Bean`으로 등록되도록 설정하여 `의존성주입`이 되도록 설정**
>```java
interface ProfileService {
	void printProfile();
}
@Profile("dev")
@Service
class DevProfileService implements ProfileService {
	@Override
	public void printProfile() {
		System.out.println("dev Profile Service Active.");
	}
}
@Profile("local")
@Service
public class LocalProfileService implements ProfileService {
	@Override
	public void printProfile() {
		System.out.println("local Profile Service Active.");
	}
}
>```
 ▶ 다음처럼 `활성화`한 `프로필`에 따라 특정 `Service Class`를 `Spring Bean`으로 등록하도록 하여 동일 `구현체` 간 `의존성 주입`의 충돌발생을 방지

> **`@ActiveProfiles("환경명")`**
   。`Spring`에서 `Test`를 수행 시 활성화할 `Profile`을 지정하는 `어노테이션`
     ▶ 주로 `Test`를 수행 시 `Test 환경`에서 사용할 `Datasource` 등 `DB 환경설정`을 정의하는 `Profile`로 전환하는 용도로 사용
     <span>
     。`src/test`의 `Test Class`에 `클래스레벨`에 선언
>```java
@DataJpaTest
@ActiveProfiles("test")
class ProductRepositoryTest {
}
>```
 。 다음 `Test Class`의 `Test method` 실행 시 `application-test.yml`에 정의된 `DB 환경설정`을 기반으로 해당 `DB`에서 `JPA`를 통해 `Transaction Test`를 수행
       
       
 > **`Environment`** : `org.springframework.core.env`
       。`어플리케이션` 구동 시의 현재 `프로필`에 대한 정보를 제공하는 `클래스`
      <span>
       。`Spring Bean`으로서 `Spring Context`에 사전에 등록되어있으므로 `필드`에 `객체` 선언 및 `의존성 주입`하여 사용
       <br>
>- **`Environment객체.getActiveProfiles()`**
        。현재 `활성화`된 `프로필`들의 명칭을 `String[]`로 반환