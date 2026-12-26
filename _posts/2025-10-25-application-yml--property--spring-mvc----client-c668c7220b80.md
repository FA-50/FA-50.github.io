---
title: '실습 : application.yml의 property를 Spring MVC를 통한 API 구축하여 Client에게 반환'
date: 2025-10-25 14:28:21 +0900
categories:
- Spring 실습
tags: []
permalink: /posts/application-yml--property--spring-mvc----client-c668c7220b80/
math: true
render_with_liquid: false
velog_id: 30a76a5f-ff4d-44ec-92fe-830b688da8df
last_modified_at: 2026-11-09 05:03:20 +0900
image:
  path: /assets/images/velog/027525415398b178b8f775ec211e9e5087beee95b6be6c2643b98d57123b2db7.png
---

> **전체 트리구조**  
> 。`패키지명`은 `소문자`로 작성하는게 관례
>
> ![](/assets/images/velog/0ca9601ff99c8962b6fce4ba5f6c9f7731344b02d8fb91d6d1b5e14372727892.png)
>
> ▶ ` tree ./상대경로 /f`

> **`application.yml`의 `property`를 `어플리케이션`의 `Spring Bean`으로 `바인딩`**  
> 。`@Value`로 `필드`에 주입하는 방식에 비해 `불변성` 보장
>
> ```yml
>     # application.yml
> kt:
>   techup:
>     id: 1
>     name: "lee"
>     age: 28
> ```
>
> ```java
> // MappedByConfig
> // application.yml의 property와 데이터를 바인딩하는 클래스
> @ConfigurationProperties(prefix = "kt.techup")
> public record MappedByConfig(int id, String name, int age) { }
> ```
>
> 。`@ConfigurationProperties`를 통해 `application.yml`의 `property`와 해당 `record`를 `바인딩` 수행  
> ▶ 일반 `class`로 정의 해도 상관없음  
> ▶ 다른 `클래스`에서 `불변객체`로서 활용하기위해 `public record` 선언
>
> ```java
>  // PojoForConfig
> @Getter
> @Component
> // @ConfigurationProperties 클래스를 Spring Bean으로 등록 및 선언된 클래스로 바인딩 수행
> @EnableConfigurationProperties(MappedByConfig.class)
> public class PojoForConfig {
> 	// application.yml의 property와 데이터를 바인딩한 불변객체
> 	private final MappedByConfig mappedByConfig;
> 	// 스프링빈 의존성주입
> 	public PojoForConfig(MappedByConfig mappedByConfig) {
> 		this.mappedByConfig = mappedByConfig;
> 	}
> }
> ```
>
> 。`MappedByConfig 클래스`를 `Spring Bean`으로 등록 및 `MappedByConfig 객체`를 `불변객체`로 등록 및 `의존성 주입`  
> ▶ `record`에 의해 `mappedByConfig`의 내부 `field`는 `final`로 선언
>
> 。`Service Class`에서 활용하기위해 `Spring Bean`으로 등록

> **`Spring MVC`**
>
> > **`Service Class`**
> >
> > ```java
> > @Service
> > public class ConfigService {
> > 	private PojoForConfig pojoForConfig;
> > 	public ConfigService(PojoForConfig pojoForConfig) {
> > 		this.pojoForConfig = pojoForConfig;
> > 	}
> > 	public String getNameFromConfig() {
> > 		return pojoForConfig.getMappedByConfig().name();
> > 	}
> > }
> > ```
> >
> > 。`PojoForConfig` 선언 및 `의존성 주입`  
> > ▶ `application.yml`의 `name property`를 반환
>
> > **`Controller Class`**  
> > 。`@RestController`의 `@ResponseBody`를 통해 `API` 선언  
> > ▶  `HTTP Request:POST`의 `Message Body`에 포함된 `JSON`을 `Jackson`을 통해 `RequestDTO`로 `매핑`하여 `변환`  
> > ▶ `ResponseDTO`를 `Jackson`을 통해 `HTTP Response`의`Message Body`에 포함하도록 `JSON`으로 `변환`
> >
> > ```java
> > // ConfigController
> > @RestController
> > public class ConfigController {
> > 	private ConfigService configService;
> > 	public ConfigController(ConfigService configService) {
> > 		this.configService = configService;
> > 	}
> > 	@PostMapping("/api/getname/{id}")
> > 	public ResponseDTO getNameFromConfig(@PathVariable int id, @RequestParam String name, @RequestBody RequestDTO requestDto) {
> > 		String username = configService.getNameFromConfig();
> > 		return new ResponseDTO(id,username,name,requestDto.getName(),requestDto.getAge());
> > 	}
> > }
> > ```

> > **`RequestDTO`**  
> > 。`Client`에서 전송하는 `JSON`의 `key`와 매핑할 `DTO`의 `field명`을 동일하게 설정
> >
> > ```java
> > public record RequestDTO(String name,int age){ }
> > ```

> > **`ResponseDTO`**  
> > 。`Getter`를 반드시 설정  
> > ▶ `record`는 `getter` 역할의 `메서드`를 포함
> >
> > ```java
> > public record ResponseDTO(int id, String username, String inputname1, String inputname2, int age ) { }
> > ```
> >
> > ![](/assets/images/velog/b990da1900398c90d40260743d39ed8db9f886859aaafbe4ab2065b96be07e21.png)
> >
> > ▶ `PostMan`으로 전송 시 다음처럼 `ResponseDTO`에서 `JSON`으로 변환하여 반환