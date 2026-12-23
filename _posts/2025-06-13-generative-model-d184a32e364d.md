---
title: 딥러닝 - Generative Model
date: 2025-06-13 12:59:40 +0900
categories:
- 시립대-딥러닝
tags: []
permalink: /posts/generative-model-d184a32e364d/
math: true
render_with_liquid: false
velog_id: 98ccd8ff-5229-41d4-bb55-7f0ad6aaf4c6
last_modified_at: 2026-12-16 14:10:53 +0900
image:
  path: /assets/images/velog/c7051c56f925ac9a44fb00b5711e77d71c09e81f1af2e8984c7b86635c1112f3.png
---

>- **`판별형모델` ( Discriminative Model )** 
   。기존 `RNN` / `ANN` / `CNN` 을 의미
      。$P(Y|X)$ 를 모델링하는 **`결정경계학습`**
      ▶ 입력 $X$을 통해 출력 $P(Y|X)$를 예측하는 관계를 모델링
      <SPAN>
      ex)  강아지 사진 ( $X$ )를 input하는 경우 Dog Class( $Y$ )로 예측
      <br>
>- **`생성형모델` ( Generative Model )**
  。새로운 `데이터`를 생성할 수 있는 모델
<SPAN>
。`텍스트, 이미지, 음악` 등 다양한 `형태`의 새로운 `컨텐츠`를 스스로 생성하는 `AI 시스템`
▶ `분`
  <span>
      。`확률분포` $P(X)$를 모델링하는 **`데이터 분포학습`**
      ▶ 임의의 데이터 $X$에 대한 $P(X)$의 `데이터 전체 분포`를 학습하여 데이터 자체를 생성할 수 있도록 모델링
        <SPAN>
       。`훈련데이터`를 통해 학습 시 `훈련데이터`를 포함한 **모든 데이터 영역에 대한 확률분포를 추정하여 `Sampling`을 통한 가상의 데이터를 추출**가능
          <span>
       。`Deep Learning`을 사용하지 않고도 `Generative Modeling`이 가능.
            ▶ `Kalman Filter` , `Markov Model` 등
          
 > **`DGM`( Deep Generative Model )**
   。`Deep Learning` + `Generative Modeling`
   ▶ 딥러닝을 활용한 데이터의 생성과정을 학습하여 `Generative Model`의 모델링을 수행.
 >- **Deep Generative Model 분류**
![](/assets/images/velog/c7051c56f925ac9a44fb00b5711e77d71c09e81f1af2e8984c7b86635c1112f3.png)
>>- **Explicit Density Modeling**
        。데이터 $X$의 확률분포 $P(X)$를 수학적으로 명시적으로 모델링하는 방법
            ▶ `Model`이 직접 데이터가 생성될 확률을 계산하도록 학습.
              <SPAN>
。`VAE` 등의 모델링 기법이 존재.
<br>
  >>- **Implicit Density Modeling**
        。데이터$X$의 확률분포( $P(X)$ )를 명시적인 수식없이 `Sampling`을 통해 간접적으로 확률분포( $P(X)$ )를 도출하는 모델링 기법
     <SPAN>
    。`GAN` 기법등이 존재
 
       
> **`AE`( AutoEncoder )**
   。딥러닝에서 입력데이터( $x$ )를 `FNN`인 `Encoder`, `Decoder`를 통해 `Latent`( $h(x)$ )로 압축하고 입력데이터로 재복원( $\hat{x}$ : Reconstruction )하는 비지도 학습모델
       ▶ 데이터특징추출 / 이상탐지 등에 사용
           <span>
。`AutoEncoder`가 은닉층이 `input`과 `output`의 차원과 동일한 차원을 갖는 단위행렬일 경우 가장 간단.
       <span>
   。**`Latent Modeling`** : $x$를 `Encoder`를 통해 `Latent`( $h(x)$ )로 압축 시 $h(x)$에 $x$의 모든 잠재적인 `feature representation`를 포함하도록 `Auto Encoder`를 학습
 ▶ `Latent Modeling`을 통해 도출된 `Auto Encoder`의 `Latent` $h(x)$와 $x$간 확률분포를 모델링한 `Generative Model`을 도출.
         <span>
   $\displaystyle P(x)=\sum_{h(x)}P(x,h(x))$
           <span>
  ▶ 이후 정의된 `Generative Model`의 확률분포 $P(x)$에서 `Sampling`하여 데이터를 생성
<br>
 >- **Auto Encoder 구조**
 ![](/assets/images/velog/52e30623eb1cf724527217e8d85c20ab1ecb0d4fbaa968eb2395e21fb67915f6.png)
    。`Encoder`와 `Decoder`는 `MLP`가 될 수 있으며, 거의 대층적인 층 크기와 깊이를 가짐.
 ▶ 입력데이터 $X$를 `latent`로 압축 후 재복원해야하므로 구조가 대칭적으로 유사해야함.
     >>-   **`Encoder`** : 
         <SPAN>
  `latent vector`  $h(x)=z=g(a(x))=\sigma(b+Wx)$
           <SPAN>
       。입력데이터를 저차원공간의 벡터( `Latent Vector` )로 압축
   ▶ 압축된 상태이므로, $h(x)$의 차원은 $x$에 비해 작다
            <span>
    。`latent` ( $h(x)=z$ ) : 데이터 $x$의 `feature representation`
       ▶ `Latent Modeling`을 통해 $x$의 모든 잠재된 `feature representation`를 포함하도록 `Auto Encoder`의 학습을 수행.
       <br>
 >>- **`Decoder`** :
         <span>
    $\hat{x}=o(\hat{a}(x))=\sigma(c+W^*h(x))$
           <span>
       。`Encoder`에 의해 압축된 `Latent Vector`를 다시 원래 차원의 데이터로 **Reconstruction**
       ▶ `Encoder`와 대칭적으로 유사한 `MLP` 구조를 가진다.
  >-  <BR>
       <br>
   >- **`Auto Encoder`의 `손실함수`**
<SPAN>
 。 **`이진 크로스엔트로피 함수`**
             <SPAN>
     $\displaystyle L(f(x))=-\sum^D_{d=1}(x_d log(\hat{x}_d)+(1-x_d)log(1-\hat{x}_d))$
               <span>
。 **`MSE`**
          <SPAN>
      $\displaystyle L(f(x))=\frac{\sum^D_{d=1}(\hat{x}_d-x_d)^2}{2}$
  <span>
▶ **입력 데이터 $x_d$와 Decoder의 Output $\hat{x}_d$의 차이( $Loss$ )를 최소화하도록 `AutoEncoder`를 학습**
   <br>         
 >- **Stacked Denoising Autoencoder**    
    。`Robustness`가 높은 생성형 모델을 구축하기 위해 기존 `Auto Encoder`에서 `Noise Process`가 추가.
   `Robustness` : 데이터에 Noise , 데이터편향이 존재해도 높은성능을 도출.
    <span>
   。인위적으로 입력데이터 $x$에 Noise를 부과한 후 ( $\dot{x}$ ) `Encoder`를 통해 압축하여 `Latent`($h(\dot{x})$)를 구축 및 `Decoder`를 통해 Denoising된 $x$를 재복원
     ▶ 데이터 `Noise`에 `Robust`한 `Generative Model` 구축 
      <span>
  。손실함수는 `Auto Encoder`와 동일
      <BR>
>- **Stacked Denoising Autoencoder 구조**
![](/assets/images/velog/700ae04040906b4a2d5aedaa6ef7532ef0bd9abb7c7a594defc76e794b7c845f.png)
    >>- **Noise Process  = Data Augmentation**
   <span>
   $\dot{x}=q_D(x)$
  >>>**Noise 기법 종류**
    >>>- **Additive Gaussian Noise**
     <span>
       $q_D{x}=x+\epsilon$
       <span>
       where $\epsilon$~$N(\mu_D,\sigma_D)$
         <br>
     >>>- **Masking Noise**
         <span>
     $q_D(x)=x*\epsilon$
           <span>
       where $\epsilon$~$Bernoulli(p)$
       >>- <br>
     <br>
        >>-   **`Encoder`** : 
         <SPAN>
  `latent vector`  $h(\dot{x})=z=g(a(\dot{x}))=\sigma(b+W\dot{x})$
           <SPAN>
       。`Noise`가 포함된 입력데이터( $\dot{x}$ )를 저차원공간의 $h(\dot{x})$( `Latent Vector` )로 압축
       <br>
 >>- **`Decoder`** :
         <span>
    $\hat{x}=o(\hat{a}(\dot{x}))=\sigma(c+W^*h(\dot{x}))$
           <span>
       。`Noise`가 포함된 `Latent Vector`를 다시 원본 입력데이터( $x$ )로 복원
       ▶ $\dot{x}$의 Noise를 제거한 $x$로 복원.
>- <br>
             <br>
>-  **`VAE` ( Variational Auto Encoder ) **
    。`Deep Generative Model`의 수식을 정의하는 `Explicit Density Modeling`
     。 기존 `AutoEncoder`의 경우 단순 인코딩-디코딩을 통한 `Latent` 도출로 `Latent`에 대한 모델링이 불가능. 
   ▶ `Latent`에 대한 확률적인 모델링을 구현한  。`Probabilistic AutoEncoder`
>>- **`VAE` 개념**
。설정 : $Z$이 정규분포( $Z$~$N(\mu,\sigma^2)$ )를 따르는 확률변수이고,  데이터 $X$가 주어졌을때
▶ 데이터 $X$를 `evidence`로서 $Z$~$N(\mu(X),\sigma^2(X))$이 성립하도록 학습
             <SPAN>
   。**변분분포**( $q_{\phi}{(Z|X)}$ )로서 정규분포( $Z$~$N(\mu(X),\sigma^2(X))$ )를 설정 후 **변분추론**을 통한 학습을 통해 $D_{KL}(q_\phi(Z|X)||p_\theta(Z|X))$를 최소화하여 현실세계를 표현하는 참의 확률분포( $p_\theta(Z|X)$ )와 근사한 확률분포를 구현하도록 `Latent Modeling`을 수행.
 ![](/assets/images/velog/d2728b971fdb21825662fc080aeb68cb44c137ebe640b53a802da3de6549a968.png)
  。`VAE`에서 input ($X$)를 `Encoder` ( $q_\phi(Z|X)$ )를 통해 `latent`( $Z$ )으로 압축
 ▶ 이때 , 변분분포로서 $Z$~$N(\mu(X),\sigma^2(X))$로 정의
               <SPAN>
   。`latent`( $Z$ )을 `Decoder` ( $p_\theta(X|Z)$ )를 통해 $\hat{X}$를 Reconstruction.
                 <span>
。 이후 `VAE`의 $Loss$를 최소화하여 `latent`의 확률분포 $Z$~$N(\mu(X),\sigma^2(X))$ $\approx$ $p_\phi(X)$으로 최대한 근사하도록 **`Latent Modeling`**을 수행.
  ▶ 훈련데이터를 `VAE`를 통해 학습된 `Generative Model` ( $p_\phi(X)$ )를  Sampling하여 훈련데이터에는 없는 새로운 데이터를 생성할 수 있다.
 <BR>
 >>- **`VAE`에서의 $Loss$**
                <span>
      `latent` $h(x)=Z$ 일때
                <span>
  $Loss=E_{q\phi(Z|X)}[log(p_\theta(X|Z))]-D_{KL}(q_{\phi}(Z|X)||p_{\theta}(Z))$
                  <SPAN>
 。`Reconstruction Error` :  
                    <span>
   $E_{q\phi(Z|X)}[log(p_\theta(X|Z))]$
                                          <span>
▶ `input`( $X$ )를 `latent`( $Z$ )로 압축 후 다시 `input`( $\hat{X}$ )으로 `Reconstruction` 시 발생하는 Error
      <span>
   。`Regularizer` :
     <span>
$D_{KL}(q_{\phi}(Z|X)||p_{\theta}(Z))$
       <span>
$p_{\theta}(Z)$ : 사전확률로서 변분분포 $q_{\phi}(Z|X)$가 완전한 정규분포로 추론되는 것을 방지하기위한 자유도 제한 역할.
   ▶ 참모형이 정규분포는 아니므로 정규분포로 완전히 학습되는것을 방지.
   >>>-  **`KL Divergence` ( Kullback-Leibler Divergence )**
                。두 확률분포 간 차이를 측정하는 지표
                ▶ 보통 실제(참) 확률분포($P(x)$)를 기준으로 근사한(모델) 확률분포($Q(x)$)가 얼마나 다른지 수치로 지시
  <span>
$\displaystyle D_{KL}(P||Q)=\sum_xP(x)log\frac{P(x)}{Q(x)}$
    <BR>
  >>>- **변분분포 ( Variational Distribution ) $q(z|x)$**
 。현실세계의 복잡한 데이터를 표현하는 이론상의 확률분포( $p(z|x)$ ) 대신 직접 정의하고 학습 가능한 **근사확률분포**
              <span>
현실세계의 확률분포가 $p(z|x)$이면, 이를 도출하는건 현실적으로 불가능하므로, 이를 대신하여  변분분포 $q(z|x)$를 도출.
                <span>
  。보통 **변분분포는 정규분포**로 설정.
     ▶ $q(z|x)=N(\mu(x),\sigma^2(x))$
                >>>> **변분분포를 사용하는 이유**
                。사후확률 $p(z|x)$ 를 도출하는 경우
                <span>
        $\displaystyle p(z|x)=\frac{p(x|z)p(z)}{p(x)}=\frac{p(x|z)p(z)}{\sum_i p(x|z_i)p(z_i)}$에서
        <span>
  $p(x)=\sum_i p(x|z_i)p(z_i)$의 계산은 현실적으로 불가능하므로, $q(z|x)$의 변분분포로 대체하여 활용
      >>>-  <br>
                <br>
              >>>- **변분추론 ( `VA` : Variational Inference )**
          <span>
  。변분분포( $q(z|x)$ )를 이론상 현실세계를 대변하는 참의 확률분포 $p(z|x)$에 근사하도록 학습을 수행
▶ $q(z|x)\approx p(z|x)$ 
          <span>
 。보통 **변분분포는 정규분포**로 설정 후 **`KL Divergence`**를 통해 도출한 두 확률분포 간 차이를 최소화
            <SPAN>
$q(z|x)=N(\mu(x),\sigma^2(x))$ 일때
            <SPAN>
。$D_{KL}(q(z|x)||p(z|x))$ 를 최소화.
              <span>
▶ $\mu(x)$과 $\sigma^2(x)$를 정의하여 $q(z|x)$를 정의.
                
  > **적대적 생성형 모형 (`GAN` : Generative Adversarial Network )**
。`Deep Generative Model`의 `Implicit Density Modeling`
。두 개의 신경망 모형( `Generator` , `Discriminator` )이 서로 경쟁하면서 학습하는 구조로서 이미지 데이터 생성에 특화
 <span>
 。`Adversarial Learning` : 신경망 모형들이 서로 적대적으로 속이면서 학습을 수행.
 <br>
 >- **아이디어**
 ![](/assets/images/velog/b1c6dae9f6d9b6a88ed28784f4dce0eeca0ccbba1c1393ef0f0b3b5df417c8bd.png)
   。경찰과 위조지폐범이 있을때, 실제 지폐와 위조지폐범에게 생성된 위조 지폐를 경찰에게 제시할 경우, 경찰이 해당 지폐를 구분할 수 있도록 학습
    ▶ 매번마다 위조지폐범은 실제지폐와 근사한 위조지폐를 제작하도록 학습하여 경찰에게 제시하며, 동시에 경찰의 지폐구별능력도 학습되어 향상
                <span>
    ▶ 종국에는 위조지폐범이 결국 경찰이 50% 확률로 구분할 수 밖에 없는 실제지폐와 동일한 위조지폐를 제작.
                  <span>
   실제지폐 : `Train DataSet`
   경찰 : `Discriminator`
   위조지폐범 : `Generator`
 <br>
   >- **`GAN` 구조**
  >>![](/assets/images/velog/c134c6bf04f069eeb559f3e7abd617df700554c691c9e58419f18afed43e9e61.png)
  >>- **생성자 : `Generator`**
      。`True Image`의 생성을 목표로 학습하는 `Neural Network`
                    <span>
    。 `Train Dataset`의 `True Image`와 유사한 `Fake Image`를 생성하여 `Discriminator`에 전달하면서 학습
     ▶ `Discriminator`를 속일정도의 `True Image`와 동일한 `Fake Image`를 생성하도록 학습을 반복
   <br>
   >>- **판별자 : `Discriminator`**
     。`Generator`로부터 생성된 `Fake Image`와 `Train Dataset`의 `True Image`를 구별하도록 학습하는 `Neural Network`
   >- <br>
                      <br>
  >- **`GAN` 원리**
  >>![](/assets/images/velog/1a1f708c7665243ed5e5785c34c5aab7b8ac516a2205fee5cae620cc3ba598b9.png)
   >>- $z$ : `input noise variable` 용도로 사용되는 `Latent Variable`
                      <BR>
   >>- $p_z(z)$ : 
   。`Generator`에서 `Fake Image`를 생성하기위해 입력될 `Latent Variable`( $z$ )의 사전분포
       ▶ `Generator`는 `NN`으로서 `Fake Image Output`( $x$ )을 생성하기위해 `Input`( $z$ )이 필요.
       <span>
 。$z$ 의 사전분포( $p_z(z)$ )는 모델러가 사전에 정의.
  $p_z(z)$~$N(0,1)$
    ▶ 사전분포 $p_z(z)$는 표준정규분포라는 의미
▶ $z$ ~ $p_z(z)$ = $z$ ~ $N(0,1)$
<SPAN>
         。**`Latent Variable` $z$의 사전분포 ( $p_z(z)$ )이 `True Image Data`의 분포( $P_{data}(x)$ )와 동일해질때까지 학습하는게 `Generator`의 목표**
     <BR>
 >>- $p_{data}(x)$ : `True Image Data` $x$의 분포
     ▶ $p_z(z)$의 target
      <br>
 >>- $p_g(x)$ : 
    。$z$ ~ $p_z$일때 획득한 $G(z)$의 분포
     。 $G(z)$ : `Generator`가 noise( $z$ )으로부터 생성한 `Fake Image`
       <span>
    。`noise` $z$를 `Image Data` $x$로 `Mapping`
         <br>
 >>- $G(z;\theta_g)$ : `Generator`
       。입력을 `noise`( $z$ )으로 받고 `Model Parameter`( $\theta_g$ )인 `MLP`
    ▶ `Output`으로 `Fake Image`( $G(z)$ ) 생성     
       <BR>
 >>- $D(x;\theta_d)$ : `Discriminator`
       。입력을 이미지데이터 $x$로 받고  `Model Parameter`( $\theta_d$ )인 `MLP`
  ▶ `Output`으로 $[0,1]$의 스칼라값을 반환
<span>
 $\displaystyle D(x;\theta_d)=1$ ▶ $x$ = `True Image`
 $\displaystyle D(x;\theta_d)=1$ ▶ $x$ = `False Image`
 $\displaystyle D(x;\theta_d)=0.7$ ▶ $x$는 `True Image`일 확률이 70%
         <span>
       。$x$는 훈련데이터의 `True Image`이거나 생성자의 `Fake Image`일 수 있다.
  >- <br>
    <br>
 >- **`GAN`의 Loss Function**
。`Disciriminator` 입장에서 `true image` $x$ 의 경우 $D(x)=1$ , `fake image` $G(z)$ 의 경우 $D(G(z))=0$이 되도록 학습
           <span>
 。`Generator` 입장에서 $D(G(z))=1$이 되도록 `True Image`로 오판할 정도의 `Fake Image`를 생성하도록 학습 
  <span>
  $min_G\ max_DV(D,G)=E_{x~p_{data(x)}}[logD(X)]+E_{z~p_z(z)}[log(1-D(G(z))]$
    <SPAN>
。 식 $V(D,G)$은 2개의 기댓값의 합으로 표현
 ▶ **`Discriminator`( $D$ ) 및 `Generator`( $G$ )와 관련된 기댓값 $E_{z~p_z(z)}[log(1-D(G(z))]$는 $G$에 대해서 최소화, $D$에 대해서 최대화하는 방향으로 학습을 수행
      <SPAN>
 ▶ `Discriminator`( $D$ )와 관련된 기댓값 $E_{x~p_{data(x)}}[logD(X)]$는 $D$에 대해서 최대화**하는 방향으로 학습을 수행
>>- $E_{x~p_{data(x)}}[logD(X)]$
  <span>
 。`Discriminator` $D(x;\theta_d)=[0,1]$ 범위의 값이므로, $D(x;\theta_d)=1$이 되야 최댓값이 성립
  ▶ `Discriminator` 입장에서 $x$ = `True Image`일때 $D(x)=0.7$이 아닌 최대한 $D(x)=1$이 되도록 판별하도록 학습해야 이상적
  <br>
>>- $E_{z~p_z(z)}[log(1-D(G(z))]$
>>>- **$G$ 관점에서 $log(1-D(G(z))$를 최소화**
 。 $D(G(z))$을 최대화
    <SPAN>
 。 $D(x;\theta_d)=[0,1]$이므로 따라서. $D(G(z))=1$를 항상 만족해야한다.
 ▶ **`Generator` 입장에서 `Discriminator`이 `Fake Image`( $G(z)$ )을 `True Image`로 오판할 정도의 `Fake Image`를 생성하도록 학습해야 이상적**
     <br>
 >>>- **$D$ 관점에서 $log(1-D(G(z))$를 최대화**
。$D(G(z))$을 최소화
 <span>
 。$D(G(z))=0$를 만족해야한다.
  ▶ `Discriminator`입장에서 `Discriminator`이 해당 `Fake Image`( $G(z)$ )를 항상 `Fake Image`로 판단하도록 학습해야 이상적
>- <br>
   <br>
 >- **`Loss Fuction`을 학습 과정의 그래프** ![](/assets/images/velog/ca3cc37e272a26bed267fdb21edbe57587854c5ba56acdd16c8ffe7c70cb27b6.png)
초록 : `Fake Image` 분포
검정 : `True Image` 분포 
파랑 : `Discriminator` Output
        <span>
 (a) `input noise` $z$ ~ $N(0,1)$을 `Generator`에 입력하여 `Fake Image` $G(z)$을 출력
 (b) `True Image`와 `Fake Image`를 구분하도록 `Discriminator`를 학습
  (c) `Discriminator`를 속이도록 더 교묘한 `Fake Image`를 도출하도록 `Generator`를 학습
 ▶ (b) , (c)를 반복
          <span>
  (d) `Discriminator` 이 더이상 `True Image`와 `Fake Image`를 구분 불가능할정도로 `Generator`가 학습됨
   ▶ $D(x)=(D(G(z))=0.5$
            <SPAN>
  ▶ **`True Image` 분포와 `Fake Image` 분포가 거의 동일한 `Generative Model` 생성**
            <br>
    >- **`VAE`와 차이점?**
 。**데이터 분포에 대한 수식의 모델링이 존재 X**
   ▶ $P(X)$가 정규분포를 따르는 등의 가정이 아예 구현되지 않고 단순히 `implicit` 하게 분포를 추론.
   <br>
 >- **특정 문제에 따른 개선된 $GAN$ Variants**
   。**`Model Collapse`** $\rightarrow$ `Unrolled GAN`
              <span>
  。**`Latent Modeling`을 `GAN`에 적용** $\rightarrow$ `Conditional GAN` , `Info GAN` , ... etc 사용
                <span>
      。**`Diverse Divergence Metric`** $\rightarrow$ `f-divergence family` ( $fGAN$ ) , `IPM Metrics` ( $WGAN$ ) , ... etc 사용
  >>  **Model Collapse**
       。생성형모델이 학습데이터 또는 자체 생성데이터를 지나치게 반복 학습하여 다양성 & 창의성 & 정확성을 잃는 현상
              <SPAN>
   。$GAN$을 통해 `Discriminator`와 `Generator` 간 `Adversarial Learning`를 통해  `Optimze`를 수행 시 **불완전하게 최적화된 Update Step에서  `Generator` 입장에서  `Discriminator`를 속이면서 `Loss Function`를 최적화하여  `Global Optimal`이 아닌 `Local Optimal`에서 최적화를 달성**
                <span>
                  <span>
  >>- `Implicit Generative Model` $GAN$의 `Loss Function`이 다음과 같을 때 ,
              <span>
  $min_G\ max_DV(D,G)=E_{x~p_{data(x)}}[logD(X)]+E_{z~p_z(z)}[log(1-D(G(z))]$
 <span>
                ![](/assets/images/velog/c882f16d89b22e7e42bb02c7b49532f937b5bf62c0e893d9257a4aad208d707f.png)
。상단의 `Real Image Data`를 기반으로 $GAN$에 의해 학습을 수행 시 `Generator`가 생성한 `Fake Image`를 `Step`에 따라 하단의 사진으로 표현.
![](/assets/images/velog/a06ee75b4bbbe8a6f94618f60b46438fb0b49beff0452ed8dab1fcddd128332e.png)
  1. 초기 `Step` 단계에서 성능이 낮은 `Discriminator`가 8개의 점의 이미지에서 특정지역의 점들에 대해서만 잘 구별하지 못하는 현상 발생.
   <span>
>>2. `input noise`( $z$ )를 `Generator`에 전달 시 잘 구별하지 못하는 구간으로 집중하여 전달하여 `Fake Image`를 생성. 
   <span>
 >> 3. `Discriminator`에서 `Fake Image`를 통해 해당지역의 점들을 잘 구분할 수 있도록 학습 및 `Generator`도 학습
   <span>
 >>4. 다음 `Step`에서 Update된 해당지역이 아닌 다른 지역의 점에 취약점이 생겨서 다시 해당과정을 반복.
     ▶ `Model Collapse` : 현재 `Step`만을 기반으로 `Optimize`하도록 $D$와 $G$간 `Sequential`하게 학습되어 발생된 문제.
    

> **Diffusion Model**
   。$GAN$보다 이미지 생성에서 유리한 모델.
▶ 기존 $GAN$의 `Model Collapse`로 인한 생성된 이미지의 다양성이 떨어지는 문제를 개선.
 ![](/assets/images/velog/57fcb6ba7e593c10637be753b2d448cf5dd24b2b4635a6c8d3b4f9dbbd9931e1.png)
(좌 : 기존 $GAN$ . 중간 : `Diffusion` )
。$GAN$은 **`Model Collapse`**로 인해 `Generator`가 동일한 형태( 홍학이 여러마리가 군집된 )의 `Fake Image`만 계속 생성하여 `diversity`가 떨어짐.
  ▶ `Diffusion`의 경우 $GAN$과 달리 다양한 `Fake Image`를 생성하여 `Model Collapse` 문제를 해결.
     <BR>
 >- **Diffusion Model Process**
  。`Neural Network`를 통한 추론과정 자체는 $VAE$와 유사한 특징을 가짐.
       ▶ 단 `Diffusion`와 달리 $VAE$의 경우 layer 마다 `potential noise`를 추가하지 않는다.
       ▶일부 계층적 $z$를 지닌 $VAE$의 경우 `diffusion model`과 유사한 특징이 존재
 >>![](/assets/images/velog/cdc17de47696e91df9d23043862c76e9f4941921d325a7973f766cfee636d308.png)
![](/assets/images/velog/768e1951100d9d3fd6396f3679195536b4487c8d0b5139ce71784e7ed68ef842.png)
>>- **Forward Process**
。훈련 Image ( $x_0$ )에 Step을 통하여 Noise( = `Gaussian Noise` )를 누적하여 완전한 무작위 `Random Noise`( $x_T$ )를 구축.
 ▶ `Data Spcae`의 Real Image ( $x_0$ )를 `Latent Space`의 `latent variable`( $h(x)=z$ )으로서 Encoding 하는 과정
>>> $\displaystyle q(x_{1:T}|x_{0})=\prod^T_{t=1}q(x_t|x_{t-1}),q(x_t|x_{t-1})=N(x_t;\sqrt{1-\beta_t}x_{t-1},\beta_tI)$
       <span>
  。$\beta$ : scailing 역할의 Modeler가 임의로 정의하는 hyper parameter
         <SPAN>
   。`latent space` 상 Noise가 적용된 input $x_t$의 데이터분포는 정규분포 ( $N(\sqrt{1-\beta_t}x_{t-1},\beta_tI)$ )로 가정
 >>-  <br>
       <BR>
 >>- **Reverse Process**
     。Forward Process의 `latent space` 상 `Random Noise`( $x_T$ )에서 Step을 통해 점진적으로 `Noise`를 제거하면서 원래 `data space`의 `image` ( $\dot{x_0}$ )으로 복원하는 과정
<span>
。 단일 수식 ( `denoised function` )으로 Mapping을 수행.
▶  $GAN$처럼 생성자와 식별자 간 `Adversarial Learning`을 통한 수렴과정이 아닌, 단일 `NN` 모델로 훈련을 수행
>>> **Noise Prediction**
  >>> $\displaystyle p_\theta(x_{0:T})=p(x_T)\prod^T_{t=1}p_\theta(x_{t-1}|x_t),p_\theta(x_{t-1}|x_t)=N(x_{t-1};\mu_\theta(x_t,t),\sigma_\theta(x_t,t))$
  <span>
 。해당 과정에서 `Neural Network`의 학습을 통해 $N(x_{t-1};\mu_\theta(x_t,t),\sigma_\theta(x_t,t))$를 추론하여 `Noise`를 예측.
    
    
    
> **`LLM` ( Large Language Model )**
。`Transformer`를 기반으로 백억개 수준의 많은 parameter와 trained된 광범위한 양의 `text data`를 포함하는 큰 규모의 `Language Model`를 의미.
   >- **`LLM`의 역사**
    >>- **`Statistical Language Models` (1990s)**
。`Markov Assumption`을 기반으로 한 통계기반의 단어예측모델을 구축 
    <span>
   。`Transition Matrix`를 기반으로 가장 높은 확률값으로 다음단어를 예측 시 문장을 에측하는 경우 `Matrix`의 크기 자체가 굉장히 커져서 **`Curse of dismensionality`** 문제 발생.
   >>>**차원의 저주 ( The curse of dimensionality )**
![](/assets/images/velog/2be3f6a19487dd7b7a1bb55d5e8be79e2d951eaa0b0c72a2168ca810e311974c.png)
  。데이터 학습을 위해 차원이 증가하면서 학습데이터 수가 차원의 수보다 적어져 성능이 저하되는 현상.
   ▶ 차원이 증가할 수록 개별 차원 내 학습데이터 수가 적어지는 현상 발생.
      <span>
   。차원이 증가함에 따라서 빈공간이 생기는 것을 의미
        ▶ 빈공간은 컴퓨터 상으로 0으로 채워진 것으로 정보가 없는것이며, 따라서 모델의 성능이 저하될 수 밖에 없음.
   >>- <br>
        <br>
     >>- **Neural Language Model ( 2010s )**
   。`Neural Network`( $RNN , LSTM$ 등 )를 활용한 `Language Model`
     <BR>
  >>- **Pre-Trained Language Model & Large Language Model ( 2020s )**
      。`Self-Attention Mechanism`을 활용하는 `Transformer`를 기반으로 `pre-training` / `Fine-Tuning`을 수행
![](/assets/images/velog/d7d62d3754603338021acc07077f11f76516ab9045e11c814f2f3189ca2cefd0.png)
    。`Large Language Model` : 
         `Transformer`를 기반으로 백억개 수준의 많은 parameter와 trained된 광범위한 양의 `text data`를 포함하는 큰 규모의 `Language Model`를 의미.
         >- <br>
         <br>
>- **`사전학습` ( Pre-Training )**
。수집된 많은 양의 `데이터`를 학습하여 `구조, 문법, 지식, 상식, 추론능력` 등을 습득하는 과정
<span>
 。`LLM Model`이 특정 Task 수행을 위한 `Fine-Tuning`을 수행하기 이전에 대량의 데이터를 사용해 미리 학습시키는 단계
     ▶  `Pre-Training`을 통해 `Model`의 다양한 `Task`에 대한 `General Ability`를 상승
       <span>
 。그러나 특정 `Task`에 대한 사용자의 선호를 만족하기에는 성능 상 부족함이 존재
         ▶ `Pre-Training` 이후 `Fine Tuning` 수행
 >>- **`GPT-3` ( Generative Pre-trained Transformer 3 )**
      。1750억개의 Parameter로 구성된 `Pre-Trained`된 `LLM`으로서 `Transformer` 구조의 `Decoder`.
 ![](/assets/images/velog/438762a435fa89778cc76b0dea753488a21816bdd637facbbc4c0be010cef4b6.png)
         ▶ 훈련시점에서 `Encoder`를 활용하고 활용 시점에서 `Encoder`의 `attention` 부분은 제거됨
        ![](/assets/images/velog/b7ef660f0f2284d321320ef648feb30864ab44b2875517b88edc1cda125b551a.png)
`Next Word Prediction`을 수행하기 위해 **대규모 데이터셋의 `Pre-Training`을 수행**하여 모델의 예측값과 정답지 간 $Loss$를 계산 후 역전파를 반복하여 `GPT-3`을 학습
 ▶ 훈련데이터의 경우 대규모 Dataset 이며, 추가적으로 해당 데이터에 대해 여러개로 `Data Augmentation` 후 `Pre Training`
         <span>
    。훈련 시 `Input Sequence`와 `Output Sequence`를 2048개의 word로 고정
    >-  <br>
           <br>
    >- **`미세조정` ( Fine-Tuning )**
  。`Pre-Training`이 끝난 후 `LLM`이 특정 `Task`에 대해서 `적합`하도록 `학습`하는 과정
     ▶ 실제 사용자와의 `상호작용`에 맞게 `parameter`를 조정하기위해 `튜닝`
<span>
。`목적`에 맞는 `데이터셋`을 사용하여 `모델`의 `가중치`를 추가 조정하는 과정
▶ `사전학습`보다 훨씬 작은 `데이터` 및 `짧은 시간`
<span>
 。`Fine-Tuning` 수행 시 `LLM`이 특정 `Task`를 수행하는데 특화되지만, 다양성이 부족해짐.
 >> **`Fine-Tuning`의 종류**
    >>- **Instruction Tuning**
    。`Pre-Trained LLM`을 `instruction`을 이해하고 따를수 있도록 학습하는 과정
  ▶ `natural language`형식의 `instruction-formatted instances`의 `collection`으로 `Fine tuning`을 수행
![](/assets/images/velog/db923fc354581a1fa2ebf7249a7095cf5b272389c97c2951d5e4874ba742d3ef.png)
**`instruction-formatted instances`** : 
。`Task description` ( = `instruction` ) + `optional input` + corresponding output + `demonstrations`
<span>
  `task description` : `LLM`이 수행해야하는 `Task`를 지시하는 역할
`demonstrations` : `Task`에 따른 예제 
  <br>
>>- **Alignment Tuning**
  。`LLM`이 사용자의 의도에 맞고 안전하게 동작하도록 조정하는 과정
  ▶ 모델의 공격적인 or 유해한 답변 방지 / 거짓정보 최소화
  <span>
 。`LLM`의 성능 최적화에는 적합하지 않음.
▶ `Alignment Tax` : 성능위주로 훈련된 `LLM`을 사용자에게 잘 상호작용하면서 안전하고 윤리적으로 구축하기위해 소요되는 **자원**
    ▶ `LLM`의 `General Ability`에 손해
>>> **Alignment Tuning을 통해 다음 조건을 고려하도록 `LLM`을 훈련**
 >>>- **`Helpfulness`** : 사용자의 `task`를 해결하도록 보조역할을 수행
  <br>
 >>>- **`Honesty`** : 사용자에게 꾸며낸 정보가 아닌 정확한 내용을 전달
  <br>
 >>>- **Harmlessness** : 사용자에게 차별적이거나 공격적으로 대하지 않도록 함
  >- <BR>
    <BR>
 >- **`LLM`의 Utilization**
     。`Pre-trained`되고, `Fine Tuning`을 통해 학습이 모두 완료되어 `Freeze`된 `LLM`의 성능을 높이는 방법
      ▶ 이미 학습이 모두 완료된 `Freeze` 상태의 `LLM` 활용성을 증진
      >>![](/assets/images/velog/5855477d2e2f52a88bea933614c2dcc2a2c525f5ba012f25896bd7da19ca867f.png)
      >>- **`ICL`( In-Context Learning )**
      。`LLM`을 추가로 학습시키지 않고 `LLM`의 `Prompt`에 예제와 정보를 제공하여 `LLM`이 문맥을 이해하고 따라하도록 유도하는 기법
      ▶ 사용자가 예제를 넣어서 `LLM`에게 질문 시 성능이 더욱 향상
      <br>
      >>- **Chain-of-Though Prompting**
     。`Model`이 정답을 즉각적으로 예측하지않고, 답을 도출하기까지의 일련의 사고과정을 단계별로 따라가면서 추론하도록 유도.
      <span>
              。사용자가 `Task`에 대한 논리적흐름을 포함한 `Demonstration`( = `prompt` )를 제공하여 모델의 성능 증진
      >>> **Demonstration 선택기준**
   >>>- **`Uncertainty`** : 
      。 사용자 질문에 대해서 `LLM` 기준 높은 $Loss$값을 예측하는 헷갈리는 `Demonstration`를 선택
>>>- **`Diversity`**
        。사용자 질문에 대해서 종류가 다양한 `Demonstration`을 선택
>>>- **`Similarity`**
        。사용자 질문에 대해서 가장 비슷한 `Demonstration`끼리 선택
  ![](/assets/images/velog/1302bad9991be4121528613c91adc0f881734478890d967cb1e2771dc9b948dc.png)
▶ `Demonstration`이 아예 없는 경우 성능이 가장 낮고, `Similarity`를 기준으로 **사용자 질문과 가장 비슷한 `Demonstration` 설정 시 성능이 가장 높음.**

        
> **`LLM`의 한계**
<BR>
>- **`환각효과` ( Hallucination )**
。`LLM`이 사실이 아닌 내용을 사실인 것처럼 생성하는 현상
▶ `LLM`은 `사용자`의 질문에 대해 반드시 `응답`을 수행하려고하며, `0.1%`의 `확률`도 `정답`으로 간주하여 `응답`을 수행하므로.
<SPAN>
。`RAG`, `프롬프트 엔지니어링`, `툴콜링`을 통해 어느정도 보완 가능
        <span>
     。`LLM`의 경우 실존하는 `Data source`와의 충돌 또는 `Data source`로부터 검증할 수 없는 문제점들로 인해 신뢰할 수 없는 정보를 생성하는 경향이 존재
        <span>
     。`LLM`의 경우 `Task` 해결 시 `Knowledge`를 활용할 때 `Internal` 또는 `Extenal Knowledge`의 정확한 활용을 제어하는 능력이 부족 
>> **`Hallucination` 원인**
<span>
。`학습 데이터` 자체 오류 및 `편향`
<span>
。특정 `패턴`이나 주제에 대한 지나친 `확신`
<span>
。세밀한 `정보`에 대한 `부정확성`
          <br>
    >> **`Hallucination` 종류**
     >>![](/assets/images/velog/0b8ed2cfc1f7a6ed8d8c1b77c5eda2a320af01e22d1230d6e2ab59a4e7b3bd37.png)
      >>- **`Intrinsic Halluciation`**
        。실존하는 `Data Source`가 존재함에도 불구하고 반대되는 거짓된 정보를 생성
        <br>
 >>- **`Extrinsic Halluciation`**
        。`Data Source`로부터 검증할 수 없는 정보를 그럴싸하게 꾸민 정보를 생성하는 것
          <br>
>> **`Hallucination` 해결책**
<BR>
>>- **`Alignment Tuning`**
          。`LLM Prompt`에 모델이 거짓말을 하지 않도록 사용자가 입력하여 정의
<BR>
>>- **`Integration of external`**
          。신뢰할 수 있는 외부로부터 검색해서 대신 전달
<BR>
    >>- **`Uncertainty estimation`**
          。hallucination 된 information은 서로 다르게 `Sampling`된 `Output`에서 불일치할 가능성이 높으므로, `Output` 간 정보 불일치를 측정하여 `Halucation`을 감지 후 확신도가 낮으면 대답을 하지않도록 설정.
>- <br>
<br>
>- **`지식 차단점` ( Knowledge Cut-off )**
。`LLM`이 `학습`된 시점 이후에 발생한 `내용`에 대해서 `LLM`이 모르는 현상
▶ `학습 정보`가 변경 시 `영향`을 미칠 수 있다.
<BR>
>- **`Context-Window` 제한** 
。`LLM`이 처리할 수 있는 물리적인 `토큰량 제한`으로 발생하는 문제
<SPAN>
。`모델`이 전체 `문서`의 일부만 확인하므로, 불완전한 결론을 도출
▶ 대화 맥락정보 소실로 인해 뚱딴지 같은 이상한 `응답`을 도출
          <br>
>- **`지식의 최근성` ( Knowledge Recency )**
          。`LLM`을 통해 `Task` 해결 시 `Task`가 `Training Data`보다 최신의 정보를 필요하는 경우
>> **`Knowledge Recency`  해결책**
          >>- **Regular update**
          。주기적으로 `훈련데이터`를 최신데이터로 업데이트 후 학습.
          ▶ `catastrophic forgetting`와 비용이 많이 발생하는 단점이 존재.
          <span>
            。`catastrophic forgetting` : 최신 정보를 넣어서 학습 시 처음에 학습 시 활용한 데이터를 전부 망각
            <br>
            >>- **`RAG`( Retrieval Augmented Generation )**
            。외부의 `검색엔진` 등의 `external source`에 `Query`를 보내서 받은 데이터를 제공
       
            
            
Still remaining an open research problem
Augmented LLM ( ToolFormer , Gorilla,