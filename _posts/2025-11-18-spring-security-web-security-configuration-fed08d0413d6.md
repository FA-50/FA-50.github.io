---
title: Spring Security - Web Security Configuration 설정 , @EnableWebSecurity
date: 2025-11-18 21:05:18 +0900
categories:
- Spring Security
tags: []
permalink: /posts/spring-security-web-security-configuration-fed08d0413d6/
math: true
render_with_liquid: false
velog_id: 9a73c159-7225-462f-8d66-1f5a35f41871
last_modified_at: 2026-11-18 01:12:26 +0900
fa50_velog: true
fa50_links: {"Spring-Security-JWT를-검증하는-필터-구현": "/posts/spring-security-jwt-a41682471a7c/"}
---

> **`WebSecurityConfiguration`** : 
           。`Spring Security`의 `웹 보안`에 `설정`을 담당하는 `@Configuration  Class`
     <span>
  。`Authentication` , `Authorization` , `CSRF Protection` 등의 보안정책을 설정한 `SecurityFilterChain 객체`를 `@Bean method`를 통해 `Spring Bean`으로 등록
           <br>
>- **`SpringBootWebSecurityConfiguration`**
   。`Servlet 어플리케이션`을 보호하는 역할의 `WebSecurityConfiguration Class`
         ▶ 웹보안을 위한 Default로 설정된 `Configuration Class`.
       ![](../images/52dbbd25b489c6872a94fa972b5247b142ef782218b8b92cd26f04a4fd07c17c.png)
。 `Spring`은 기본적으로 `FilterChain`을 통해 명시적으로 인증된 `HTTP Request`에 대해서만 허용 및 `formLogin()`과 `httpBasic()`이 기본적으로 활성화 설정되도록 설정됨.
  ▶ `CsrfFilter`도 기본적으로 활성화 설정이 되어있음.

> **`WebSecurityConfiguration` Class 설정**
>```java
@Configuration
public class SecurityConfig {
    @Value("${custom.baseUrl}")
    public String BASE_URL;
//
    @Bean
    SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
        return http
                .csrf(AbstractHttpConfigurer::disable)
                .cors(Customizer.withDefaults())
                .httpBasic(basic -> basic.disable())
                .formLogin(formLogin -> formLogin.disable())
  				// H2 설정 시 <iframe> 필요
                .headers(headers -> headers.frameOptions(frame -> frame.sameOrigin()))
                .sessionManagement(session->session.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
                .oauth2Login(Customizer.withDefaults())
                .authorizeHttpRequests(auth -> auth
                        // 개발 환경에서 필요한거 추후 운영에서 빼야됨
                        .requestMatchers("/h2-console/**", "/api/actuator/**", "/swagger-ui/**", "/v3/api-docs/**" ).permitAll()
//
                        // Preflight Request 허용
                        .requestMatchers(CorsUtils::isPreFlightRequest).permitAll()
//
                        // 로그인 / 회원가입은 익명 사용자만 가능
                        .requestMatchers(HttpMethod.GET, EndPoints.GET_ANONYMOUS).anonymous()
                        .requestMatchers(HttpMethod.POST, EndPoints.POST_ANONYMOUS).anonymous()
//
                        .requestMatchers(HttpMethod.GET, EndPoints.GET_ADMIN_AUTHENTICATED).hasAnyRole(Role.SUPER_ADMIN.name(), Role.ADMIN.name())
                        .requestMatchers(HttpMethod.GET, EndPoints.GET_AUTHENTICATED).authenticated()
//
                        .requestMatchers(HttpMethod.POST, EndPoints.POST_ADMIN_AUTHENTICATED).hasAnyRole(Role.SUPER_ADMIN.name(), Role.ADMIN.name())
                        .requestMatchers(HttpMethod.POST, EndPoints.POST_AUTHENTICATED).authenticated()
//
                        .requestMatchers(HttpMethod.PUT, EndPoints.PUT_ADMIN_AUTHENTICATED).hasAnyRole(Role.SUPER_ADMIN.name(), Role.ADMIN.name())
                        .requestMatchers(HttpMethod.PUT, EndPoints.PUT_AUTHENTICATED).authenticated()
//
                        .requestMatchers(HttpMethod.PATCH, EndPoints.PATCH_ADMIN_AUTHENTICATED).hasAnyRole(Role.SUPER_ADMIN.name(), Role.ADMIN.name())
                        .requestMatchers(HttpMethod.PATCH, EndPoints.PATCH_AUTHENTICATED).authenticated()
//
                        .requestMatchers(HttpMethod.DELETE, EndPoints.DELETE_ADMIN_AUTHENTICATED).hasAnyRole(Role.SUPER_ADMIN.name(), Role.ADMIN.name())
                        .requestMatchers(HttpMethod.DELETE, EndPoints.DELETE_AUTHENTICATED).authenticated()
//
                        .anyRequest().denyAll()
                )
                .build();
    }
//
     // CORS 관련 설정
    @Bean
    public WebMvcConfigurer corsConfigurer(){
        return new WebMvcConfigurer() {
            @Override
            public void addCorsMappings(CorsRegistry registry) {
                registry.addMapping("/api/**")
                        .allowedOrigins(BASE_URL)
                        .allowedMethods("*")
                        .allowedHeaders("*")
                        .allowCredentials(true)
                        .exposedHeaders("Authorization")
                        .maxAge(3600);
            }
        };
    }
//
    static public class EndPoints {
//
        public static final String[] GET_ANONYMOUS = { "/api/users/login", "/api/oauth2/authorization/google", "/api/oauth2/authorization/naver"} ;
        public static final String[] POST_ANONYMOUS = { "/api/users/signup"} ;
//
        public static final String[] GET_AUTHENTICATED = { "/api/users/**", "/api/posts/**", "/api/requests/**",
                "/api/categories/**", "/api/files/**", "/api/messages/**"  } ;
        public static final String[] GET_ADMIN_AUTHENTICATED = { "/api/admin/**"};
//
        public static final String[] POST_AUTHENTICATED = { "/api/users/**", "/api/posts/**", "/api/requests/**",
                 "/api/files/**", "/api/messages/**", "/api/feedback/**"  };
        public static final String[] POST_ADMIN_AUTHENTICATED = { "/api/categories/**", "/api/admin/**"};
//
        public static final String[] PUT_AUTHENTICATED = { "/api/users/**", "/api/posts/**", "/api/requests/**",
                 "/api/files/**", "/api/messages/**", "/api/feedback/**"  };
        public static final String[] PUT_ADMIN_AUTHENTICATED = { "/api/admin/**"} ;
//
        public static final String[] PATCH_AUTHENTICATED = { "/api/users/**", "/api/posts/**", "/api/requests/**",
                "/api/categories/**", "/api/files/**", "/api/messages/**", "/api/feedback/**"  };
        public static final String[] PATCH_ADMIN_AUTHENTICATED = { "/api/categories/**", "/api/admin/**"} ;
//
        public static final String[] DELETE_AUTHENTICATED = { "/api/users/**", "/api/posts/**", "/api/requests/**",
                "/api/files/**", "/api/messages/**", "/api/feedback/**"  };
        public static final String[] DELETE_ADMIN_AUTHENTICATED = { "/api/admin/**"} ;
    }
}
>```
。`WebSecurityConfiguration`을 담당하는 `@Configuration Class` 내 `BCryptPasswordEncoder객체`를 생성하여 `PasswordEncoder type`으로 `Spring Bean`으로 등록하는 `@Bean Method`를 정의.
 ▶ 추후 `계정` 저장 시 해당 `Password Encoder`를 통해 `단방향 암호화`되어 저장되어 `복호화` 불가능.
  <span>
  。`AuthentificationManager`를 `Spring Bean`으로 등록하는 `@Bean method` 정의
  <span>
  `.addFilterBefore(jwtFilter, UsernamePasswordAuthenticationFilter.class)`
  。`사용자`가 `JWT 토큰`을 `서버`에 전달 시 `JWT 검증` 용도로 구축한 `커스텀 Filter 구현체`를  `Spring Security Filter Chain`에 포함 [JWT 검증 필터](https://velog.io/@wjdtn747/Spring-Security-JWT%EB%A5%BC-%EA%B2%80%EC%A6%9D%ED%95%98%EB%8A%94-%ED%95%84%ED%84%B0-%EA%B5%AC%ED%98%84)
  ▶ `UsernamePasswordAuthenticationFilter` 가 동작하기전에 동작하도록 설정
            
> **`@EnableWebSecurity`**
。`Spring Secuirty`을 활성화 및 `웹보안 설정`을 구성하는 용도로 사용되는 `어노테이션`
    ▶ `Spring Security`를 설정 및 구성하는 `@Configuration Class`에 선언
                <span>
。`WebSecurityConfiguration` 역할의  **`@Configuration Class` 내 `Spring Bean`으로 등록된 `SecurityFilterChain`을 활성화**
 <span>
。`spring-boot-starter-security 의존성` 추가 시 별도의 `어노테이션` 선언 없어도 자동 활성화
<br>
>- **`@EnableWebFluxSecurity`**
   。`Tomcat`이 아닌 `Netty` 기반의 `비동기` 서버환경에서 선언하는 `어노테이션`

