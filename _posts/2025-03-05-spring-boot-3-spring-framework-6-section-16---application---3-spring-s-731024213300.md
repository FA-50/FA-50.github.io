---
title: 'Spring Boot 3 & Spring Framework 6 - Section 17 : 풀스택 Application 실습 #3 -
  Spring Security 구현 및 JWT Token'
date: 2025-03-05 11:27:34 +0900
categories:
- Udemy학습-Spring & React
tags: []
permalink: /posts/spring-boot-3-spring-framework-6-section-16---application---3-spring-s-731024213300/
math: true
render_with_liquid: false
velog_id: fa4a4870-a649-45d0-8d3e-66f6622f8e0b
last_modified_at: 2026-11-28 11:06:13 +0900
image:
  path: /assets/images/velog/77e81801c62ef70cf1b5ef3f2e3a7aed728605c56544cd469464b9718f8bd984.png
---

> > **Spring Security 학습 내용**  
> > 。[로그인 양식 하드코딩](/posts/spring-boot-3-spring-framework-6-section-7-ba0bb45c846c/)  
> > 。[Session , Cookie , Token 관련](/posts/velog-92e3950cc2f5/)  
> > 。[MVC , Spring MVC](https://velog.io/@wjdtn747/Spring-Boot-3-Spring-Framework-6-%EC%A4%91%EA%B0%84-%EC%A0%95%EB%A6%AC)  
> > 。[Spring Security - 1 : 로그인 양식 사용 설정](/posts/spring-boot-3-spring-framework-6-section-9-c311cbdcb52b/)  
> > 。[Spring Security - 2 : Filter Chain 관련 설정](/posts/spring-boot-3-spring-framework-6-section-9-5ihrz0nl-a2ca3e5d83f6/)  
> > 。[Spring Security - 3 : 간단한 활용예제](/posts/spring-boot-3-spring-framework-6-section-16---application---3-spring-s-731024213300/)  
> > 。[Spring-Security - 4 : Token을 활용한 REST API Authentication](/posts/spring-boot-3-spring-framework-6-section-16---application---3-spring-s-731024213300/)  
> > 。[Spring Securty - 기초 및 원리](/posts/spring-boot-3-spring-framework-6-section-18-spring-security-ea6a550635d8/)
>
> > **`Spring Security`를 이용하여 Application에서 사전에 구축한 `REST API`에 `Authentication` 적용**  
> > 。Application에 `Authentication`을 구현한 이후에는 `JWT`를 사용하여 인증을 수행한 후 `REST API`를 사용.
> >
> > > **`Spring Security` dependency 정의** [Spring Security 적용](/posts/spring-boot-3-spring-framework-6-section-9-c311cbdcb52b/)  
> > > 。`Maven`의 경우 `pom.xml`에 정의 후 reload.
> > >
> > > ```xml
> > > <dependency>
> > >             <groupId>org.springframework.boot</groupId>
> > >             <artifactId>spring-boot-starter-security</artifactId>
> > >         </dependency>
> > > ```

> > > **개발용 자격증명의 Username과 Password 변경**  
> > > 。`application.properties`에 다음 구문을 추가.
> > >
> > > ```
> > > spring.security.user.name=user123
> > > spring.security.user.password=pw456
> > > ```
> > >
> > > 。해당 구문 추가 후 로그인 시 변경된 개발용 자격증명에 로그인이 가능.
> >
> > > **`SecurityFilterChain`의 전반적인 Configuration 설정.** [ SecurityFilterChain ](/posts/spring-boot-3-spring-framework-6-section-9-5ihrz0nl-a2ca3e5d83f6/)  
> > > 。`@Configuration`를 선언한 Class에서 `HttpSecurity` instance를 매개변수로하여 `SecurityFilterChain` type의 `Spring Bean instance`를 생성 및 return하는 `@Bean method`를 구현.  
> > > ▶`HttpSecurity` instance에관련 Configuration을 설정 후 `HttpSecurity객체.build()`로 `SecurityFilterChain` instance를 생성
> > >
> > > ```java
> > > import org.springframework.context.annotation.Bean;
> > > import org.springframework.context.annotation.Configuration;
> > > import org.springframework.security.config.Customizer;
> > > import org.springframework.security.config.annotation.web.builders.HttpSecurity;
> > > import org.springframework.security.config.http.SessionCreationPolicy;
> > > import org.springframework.security.web.SecurityFilterChain;
> > > @Configuration
> > > public class pgSecurityConfiguration {
> > >     @Bean
> > >     public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
> > >         // 모든 HTTP Request 중 인증된 HTTP Request에 대해 승인처리 설정
> > >        return http.authorizeHttpRequests(
> > >                 auth->auth.anyRequest().authenticated()
> > >         )
> > >         // 인증되지않은 HTTP Request에 대해 Authorization Header를 요구.
> > >         .httpBasic(Customizer.withDefaults())
> > >         // Session을 stateless 상태
> > >         .sessionManagement(
> > >                 session->session.sessionCreationPolicy(SessionCreationPolicy.STATELESS)
> > >         )
> > >         // CSRF 비활성화
> > >         .csrf(csrf->csrf.disable())
> > >         // SecurityFilterChain instance 생성
> > >          .build();
> > >     }
> > > }
> > > ```
> > >
> > > 。`HttpSecurity` instance에 대해 일일이 설정하지않고, 연쇄적으로 설정을 구현하여 return.
> > >
> > > 。**인증이 된 모든 `Http Request`에 대해 승인**  
> > > ▶ `Spring Application`에 전달되는 모든 `HTTP Request`에 대해서 인증된 `HTTP Request`에 대해서만 승인.
> > >
> > > 。**인증되지않은 `HTTP Request`에 대해 Authorization Header를 요구**  
> > > ▶ `Authorization Header` 요구 시 `Basic Authentication` 도출.  
> > > **`Basic Authentication`** : 웹브라우저의 인증 팝업으로 `Authorization Header`의 `ID/PW` 입력 기능 제공.
> > >
> > > 。 **`Stateless` Session 설정.**  
> > > `Spring Security`가 `Session`을 사용하지 않도록 `Session Policy` 설정.  
> > > ▶ **주로 `JWT Token`을 활용하는 `REST API` Authentication 구현 시 사용.**
> > >
> > > 。 **`CSRF protection` 비활성화 설정**  
> > > `Session`이 존재하지 않는 경우( `Stateless` )에만 비활성화하며, `Session`이 존재하는 경우, 반드시 `CSRF protection`을 활성화해야한다.  
> > > ▶ Spring Security에서는 default로 `CSRF protection` 활성화로 설정되어있음.
>
> > **React에서 `Spring Application`의 `Spring Security`로 보호된 `REST API`를 호출하도록 설정하기**  
> > 。`Front-End Application`에서 `API` 호출 시 전송하는 `HTTP Request`에 `Spring`에 접근할 수 있는 `Authorization Header`를 포함하도록 설정.
> >
> > 。`React Application`에서 호출하는 `REST API`는 `Spring Security`에 의해 보호되어있음.  
> > ▶ `React Application`에서 해당 `REST API`를 호출할 수 있도록 설정
> >
> > > **`API`를 호출하는 `Axios` instance의 `property`에 `Authorization header`를 포함하기** [Axios](/posts/spring-boot-3-spring-framework-6-section-16---application---2-backend-f43ee0cb2779/)  
> > > 。`axios객체.get("URL" , { property })`  
> > > ▶ `{ property }`는 `기본 URL` , `Header` , `timeout` 등을 지정가능하며, 이는 사전에 `axios.create({ property })`를 통해 axios instance를 생성 활용 가능.
> > >
> > > ```java
> > > const apiClient = axios.create({
> > >   baseURL : "http://localhost:8080",
> > >   // axios instance에 기본 Header 설정
> > >   // axios instance를 이용해 API 호출시 해당 Header가 항상 포함.
> > >   headers: {                         
> > >     Authorization: "Basic dXNlcjEyMzpwdzQ1Ng==",
> > >   }
> > > })
> > > export const retrieveBean = (pathvariable) => apiClient.get(`/pg/hello-world-bean/${pathvariable}`);
> > > ```
> > >
> > > 。`headers`에 정의된 `{ }` 배열의 `Authorization`은 인코딩된 형태의 `Spring Security`에서 등록된 ID와 PW를 기입.  
> > > **`headers`** :  `HTTP Request`의 `header` 객체.  
> > > 。`Accept` , `Authorization` , `Content-Type` , `Origin` 등의 `HTTP Header`를 포함  
> > > 。`Authorization` : `JWT Token` , `HTTP Basic Auth`를 추가 시 사용.
> >
> > > **`Preflight Request`의 `OPTIONS HTTP Method`에 의해 발생하는 `Response to preflight request doesn't pass access control check: No 'Access-Control-Allow-Origin' header is present on the requested resource` 오류 해결**
> > >
> > > ![](/assets/images/velog/cd737e468b2df5552fcda8880735380fcfb950f8de0fe68989e36c91cbdc7108.png)
> > >
> > > ![](/assets/images/velog/77e81801c62ef70cf1b5ef3f2e3a7aed728605c56544cd469464b9718f8bd984.png)
> > >
> > > ![](/assets/images/velog/484e5b61f716058fda720c90513949d8ebce575494e1abebe7d874dcc743bb5b.png)
> > >
> > > 。`API`호출 시 `검사` - `Network` 에서 `OPTIONS Request Method`의 `Preflight Request`가 우선적으로 전송되는것을 확인 할 수 있으며, 이후 실제 `HTTP Request`가 전송되는것을 확인 가능.  
> > > ▶ 해당 `Preflight Request`의 `OPTIONS HTTP Method`가 `access control check`를 통과하지 못해 오류가 발생.
> >
> > > **`Spring Application`에서 `SecurityFilterChain`을 구현하는 `@Bean Method`의 `HttpSecurity` instance 에서 모든 Client에게 `OPTIONS HTTP Request`에 대한 Access를 허용하도록 설정**
> > >
> > > ```java
> > > http.authorizeHttpRequests(
> > >                 auth->auth.requestMatchers(HttpMethod.OPTIONS, "/**").permitAll()
> > >                         .anyRequest().authenticated()
> > >         )
> > > ```
> > >
> > > 모든 `URL Pattern`의 `OPTIONS HTTP Method` 방식의 인증된 `HTTP Request`는 모두 허용.  
> > > ▶  구현 시 `Preflight Request`의 `OPTIONS HTTP Method`가 접근허용 설정되어 오류가 발생하지 않는다.
> > >
> > > > **`Preflight Request`** :  
> > > > 。브라우저가 `CORS Policy`에 따라 Server에 실제 `HTTP Request`를 전달하기 전 사전에 확인용도로 `OPTIONS Request Method`를 사용하여 전달하는 Request. [ CORS ](/posts/spring-boot-3-spring-framework-6-section-9-c311cbdcb52b/)  
> > > > 。`Preflight Request`는 `CORS Policy`가 적용될때, 특정 조건을 만족 시 자동으로 발생.
> > >
> > > > **`Preflight Request` 발생 조건**  
> > > > 。다음 조건을 만족하는 경우 `Preflight Request` 발생.
> > > >
> > > > > **`Cross-Origin`** :  
> > > > > 。다른 URL의 출처( `Origin` )으로 요청 시 발생.
> > > >
> > > > > **`Simple Request`에 해당하지 않는 경우.**  
> > > > > 。`PUT` , `DELETE` 등의 `HTTP Method` 또는 `Authorization Header`를 포함 시 `Preflight Request` 발생.
> > > > >
> > > > > **`Simple Request`** :  
> > > > > 。`GET`, `HEAD` , `POST`의 `HTTP Method`만 사용.  
> > > > > 。`Content-Type`이 `application/x-www-form-urlencoded`, `multipart/form-data`, `text/plain` 중 하나  
> > > > > 。Custom Header ( `Authorization` , `X-Custom-Header` )가 없는 경우
> > >
> > > > **`OPTIONS Request Method`**  
> > > > 。`Server`의 특정 Resource에서 허용하는 `HTTP Method`를 물어보는 용도의 Request.  
> > > > ▶ `Client`에서 해당 `resource URL`에서 사용할 수 있는 `HTTP Method`가 무엇인지 묻는 용도로 활용됨.
> > >
> > > > **`Access Control Check`** :  
> > > > 。Client가 Application의 특정 `Resource`에 접근할 수 있는지를 확인하는 보안절차.  
> > > > ▶ 보안정책을 준수하고 권한이 없는 Client로부터의 Access를 차단하는 중요한 역할을 수행.
> >
> > > **`React` Application에서 ID와 PW 입력 시 `Spring`에 Access가 가능한 유효한 자격증명인지 확인 후 인코딩된 형태의 `Token`을 생성**  
> > > 。`React`에서 `ID` , `PW`를 입력 후 Form 제출 시 생성된 `Token`을 `Spring`의 `Authentication TEST` 용도의 API로 `HTTP Request`에 첨부하여 전송하여 `Spring`에 Access가 가능한지 확인 후 `React`에서 활용.  
> > > ▶ `Authentication`이 끝난 `Token`을 `React Context`에 보관하여 `REST API` 호출 시마다 `Context`로부터 `Token`을 가져오도록 설정.
> > >
> > > 。기존의 `Headers`의 `Authorization` 하드코딩된 `Token`을 로그인 시 생성되는 `Token`으로 대체.
> > >
> > > 。해당 과정은 `HTTP Basic Authentication` 방식을 사용하여 `Base64`로 생성한 `Base64코드`를 Token으로 임시활용.  
> > > ▶ `HTTP Basic Authentication`는 보안성이 존재하지 않으므로, 사용 X
> > >
> > > > **`Spring`에서 `Authentication TEST` 용도의 API 생성**  
> > > > 。`React`의 로그인 시 생성된 `Token`을 통해 `API`를 호출하여 `HTTP Request`의 `headers : { Authorization : "인코딩Token" }`에 포함된 `Token`이 유효한지 확인하는 용도
> > > >
> > > > ```java
> > > > // Authentication 용도의 API
> > > >     @GetMapping(path="/basicauth")
> > > >     public String basicAuthCheck(){
> > > >         return "Success";
> > > >     }   
> > > > ```
> > > >
> > > > 。 생성된 `Token`을 포함한 `HTTP Request`를 전송하여 API호출 시 `HTTP Response 200`을 받을 경우, `Token`은 유효.  
> > > > ▶ 틀린 `ID`, `PW`를 입력하여 생성한 `Token`을 포함하여 전송 시 `HTTP Response 401`가 반환되어 `Token`이 유효하지 않은것을 확인 가능.  
> > > > `401` : Resource에 유효한 자격증명이 없기 때문에 `HTTP Request`가 적용되지 않았음.
> > >
> > > > **`Spring`의 `Authentication TEST` 용도의 `API`호출을 위한 `Axios method` 생성**  
> > > > 。`React Context`인 `AuthContext.js`에서 로그인 후 생성된 `Token`을 전달받아서 `Authorization Header`로 포함하여 `Spring`의 `Authentication TEST` 용도의 `API`를 호출.
> > > >
> > > > ```jsx
> > > >  export const testApi = (token) => apiClient.get('/basicauth',{
> > > >   headers : {
> > > >     Authorization : token,
> > > >   }
> > > > })
> > > > ```
> > > >
> > > > 。`token`을 `Axios HTTP Method` 매개변수의 property로 `Authentication Header`를 설정
> > >
> > > > **기존 하드코딩 로그인 방식 대신 `API`를 활용해 `Token` 목적의 `HTTP Basic Authentication`를 통한 `Base64코드`를 생성하는 방식의 `Authentication` 기능을 구현하여 로그인하는 함수 작성하기**  
> > > > 。`React Context`인 `AuthContext.js`에서 로그인 후 `username`과 `password`를 전달받아서 `Base64코드`를 생성 후 `Authentication Header`로서 `HTTP Request`에 포함하여 `Spring`의 `Authentication TEST` 용도의 API로 전송하여 `HTTP Response 200`을 받을 경우 해당 `Token`이 유효하다고 간주하여 `React Context`에 저장.
> > > >
> > > > 。현재 과정에서 `ID:PW`를 `Base64`로 인코딩하여 앞에 `Basic`을 명시한 ``Base64코드`` ( `Basic Base64코드` )를 생성하여 `Authorization Header`에 포함하는 `Basic Authentication` 사용.  
> > > > ▶ 차후 `JWT Token`을 활용.
> > > >
> > > > 。`Axios HTTP Method`의 경우 `Promise`를 return하며 `Promise`는 `Callback Method`가 전부 실행완료되기전에 비동기로 다음 구문을 실행하는 특징을 지님.  
> > > > ▶ 함수에 `async`를 선언 후 `await`을 사용하여 `Callback Method`를 모두 실행 한 후 다음 구문을 전개하도록 설정. [Javascript - async/await](/posts/web-gis-application---javascript-adbbfb7p-bca81735869b/)
> > > >
> > > > 。 `변수 = await Promise`인 경우, `promise`가 resolve되었을 때 값이 변수에 저장됨  
> > > > ▶ `HTTP Response`가 변수에 저장된다.
> > > >
> > > > ```jsx
> > > >   // AuthContext.js
> > > > const [token, setToken] = useState(null)
> > > > // await을 사용할 수 있도록 함수에 async를 선언.
> > > > async function logIn(username, password){
> > > >     // Base64로 인코딩된 ID와 PW 생성
> > > >     // Basic Base64코드 로 전달.
> > > >     const baCode = 'Basic ' + window.btoa(username + ':' + password)
> > > >     // try ~ catch 구문으로 오류발생 시 false를 반환하도록 설정.
> > > >     try{
> > > >           // 비동기를 통해 다음 구문을 실행하기 전에 Callback Method를 모두 실행하도록 await 선언. 
> > > >           // Axios HTTP Method를 수행할 경우 HTTP Resopnse를 return하여 response.status로 상태코드 조회 가능.
> > > >           const response = await testAuthenticateApi(baCode)
> > > >           if (response.status == 200){
> > > >             setAuthState(true)
> > > >             setUsername(username)
> > > >             // 로그인이 된 경우 Context에 Token 저장
> > > >             setToken(baCode)
> > > >             return true
> > > >           } else {
> > > >             // 로그인 실패 시 WET코드를 방지하기위해 구현된 Logoutfunction() 사용.
> > > >             Logoutfunction()
> > > >             return false
> > > >     }
> > > >     } catch{
> > > >       // 에러 발생시 구현된 Logoutfunction() 사용.
> > > >       Logoutfunction()
> > > >       return false
> > > >     } 
> > > >   }
> > > >   // Logout Logic 구현
> > > >   // 로그인에 실패하거나 로그아웃하는 경우우 Context의 Token을 Null로 설정
> > > >   function Logoutfunction(){
> > > >     setAuthState(false);
> > > >     setToken(null)
> > > >     setUsername(null)
> > > >   }
> > > >   return( 
> > > >     <AuthContext.Provider value={ {AuthState,logIn,Logoutfunction,username,token}}>
> > > >       {children}
> > > >     </AuthContext.Provider>
> > > >   )
> > > > ```
> > > >
> > > > 。입력한 ID와 PW를 통해 `Base64`로 생성한 `Token`을 `Authentication Header`로 포함하여 `API` 호출 후 return된 `HTTP Response`의 `Status Code`가 `200`일때, 로그인이 되도록 구현.
> > > >
> > > > 。추가로 `try~catch` 구문을 설정하여 오류 발생 시 `false`를 반환하도록 설정
> > > >
> > > > 。로그인에 성공한 경우, 해당 **유효한 `Token`을 `React Context`의 `Token` 저장용도의 `Global State`로서 저장하며 로그인에 실패한 경우 `Global State`을 `Null`로 설정하며 `Logout` 기능을 수행하는 `Logoutfunction()`에도 `Token` 저장용도의 `Global State`을 `Null`로 설정.**  
> > > > ▶  `Context`에 `전역State`로 저장된 `Token`은 `<Context객체.Provider>`을 통해 다른 Component로 전달하도록 설정.
> > > >
> > > > ![](/assets/images/velog/57130b6aa413aa423682fa10ae280f8dfea31daa6cb826cac87f0d47bf5947fe.png)
> > > >
> > > > ▶ 로그인에 실패하는 경우, `Context`의 저장된 `Token`이 `NULL`로 설정되어 `검사- Network - Fetch/XHR`의 `HTTP Request`에서 `Authentication Header`로 설정된 `Token`이 노출되지 않는다.
> > >
> > > > **해당 `logIn` 함수를 호출하고 있는 `LoginComponent.jsx`의 `logInStatus` 함수에도 `async / await`을 선언**
> > > >
> > > > ```jsx
> > > > async function logInStatus(){
> > > >     if (await AuthContext.logIn(username,password)){
> > > >       setShowSuccess(true)
> > > >       navigate(`/welcome/${username}`)   
> > > >     } else {
> > > >       setShowSuccess(false)
> > > >     }
> > > >   }
> > > > ```
> > > >
> > > > ![](/assets/images/velog/9112f65fbd979e258f5330c22ef3dca783f2c2a34439c46fffecd8cc0064b9ed.png)
> > > >
> > > > 。 `Spring Application`에서 등록된 ID와 PW를 입력 시 `Base64`로 인코딩된 유효한 ``Base64코드`` ( `Basic Base64코드` )이 생성된 후 `Axios HTTP Method`에서 `Authentication Header`로서 포함되어 `Spirng`의 ` Authentication TEST` 용도의 `API`를 호출하여 `HTTP Response 200` 반환.
> > > >
> > > > ![](/assets/images/velog/c2f7abca3ddfa0d8eb60b877e90c626f6d71031ec6a2342f70a7ef3e5e16c7fb.png)
> > > >
> > > > 。`검사`- `Network` - `Fetch/XHR`에서 `HTTP Request`의 `URL Parameter`( = `basicauth` )의 `Headers`를 확인할 경우 다음처럼 `Authorization Header`에 `React`에서 전송한 ``Base64코드``가 포함되어있음을 확인 가능.  
> > > > ▶ `Fetch/XHR` ( `Fecth` / `XMLHttpRequest` ) : `Front-End Application`에서 전송한 `비동기 HTTP Request`을 표시.
> > > >
> > > > ![](/assets/images/velog/77e7b4edd7a4547fa7bacbab14cdbb832888cd9cff773dfa5ff4cc13647b3d06.png)
> > > >
> > > > 。 잘못된 ID와 PW를 입력 시 유효하지 않은 ``Base64코드``이 생성 및 전달되면서 `HTTP Response 401` 반환.  
> > > > `401` : Resource에 유효한 자격증명이 없기 때문에 `HTTP Request`가 적용되지 않았음.
> > > >
> > > > ![](/assets/images/velog/54c14186ccf783d3721c1076d15dfbb2fc872846ca2db312779545c70028bb73.png)
> > >
> > > > 최종적으로 `Spring Application`에서 등록한 ID와 PW를 입력하여 `Base64`로 생성한 유효한 ``Base64코드``을 생성 후  `Authentication Header`로 포함하여 `API` 호출 후 return된 `HTTP Response`의 `Status Code`가 `200`일때 로그인에 성공하면서 다음 `Welcome Component`를 반환.
> > > >
> > > > > **`Axios HTTP Method`가 Return하는 `Promise`에 `async/await` 적용**  
> > > > > 。`Axios HTTP Method`의 경우 `Promise`를 return하며 `Promise`는 `Callback Method`가 전부 실행완료되기전에 비동기로 다음 구문을 실행하는 특징을 지님.
> > > > >
> > > > > ```jsx
> > > > > const baCode = 'Basic ' + window.btoa(username + ':' + password) 
> > > > >     testAuthenticateApi(baCode)
> > > > >     .then((response)=>{console.log("HTTP Response : "+response)}) // 
> > > > >     .catch((error)=>{console.log(error)})
> > > > >     .finally(()=>{console.log("실행완료")})
> > > > >     console.log("Next Code")
> > > > > ```
> > > > >
> > > > > ![](/assets/images/velog/78f523cc9464c39def4a63bb75ef03b61ee6b409cf77ef98e80af53861040152.png)
> > > > >
> > > > > 。`Promise`의 비동기( `AJAX` ) 특징으로 `Axios HTTP Method`보다 다음 구문인 `console.log("Next Code")`를 먼저 실행된 후 `then` - `finally` 순으로 실행됨을 확인 가능.  
> > > > > ▶ 함수에 `async`를 선언 후 `await`을 사용하여 `Callback Method`를 모두 실행 한 후 다음 구문을 전개하도록 설정.
> > > > >
> > > > > ```jsx
> > > > > // await을 사용할 수 있도록 함수에 async를 선언.
> > > > > async function logIn(username, password){
> > > > >     const baCode = 'Basic ' + window.btoa(username + ':' + password)
> > > > >     // 비동기를 통해 다음 구문을 실행하기 전에 Callback Method를 모두 실행하도록 await 선언. 
> > > > >     await testAuthenticateApi(baCode)
> > > > >     .then((response)=>{console.log("HTTP Response : "+response)})
> > > > >     .catch((error)=>{console.log(error)})
> > > > >     .finally(()=>{console.log("실행완료")})
> > > > >     console.log("Next Code")
> > > > >   }
> > > > > ```
> > > > >
> > > > > ![](/assets/images/velog/3fffe55a0167a5472435728c1d4c2bf472e2d99a23ff2ebf8b95aac25ab33bdc.png)
> > > >
> > > > > **`HTTP Basic Authentication`**  
> > > > > 。`HTTP`에서 가장 간단한 `Authentication` 방식.  
> > > > > ▶ `ID:PW`를 `Base64`로 인코딩하여 앞에 `Basic`을 명시한 `Base64코드` ( `Basic Base64코드` )을 `HTTP Request`의 `Authorization Header`로 포함하여 Authentication을 수행.
> > > > >
> > > > > 。 `window.btoa(id + ":" + pw)`로 `ID : PW`를 `Base64`로 인코딩한 `Base64코드`를 생성한다.
> > > > >
> > > > > 。`Base64` 인코딩만 사용하여 암호화가 되지않아서 보안에 매우 취약.  
> > > > > ▶ `TLS/SSL`을 사용하여 보안을 강화.
> > > > >
> > > > > 。`session`을 사용하지 않는 `stateless` 특징으로 `HTTP Request`마다 `Authentication` 정보를 포함해야한다.
> > > > >
> > > > > ```jsx
> > > > > const baCode = 'Basic ' + window.btoa(username + ':' + password)
> > > > > testAuthenticateApi(baCode)
> > > > >     .then((response)=>{console.log(response)})
> > > > >     .catch((error)=>{console.log(error)})
> > > > >     .finally(()=>{console.log("실행완료")})   
> > > > > export const testAuthenticateApi = (token) => apiClient.get('/basicauth',{
> > > > >   headers : {
> > > > >     Authorization : token,
> > > > >   }
> > > > > })
> > > > > ```

> > > > > **`base64`**  
> > > > > 。`Binary Data`를 `Text format`으로 변환하는 `Encoding` 방식  
> > > > > ▶ **데이터( `JSON` , `XML` , `Binary Data` 등 ) 전송에 특화**.  
> > > > > 。단순 `Encoding` 방식이므로, **보안성이 없어 암호화 목적으로는 사용하지 않음**.  
> > > > > 。**양방향변환**으로서 `Base64`로 `Encoding`한 데이터는 다시 `Decoding`하면서 원본으로 복원 할 수 있다.
> > > >
> > > > > **`Base64` 활용**
> > > > >
> > > > > > `image`, `file` Data의 `binary data`를 `Text`로 `Encoding` 후 전송하여 다시 `binary data`로 `Decoding`
> > > > >
> > > > > > `HTTP Basic Authentication` : `Basic Base64인코딩ID:PW`  
> > > > > > 。`JavaScript`에서 생성 시 `window.btoa(문자열)` 사용. ( `Binary to ACSII` )  
> > > > > > `const ba = 'Basic ' + window.btoa(ID + ':' + PW)`  
> > > > > > ▶ 현재는 `JWT` 사용.
> > > >
> > > > > **`Hashing`**  
> > > > > 。Data를 고정된 길이의 고유한 `Hash`로 변환하는 과정으로 **복원이 불가능한 단방향 변환**.  
> > > > > ▶ **주로 보안 및 무결성 검증에 사용**
> > > > >
> > > > > 。**단방향변환**으로 원본 입력값으로 복원이 불가능  
> > > > > 。입력값 크기에 관계없이 **고정된 길이의 `Hash`** 생성. ( `SHA-256` : 64자 )  
> > > > > 。충돌방지를 예방하기 위해 서로 다른 입력값으로 `Hasing` 시 **동일한 `Hash`를 갖지 않도록 설계**.  
> > > > > 。`Bcrypt` , `SHA-256`을 통한 암호화 알고리즘을 사용하여 보안성 존재.
> > > > >
> > > > > [Spring Security - `BCrypt hashing` 활용](/posts/spring-boot-3-spring-framework-6-section-9-c311cbdcb52b/)

> > > > > **`Hashing` 활용**
> > > > >
> > > > > > **비밀번호 저장**  
> > > > > > 。비밀번호를 `Hashing`하여 `Hash`로 저장하여 로그인 시 입력된 비밀번호를 `Hashing`하여 비교하는 비교대상으로 사용.
> > > > >
> > > > > > **데이터 무결성 검증**  
> > > > > > 。파일이 변조되었는지 확인하는 용도로 사용
> > > > >
> > > > > > **디지털 서명 및 인증서**
> > >
> > > > **`React Context`에서 `Global State`로 저장된 유효한 `Token`을 활용하도록 `Refactoring`**  
> > > > 。각각의 `Axios HTTP Method`의 `property`에 `Authentication header`에 중복적으로 `Token`을 설정하는 방식이 아닌, 특정 `Axios instance`가 API호출 수행 시 `HTTP Request`를 Intercepting하여 `Authentication header`에 `Token`을 설정.
> > > >
> > > > > **`axios instance`를 생성하는 `axios.create()` 함수를 정의하는 `JS`파일( = `apiClient.js` )을 생성.**
> > > > >
> > > > > ```jsx
> > > > >       //apiClient.js
> > > > > import axios from 'axios'
> > > > > export const apiClient = axios.create({
> > > > >   baseURL : "http://localhost:8080"
> > > > > })
> > > > > ```
> > > > >
> > > > > 。 해당 함수를 통해 생성된 `Axios instance`를 통해 로그인 시 `Axios Interceptor`를 활용해서 인증된 `Token`을 `Authorization Header`로 추가하는 기능을 구현.  
> > > > > 。기존 `Axios HTTP Method`에서 해당 함수를 import하여 생성된 `Axios instance`를 사용하는걸로 refactoring을 수행.
> > > > >
> > > > > ```jsx
> > > > > // TodoApiService.js
> > > > > import axios from 'axios'
> > > > > // Axios instance를 생성하여 반환하는는 함수를 import.
> > > > > import { apiClient } from './apiClient';
> > > > > export const retrieveDataApi = (username) => apiClient.get(`/pg/jpa/users/${username}/posts`);
> > > > > export const deleteDataByIdApi = (id) => apiClient.delete(`/pg/jpa/posts/${id}`); 
> > > > > export const retrievePostByPostIdApi = (username,id) => apiClient.get(`/pg/jpa/users/${username}/posts/${id}`)
> > > > > // todo가 HTTP Request Body로서 API 호출 수행.
> > > > > export const updatePostApi = (username, id, todo)=>apiClient.put(`/pg/jpa/users/${username}/posts/${id}` , todo)
> > > > > export const createPostApi = (username, todo)=>apiClient.post(`/pg/jpa/users/${username}/posts` , todo);
> > > > > export const testAuthenticateApi = (token) => axios.get('http://localhost:8080/basicauth',{
> > > > >   headers : {
> > > > >     Authorization : token,
> > > > >   }
> > > > > })
> > > > > ```

> > > > > **로그인하여 유효한 `Token`을 얻은 경우 `Axios interceptor`를 활용하여 API호출 시 `Authorization Header`를 추가하는 기능 구현하기**  
> > > > > 。`apiClient.js`의 `apiClient` 함수를 통해 생성된 `axios instace`에 `Axios Request Interceptor`를 설정 할 경우, 해당 `apiClient`를 통해 생성된 `axios instance`를 이용하여 `Axios HTTP Method`를 통한 모든 API호출을 Intercepting하여 `Authorization Header`를 설정.
> > > > >
> > > > > ```jsx
> > > > >     // AuthContext.js
> > > > > import { apiClient } from '../api/apiClient';
> > > > > 		const response = await testAuthenticateApi(baToken)
> > > > >           if (response.status === 200){
> > > > >             setAuthState(true)
> > > > >             setUsername(username)
> > > > >             setToken(baCode)
> > > > >     		// apiClient로 생성된 instance의 모든 API호출을 
> > > > >     		// Intercepting하여 Authentication Header를 설정.
> > > > >             apiClient.interceptors.request.use(
> > > > >               (config)=>{
> > > > >                 console.log('intercepting and adding a token')
> > > > >                 config.headers.Authorization=baCode
> > > > >                 return config
> > > > >               }
> > > > >             )
> > > > >             return true
> > > > >           } else {
> > > > >             Logoutfunction()
> > > > >             return false
> > > > >           }
> > > > > ```
> > > > >
> > > > > ▶ `await`을 통해 `Promise`에서 성공적으로 반환된 `HTTP Response`를 `const response`로 인가.
> > > > >
> > > > > 。 `apiClient`로 생성한 `Axios instance`를 이용하여 `API호출` 시 해당 `Axios Request Interceptor`가 `HTTP Request`를 Server로 전송되기전에 Intercepting하여 `Configuration객체`를 Customize하여 `HTTP Request`의 `headers` 객체에 `{ Authorization : base64코드 }` 설정.
> > > > >
> > > > > ```jsx
> > > > > // ApiService.js
> > > > > import { apiClient } from './apiClient';
> > > > > import axios from 'axios';
> > > > > export const retrieveBean = (pathvariable) => axios.get(`/pg/hello-world-bean/${pathvariable}`);
> > > > > export const retrieveBean = (pathvariable) => apiClient.get(`/pg/hello-world-bean/${pathvariable}`);
> > > > > ```
> > > > >
> > > > > ![](/assets/images/velog/b367969c6733f364b1d33c59c6c44c1acba9c407a825dc7ee65a811f63ad6fa1.png)
> > > > >
> > > > > ![](/assets/images/velog/2e4828ec76bde8708401baa9140e74bc857044ca4ff55a59ec759a1ee035c5a5.png)
> > > > >
> > > > > 。`Axios`의 `axios instance`로 `Axios HTTP Method`를 통해 API호출 시 `Authentication header`가 존재하지 않아 `Error`가 발생.  
> > > > > 。`Axios Interceptor`가 구현된 `apiClient`의 `axios instance`를 통해 호출 시 정상적으로 기능.  
> > > > > ▶ `apiClient`의 `axios instance`를 통해 호출 시 `Axios HTTP Method`의 `Property`에 따로 `Authentication header`를 정의하지 않고 `API호출`을 수행하더라도, `Axios Request Interceptor`가 Intercepting하여 `HTTP Request`의 `Authentication Header`에 유효한 `Token`이 포함되도록 설정
> > > > >
> > > > > ![](/assets/images/velog/a44614bf8a1cb96edceccaca69e1ac0f3bf38ec4d89c9de8192eadd18556242c.png)
> > > > >
> > > > > 。`Postgres_Post` 데이터 생성 시 오류가 발생할 경우, `Postgres_User`에 해당 `username`의 데이터가 존재하는지 확인.  
> > > > > ▶ `username`를 참조하여 외래키로 연결되어있으므로 `Postgres_User`에 로그인한 계정의 데이터가 없는경우 `Postgres_Post` 생성 시 부모테이블의 기본키가 없으므로 외래키 제약조건 오류 발생.
> > > > >
> > > > > ![](/assets/images/velog/7730f77317ff33300976ea86dd084ecdd59db6a75d7b41d448427ff74b0d87b2.png)
> > > > >
> > > > > 。 `apiClient`를 이용해 `Authentication header`없이 `API호출`을 수행하는 다른 `React Component`도 매번 `API호출`을 수행 시 `Axios Interceptor`가 정상적으로 작동됨을 관측 가능.
> > > >
> > > > > **`Axios Interceptors`**  
> > > > > 。`Axios`의 `API`호출로 인한 `HTTP Request` or `HTTP Response`가 처리되기전에 Intercepting하여 Customize할 수 있는 기능.  
> > > > > ▶ `axios instance`를 이용하여 Interceptor를 구현할 수 있다.
> > > > >
> > > > > 。해당 기능을 사용하는 경우 `header`에 `Token` 추가, `Error Handling` , `HTTP Response` 변환 등의 작업을 수행할 수 있다.
> > > > >
> > > > > > **`Request Interceptor`** : `axios객체.interceptors.request`  
> > > > > > 。특정 `Axios instance`를 통해 `API 호출` 시 `HTTP Request`가 `Server`로 전송되기전에 Intercepting하여 Customize.
> > > > > >
> > > > > > 。`axios객체.interceptors.request.use( callback )` 선언 시 callback의 매개변수로서 특정 `Axios HTTP Request`를 Intercepting하여 전달되는 `Configuration 객체`( = `config` )가 전달됨.  
> > > > > > ▶ 해당 `Configuration 객체`를 수정 시 Intercepting한 `HTTP Request`를 전송하기 전에 `Configuration`을 변경할 수 있다.
> > > > >
> > > > > > **`Axios HTTP Request Configuration 객체` 구조**  
> > > > > > 。`Javascript`에서 `config.headers.Authorization = token`처럼 `HTTP Request`를 Intercepting하여 `config`을 통해 수정이 가능.
> > > > > >
> > > > > > ```jsx
> > > > > > {
> > > > > >   "url": "/users",
> > > > > >   "method": "get",
> > > > > >   "headers": {
> > > > > >     "Accept": "application/json, text/plain, */*"
> > > > > >   },
> > > > > >   "baseURL": "https://api.example.com",
> > > > > >   "timeout": 5000
> > > > > > }
> > > > > > ```
> > > > > >
> > > > > > > **`url`** : `HTTP Request`를 수행할 API의 `URL Parameter`
> > > > > >
> > > > > > > **`method`** : `HTTP Request`의 `HTTP Method`
> > > > > >
> > > > > > > **`headers`** :  `HTTP Request`의 `header` 객체.  
> > > > > > > 。`Accept` , `Authorization` , `Content-Type` , `Origin` 등의 `HTTP Header`를 포함  
> > > > > > > 。`Authorization` : `JWT Token` , `HTTP Basic Auth`를 추가 시 사용.
> > > > > >
> > > > > > > **`baseURL`** : 기본 URL
> > > > > >
> > > > > > > **`timeout`** : `HTTP Request`의 요청제한시간
> > > > > >
> > > > > > > **`params`** : `GET HTTP Request`의 `Query Parameter`
> > > > > >
> > > > > > > **`data`** : `POST` , `PUT`에서 전달할 데이터.
> > > > >
> > > > > > **`Response Interceptor`** : `axios객체.interceptors.response`  
> > > > > > 。특정 `Axios instance`를 통해 `API 호출` 후 `HTTP Response`를 전달받을 경우 `Callback Method`가 실행되기전에 Intercepting하여 Customize.
>
> > **Spring Application에서 `JWT Token` 활용하도록 설정**
> >
> > > **`JWT` 구현 시 필요한 설정**  
> > > 。`JWT` 코드가 작성된 Class는 `@SpringBootApplication`가 선언된 `Spring` 진입점 Class의 `Component Scan`에 의해 식별되기위해 반드시 **진입점 Class의 `Sub Package`에 위치**해야한다.
> > >
> > > ![](/assets/images/velog/abd597ef1fc628bc4b4a7b10b82c4077116a6600e2c8b0aebdced3fe6b634b88.png)
> > >
> > > 。`JWT` 용도의 ``SecurityFilterChain``을 새로 구현하게되므로 기존에 구현된  `SecurityFilterChain`의 `Configuration Class`가 로딩되지 않도록 삭제하거나 `@Configuration`을 삭제하여 `Component Scan`에 의해 식별되지 않도록 설정
> > >
> > > 。`Spring Security` dependency 정의 시 개발용 자격증명을 임의로 설정하기위해 `application.properties`에서 작성한 다음 구문을 삭제.
> > >
> > > ```
> > > spring.security.user.name=user123
> > > spring.security.user.password=pw456
> > > ```

> > -
> >
> > > **`JWT`사용 시 `Spring`에서 정의해야할 Dependency**
> > >
> > > > **`spring-boot-starter-oauth2-resource-server`**  
> > > > 。`Spring Boot Application`을 `Spring Security`와 통합하여 `OAuth 2.0 Resource Server`로 설정하는 Library.
> > > >
> > > > `OAuth 2.0 Resource Server` : **`Authenticated`된 사용자만 접근할 수 있도록 보호된 `API`를 제공**하는 Server.  
> > > > ▶ 기존 `Application`의 `REST API`가 노출되어있으므로, `Application`을 `OAuth 2.0 Resource Server`로 설정하여 보호된 `REST API`를 제공하도록 설정됨.
> > > >
> > > > 。Dependency를 추가 시 **`OAuth 2.0 Token`** ( = `JWT` , `Opaque Token` 등 )을 검증하여 `Authenticated`된 `HTTP Request`만 허용하도록 설정됨.
> > > >
> > > > ```xml
> > > > <dependency>
> > > >             <groupId>org.springframework.boot</groupId>
> > > >             <artifactId>spring-boot-starter-oauth2-resource-server</artifactId>
> > > > </dependency>
> > > > ```

> > > > **`spring-boot-configuration-processor`**  
> > > > 。`Spring Boot`에서 `@ConfigurationProperties`가 선언된 Class를 자동으로 문서화를 수행하고 `IDE`에서 자동완성기능을 제공하는 Library.  
> > > > ▶ `META-INF/spring-configuration-metadata.json` 파일을 생성하여 문서를 자동화.
> > > >
> > > > ```xml
> > > > <dependency>
> > > >             <groupId>org.springframework.boot</groupId>
> > > >             <artifactId>spring-boot-configuration-processor</artifactId>
> > > > </dependency>
> > > > ```

> > > **`JWT` Code**  
> > > 。총 5개의 Class로 구성.
> > >
> > > > **`JwtTokenService`**
> > > >
> > > > ```java
> > > > import java.time.Instant;
> > > > import java.time.temporal.ChronoUnit;
> > > > import java.util.stream.Collectors;
> > > > import org.springframework.security.core.Authentication;
> > > > import org.springframework.security.core.GrantedAuthority;
> > > > import org.springframework.security.oauth2.jwt.JwtClaimsSet;
> > > > import org.springframework.security.oauth2.jwt.JwtEncoder;
> > > > import org.springframework.security.oauth2.jwt.JwtEncoderParameters;
> > > > import org.springframework.stereotype.Service;
> > > > @Service
> > > > public class JwtTokenService {
> > > >     private final JwtEncoder jwtEncoder;
> > > >     public JwtTokenService(JwtEncoder jwtEncoder) {
> > > >         this.jwtEncoder = jwtEncoder;
> > > >     }
> > > >     public String generateToken(Authentication authentication) {
> > > >         var scope = authentication
> > > >                 .getAuthorities()
> > > >                 .stream()
> > > >                 .map(GrantedAuthority::getAuthority)
> > > >                 .collect(Collectors.joining(" "));
> > > >         var claims = JwtClaimsSet.builder()
> > > >                 .issuer("self")
> > > >                 .issuedAt(Instant.now())
> > > >                 .expiresAt(Instant.now().plus(90, ChronoUnit.MINUTES))
> > > >                 .subject(authentication.getName())
> > > >                 .claim("scope", scope)
> > > >                 .build();
> > > >         return this.jwtEncoder
> > > >                 .encode(JwtEncoderParameters.from(claims))
> > > >                 .getTokenValue();
> > > >     }
> > > > }
> > > > ```

> > > > **`JwtTokenResponse`**
> > > >
> > > > ```java
> > > > public record JwtTokenResponse(String token) {}
> > > > ```

> > > > **`JwtTokenRequest`**
> > > >
> > > > ```java
> > > > public record JwtTokenRequest(String username, String password) {}
> > > > ```

> > > > **`JwtSecurityConfig`**
> > > >
> > > > ```java
> > > > import java.security.KeyPair;
> > > > import java.security.KeyPairGenerator;
> > > > import java.security.interfaces.RSAPrivateKey;
> > > > import java.security.interfaces.RSAPublicKey;
> > > > import java.util.UUID;
> > > > import org.springframework.boot.autoconfigure.security.servlet.PathRequest;
> > > > import org.springframework.context.annotation.Bean;
> > > > import org.springframework.context.annotation.Configuration;
> > > > import org.springframework.http.HttpMethod;
> > > > import org.springframework.security.authentication.AuthenticationManager;
> > > > import org.springframework.security.authentication.ProviderManager;
> > > > import org.springframework.security.authentication.dao.DaoAuthenticationProvider;
> > > > import org.springframework.security.config.Customizer;
> > > > import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;
> > > > import org.springframework.security.config.annotation.web.builders.HttpSecurity;
> > > > import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
> > > > import org.springframework.security.config.annotation.web.configurers.AbstractHttpConfigurer;
> > > > import org.springframework.security.config.annotation.web.configurers.oauth2.server.resource.OAuth2ResourceServerConfigurer;
> > > > import org.springframework.security.config.http.SessionCreationPolicy;
> > > > import org.springframework.security.core.userdetails.User;
> > > > import org.springframework.security.core.userdetails.UserDetails;
> > > > import org.springframework.security.core.userdetails.UserDetailsService;
> > > > import org.springframework.security.oauth2.jwt.JwtDecoder;
> > > > import org.springframework.security.oauth2.jwt.JwtEncoder;
> > > > import org.springframework.security.oauth2.jwt.NimbusJwtDecoder;
> > > > import org.springframework.security.oauth2.jwt.NimbusJwtEncoder;
> > > > import org.springframework.security.provisioning.InMemoryUserDetailsManager;
> > > > import org.springframework.security.web.SecurityFilterChain;
> > > > import org.springframework.web.servlet.handler.HandlerMappingIntrospector;
> > > > import com.nimbusds.jose.JOSEException;
> > > > import com.nimbusds.jose.jwk.JWKSet;
> > > > import com.nimbusds.jose.jwk.RSAKey;
> > > > import com.nimbusds.jose.jwk.source.JWKSource;
> > > > import com.nimbusds.jose.proc.SecurityContext;
> > > > @Configuration
> > > > @EnableWebSecurity
> > > > @EnableMethodSecurity
> > > > public class JwtSecurityConfig {
> > > >     @Bean
> > > >     public SecurityFilterChain securityFilterChain(HttpSecurity httpSecurity, HandlerMappingIntrospector introspector) throws Exception {
> > > >         // h2-console is a servlet
> > > >         // https://github.com/spring-projects/spring-security/issues/12310
> > > >         return httpSecurity
> > > >                 .authorizeHttpRequests(auth -> auth
> > > >                         .requestMatchers("/authenticate").permitAll()
> > > >                         .requestMatchers(PathRequest.toH2Console()).permitAll() // h2-console is a servlet and NOT recommended for a production
> > > >                         .requestMatchers(HttpMethod.OPTIONS,"/**")
> > > >                         .permitAll()
> > > >                         .anyRequest()
> > > >                         .authenticated())
> > > >                 .csrf(AbstractHttpConfigurer::disable)
> > > >                 .sessionManagement(session -> session.
> > > >                         sessionCreationPolicy(SessionCreationPolicy.STATELESS))
> > > >                 .oauth2ResourceServer(
> > > >                         OAuth2ResourceServerConfigurer::jwt)
> > > >                 .httpBasic(
> > > >                         Customizer.withDefaults())
> > > >                 .headers(header -> {header.
> > > >                         frameOptions().sameOrigin();})
> > > >                 .build();
> > > >     }
> > > >     @Bean
> > > >     public AuthenticationManager authenticationManager(
> > > >             UserDetailsService userDetailsService) {
> > > >         var authenticationProvider = new DaoAuthenticationProvider();
> > > >         authenticationProvider.setUserDetailsService(userDetailsService);
> > > >         return new ProviderManager(authenticationProvider);
> > > >     }
> > > >     @Bean
> > > >     public UserDetailsService userDetailsService() {
> > > >         UserDetails user = User.withUsername("in28minutes")
> > > >                 .password("{noop}dummy")
> > > >                 .authorities("read")
> > > >                 .roles("USER")
> > > >                 .build();
> > > >         return new InMemoryUserDetailsManager(user);
> > > >     }
> > > >     @Bean
> > > >     public JWKSource<SecurityContext> jwkSource() {
> > > >         JWKSet jwkSet = new JWKSet(rsaKey());
> > > >         return (((jwkSelector, securityContext)
> > > >                 -> jwkSelector.select(jwkSet)));
> > > >     }
> > > >     @Bean
> > > >     JwtEncoder jwtEncoder(JWKSource<SecurityContext> jwkSource) {
> > > >         return new NimbusJwtEncoder(jwkSource);
> > > >     }
> > > >     @Bean
> > > >     JwtDecoder jwtDecoder() throws JOSEException {
> > > >         return NimbusJwtDecoder
> > > >                 .withPublicKey(rsaKey().toRSAPublicKey())
> > > >                 .build();
> > > >     }
> > > >     @Bean
> > > >     public RSAKey rsaKey() {
> > > >         KeyPair keyPair = keyPair();
> > > >         return new RSAKey
> > > >                 .Builder((RSAPublicKey) keyPair.getPublic())
> > > >                 .privateKey((RSAPrivateKey) keyPair.getPrivate())
> > > >                 .keyID(UUID.randomUUID().toString())
> > > >                 .build();
> > > >     }
> > > >     @Bean
> > > >     public KeyPair keyPair() {
> > > >         try {
> > > >             var keyPairGenerator = KeyPairGenerator.getInstance("RSA");
> > > >             keyPairGenerator.initialize(2048);
> > > >             return keyPairGenerator.generateKeyPair();
> > > >         } catch (Exception e) {
> > > >             throw new IllegalStateException(
> > > >                     "Unable to generate an RSA Key Pair", e);
> > > >         }
> > > >     }
> > > > }
> > > > ```

> > > > **`JwtAuthenticationController`**
> > > >
> > > > ```java
> > > > import org.springframework.http.ResponseEntity;
> > > > import org.springframework.security.authentication.AuthenticationManager;
> > > > import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
> > > > import org.springframework.web.bind.annotation.PostMapping;
> > > > import org.springframework.web.bind.annotation.RequestBody;
> > > > import org.springframework.web.bind.annotation.RestController;
> > > > @RestController
> > > > public class JwtAuthenticationController {
> > > >     private final JwtTokenService tokenService;
> > > >     private final AuthenticationManager authenticationManager;
> > > >     public JwtAuthenticationController(JwtTokenService tokenService,
> > > >                                        AuthenticationManager authenticationManager) {
> > > >         this.tokenService = tokenService;
> > > >         this.authenticationManager = authenticationManager;
> > > >     }
> > > >     @PostMapping("/authenticate")
> > > >     public ResponseEntity<JwtTokenResponse> generateToken(
> > > >             @RequestBody JwtTokenRequest jwtTokenRequest) {
> > > >         var authenticationToken =
> > > >                 new UsernamePasswordAuthenticationToken(
> > > >                         jwtTokenRequest.username(),
> > > >                         jwtTokenRequest.password());
> > > >         var authentication =
> > > >                 authenticationManager.authenticate(authenticationToken);
> > > >         var token = tokenService.generateToken(authentication);
> > > >         return ResponseEntity.ok(new JwtTokenResponse(token));
> > > >     }
> > > > }
> > > > ```
> > > >
> > > > 。해당 `JWT` Java 파일들을 Spring 진입점 Class의 `Sub package`에 위치 지정 후 `JWT Token`을 생성하기 위해 `Talend API`로 `http://localhost:8080/authenticate`로 다음 구문을 `HTTP Request Body`로 포함하여 `POST HTTP Request`를 전송.
> > > >
> > > > ```json
> > > > {
> > > >     "username" : "in28minutes",
> > > >     "password" : "dummy"
> > > > }
> > > > ```
> > > >
> > > > ![](/assets/images/velog/3274b901237d89544fe463c0b6ae0bc1805e4db83c108653bbd87a12d384e74c.png)
> > > >
> > > > 。 `HTTP Request`를 전송 시 `Body`에 입력된 `username`과 `password`를 토대로 `JWT Token`이 생성되어 `HTTP Response Body`로 반환.  
> > > > ▶ `React`의 `Axios Http Method`를 통해 `username`과 `password`를 전달하여 해당 `API` 호출 시 `HTTPResponse.data.token`으로 참조 가능.
> > > >
> > > > 。생성된 `JWT Token 코드`를 [jwt.io](https://jwt.io/)에 입력 시 다음처럼 `header` , `payload` , `signature`의 3개 구조로 사용자가 확인하기 용이하도록 표현.
> > > >
> > > > ![](/assets/images/velog/ae69742baedb9ba9d495f6cdea0df654f1c30b8adfa021e0963d84c326ee1519.png)
> > > >
> > > > 。`Application`의 `REST API`는 `OAuth 2.0 Resource Server`로서 보호되므로, 생성된 `JWT Token`을 `HTTP Request`의 `Authorization Header`를 설정하여 `REST API`를 호출해야한다.  
> > > > ▶ `{ Authorization : "Bearer JWT토큰" }`으로 설정.
> > > >
> > > > ![](/assets/images/velog/ce09a8201c2913ff90960749657111deb8cb0539db851c54eb8439861d6582a1.png)
> > > >
> > > > 。`Authorization Header`를 설정하지않고 `REST API` 호출 시 `OAuth 2.0 Resource Server`에 의해 `API`가 보호되어 `HTTP Response 401`이 발생하지만, `Authorization Header`에 `Bearer JWT토큰`을 설정 후 `REST API` 호출 시 정상적으로 Resource를 반환.
>
> > **React Application에서 `JWT Token` 활용하여 Spring의 `REST API`에 접근하도록 설정**  
> > 。`React`에서 `JWT Token`을 활용하여 `Auhtentication`을 수행하고 `Spring`의 `OAuth 2.0 Resource Server`로 보호된 `REST API`에 접근하는 상호작용을 정의.
> >
> > > **Spring의 `JWT Token`을 생성하는 `API`로 `ID`와 `PW`를 포함한 `POST HTTP Request`를 전달하여 `JWT Token`을 가져오는 `Axios HTTP Method` 구현.**  
> > > 。`Spring`의 `"http://localhost:8080/authenticate"`로 Mapping된 API에 `Talend API Tester`로 `POST HTTP Request`에 `JSON format`으로 `ID`와 `PW`를 포함하여 전송 시 `JWT Token`이 생성되어 반환된 것과 동일한 원리.
> > >
> > > ```jsx
> > > // Spring의 "localhost:8080/authenticate" 로 Mapping된 API로 
> > > // ID와 PW를 Object type으로 포함하여 호출하여 `JWT Token`을 가져온다.
> > > export const JWTAuthenticationApi = (username,password) => apiClient.post('/authenticate', { username , password } )
> > > ```

> > > **`AuthContext.js`에서 해당 `JWT Token`을 반환하는 `Axios HTTP Method`를 이용하는 로그인 기능 구현**  
> > > 。기존 `HTTP Basic Authentication`으로 구현된 로그인기능의 `logIn()` 함수를 `Refactoring`.
> > >
> > > 。`Axios HTTP Method`를 통해 `JWT토큰코드`를 생성하여 `HTTP Response`로 가져올 경우, `response.data.token`으로 참조 가능.  
> > > ▶ `await`을 통해 `Promise`에서 성공적으로 반환된 `HTTP Response`를 `const response`로 인가.  
> > > ▶ `"Bearer " + response.data.token`으로 `JWT Token변수` 설정.  
> > > ▶ `JWT Token변수`는 `React Context`에 `Global State`로서 저장.
> > >
> > > 。`axios request interceptor`를 구현하여 해당 `Axios instance`로 API호출 시 `HTTP Request`가 Server로 전달되기 전 Intercepting하여 `Authorization header`를 `JWT Token변수`로 설정.
> > >
> > > ```jsx
> > >      // AuthContext.js
> > > async function logIn(username , password){
> > >   try {
> > >     // Axios HTTP method에 ID와 PW를 전달하여 JWT Token을 HTTP Response로 가져온다.
> > >     const response = await JWTAuthenticationApi(username,password)
> > >     if (response.status == 200){
> > >       // "Bearer JWT토큰코드" JWT Token변수 설정.
> > >       const jwtToken = 'Bearer ' + response.data.token;
> > >       setAuthState(true)
> > >       setToken(jwtToken)
> > >       setUsername(username)
> > >       // axios instance를 통해 API 호출 시 Intercepting하여 Authentication Header를 JWT Token으로 설정.
> > >       apiClient.interceptors.request.use((config)=>{
> > >         console.log('intercepting and adding a token')
> > >         config.headers.Authorization=jwtToken
> > >         return config
> > >       })
> > >       return true
> > >     } else {
> > >       Logoutfunction()
> > >       return false
> > >     }
> > >   } catch {
> > >     Logoutfunction()
> > >     return false
> > >   }
> > > }
> > > ```
> > >
> > > ![](/assets/images/velog/9e9161a20cfffcbfd8446190d771fdb7f195c44ea142e80fbb43e5f923d80f68.png)
> > >
> > > ![](/assets/images/velog/95dc55c4b8c00b69c40ab563493a5119fb4caf4e62ba9b68d7c2a8f584bf0afc.png)
> > >
> > > 。`JWT Token`을 사용하도록 다음 기능을 구현한 후 로그인 시 `Axios Interceptor`를 통해 `apiClient`로 모든 API호출을 Interceping하여 `Authorization Header`에 `JWT Token`을 설정하여 `OAuth 2.0 Resource Server`에 의해 보호된 모든 `Spring`의 `REST API`에 접근 가능.  
> > > ▶ `Fetch/XHR`의 `HTTP Request`를 확인 시 로그인 시 입력한 `ID`, `PW`를 `payload`로서 확인 및 `Authorization header`로서 포함된 `JWT Token`을 확인 가능.
> > >
> > > `Fetch/XHR` ( `Fecth / XMLHttpRequest` ) : `Front-End Application`에서 전송한 `비동기 HTTP Request`을 표시.