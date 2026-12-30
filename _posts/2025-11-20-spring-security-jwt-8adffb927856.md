---
title: Spring Security - JWT를 통한 로그인 기능 구현
date: 2025-11-20 21:02:56 +0900
categories:
- Spring Security
tags: []
permalink: /posts/spring-security-jwt-8adffb927856/
math: true
render_with_liquid: false
velog_id: 5ac123dd-e2f0-4057-8424-afd40cbcea9b
last_modified_at: 2026-12-06 09:49:05 +0900
image:
  path: /assets/images/velog/dec584a007de53afc8399b3b8024593ea5514ef5567381ab22000fb1aedff3f5.png
fa50_velog: true
fa50_links: {"HTTPS": "/posts/https-504f334f3406/", "Spring-Security-JWT-발급": "/posts/spring-security-jwt-241f871ae33e/", "Spring-Security-Refresh-Token을-Redis에-저장하여-재발급기능-구현하기": "/posts/spring-security-refresh-token--redis-c3c6a7dac573/", "Spring-Security-Web-Security-Configuration-설정": "/posts/spring-security-web-security-configuration-fed08d0413d6/", "Spring-요청에-대한-공통응답을-수행하는-커스텀-클래스-정의": "/posts/spring-647b779ae392/"}
---

> **`Web Security Configuration` 설정**
。[Web Security Configuration](https://velog.io/@wjdtn747/Spring-Security-Web-Security-Configuration-%EC%84%A4%EC%A0%95)
。`로그인` 시 사용하는 `API`에 대해  `Spring Security`에 의해 `인증`에 대한 `검증`을 수행하지 않도록 설정
`private static final String[] POST_PERMIT_ALL = {"/members", "/auth/login"};`

> **`JWT 발급`**
[JWT 발급](https://velog.io/@wjdtn747/Spring-Security-JWT-%EB%B0%9C%EA%B8%89)
  
  

  

>**`로그인 기능` 구현**
。`JWT Token`의 `Refresh Token`을 발급받기 위해 `로그인` 을 수행
<span>
  。`계정 생성` 시 `PasswordEncoder`를 통해 `계정`에 `Hashing`된 `Password`를 저장
▶ **`해싱`한 상태로 `비밀번호`를 `DB`에 저장하여 `DB`가 해킹되어 `비밀번호`를 탈취되더라도 `복호화`는 불가능**
  <span>
 。`로그인` 시 `로그인 ID`와 `로그인 PW`를 `Request Body` 내 저장하여 `서버`에 전달하여 `인증`에 대한 `검증`을 수행
  ▶ `로그인 PW`를 `Hashing` 및 `DB`에서 `로그인 ID`에 해당하는 `계정`의 `Hashing` 된 `PW`를 꺼내서 `비교검증`을 수행
<br>
>- **`계정`을 관리하는 `Service Class`에서 `Web Security Configuration`에서 정의한 `PasswordEncoder`를 활용하여 `JPA`를 통해 `계정` 저장 시 `패스워드`를 `암호화`하여 저장**
。`@Configuration Class`에서 정의한 `PasswordEncoder`의 `Spring Bean`을 주입 후 `JPA`를 통해 `Entity`로 `영속화` 시 `계정`의 `password`를 `Bcrypt 알고리즘`으로 `해싱`
▶ **`Hashing`은 `단방향 암호호`이므로 `Hashing`한 상태로 `비밀번호`를 `DB`에 저장 할 경우 `DB`가 해킹되어 `비밀번호`를 탈취되더라도 `복호화`는 불가능**
>```java
@RequiredArgsConstructor
@Service
@Transactional	 // 트랜잭션의 원자성 보장
public class MemberServiceImpl implements MemberService {
	private final MemberRepository memberRepository;
	private final PasswordEncoder passwordEncoder;
	// 계정 생성
	@Override
	public void createMember(MemberRequest.Create request){
		var member = MemberEntity.normalMember(
			request.loginId(),
			passwordEncoder.encode(request.password()), // PasswordEncoder로 암호화
			request.name(),
			request.email(),
			request.mobile(),
			request.gender(),
			request.birthday()
		);
		memberRepository.save(member);
	}
}
>```
>- **`Authentication`을 수행하는 `Repository Layer`의 `@Repository` 생성**
。`JPA`를 통해 `loginId`를 기반으로 검색 수행 시 `query method`를 통해 `커스텀 메서드` 구축
>```java
public interface MemberRepository extends JpaRepository<MemberEntity, Long> {
	Optional<MemberEntity> findByLoginId(String loginId);
	default MemberEntity findByLoginIdOrThrow(String loginId){
		return findByLoginId(loginId).orElseThrow(()-> new CustomException(ErrorCode.FAIL_LOGIN)));
	}
}
>```
  ▶ `NPE` 방지
<br>
>- **`Authentication`을 수행하는 `Service Layer`의 `@Service Class` 생성**
。`PW`를 `Hashing` 및 기존 `DB`에 저장된 `LoginID`에 해당하는 `계정`의 `Hashing`된 `PW`를 조회하여 `비교검증` 수행
▶ `passwordEncoder객체.matches(평문패스워드 , 암호화패스워드);`를 사용하여 검증
<SPAN>
  。**`password` 간 `비교검증`이 수행된 경우 `클라이언트`에게 `JWT 토큰`을 발급하는 `서비스 로직`으로 `Access Token`과 `Refresh Token`를 각각 발급 후 `컨트롤러`로 반환**
▶ 위에서 정의한 `JwtService 클래스`를 통해 `조회`한 `Member객체`의 `Id`를 전달하여 `Jwt Token` 발급 후 `사용자`에게 `반환`
  <span>
。이때, `Redis DB`에 생성된 `Refresh Token`을 전송하여 저장 [Redis - Refresh Token 재발급](https://velog.io/@wjdtn747/Spring-Security-Refresh-Token%EC%9D%84-Redis%EC%97%90-%EC%A0%80%EC%9E%A5%ED%95%98%EC%97%AC-%EC%9E%AC%EB%B0%9C%EA%B8%89%EA%B8%B0%EB%8A%A5-%EA%B5%AC%ED%98%84%ED%95%98%EA%B8%B0) 
>```java
@Service
@Transactional
@RequiredArgsConstructor
public class AuthService {
	private final MemberRepository memberRepository;
	private final PasswordEncoder passwordEncoder;
  	private final PojoJwtProperties pojoJwtProperties;
	private final JwtService jwtService;
  	@Override
	public Pair<String,String> LoginAccount(AccountRequest.Login request) {
		// Login ID로 기존 DB에 저장된 계정의 Hashin 된 PW를 조회
		// Null 체크는 해당 Repository 인터페이스의 default 메서드에서 검증
		Account foundedAccount = memberRepository.findByEmailOrThrow(request.email());
		// 입력된 raw password와 DB의 hash password를 비교검증
		PreConditions.validate(
			passwordEncoder.matches(request.password(),foundedAccount.getPassword()),
			ErrorCode.FAIL_LOGIN
		);
//
		PreConditions.validate(
			foundedAccount.getStatus().equals(AccountStatus.ACTIVATED),
			ErrorCode.FAIL_LOGIN
		);
		// 비교검증 성공 시 각각 만료시간을 전달하여 Access Token과 Refresh Token을 생성하여 발급 후 Pair로 반환
		String accessToken = jwtService.issue(
			foundedAccount.getId(),
			pojoJwtProperties.getJwt().accessTokenExpiration()
		);
//
		String refreshToken = jwtService.issue(
			foundedAccount.getId(),
			pojoJwtProperties.getJwt().refreshTokenExpiration()
		);
// Redis에 해당 RefreshToken을 저장
		refreshTokenRepository.save(
			new RefreshToken(
				request.email(),
				refreshToken
				)
		);
// 
		return Pair.of(accessToken, refreshToken);
	}
}
  >```
>- **`@RequestBody`를 `Mapping`할 `DTO` 정의**
  。`사용자`가 `loginId`와 `password`를 `HTTP Request Body`에 포함 시 `바인딩`
>```java
@NoArgsConstructor(access = AccessLevel.PROTECTED)
public class LoginRequest {
	public record Login(
		@NotBlank String loginId,
		@NotBlank String password
	){ 
	}
}
>```
>- **`Access Token`을 포함하여 `클라이언트`에게 `응답`할 `DTO` 정의**
 >```java
@NoArgsConstructor(access = AccessLevel.PROTECTED)
public class LoginResponse {
	public record Login(
		String accessToken
	){}
}
 >```
    
    
    
    
>`서버`는 `로그인 성공` 시 각각 `Access Token`과 `Refresh Token`을 발급하며 **`Access Token`은 `Response Body`에 포함하여 , `Refresh Token`은 `HttpOnly, Secure Cookie`에 저장하여 `프론트엔드`에게 전달**
<BR>
  >- **`클라이언트`에 `Refresh Token`을 `HttpOnly`, `Secure` `flagf`가 적용된 `Cookie`에 저장하는 이유?**
  。`Cookie`에 `HttpOnly`, `Secure` `flagf`를 적용하여 `쿠키`를 안전하게 관리.
  <span>
 ` Set-Cookie: id=a3fWa; Expires=Wed, 21 Oct 2015 07:28:00 GMT; Secure; HttpOnly`
 [쿠키](https://velog.io/@wjdtn747/%EC%BB%B4%ED%93%A8%ED%84%B0-%EB%84%A4%ED%8A%B8%EC%9B%8C%ED%81%AC-Application-Layer-HTTP-Cookie-Session-Token)
  。`HttpOnly flagf`를 적용하면 **`클라이언트`의 `JavaScript`를 통한 `쿠키`에 접근을 원천차단**
  ▶ `CSRF` / `XSS 공격`으로 부터 `쿠키값`을 보호하므로 `Refresh Token`을 `HttpOnly Cookie`에 보관하는 이유
     <span>
   。`Secure flagf`를 적용 시 `TLS/SSL`을 사용하는  [HTTPS](https://velog.io/@wjdtn747/HTTPS)를 사용하는 경우에만 `쿠키`를 전송하도록 설정되어 `네트워크` 중간에 `Refresh Token`을 포함한 `쿠키`에 `암호화`가 적용되어  탈취되도 알 수없음.
       <span>
 。 `쿠키`의 `수명`은 `Redis DB`에 저장하는 `Refresh Token`과 동일하게 설정
>>**`XSS`( Cross-Site Scripting )**
      ▶ `브라우저`에 `악성 JS`를 주입해 `쿠키` 또는 `개인정보`를 탈취
 
    
> **`Authentication`을 수행하는 `Controller Layer`의 `@Controller Class` 생성**
。`login 용도 Controller`는  `Request Body` 내 `ID`와 `PW`를 포함하여 `암호화`하도록 `@PostMapping` 선언
▶  `Request Body` 내 `데이터`는 `암호화`되어 `송신자 브라우저`가 아니면 확인할 수 없으므로
  <SPAN>
 。`Service Layer`에 `Login ID`와 `PW`를 전달한 후 `로그인 성공` 시 `Service Layer`에서 발급하여 전달한 `Access Token`과 `Refresh Token`을 `DTO`에 포함 후 **`ResponseBody`**를 통해 `클라이언트`에게 응답
    [공통응답을 정의하는 커스텀클래스](https://velog.io/@wjdtn747/Spring-%EC%9A%94%EC%B2%AD%EC%97%90-%EB%8C%80%ED%95%9C-%EA%B3%B5%ED%86%B5%EC%9D%91%EB%8B%B5%EC%9D%84-%EC%88%98%ED%96%89%ED%95%98%EB%8A%94-%EC%BB%A4%EC%8A%A4%ED%85%80-%ED%81%B4%EB%9E%98%EC%8A%A4-%EC%A0%95%EC%9D%98)
       <span>
。 `Access Token`과 `Refresh Token`을 각각 발급하여 `AT`는 `Response Body`, `RT`는 `Cookie`에 담아서 `클라이언트`에게 전송
▶ 이후 `사용자`는 `만료`된 `토큰`을 `서버`에 전달하는 경우 `Redis`의 `Refresh Token`과 함께 초기화 후 제공
>```java
    private static final String cookieName = "RT";
	@Override
	@PostMapping("/login")
	public ResponseEntity<ApiResultResponse<AccountResponse.Login>> logIn(
		@RequestBody @Valid AccountRequest.Login login,
		HttpServletResponse response
	) {
		//
		Pair<String,String> pairToken = authService.LoginAccount(login);
		// HttpOnly, Secure 쿠키 생성
		Cookie cookie = new Cookie(cookieName,pairToken.getSecond());
		cookie.setMaxAge(12*60*60); // 12시간 : Redis DB의 RT 수명과 동일하게 설정
		cookie.setSecure(true); // HTTPS 에만 쿠키 전송
		cookie.setHttpOnly(true); // JS에서 접근 불가능
		cookie.setPath("/");
		response.addCookie(cookie);
		//
		return ApiResultResponse.data(
			SuccessCode.LOGIN_SUCCESS,
			new AccountResponse.Login(
				pairToken.getFirst()
			)
		);
	}
>```
![](../images/1051e3b78bb43cb19654d49b08192c78950446eecb90681c86127ab77e43ba2a.png)
 ![](../images/0d153221ec9749fa1d0d139838656d5fee202f2b1917af72dcc9a6a0ba25f532.png)
▶ `AT`는 `Response Body`에, `RT`는 `Cookie`에 포함되어 전송됨

    
    
    
    
    
 