---
title: Spring Security - 블랙리스트 관리를 통한 Refresh Token 인증 관리 로직 ( OAuth-3 )
date: 2026-06-01 09:31:47 +0900
categories:
- Spring OAuth
tags: []
permalink: /posts/spring-security-------refresh-token-------oauth-3-fc2272a79582/
math: true
render_with_liquid: false
velog_id: ad482911-f39f-4034-a312-3b96c7972dfb
last_modified_at: 2026-12-10 13:50:50 +0900
image:
  path: /assets/images/velog/a2e4895083fff424259eecd414a35c18c0f8e1b30b2d93a9019ffbf1fcd5e364.png
---

> **[이전 JWT 필터 작업](/posts/spring-security-oauth-----jwt-filter----jwt-----oauth-2-7106c592efff/)**

> **`블랙리스트`**  
> 。`블랙리스트 테이블`에 `로그아웃 할 사용자`의 `토큰`을 `입력`함으로써 해당 `토큰`을 통한 `로그인`을 차단하는 방식
>
> 。`블랙리스트`는 주로 `RDBMS`의 `테이블` 상에서 관리  
> ▶ `Redis` 등의 `인메모리 DB`에서 관리 시 `휘발성`이 매우 크기 때문에, `로그아웃`된 `토큰 정보`를 잃은 후 해당 `토큰`으로 `재로그인`하는 `보안 위험`이 존재
>
> 。`블랙리스트 테이블`의 경우 `토큰` 외에도 `로그아웃 시점`의 `IP주소`, `IP주소`를 통한 `로그아웃 장소 위치`를 기록가능

> **`Refresh Token` / `RefreshTokenBlackList` `Entity` 정의**  
> 。`RefreshToken`과 `RefreshTokenBlackList`는 서로 `생명주기`를 공유하므로, `Adapter`를 통해 같은 `Boundary Context`로 묶는다.
>
> > **`Refresh Token Entity` 생성**  
> > 。`사용자`가 `로그인` 시 발급되는 모든 `Refresh Token`을 저장하는 `Entity`
> >
> > 。한 `사용자`는 `로그인 / 로그아웃`을 반복 시  여러 `Refresh Token`을 가질 수 있으므로 `1:N 관계`를 형성
> >
> > ```java
> > @Entity
> > @Getter
> > @NoArgsConstructor(access = AccessLevel.PROTECTED)
> > public class RefreshToken {
> >     @Id
> >     @GeneratedValue
> >     private Long id;
> >     private String refreshToken;
> >     @Setter
> >     @ManyToOne
> >     @JoinColumn(name = "member_id")
> >     private Member member;
> >     @Builder
> >     public RefreshToken(
> >             String refreshToken,
> >             Member member
> >     ){
> >         this.refreshToken = refreshToken;
> >         this.member = member;
> >     }
> >     private LocalDateTime createdAt = LocalDateTime.now();
> >     private LocalDateTime updatedAt = LocalDateTime.now();
> > }
> > ```

> > **`RefreshTokenBlackList Entity` 정의**  
> > 。`Refresh Token`의 `만료`를 관리하는 `Entity`  
> > ▶ 해당 `Entity`에 등록된 `RefreshToken`의 경우 `만료`된 `토큰`으로서 `인증`을 차단.
> >
> > 。`RefreshToken`과 `1:1 관계`를 가짐.
> >
> > ```java
> > @Getter
> > @Entity
> > @NoArgsConstructor(access = AccessLevel.PROTECTED)
> > public class RefreshTokenBlackList {
> >     @Id
> >     @GeneratedValue(strategy = GenerationType.IDENTITY)
> >     private Long id;
> >     @OneToOne
> >     @JoinColumn(name = "refresh_token_id")
> >     private RefreshToken refreshToken;
> >     private LocalDateTime createdAt = LocalDateTime.now();
> >     private LocalDateTime updatedAt = LocalDateTime.now();
> >     public RefreshTokenBlackList(RefreshToken refreshToken) {
> >         this.refreshToken = refreshToken;
> >     }
> > }
> > ```

> > **`RefreshToken`과 `RefreshTokenBlackList`의 `Repository Layer` 정의**
> >
> > ```java
> > @Repository
> > public interface RefreshTokenBlackListRepository extends JpaRepository<RefreshTokenBlackList, Long> {
> >     boolean existsByRefreshToken(RefreshToken refreshToken);
> > }
> > ```
> >
> > 。`RefreshTokenBlackList`에 해당 `Refresh Token`이 존재하는지 판단하는 `쿼리 메서드` 정의  
> > ▶ 존재하는 경우 `로그아웃` 된 `Refresh Token`
> >
> > ```java
> > @Repository
> > public interface RefreshTokenRepository extends JpaRepository<RefreshToken,Long> {
> >     Optional<RefreshToken> findByRefreshToken(String refreshToken);
> >     default RefreshToken findByRefreshTokenOrThrow(String refreshToken){
> >         return findByRefreshToken(refreshToken).orElseThrow(
> >                 ()-> new RuntimeException("해당 RefreshToken을 찾을 수 없습니다.")
> >         );
> >     }
> > }
> > ```

> **`RefreshToken`과 `RefreshTokenBlackList`를 묶는 `Boundary Context`의 `Repository Layer`를 정의**  
> 。`RefreshToken`와 `RefreshTokenBlackList`를 `Adapter`로서 묶는 `Repository` 정의  
> ▶ 두 `도메인`은 동일한 `생명주기`를 공유하므로.
>
> > **`확장성`을 위해 `Repository 인터페이스` 정의**
> >
> > ```java
> > public interface TokenRepository {
> >     RefreshToken save(Member member, String token);
> >     Optional<RefreshToken> findValidRefreshTokenByTokenStr(String str);
> >     default RefreshToken findValidRefreshTokenByTokenStrOrThrow(String str){
> >         return findValidRefreshTokenByTokenStr(str).orElseThrow(
> >                 ()->new RuntimeException("유효한 토큰을 찾을 수 없습니다.")
> >         );
> >     }
> >     Optional<RefreshToken> findValidRefreshTokenByMemberId(Long memberId);
> >     default RefreshToken findValidRefreshTokenByMemberIdOrThrow(Long memberId){
> >         return findValidRefreshTokenByMemberId(memberId).orElseThrow(
> >                 ()->new RuntimeException("유효한 토큰을 찾을 수 없습니다.")
> >         );
> >     }
> >     RefreshToken appendBlackList(RefreshToken refreshToken);
> > }
> > ```

> > **`Refresh Token Table`에 생성된 `Refresh Token`을 저장하는 `메서드`**
> >
> > ```java
> > @Override
> >     public RefreshToken save(Member member, String token) {
> >         return refreshTokenRepository.save(
> >                 RefreshToken.builder()
> >                         .refreshToken(token)
> >                         .member(member)
> >                         .build()
> >         );
> >     }
> > ```

> > **`로그아웃` 시 전달된 `Refresh Token`을 `Refresh Token Blacklist Table`에 등록하는 `메서드`**
> >
> > ```java
> >  @Override
> >     public RefreshToken appendBlackList(RefreshToken refreshToken) {
> >         refreshTokenBlackListRepository.save(new RefreshTokenBlackList(refreshToken));
> >         return refreshToken;
> >     }
> > ```

> > **`사용자`로부터 전달된 `Refresh Token`을 통해  `Refresh Token Table`에서 해당하는 `Refresh Token`을 찾아서 `블랙리스트`에 등록되었는지 확인 후 반환하는 `메서드`**  
> > 。`RefreshTokenBlackList`에 `Refresh Token`이 존재하는지 확인하여 `블랙리스트`에 등록되었는지 확인
> >
> > ```java
> > // 사용자로부터 전달된 Refresh Token을 통해 블랙리스트에 등록되지 않은 Refresh Token을 Refresh Token Table에서 찾아서 반환하는 메서드
> >     @Override
> >     public Optional<RefreshToken> findValidRefreshTokenByTokenStr(String str) {
> >         // Access Token을 통해 Refresh Token Table에 저장된 Refresh Token을 가져옴
> >         RefreshToken foundedRefreshToken = refreshTokenRepository.findByRefreshToken(str)
> >                 .orElseThrow(
> >                         ()->new RuntimeException("서버에서 저장되지 않은 토큰입니다.")
> >                 );
> >         // 블랙리스트로 등록된 Refresh Token의 경우 비어있는 값으로 반환. 
> >         return ( isBannedRefreshToken(foundedRefreshToken) )?
> >                 Optional.empty()
> >                 :
> >                 Optional.of(foundedRefreshToken);
> >     }
> > ```

> > **`사용자`로부터 전달된 `Member ID`를 통해  `Refresh Token Table`에서 해당하는 `Refresh Token`을 찾아서 `블랙리스트`에 등록되었는지 확인 후 반환하는 `메서드`**  
> > 。 `JPQL`을 활용하여 `Refresh Token Table`과 `RefreshTokenBlackList Table`을 `JOIN` 후 `블랙리스트 등록 여부`로 `필터링`
> >
> > ```java
> > // 사용자로부터 전달된 Member ID를 통해 블랙리스트에 등록되지 않은 Refresh Token을 Refresh Token Table에서 찾아서 반환하는 메서드
> >     @Override
> >     public Optional<RefreshToken> findValidRefreshTokenByMemberId(Long memberId) {
> >         // memberID를 통해 찾은 Refresh Token의 Join된 Refresh Token Table의 데이터가 Null이어야한다.
> >         return em.createQuery(
> >                 """
> >                         SELECT rt
> >                             FROM RefreshToken rt
> >                             LEFT JOIN RefreshTokenBlackList rtb
> >                             ON rtb.refreshToken = rt
> >                             WHERE rt.member.id = :memberId
> >                             AND rtb.id is null
> >                         """, RefreshToken.class
> >         ).setParameter("memberId",memberId)
> >                 .getResultStream()
> >                 .findFirst();
> >     }
> > ```

> > **최종본**
> >
> > ```java
> > @Repository
> > @RequiredArgsConstructor
> > public class RefreshTokenRepositoryAdapter implements TokenRepository {
> >     private final RefreshTokenRepository refreshTokenRepository;
> >     private final RefreshTokenBlackListRepository refreshTokenBlackListRepository;
> >     private final EntityManager em;
> >     // 생성된 Refresh Token을 저장하는 메서드
> >     @Override
> >     public RefreshToken save(Member member, String token) {
> >         return refreshTokenRepository.save(
> >                 RefreshToken.builder()
> >                         .refreshToken(token)
> >                         .member(member)
> >                         .build()
> >         );
> >     }
> >     // 사용자로부터 전달된 Access Token을 통해 블랙리스트에 등록되지 않은 Refresh Token을 Refresh Token Table에서 찾아서 반환하는 메서드
> >     @Override
> >     public Optional<RefreshToken> findValidRefreshTokenByTokenStr(String str) {
> >         // Access Token을 통해 Refresh Token Table에 저장된 Refresh Token을 가져옴
> >         RefreshToken foundedRefreshToken = refreshTokenRepository.findByRefreshToken(str)
> >                 .orElseThrow(
> >                         ()->new RuntimeException("서버에서 저장되지 않은 토큰입니다.")
> >                 );
> >         // 블랙리스트로 등록된 Refresh Token의 경우 비어있는 값으로 반환.
> >         return ( isBannedRefreshToken(foundedRefreshToken) )?
> >                 Optional.empty()
> >                 :
> >                 Optional.of(foundedRefreshToken);
> >     }
> >     private boolean isBannedRefreshToken(RefreshToken refreshToken){
> >         return refreshTokenBlackListRepository.existsByRefreshToken(refreshToken);
> >     }
> >     // 사용자로부터 전달된 Member ID를 통해 블랙리스트에 등록되지 않은 Refresh Token을 Refresh Token Table에서 찾아서 반환하는 메서드
> >     @Override
> >     public Optional<RefreshToken> findValidRefreshTokenByMemberId(Long memberId) {
> >         // memberID를 통해 찾은 Refresh Token의 Join된 Refresh Token Table의 데이터가 Null이어야한다.
> >         return em.createQuery(
> >                 """
> >                         SELECT rt
> >                             FROM RefreshToken rt
> >                             LEFT JOIN RefreshTokenBlackList rtb
> >                             ON rtb.refreshToken = rt
> >                             WHERE rt.member.id = :memberId
> >                             AND rtb.id is null
> >                         """, RefreshToken.class
> >         ).setParameter("memberId",memberId)
> >                 .getResultStream()
> >                 .findFirst();
> >     }
> >     // `로그아웃` 시 전달된 `Refresh Token`을 `Refresh Token Blacklist Table`에 등록하는 `메서드`
> >     @Override
> >     public RefreshToken appendBlackList(RefreshToken refreshToken) {
> >         refreshTokenBlackListRepository.save(new RefreshTokenBlackList(refreshToken));
> >         return refreshToken;
> >     }
> > }
> > ```

> > **`Service Layer`에서 `Refresh Token 발급` 시 `Refresh Token Table`에 추가하는 `메서드`로 수정하기**
> >
> > ```java
> > public String issueRefreshToken(
> >             Long id
> >     ){
> >         Member foundedMember = memberRepository.findByIdOrThrow(id);
> >         String refreshToken = issue(id, Role.NONE, jwtProperties.getValidations().getRefresh());
> >         tokenRepository.save(foundedMember, refreshToken);
> >         return refreshToken;
> >     }
> > ```

> **`컨트롤러 구현 및 테스트`**
>
> > **`Refresh Token 재발급`**  
> > 。`Access Token 만료` 이후 `Refresh Token`을 `Cookie`에 포함하여 전달 시 해당 `Refresh Token`이 `블랙리스트`에 등록되지 않은 경우 `Access Token`을 `재발급` 후 반환
> >
> > ```java
> > @RestController
> > @RequiredArgsConstructor
> > public class AuthController {
> >     private final TokenRepository tokenRepository;
> >     private final TokenProvider tokenProvider;
> >     private final String REFRESH_TOKEN_NAME = "RT";
> >     @GetMapping("/refresh")
> >     public ResponseEntity<String> refreshToken(HttpServletRequest request){
> >         Cookie[] cookies = request.getCookies();
> >         if(cookies == null) throw new IllegalArgumentException("Cookie가 존재하지 않습니다.");
> >         String bearerToken = null;
> >         for(Cookie cookie : cookies){
> >             if (cookie.getName().equals(REFRESH_TOKEN_NAME)) bearerToken = cookie.getValue();
> >         }
> >         //
> >         if(bearerToken == null) throw new IllegalArgumentException("Refresh Token이 포함되지 않았습니다.");
> >         //
> >         if(!tokenProvider.validate(bearerToken)) throw new IllegalArgumentException("해당 서버에서 유효하지 않은 Refresh Token 입니다.");
> >         // Access Token을 통해 서버에 저장된 블랙리스트에 등록되지 않은 Refresh Token을 찾음
> >         RefreshToken foundedRefreshToken = tokenRepository.findValidRefreshTokenByTokenStr(bearerToken)
> >                 .orElseThrow(
> >                         () -> new RuntimeException("해당 Refresh Token과 연관된 Refresh Token을 찾을 수 없습니다.")
> >                 );
> >         // Access Token을 새로 생성 및 반환
> >         String accessToken = tokenProvider.issueAccessToken(
> >                 foundedRefreshToken.getMember().getId(),
> >                 foundedRefreshToken.getMember().getRole()
> >         );
> >         //
> >         return ResponseEntity.ok().body(accessToken);
> >     }
> > }
> > ```
> >
> > ![](/assets/images/velog/a2e4895083fff424259eecd414a35c18c0f8e1b30b2d93a9019ffbf1fcd5e364.png)
> >
> > ▶ `Cookie`에 `Refresh Token`을 포함하고, `Authorization Header`에 `Access Token`을 포함하여 `/refresh`로 전송 시 다음처럼 `Access Token`이 발급
