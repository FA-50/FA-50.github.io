---
title: Spring Security - @EnableMethodSecurity , @PreAuthorize , @PostAuthorize ,
  @Secured , @RolesAllowed
date: 2025-11-18 21:47:28 +0900
categories:
- Spring Security
tags: []
permalink: /posts/spring-security-enablemethodsecurity-preauthorize-postauthorize-secure-54849dfcaf03/
math: true
render_with_liquid: false
velog_id: 7c75d042-a39f-40d0-8862-8b2f8aed8435
last_modified_at: 2026-12-20 03:51:45 +0900
---

 > **`@EnableMethodSecurity`** : **`Method Security`**
。`Spring Security 6`에서  `Method Security`를 활성화하는  `어노테이션`
        ▶ 주로 **`@Configuration`에 선언**하여 개별 Method에 대해 `Method Security`를 활성화하여 `접근제어`를 적용.
        <span>
 。`@Configuration` 외 `@Component` 등의 `Spring Bean`에 선언하여 사용도 가능
   <span>
  。선언된 `@Configuration Class`의 설정을 기반으로 `Spring Bean`( `@Service Class` 등 )의 `메서드 호출 시점`에서 `Spring Security`에 의해 `권한`의 `검증`을 수행하는 `어노테이션`
        <span>
        。 기존 `@EnableGlobalMethodSecurity`를 대체하여 더 유연하고 강력한 기능을 제공.
          <span>
      。해당 `Annotation`을 선언하는 경우 `@PreAuthorize` , `@PostAuthorize` , `@Secured` , `@RolesAllowed` 등의 `Method 보안 Annotation`을 선언가능.
            <br>
>- **Method 보안 활성화 : `@PreAuthorize`**
>```java
@RestController
// Method 보안 Annotation를 선언할 수 있도록 @EnableMethodSecurity 선언.
@EnableMethodSecurity(prePostEnabled = true)
public class Security_Filter_Chain {
    private List<Todo> TODOS =   new ArrayList<>(List.of(new Todo("wjdtn1", "UOS"),
            new Todo("wjdtn2","KHU")));
    @GetMapping(path="/user/{username}/todos")
    // Application의 Authentication instance에 "ROLE_USER"의 역할이 존재 및 
    // 해당 instance의 username과 URL의 PathVariable로 전달되는 username이 일치해야 접근 가능.
    @PreAuthorize("hasRole('USER') and #username == authentication.name")
    public List<Todo> returnTodos(@PathVariable String username){
        return TODOS;
    }
}
>```
 。`@PreAuthorize`를 사용하기위해 `@EnableMethodSecurity(prePostEnabled = true)`를 선언.
            <span>
。`@PreAuthorize`에 의해 접근수준이 제한된 `Contoller Method`에 접근하기 위해 `SecurityContextHolder`에 저장되어 인증된 현재 로그인된 사용자정보( `credentials`, `principal`, `authorities` )를 포함하는 완전한 **`Authentication instance`의 `authorities`가 `"ROLE_USER"`의 권한을 포함해야하며** **`Authentication instance`의 `principal`의 `username`와 `URL`의 `PathVariable`로 전송된 `username`과 일치**하는 경우  Method에 접근허용.
 ![](/assets/images/velog/ef6ec4956d05e5bed23da23596cbf884b178ed27380ed1358d83eec8108a9bff.png)
▶ `"ROLE_USER"`를 포함하면서 `username`이 `wjdtn2`로서 생성된 `JWT Token`을 `HTTP Request`의 `Authentication Header`에 포함 및 해당 `username`을 `URL Parameter`로서 포함하여 `@PreAuthorize`로 보호된 `Controller Method`로 API 호출 시 정상적인 반환값을 도출.
![](/assets/images/velog/92e7ba2fafba4a62a8c6394d2d95b110398bfbf21e683ea7afdff92236942596.png)
。`JWT Token`과 다른 `username`을 `URL Parameter`로서 포함하여 `Controller Method`로 API 호출 시 403오류 발생.
    ▶ **현재 `HTTP Request`에 포함된 `JWT`의 `username`이 일치하는 사람의 경우에만 Controller Method에 접근하도록 제한이 가능**
              
              
> **`Method 보안 Annotation`**
          。선행적으로 **`@Configuration Class`에 `@EnableMethodSecurity`가 선언**된 후 `Method`에 `어노테이션`을 선언하여 해당 `Method`를 호출 시 `인증`에 대한 `검증`응 수행
      ▶ 현재는 `@PreAuthorize`와 `@PostAuthorize`를 주로 사용.
              <span>
            。 `@Secured`의 경우 `@EnableMethodSecurity(securedEnabled = true)` , 
            `@RolesAllowed`의 경우 `@EnableMethodSecurity(jsr250Enabled = true)` 선언이 선행적으로 필요.


>**`@PreAuthorize(SpEL)`** : 
            。`Method 실행 전`의 `권한`을 검사하는 `어노테이션`
                <span>
            。`SpEL` ( Spring Expression Language )를 사용하여 `권한조건`을 설정.
<span>
。`SecurityContextHolder`에 `Authentication 구현체`가 없는 경우 ``AuthenticationCredentialsNotFoundException 예외``가 발생 
                <span>
 。`@PreAuthorize`를 사용하기전에 `Web Security @Configuration 클래스`에 `@EnableMethodSecurity(prePostEnabled = true)`를 선언해야함.
>```java
@PreAuthorize("hasRole('USER') and #username == authentication.name")
    public List<Todo> returnTodos(@PathVariable String username){
        return TODOS;
    }
>```
 ▶  `SecurityContextHolder`에 저장되어 인증된 현재 로그인된 사용자정보( `credentials`, `principal`, `authorities` )를 포함하는 완전한 **`Authentication instance`의 `authorities`가 `"ROLE_USER"`의 권한을 포함해야하며** **`Authentication instance`의 `principal`의 `username`와 `URL`의 `PathVariable`로 전송된 `username`과 일치**하는 경우  Method에 접근허용.
<br>
 >- **`@PreAuthorize("#currentId == authentication.principal.id")`**
        。`void deleteAccount(UUID currentId);`에서 `currentId`가 현재 `SecurityContext`에 등록된  `Authentication 구현체`에 등록된 `authentication.principal.id`랑 동일한 경우 허용
▶ `조건문 불일치`가 발생하는 경우, `IllegalArgumentException`가 발생
                  <br>
>- **`@PreAuthorize("hasRole('SUPERADMIN')")`**
      。현재 `SecurityContext`에 등록된 `Authentication 구현체`의 `authorities = ROLE_SUPERADMIN`인 경우 허용
▶ 위반하는 경우 `AuthorizationDeniedException 예외`가 발생
                  <br>
 >- **`@PreAuthorize("hasAnyRole('ADMIN', 'SUPERADMIN')")`**
      。현재 `SecurityContext`에 등록된  `Authentication 구현체`의 `authorities = ROLE_ADMIN, ROLE_SUPERADMIN`인 경우 허용
▶ 위반하는 경우 `AuthorizationDeniedException 예외`가 발생
<br>
>- **`@PreAuthorize("isAuthenticated()")`**
。`인증`이 수행되어 `Security Context Holder`에 `Authentication`이 등록된 `사용자`의 경우 허용
▶ `위배` 시 `AuthenticationCredentialsNotFoundException 예외`가 발생
                  
                  
                  
                  
 > **`@PostAuthorize(SpEL)`** : 
            。Method 실행 후 반환값을 기반으로 접근을 제어하도록 선언하는 `Annotation`
              ▶ 주로 반환된 객체를 기반으로 권한을 확인 시 선언하여 활용.
>```java
@PostAuthorize("returnObject.owner == authentication.name")
public Order getOrder(Long orderId) {
    return orderService.findById(orderId);
}
>```
▶ Method 실행 후 반환된 `Order` instance의 `Order.owner` field가 현재 `HTTP Request`의 사용자인증정보의 `Autication` instance의 `authentication.name`와 동일한 경우 접근을 허용.

> **`@Secured("ROLE_권한명")`**
      。특정 `Role`을 기반으로 접근을 제어하는 Annotation
      ▶ 선행적으로 Class에 `@EnableMethodSecurity(securedEnabled = true)` 이 선언되야 한다.
            <span>
      。**`@PreAuthorize`와 달리 기능이 제한적이며 `SpEL`을 사용 불가능.**
       ex) `@Secured("ROLE_ADMIN")` : 
            ▶ 해당 Method는 `"ROLE_ADMIN"`의 권한을 가진 사용자만 접근허용하는 `Annotation`.
            <span>
          `@Secured({"ROLE_USER", "ROLE_ADMIN"})`
           `"ROLE_USER"` 또는 `"ROLE_ADMIN"`의 권한을 가진 사용자만 접근허용하는 `Annotation`.

> **`@RolesAllowed("ROLE_권한명")`**
            。`JSR-250`의 `어노테이션`으로서 `@Secured`와 유사한 역할을 수행.
              ▶ 선행적으로 `@Configuration Class`에 ``@EnableMethodSecurity(jsr250Enabled = true)``이 선언되야 한다.
              <span>
           。**`@PreAuthorize`와 달리 기능이 제한적이며 `SpEL`을 사용 불가능.**
          ex) `@RolesAllowed({"ROLE_USER", "ROLE_ADMIN"})`
           `"ROLE_USER"` 또는 `"ROLE_ADMIN"`의 권한을 가진 사용자만 접근허용하는 `Annotation`.