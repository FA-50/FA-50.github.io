---
title: 딥러닝 - Regularization and Generalization
date: 2025-04-30 11:19:34 +0900
categories:
- 시립대-딥러닝
tags: []
permalink: /posts/regularization-and-generalization-f2010da51712/
math: true
render_with_liquid: false
velog_id: 6ec5bd61-5f5e-44ed-90bb-7d9f6910c5ef
last_modified_at: 2026-12-17 11:58:30 +0900
image:
  path: /assets/images/velog/650322a959c8fd6b52193ce18445f70fdfc6cd101b1361654e61c0bffeb51ce8.png
---

>- **일반화 : Generalization**
。훈련데이터로 학습된 `Neural Network`모형이 처음 접하는 데이터에 대해서 좋은 성능을 보이도록 하는 능력
▶ 학습에서 `Complexity`와 `Generality` 사이 `trade off`를 발견하는게 중요.
<span>
。최근에는 `sharpness`과 `Generalization`이 밀접하게 연관이 있다는 연구가 존재
<br>
>- **Regularization**
。`Neural Network`모형이 훈련데이터에 대해 과적합하는것을 해결하기 위한 훈련기법.
▶ `L1/L2 Normalization`, `Dropout`, `Early stopping`

>- **`Neural Network`의 학습 ( Training )**
。훈련데이터 학습을 통해 최적화된 `Hyper parameter`를 **`Prior Knowledge`**로서 획득.
<SPAN>
。과거지식으로서 학습된 `Neural Network`모형이 미래에 있을 새로운 데이터에 대해 잘 적용된다는 보장은 할 수 없다.
  <span>
。`Machine Learning's Achilles gun` : 학습 데이터에 대해 데이터 분포가 stable하고 static하여 훈련데이터와 검증데이터간 결과가 크게 달라지면 안된다.
  ▶ `Stable/Static Distribution`의 가정이 깨지는 순간 모형의 성능이 매우 낮아짐.
    <span>
ex) 훈련데이터의 경우 실제사진으로 했지만, 검증데이터의 경우 만화로 사용 시 데이터의 도메인이 실물에서 2차원 Domain으로 변화한것으로 최종적으로 모형이 제대로 성능을 도출할 수 없다.
      <br>
<br>
>- **`Neural Network`의 검증 ( Testing )**
     。학습한 `Neural Network` 모형의 `hyper parameter` 성능을 검증.
    。`Test Dataset`은 `Train Dataset`과 관련이 전혀 없는 새로운 `Data`로서 모형의 `Generalization` 성능을 검증.
    
>**Overfitting과 Underfitting**
![](/assets/images/velog/650322a959c8fd6b52193ce18445f70fdfc6cd101b1361654e61c0bffeb51ce8.png)
>- **상황 설정**
$Y=F(x)$
      。`N`개의 data로서 `ML` 알고리즘으로 다항 회귀모형 $F$ 를 학습.
      ▶ 회귀모형 $F$는 차원은 정의되지않고, 선형 또는 비선형이 될 수 있다.
      <SPAN>
  。차원( `degree` )이 커질수록 모형이 복잡도( `Complexity` )가 증가.
   ▶ 모형의 `Complexity`와 `Generality` 간 `trade off`를 고려해야한다.
      <BR>
>- **Underfitting**
        。모형이 훈련데이터에 대해 제대로 학습하지 못해 훈련데이터에 대해 Error이 큰 경우.
        ▶ 모형이 제대로 학습되지 못한 상태이므로, 다른 검증데이터에 대해서도 여전히 Error이 큰 멍청한 상태.
        >> **Underfitting 원인**
        >>。모형이 Data의 Complexity를 표현하지 못할정도로 단순할때. ( ex : 1차함수 등의 선형 )
        ▶ 모형을 좀 더 훈련데이터에 대해 `fitting`되도록 학습을 수행.
        <SPAN>
        。훈련데이터의 크기가 모형을 훈련하기에 충분하지 않을때.
          ▶ `Train Dataset`의 크기를 증진.
  >-  <BR>
          <br>
>- **Overfitting**
      。모형이 훈련데이터에 대해 과적합되어 검증데이터를 정확하게 예측하지 못할 경우.
          >> **Overfitting 원인**
          。모형의 Complexity가 너무 높아서 복잡할때.
          ▶ `Neuron Network`의 특정 link를 가중치 w=0으로 설정하여 뉴런간 연결을 절단하여 `sparse model`을 구축.
          <span>
            。미래에 사용될 데이터에 대해 충분히 설명될 정도로 훈련데이터의 크기가 충분하지 않을때.
            ▶ 다양한 설명을 위해 훈련데이터셋의 크기를 증진.
            
 >**`Machine Learning`이 가질 수 있는 `Source Error`**
。 **`Approximation Error`**,  **`Generalization Error`**
                <br>
 >- **상황 설정**
  。$f$ : 타겟함수로서 예측하고자 하는 참모형
  。$g$ : 참모형 $f$에 근사하도록 `Machine Learning`으로 훈련한 모형
  。 $D$ : 실세계로부터 획득한 원본 DataSet
  다음을 만족.
                <span>
   。$g^{(D_i)}$ : 전체 Dataset $D$에서 추출된 특정 부분집합 DataSet을 기반으로 훈련한 모형
  ▶ 각각의 $D_i$는 다른 $D_j$와 독립됨.
                <span>
  。$\bar{g}$ : **average hypothesis** : 모든 $D_i$에 대해 각각 학습한 $g^{(D_i)}$들의 평균모형
       <span>
             $i,j=[1,N]$ , $i\ne j$에서  $\displaystyle D_i  \bigcap D_j=\emptyset$ 일때
         <span>
    $\bar{g}(x)=E_D{[g^{(D_i)}(x)]}$
           <br>
  $E_{out}\le E_{in}+\Omega$
              <span>
     。$E_{out}$ : `ML`의 회귀를 통한 예측치의 Error.
     。$E_{in}$ : **`Approximation Error`** : 훈련된 신경망모형과 실제세계의 참모형간 Error
     。$\Omega$ : **`Generalization Error`** : 수집된 데이터 간 `Variance`에 의한 Error
                <br>
 >>- **DataSet $D$의 특정 부분 DataSet $D_i$를 통한 예측치의 Error**
   <span>
$E_{out}(g^{(D_i)}(x))=E_X[(g^{(D_i)}(x)-f(x))^2]$
     <span>
$E_{out}(g^{(D_i)}(x))$ : 참모형 $f$와 훈련된 모형 $g$의 예측치 차이제곱의 기댓값.
       ▶ 머신러닝을 통해 최대한 타겟함수 $f$와 근사한 모형 $g$를 구축.
     ![](/assets/images/velog/57db25b0d6a4373d0075b79a0eeaa84612a14fba6ba8bbebf3a2f13a0828cd17.png)
       <br>
>>- **Dataset $D$의 모든 부분 DataSet $D_i$들의 $E_{out}(g^{(D_i)}(x))$의 기댓값**
 $E_D[{E_{out}(g^{(D_i)}(x))}]=E_D{[E_X[(g^{(D_i)}(x)-f(x))^2]]}=E_X{[E_D[(g^{(D_i)}(x)-f(x))^2]]}$
       <SPAN>
 ▶ 식 정리
         <SPAN>
 $E_D[(g^{(D_i)}(x)-f(x))^2]= E_D[((g^{(D_i)}(x)-\bar{g}(x))+(\bar{g}(x)+f(x)))^2]$
         <span>
 완전제곱식으로 표현 시
           <SPAN>
 $=E_D[(g^{(D_i)}(x)-\bar{g}(x))^2]+(\bar{g}(x)+f(x))^2+2(g^{(D_i)}(x)-\bar{g}(x))(\bar{g}(x)+f(x))]$
             <span>
 $(\bar{g}(x)-f(x))^2$는 상수이므로, $E_D{[(\bar{g}(x)-f(x))^2]}=(\bar{g}(x)-f(x))^2$
 <span>
$=E_D[(g^{(D_i)}(x)-\bar{g}(x))^2]+(\bar{g}(x)-f(x))^2$ + $E[2(g^{(D_i)}(x)-\bar{g}(x))(\bar{g}(x)+f(x))]$
   <SPAN>
  이때, $E_D[2(g^{(D_i)}(x)-\bar{g}(x))(\bar{g}(x)+f(x))]$ 에서 $E_D[(g^{(D_i)}(x)-\bar{g}(x))]=0$이 된다.
     ▶ $E_D[(g^{(D_i)}(x)-\bar{g}(x))]=\bar{g}(x)-f(x)=0$ 이므로.
     <span>
   따라서. 식정리시 다음 식이 도출됨.
 <span>
 $E_D[{E_{out}(g^{(D_i)}(x))}]=E_X[E_D[(g^{(D_i)}(x)-\bar{g}(x))^2]+(\bar{g}(x)+f(x))^2]$
   <br>
>>- **분산** : $Variance(x)=E_D[(g^{(D_i)}(x)-\bar{g}(x))^2]$
   。훈련모델 ( $g^{D_i}(x)$ )이 **Average Hypothesis ( $\bar{g}(x)$ )**를 설명하는 정도
   ▶ 훈련데이터 $D_i$에 과적합될 경우 다른 DataSet들의 훈련모형들의 평균간 차이가 커지므로 분산이 증가. 
   <span>
  。`Generalization`에 관계됨.
 >>>- **분산의 원인**
   。 분산은 주로 훈련데이터의 `DataSet Limitation`에 의해 소량의 훈련데이터에 대하여 **`Overfitting`** 되어 발생.
     ▶ 훈련데이터를 증가하는것으로 분산을 감소.
   <span>
   。분산이 증가하면 편향이 감소하지만 훈련모형( $g^{(D_i)}$ )이 `Overfitting`되어 훈련데이터($D_i$)가 아닌 다른 데이터($D_j$)를 이용한 예측( $g^{(D_j)}(x)$ )의 성능이 매우 감소한다.
 >>- <br>
     <br>
>>- **편향** : $Bias^2(x)=(\bar{g}(x)+f(x))^2$
  。**Average Hypothesis ( $\bar{g}(x)$ )**이 참모형 $f(x)$를 근사 ( `approximation` )해서 설명하는 정도
 >>>- **편향의 원인** : 
     。현실세계의 참모형$f$를 설명하기에 훈련모형이 지나치게 단순하여 발생.
     ▶ 참모형을 잘 묘사하도록 훈련모형의 `Complexity`를 증진하여 편향을 감소.
     <span>
 。편향이 증가하면 분산이 감소하지만 `Underfitting`으로서 훈련데이터를 이용한 참모형( $f$ )과의 오차가 매우 커진다.
 >>-  <br>
       <br>
>>- **`Bias and Variance Dilemma`** : 
   。편향을 감소시키면, 분산이 증가하고, 반대의 경우도 마찬가지인 경우 발생.
   ▶ 분산과 편향 간 `trade off`를 찾아야한다.
![](/assets/images/velog/eb55237ba74582a29102524dac3c9ee9f81ee866a9503f3b61586c1087078d9c.png)
( 왼쪽 : 0차원 모형, 오른쪽 : 1차원 모형 , 빨간색선 : 참모형 , 점선 : $\bar{g}$ )
       <span>
     。0차원 모형의 경우 **훈련모형이 단순하여 다른 훈련모형과의 차이( $Variance$ )의 정도는 적지만, 참모형과 $\bar{g}$의 차이( $Bias^2$ )은 상대적으로 크다.**
         <span>
    。1차원 모형의 경우 **훈련모형이 복잡하여 다른 훈련모형과의 차이( $Variance$ )의 정도는 크지만, 참모형과 $\bar{g}$의 차이( $Bias^2$ )는 상대적으로 작다.**
           <br>
        >>>- **`Occam's Razor`**
           。모형 간 서로 비슷한 정도의 Error를 갖는다면 가장 단순한 모형을 선택해야하는게 좋음.
           ▶ `Bias`와 `Variance`간 절충을 통해 Overfitting 방지.
           
           
           
 > **Regularization 기법** : 
             。`Neural Network`는 태생적으로 많은 parameter를 포함하는 복잡한 모형이므로, `Overfitting`되기 매우 쉽다
    ▶ `Neural Network`모형이 훈련데이터에 대해 과적합하는것을 해결하기 위한 훈련기법
           <span>
 >- **`Early Stopping`**
    。모형 훈련 시 `Overfitting`되기 전에 학습을 중단.
     ▶ 훈련데이터셋은 모형의 parameter 훈련 시 사용되며, 검증데이터셋은 과적합 직전의 `early stopping point`를 확인하기위한 수단으로 사용.
     ![](/assets/images/velog/790ca3feafd1e9691a6083ca284f28a7d5c75b216e69de88101f2c4fec310752.png)
。학습이 진행되면서 검증데이터와 훈련데이터의 손실함수값이 감소하지만, **`early stopping point` 이후 `Overfitting` 시 훈련데이터의 손실함수값은 계속 감소하지만, 검증데이터의 손실함수값은 증가.**
             <br>
>- **`K-fold Cross Validation`** : 
    。주어진 전체 Dataset $D$를 $n$개의 각각 독립적인 부분집합으로 분리하여 **$n-1$개의 부분집합을 훈련데이터로서 사용하고, 나머지 1개의 부분집합을 검증데이터로 사용.**
             <br>
>- **$L_p$ Regularization**
             。손실함수 식에 term을 추가하여 가중치값을 `regularizing`.
             ▶ 특정 뉴런의 가중치를 $w=0$으로 조정하여 `Neuron Network` 모형의 `Neuron` 간 연결을 단절시켜서 `Sparse`한 `Neuron Network` 모형을 구축하면서 **`Overfitting`을 방지**.
             <span>
 。일반적으로 $L_1$보다 $L_2$의 성능이 안정적이고 좋으므로, $L_2$를 사용.
             <span>
   $\dot{L}=L(f(x;w),y)+\lambda||w||_p$
               <span>
        。$\lambda$ : hyperparameter
                 <span>
                 。$||w||_p$ : $\displaystyle(\sum^n_{i=1}|w_i|^p)^{\frac{1}{p}}$ : 절댓값적용
       >>- **$L_1$ Regularization : ( `Lasso` )**
                   。특정 가중치의 값을 0으로 설정하여 모형의 연결을 단절하면서 모형의 복잡도를 감쇠.
                   <span>
       $\displaystyle \dot{L}=L(f(x;w),y)+\lambda\sum^n_{i=1}|w_i|$
                     <span>
 。손실함수에 해당 term( $\lambda\sum^n_{i=1}|w_i|$ )을 추가하고 역전파를 수행할 경우.
          <span>
            $\Delta_w\dot{L}=\Delta_wL(f(x;w),y)+\lambda*sgn(w)$
                       <span>
            ▶  $sgn(w)$의 경우
              $w>0$일 경우 $sgn(w)=1$
                         $w=0$일 경우 $sgn(w)=0$
                         $w<0$일 경우 $sgn(w)=-1$
                       <span>
  이후 경사법 도출 시.
           <span>
   $w_{t+1}=w_t-\eta\Delta_w\dot{L}$
             <span>
     ▶ $w_{t+1}=w_t-\eta(\Delta_wL(f(x;w_t),y)+\lambda*sgn(w_t))$
       <span>
    ▶ $w_{t+1}=w_t-\eta\lambda*sgn(w_t)-\eta\Delta_wL(f(x;w_t),y)$
       <span>
。** $w_t-\eta\lambda*sgn(w_t)$이 선행적으로 적용되어 $w_t$를 0에 가깝게 조정한 후 경사법이 적용.**
▶ 가중치 $w_t$를 0에 가깝게 조정하여 `Neuron`간 연결을 단절시켜서 모형을 sparse하게 구축하여 Overfitting 방지.
>>> 。 $w_t>0$ 일 경우, $sgn(w_t)=1$을 만족하므로, $w_t-\eta\lambda sgn(x_t)$를 통해 $\eta\lambda$만큼 빼서 $w_t$를 0에 가깝도록 조정.
                        <span>
。 $w_t<0$ 일 경우, $sgn(w_t)=-1$을 만족하므로, $w_t-\eta\lambda sgn(x_t)$를 통해 $\eta\lambda$만큼 더해서 $w_t$를 0에 가깝도록 조정.
   <span>
 。 $w_t=0$ 일 경우, $sgn(w_t)=0$을 만족하므로 변화가 없다.  
 <br>
  >>>- **`Lasso` 수학적 설명**
   ![](/assets/images/velog/3d4e5fe0355080f837441874dab22502c5e7765918fdcc2bb20bba5331a62e06.png)
。$L_1$ norm의 제약조건은 $||\beta_1||+||\beta_2||\le t$ 로서의 다이아몬드 꼴의 제약조건
                          <span>
 。타원 : 손실함수의 등고선
                          <span>
   。교차점 : 등고선이 제약조건에 처음으로 닿는지점 : **최적해**
    ▶ 다이아몬드꼴의 꼭짓점에서 $\beta$계수 中 일부가 정확히 0이되는 방향으로 정규화를 수행하여 `feature selection`을 통해 모형의 sparsity를 유도.
     >>- <br>
                          <br>
      >>- **$L_2$ Regularization : ( `Ridge` )**
            。특정 가중치의 값을 작게 조정하여 뉴런간 연결 약화하여 `Overfitting` 방지
                   <span>
       $\displaystyle \dot{L}=L(f(x;w),y)+\lambda\sum^n_{i=1}w_i^2$
                     <span> 
      。손실함수에 해당 term( $\lambda\sum^n_{i=1}w_i^2$ )을 추가하고 역전파를 수행할 경우.
                       <span>
     $\Delta_w\dot{L}=\Delta_wL(f(x;w),y)+2\lambda w$
                         <span>
      경사법 도출 시 
      $w_{t+1}=w_t-\eta\Delta_w\dot{L}$
        <span>
     ▶ $w_{t+1}=w_t-\eta(\Delta_wL(f(x;w_t),y)+2\lambda w_t)$
                           <span>
       ▶ $w_{t+1}=(1-\eta2\lambda )w_t-\eta\Delta_wL(f(x;w_t),y)$
                             <span>
                              $\eta,\lambda>0$ 이므로, $w_t$를 0에 가깝게 조정.
                             <span>
                 。해당 식에서 $(1-\eta2\lambda )w_t$에 의해 $(1-\eta2\lambda )$는 penalty로서 $w_t$의 값이 매우 작도록 조정하여 `Neuron`간 연결을 약화시키면서 `overfitting`을 방지.
▶ $L_1$처럼 $w_t$를 0으로 만드는게 아닌, 값을 매우 작게 제작.
                               ▶ 일반적으로 $L_1$보다 $L_2$의 성능이 안정적이고 좋으므로, $L_2$를 사용.
 >>>- **`Ridge` 수학적 설명**
![](/assets/images/velog/96350c74d07b350c9687421af75fd92f599abc8ad6f435d4e8c6000b8041e2ec.png)
。$L_2$ norm의 제약조건은 $\beta_1^2+\beta_2^2\le t$ 로서의 원형꼴의 제약조건
                          <span>
 。타원 : 손실함수의 등고선
                          <span>
   。교차점 : 등고선이 제약조건에 처음으로 닿는지점 : **최적해**
    ▶ 둥근 경계때문에 대부분의 $\beta$의 모든 계수는 0이 되지 않지만,  작은값으로 감소하는 방향으로 정규화를 수행하여 뉴런간 연결 약화하여 `Overfitting` 방지
 >>- <br>
                               <BR>
             >>- **Batch Normalization**
              。`Internal Covariate Shift`의 문제점을 해결하기위해 개발된 기법.
                    ▶ 각 은닉층에 값을 input할때마다 활성화값 분포가 변화하므로, 모든 값 분포를 표준정규분포를 통해 정규화를 수행하여 각각의 값분포를 동일한 분포를 갖도록 설정 및 parameter $\delta$ , $\beta$를 통해 값 분포 변화.
              ![](/assets/images/velog/5b7d79c08eeef29e58b7ca704f17420f7b00bacedba5b8bf23433e926d329bdb.png)
             。 모든 데이터의 경우 정규화된 경우 $x=[-1.96,1.96]$의 95%의 범위로 분포되어있는데, `sigmoid`함수의 경우 해당 범위에서 선형을 보이므로, 학습에 매우 좋지않은 특징을 지니므로, **`SGD`를 수행하면서 parameter $\delta$ , $\beta$가 훈련되면서 해당 parameter를 통해 $x=[-1.96,1.96]$의 범위 내에 위치하지못하도록 설정.**
      ![](/assets/images/velog/eabba9559637ba6b8dd42750dad71c00f4badc1352c79eff7bfcab76437e97e4.png)
                                 <Span>
 。**테스트 단계**
     。훈련 시점의 미니배치학습의 parameter $\delta$ , $\beta$의 평균을 저장 후 
$\mu_{BN}=\frac{1}{N}\sum_iu^i_{batch}$
                                 <span>
 $\sigma^2_{BN}=\frac{1}{N}\sum_i\sigma^2_{batch}$
                                   <span>
 → $\displaystyle BN(X)=\delta(\frac{x-\mu_{BN}}{\sigma^2_{BN}})+\beta$
     ▶ 다음 수식에 적용하여 Normalization을 수행.
               >>>- **`Internal Covariate Shift`**
   ![](/assets/images/velog/95fa948e18e357dfa65348f76045e9de43627db294bc57123a605d242b755758.png)
  。`Neuron Network` 모형의 학습을 수행하는동안 각 은닉층의 input을 통한 활성화값 분포가 계속 변화하면서 문제 도출.
<span>
 **`Difficulty in training`** : 
。각각의 **은닉층이 전개됨에 따라 모든 활성화 입력값의 분포가 계속 변화하여 각 은닉층이 연속적으로 수렴하기가 어려움을 겪으면서 모형의 훈련이 느려지면서 비용이 매우 증가**하게됨.
  <span>
  **`Vanishing / Exploding gradient`** : 
 。활성화값 분포가 극단적으로 narrow / wide 되면서, gradient의 경우도 극단적으로 0에 가깝게 감소하거나, 매우 큰값으로 증가될 수 있는 단점이 존재.
    <span>
  **`Reduced Generalization`** : 
      。각각의 `Batch`마다 data가 `unstable`하고, `inconsistent`할 경우, 모형의 경우 다른 데이터에 대해 `Generalize`하기에 어려움을 겪을 수 있음.
      >>- <br>
      <br>
      >>- **Dropout**
      。`Co-Adaption`을 줄이기위해 개발된 기법.
      ![](/assets/images/velog/135b05487962ca661287d146b49c2bf4df896b6f41f285c8f4500fb2359ea9d2.png)
      。Random하게 각 은닉층의 일정비율의 뉴런을 선정하여 0으로 설정하여 학습을 반복. 
      ▶ `Neuron Network`에 noise를 생성하여 뉴런간의 의존성이 생기는것( `Co-adaptation` )을 방지.
      <span>
    `Ensemble effect` : 
    。`Dropout`을 통해 랜던하게 뉴런을 Drop 후 네트워크모형 구축 시 각각의 네트워크는 다른 형태로 구성되는 효과를 도출되므로, 서로 다른 Network 모형들과 동시에 협업되는 효과를 도출.
        ▶ 개별 모형의 overfitting 또는 noisy 문제를 감소시키는 효과 도출.
        ![](/assets/images/velog/305cafa3f561618be6462c42dfda9fcf8736d9dbf226a07686c5f07af53f30a1.png)
$r$~$Bernouill(a)$의 베르누이 분포에서 r값을 추출.
        。 $r={1\ with\ p=a\brace0\ with\ p=1-a}$
        ▶ 확률 $a$ 인 경우, 해당 뉴런은 생존하며, 확률 $1-a$의 나머지 뉴런은 사라져서 없어짐.
        <span>
     。또한 `dropout rate` $\alpha$를 scaling factor로서 사용할 수 있다.
          <span>
      $h_k=g(\alpha W_kh_{k-1}+b_k)$
            <span>
            $g$ : 활성화함수
            $\alpha$ : training phase에서 이용된 dropout rate
              <span>
      ▶ training phase 동안 $\alpha$의 확률에 따라 neuron들이 drop되는것을 확인 가능.
     >>>- **`Co-adaptation`**
      。특정 뉴런들의 의존성이 매우 강화되어 하나의 뉴런이 된것처럼 행동하는 현상을 의미.
▶ 예를 들어 3개의 뉴런을 훈련 했는데 하나의 뉴런처럼 행동 시 2개 뉴런분의 Cost를 낭비.
 >>- <br>
  <br>
  >>- **데이터증강 : `Data Augmentation`**
     。기존 훈련데이터에 변화를 부여하여 새로운 훈련데이터를 생성하면서 훈련데이터셋의 수를 증가시키는 기법.
     ▶ 훈련데이터 수를 증가시키므로, `Overfitting`을 방지하고  `Generalization`을 증진.
                <span>
     。훈련데이터가 imbalanced되어 조금 존재하는 category의 훈련데이터에 대해 훈련데이터 수를 증가시킬 수 있다.
                  >>> **`Data Augmentation` 기법**
                  >>>- **이미지데이터** :
                  。`Random Crop` , `Rotation` , `Coloring` , `Blurring` , etc
                  <br>
                  >>>- **Text 데이터** : 
                  。`Translation-Back Translation` , `Insertion` , `Deletion` , etc
                  <br>
                  >>>- **시계열데이터**
                  。`Window slicing` , `Noise Injection` , etc