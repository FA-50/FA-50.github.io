---
title: Spring Security - OAuth 로그인 시 AuthenticationSuccessHandler를 활용한 JWT 발급 및 반환
  ( OAuth-1 )
date: 2026-05-26 08:23:09 +0900
categories:
- Spring OAuth
tags: []
permalink: /posts/spring-security-oauth-----authenticationsuccesshandler----jwt-------oa-0ba51c72a5eb/
math: true
render_with_liquid: false
velog_id: 9077acf0-911a-430e-9059-9d8dcb366fc3
last_modified_at: 2026-11-17 09:39:06 +0900
fa50_velog: true
fa50_links: {"Java-정적-팩토리-메서드": "/posts/java-a8be160675b4/", "OAuth-OAuth2User-OAuth2UserService": "/posts/oauth-oauth2user-oauth2userservice-0630c3cc68f4/", "OAuth-OAuth를-활용한-세션-로그인-구현": "/posts/oauth-oauth-7113b1a4277b/", "Spring-Security-JWT를-통한-로그인-기능-구현": "/posts/spring-security-jwt-8adffb927856/", "Spring-Security-OAuth-2.0-구글-로그인-구현": "/posts/spring-security-oauth-2-0-f0bf9fd2c16f/", "Spring-Security-OAuth-로그인-시-JWT-Filter를-활용한-JWT-검증-수행-OAuth-2": "/posts/spring-security-oauth-----jwt-filter----jwt-----oauth-2-7106c592efff/", "Spring-Security-SecurityFilterChain": "/posts/spring-security-securityfilterchain-597b65ec641f/", "Spring-Security-jwtkjjwt를-활용한-JWT-토큰-발급-OAuth-0": "/posts/spring-security-jwtkjjwt----jwt-----oauth-0-c33180859cae/"}
---
> **`서버 접속` 시 `OAuth Provider`의 `로그인 페이지`로 `리디렉션`하는 `컨트롤러` 정의하기**
>```java
@Override
    @GetMapping("/google/login")
    public void redirectToGoogle(
          @RequestParam(required = true) String redirect_uri,
          @RequestParam(required = true) String state,
          HttpServletResponse httpServletResponse
    ) throws IOException {
        OauthHolderSingleton instance = OauthHolderSingleton.getInstance();
        instance.setRedirect_uri(redirect_uri);
        instance.setState(state);
        httpServletResponse.sendRedirect("/oauth2/authorization/google");
    }
>```





>**`이벤트 핸들러` ( Event Hanlder )**
。`이벤트` 발생 시 `이벤트`에 대응하는 `로직`을 수행하는 `객체`
ex )  `OAuth 로그인` 성공 시 `성공 이벤트` / `실패 이벤트`를 발생



> **`SimpleUrlAuthenticationSuccessHandler`**
。`로그인 성공` 시 `사용자`를 특정 `URL`로 `리다이렉트`하는 `역할`을 수행하는 `Spring Security`의 `클래스`
▶ 가장 자주 사용되는 `AuthenticationSuccessHandler` 중 하나.
<span>
。해당 `이벤트 핸들러`를 `상속`하는 `이벤트 핸들러 클래스` 정의 및 `로그인`시 `토큰`을 `클라이언트`에게 `반환`하거나 `실패`를 알리는 `로직`을 작성
>```java
public class Oauth2SuccessHandler extends SimpleUrlAuthenticationSuccessHandler {
    @Override
    public void onAuthenticationSuccess(HttpServletRequest request, HttpServletResponse response, Authentication authentication) throws IOException, ServletException {
        super.onAuthenticationSuccess(request, response, authentication);
    }
}
>```
>- **`onAuthenticationSuccess( HttpServletRequest, HttpServletResponse, Authentication )`**
。`사용자`가 `로그인`이 성공한 순간 자동으로 실행되는 `콜백 메서드`
<span>
。 `DefaultOAuth2UserService.loadUser()`가 호출되어 `인증`된 이후에 동작하며, 이를 통해 `Security Context`에 등록된 **`Authentication 구현체`가 `매개변수`로 전달**
▶ 해당 `Authentication 구현체`의 `Principal`에 `인증된 사용자`의 `UserDetails 구현체`가 포함되어있음.
>```java
@Override
    public void onAuthenticationSuccess(
            HttpServletRequest request,
            HttpServletResponse response,
            Authentication authentication
    ) throws IOException, ServletException {
        CurrentUser principal = (CurrentUser) authentication.getPrincipal();
    }
>```
▶ 해당 [`Authentication 구현체`]
  <span>
。 주로 해당 `메서드`에서 `로그인 성공` 시 `JWT 토큰`을 발급하여 `브라우저`로 `응답`하는 `로직`을 작성
<span>
。`JWT 토큰`을 반환하는 경우 `super.onAuthenticationSuccess(request, response, authentication);`를 정의하지 말아야한다.
  ▶ 이를 호출 시 특정 `URL`로 `리디렉션`을 수행하므로, `JWT 토큰` 반환 시 문제가 발생할 수 있음.

  
  
  

>[OAuth 로그인 기능](https://velog.io/@wjdtn747/Spring-Security-OAuth-2.0-%EA%B5%AC%EA%B8%80-%EB%A1%9C%EA%B7%B8%EC%9D%B8-%EA%B5%AC%ED%98%84) , [JWT 토큰 발급 기능](https://velog.io/@wjdtn747/Spring-Security-jwtkjjwt%EB%A5%BC-%ED%99%9C%EC%9A%A9%ED%95%9C-JWT-%ED%86%A0%ED%81%B0-%EB%B0%9C%EA%B8%89-OAuth-0)을 활용하여 사용자가 `OAuth 로그인` 시 `사용자`에게 `백엔드 서버`에서 `JWT 토큰` 발급 후 반환하는 로직 작성
<BR>
>- **`Repository Layer` 작성**
。[Member 정보 참고](https://velog.io/@wjdtn747/Spring-Security-JWT-%ED%86%A0%ED%81%B0-%EB%B0%9C%EA%B8%89)
>```java
public interface UserRepository extends JpaRepository<Users, Long> {
    default Users findByIdOrThrow(Long id){
        return findById(id).orElseThrow(
                ()-> new BusinessException(ErrorCode.PLAYER_NOT_FOUND)
        );
    }
    Optional<Users> findByEmail(String email);
    default Users findByEmailOrThrow(String email){
        return findByEmail(email)
                .orElseThrow(
                        ()->new BusinessException(ErrorCode.PLAYER_NOT_FOUND)
                );
    }
}
>```
>- **`UserDetails` 역할의 [OAuth2User 구현체](https://velog.io/@wjdtn747/OAuth-OAuth2User-OAuth2UserService) 정의**
。`OAuth2User`를 상속한 `DTO 클래스` 정의
<span>
。`로그인` 이후 `OAuth Provider`에서 전송한 `데이터`를 포함하도록 구성
<span>
。[정적 팩토리 메서드 패턴](https://velog.io/@wjdtn747/Java-%EC%A0%95%EC%A0%81-%ED%8C%A9%ED%86%A0%EB%A6%AC-%EB%A9%94%EC%84%9C%EB%93%9C)을 사용하여 `Entity` 수신 시 `UserDetails 구현체`로 `매핑`
▶ `객체` 생성을 `도메인`이 주도함으로써 `사용자`가 `Entity 간 매핑`을 고려하지 않도록 설정이 가능 
▶ `객체 변환`이므로, `메서드명` : `from()`을 지정
>```java
@Accessors(chain = true)
@Getter
public class CurrentUser implements OAuth2User {
    @Setter
    private Long id;
    private String email;
    private String name;
    @Setter
    private UserRole role;
    private Map<String,Object> attributes;
    @Override
    public Collection<? extends GrantedAuthority> getAuthorities() {
        return List.of(
                new SimpleGrantedAuthority(role.getValue())
        );
    }
    @Builder
    private CurrentUser(
            String email,
            String name,
            Map<String, Object> attributes
    ){
        this.email = email;
        this.name = name;
        this.attributes = attributes;
    }
    public static CurrentUser from(Users player){
        if (player == null) throw new BusinessException(ErrorCode.PLAYER_NOT_FOUND, "해당 계정을 찾을 수 없습니다.");
        return CurrentUser.builder()
                .name(player.getDisplayName())
                .email(player.getEmail())
                .build()
                .setId(player.getId())
                .setRole(player.getRole());
    }
}
>```
>- **`Service Layer` 정의 및 `OAuth2.0` 을 통한 `로그인 로직` 작성**
  。`Service Layer`에서 `DefaultOAuth2UserService` 상속 및 [OAuth 로그인 성공 시 로직](https://velog.io/@wjdtn747/OAuth-OAuth%EB%A5%BC-%ED%99%9C%EC%9A%A9%ED%95%9C-%EC%84%B8%EC%85%98-%EB%A1%9C%EA%B7%B8%EC%9D%B8-%EA%B5%AC%ED%98%84)에서 `loadUser() 메서드` 참고하여 구현
<span>
。[Factory 패턴 클래스](https://velog.io/@wjdtn747/OAuth-OAuth%EB%A5%BC-%ED%99%9C%EC%9A%A9%ED%95%9C-%EC%84%B8%EC%85%98-%EB%A1%9C%EA%B7%B8%EC%9D%B8-%EA%B5%AC%ED%98%84)를 통해 각 `OAuth Provider`에서 반환하는 `자원 응답 구조`에 대해 대응하면서 `커스텀 OAuth2User 구현체`를 생성하도록 설정
<span>
。추가로 `ID`를 기반으로 `계정`을 찾아 `CurrentUser`를 생성하여 반환하는 `메서드`를 작성 
▶ [JWT 검증 필터](https://velog.io/@wjdtn747/Spring-Security-OAuth-%EB%A1%9C%EA%B7%B8%EC%9D%B8-%EC%8B%9C-JWT-Filter%EB%A5%BC-%ED%99%9C%EC%9A%A9%ED%95%9C-JWT-%EA%B2%80%EC%A6%9D-%EC%88%98%ED%96%89-OAuth-2)에서 `검증` 이후 `Authentcation 구현체`를 생성하여 `Security Context Holder`에 등록 시 활용됨
>```java
@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class AuthService extends DefaultOAuth2UserService {
    private final UserRepository userRepository;
    private final TokenProvider tokenProvider;
    @Override
    public OAuth2User loadUser(
            OAuth2UserRequest userRequest
    ) throws OAuth2AuthenticationException {
        OAuth2User oAuth2User = super.loadUser(userRequest);
        //
        String providerId = userRequest.getClientRegistration().getRegistrationId();
        // OAuth Provider 이메일 추출
        String extractedEmail = getEmailFromOauth2User(
                providerId,
                oAuth2User
        );
        //
        Users foundedUser;
        try {
            foundedUser = userRepository.findByEmailOrThrow(extractedEmail);
        } catch ( BusinessException e ){
            // 회원가입 되지 않은 계정의 경우
            throw new OAuth2AuthenticationException(ErrorCode.NOT_REGISTERED.getMessage());
        }
        //
        if(providerId.equalsIgnoreCase("GOOGLE")) providerId = "gmail";
        // 계정에 등록된 Provider과 다른 Provider에서 로그인한 경우
        if(!foundedUser.getProvider().equals(providerId))
            throw new OAuth2AuthenticationException(ErrorCode.NOT_SAME_ORIGIN_PROVIDER.getMessage());
        //
        return CurrentUser.from(foundedUser);
    }
    public String getEmailFromOauth2User(
            String provider,
            OAuth2User oAuth2User
    ){
        return switch (provider.toUpperCase()){
            case "GOOGLE" -> oAuth2User.getAttribute("email").toString();
            case "NAVER" -> {
                Map<String, Object> response = (Map<String, Object>) oAuth2User.getAttribute("response");
                yield response.get("email").toString();
            }
            default -> throw new BusinessException(ErrorCode.NOT_SUPPORTED_OAUTH_PROVIDER);
        };
    }
	public CurrentUser loadCurrentUserByEmail(String email){
        return CurrentUser.from(
                userRepository.findByEmailOrThrow(email)
        );
    }
}
>```
。 반환된 `OAuth2User 구현체` ( = `UserDetails` )는 이후 `Authentication 구현체`의 `Principal`에 포함되어 `SecurityContextHolder`의 현재 `스레드`의 `SecurityContext`에 저장됨
▶ 이후 `SimpleUrlAuthenticationSuccessHandler`에 의해 조회되어 `토큰 발급` 시 활용됨
<br>
>- **`SecurityConfiguration` 정의**
。`JWT 기반 인증`을 수행하므로, `Http Basic`과 `Form based Login`을 비활성화
<span>
。`JWT 기반 인증`은 `Session`을 사용하지 않으므로, `필터체인`에서 [sessionManagement](https://velog.io/@wjdtn747/Spring-Security-SecurityFilterChain)를 통해 `세션 관리 전략`을 `STATELESS`로 설정하여 `세션`이 생성되지 않도록 설정 
<SPAN>
。`CORS 관련 설정`을 위해 [auth.requestMatchers(CorsUtils::isPreFlightRequest).permitAll()](https://velog.io/@wjdtn747/Spring-Security-SecurityFilterChain)를 통해 모든 `Preflight Request`에 대해 허용하도록 설정
>```java
@Configuration
public class SecurityConfig {
    @Bean
    public PasswordEncoder passwordEncoder(){
        return new BCryptPasswordEncoder(10);
    }
    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity httpSecurity){
        return httpSecurity
                .csrf(csrf -> csrf.disable())
                .cors(Customizer.withDefaults())
                .httpBasic(httpBasic->httpBasic.disable())
                .formLogin(form -> form.disable())
                .sessionManagement(
                        config -> config.sessionCreationPolicy(
                                SessionCreationPolicy.STATELESS
                        )
                )
                .authorizeHttpRequests(
                        auth -> auth
                                .requestMatchers(CorsUtils::isPreFlightRequest).permitAll()
                                .requestMatchers("/admin/**").hasAuthority("ADMIN")
                                .requestMatchers("/member/**").hasAuthority("MEMBER")
                                .anyRequest().authenticated()
                )
                .build();
    }
}
>```





> **`SimpleUrlAuthenticationSuccessHandler`를 정의하여 `로그인` 성공 시 `JWT 토큰`을 반환하는 `이벤트 핸들러 클래스` 정의하기**
。해당 `클래스`는 `SimpleUrlAuthenticationSuccessHandler`를 상속 및 `onAuthenticationSuccess() 구현 콜백 메서드`를 구현
<span>
。`인증`이 완료된 이후 `SecurityContext`의 `Authentication 구현체`의 `Principal`에 `DefaultOAuth2UserService.loadUser()`를 통해 등록된 `OAuth2User 구현체`를 가져와서 활용 
<BR>
>- **`이벤트 핸들러 클래스` 정의**
> 。**`Http Response`의 `Response Body`에 `Token`을 담아서 반환하는 경우** `ObjectMapper`를 활용해서 `HttpServletResponse 객체`에 `JSON 직렬화` 후 포함해서 응답 
>```java
@Component
@RequiredArgsConstructor
public class Oauth2SuccessHandler extends SimpleUrlAuthenticationSuccessHandler {
    private final TokenProvider tokenProvider;
    private final ObjectMapper objectMapper = new ObjectMapper();
    private final JwtProperties jwtProperties;
    private static final String REFRESH_TOKEN_NAME = "RT";
    @Override
    public void onAuthenticationSuccess(
            HttpServletRequest request,
            HttpServletResponse response,
            Authentication authentication
    ) throws IOException, ServletException {
        CurrentUser principal;
        if(authentication.getPrincipal() instanceof CurrentUser c){
            principal = c;
        } else {
            throw new BusinessException(
                    ErrorCode.AUTHENTICATION_ERROR,
                    "Authentcation객체에서 형변환 중 오류가 발생했습니다."
            );
        }
        //
        KeyPair keyPair = tokenProvider.issueKeyPair(
                principal.getId(),
                principal.getEmail(),
                principal.getRole()
        );
        //
        Cookie cookie = new Cookie(REFRESH_TOKEN_NAME, keyPair.refreshToken());
        cookie.setMaxAge(jwtProperties.getValidations().getRefresh().intValue());
        cookie.setHttpOnly(true);
        cookie.setSecure(true);
        cookie.setPath("/");
        response.addCookie(cookie);
        //
        response.setStatus(HttpServletResponse.SC_OK);
        response.setContentType(MediaType.APPLICATION_JSON_VALUE);
        response.setCharacterEncoding(StandardCharsets.UTF_8.name());
        //
        objectMapper.writeValue(
                response.getWriter(),
                Map.of(
                        "success", "true",
                        "data", Map.of(
                                "accessToken", keyPair.accessToken(),
                                "tokenType", "Bearer"
                        )
                )
        );
    }
}
>```
2. **`로그인` 성공 시 `Access Token`은 `Authorization Header` / `Refresh Token`은 `HttpOnly`과 `Secure flagf`가 적용된 `Cookie`에 저장 후 `클라이언트`에게 `리디렉션`하는 경우**
[JWT 토큰 발급 및 쿠키로 반환하는 경우](https://velog.io/@wjdtn747/Spring-Security-JWT%EB%A5%BC-%ED%86%B5%ED%95%9C-%EB%A1%9C%EA%B7%B8%EC%9D%B8-%EA%B8%B0%EB%8A%A5-%EA%B5%AC%ED%98%84)
>```java
@Component
@RequiredArgsConstructor
public class Oauth2SuccessHandler extends SimpleUrlAuthenticationSuccessHandler {
    private final TokenProvider tokenProvider;
    private final JwtProperties jwtProperties;
    private static final String COOKIE_NAME = "RT";
    @Value("${custom.jwt.redirection.base}")
    private String BASE_URL;
    @Override
    public void onAuthenticationSuccess(
            HttpServletRequest request,
            HttpServletResponse response,
			// DefaultOAuth2UserService.loadUser() 가 호출되어 인증된 이후의 Authentication 구현체가 전달
            Authentication authentication
    ) throws IOException, ServletException {
        //  인증이 완료된 현재 사용자의 Authentication 구현체에서 Pringcipal를 추출 후 OAuth2User 구현체로 캐스팅
        CurrentUser currentUser = ( authentication.getPrincipal() instanceof CurrentUser c )? c : null ;
        if(currentUser == null) throw new RuntimeException("알 수 없는 사용자 정보입니다.");
        // Access Token / Refresh Token 발급
        KeyPair keyPair = tokenProvider.issueKeyPair(
                currentUser.getId(),
                currentUser.getRole()
        );
        // Header에 Access Token을 포함 및 쿠키에 Refresh Token을 포함한 이후 리디렉션 수행
        Cookie cookie = new Cookie(COOKIE_NAME, keyPair.refreshToken());
        cookie.setMaxAge(jwtProperties.getValidations().getRefresh());
        cookie.setSecure(true);
        cookie.setHttpOnly(true);
        cookie.setPath("/");
        response.addCookie(cookie);
        // Authorization Header에 AccessToken을 포함
        response.setHeader(
                HttpHeaders.AUTHORIZATION,
                keyPair.accessToken()
        );
        getRedirectStrategy().sendRedirect(request,response,BASE_URL);
    }
>```
▶ `쿠키`의 `수명`을 `RT 수명`과 동일하게 설정
![](../images/e4c3b1bdd60297b07006decfb08fc1f0e61479feb8d3652d9bb48c60c11bcab9.png)
▶ `쿠키`에 `RT`가 포함됨을 확인 가능
<BR>
>- **`Spring Filter Chain`에 `이벤트핸들러 클래스` 등록**
[oauth2.successHandler(핸들러클래스)](https://velog.io/@wjdtn747/Spring-Security-SecurityFilterChain)를 통해 `필터체인`에 `핸들러 클래스`를 등록한다.
>```java
@Configuration
@RequiredArgsConstructor
public class SecurityConfig {
    private final Oauth2SuccessHandler oauth2SuccessHandler;
    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity httpSecurity){
        return httpSecurity
                .oauth2Login(
                        oauth2 -> oauth2.successHandler(oauth2SuccessHandler)
                )
			///
}
>```






















