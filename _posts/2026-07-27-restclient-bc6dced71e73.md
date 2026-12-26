---
title: RestClient
date: 2026-07-27 16:52:33 +0900
categories:
- Spring Boot
tags: []
permalink: /posts/restclient-bc6dced71e73/
math: true
render_with_liquid: false
velog_id: 667cf1b2-c41a-4ba2-9e77-f91a656c28f3
last_modified_at: 2026-11-04 01:17:06 +0900
---

> **`RestClient`**  
> 。`Spring Application`이 다른 `서버`의 `API`를 호출하기 위한 `Http Client 객체`
>
> 。`Spring 서버`가 주로 `AI 서버` / `결제 서버` 등의 `마이크로 서비스`에 `HTTP 요청` 전송 시 사용
>
> > **`RestClient 메서드`**  
> > 。`.get()` / `.post()` / `.put()` / `.delete()` / ``.patch()`` 가 존재.
>
> > **`Spring Bean`으로 등록**
> >
> > ```java
> > @Configuration
> > public class RestClientConfig {
> >     @Bean
> >     public RestClient restClient() {
> >         return RestClient.create();
> >     }
> > }
> > ```

> > **`BaseURL`까지 등록하는 경우**
> >
> > ```java
> > 	@Bean
> >     public RestClient kakaoRestClient() {
> >         return RestClient.builder()
> >                 .baseUrl(kakaoProperties.baseUrl())
> >                 .defaultHeader(
> >                         HttpHeaders.AUTHORIZATION,
> >                         "KakaoAK " + kakaoProperties.restApiKey()
> >                 ).build();
> >     }
> > ```

> **`GET 요청`**
>
> ```java
> UserResponse response = restClient.get()
>         .uri("http://localhost:8081/users/1")
>         .retrieve()
>         .body(UserResponse.class);
> ```
>
> 。`get()` : `GET 요청`  
> 。`uri(URI)` : `URI 주소`  
> 。`retrieve().body(객체)` : 해당 `객체`로 변환하여 응답을 받는 경우 정의
>
> > **`Query Parameter`**
> >
> > ```java
> > List<UserResponse> users =
> >         restClient.get().uri
> >   (uriBuilder -> uriBuilder
> >                         .path("/users")
> >                         .queryParam("page", 1)
> >                         .queryParam("size", 20)
> >                         .build())
> >                 .retrieve()
> >                 .body(new ParameterizedTypeReference<>() {});
> > ```

> **`POST 요청`**
>
> ```java
> UserResponse response = restClient.post()
>                 .uri("http://localhost:8081/users")
>                 .body(request)
>                 .retrieve()
>                 .body(UserResponse.class);
> ```
>
> > **`JWT`를 같이 요청하는 경우**
> >
> > ```java
> > UserResponse response = restClient.get()
> >         .uri("http://localhost:8081/users")
> >         .header("Authorization", "Bearer " + token)
> >         .retrieve()
> >         .body(UserResponse.class);
> > ```

> **`Generic` 적용**
>
> ```java
> private <T, V> V requestToAi(
>             String endpoint,
>             T data,
>             Class<V> respType
>     ){
>         return restClient.post()
>                 .uri(aiBaseUrl + endpoint)
>                 .body(data)
>                 .retrieve()
>                 .body(respType);
>     }
> ```