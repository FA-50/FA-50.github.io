---
title: '딥러닝 - Linear Regression , Logistic Regression '
date: 2025-03-25 22:07:10 +0900
categories:
- 시립대-딥러닝
tags: []
permalink: /posts/linear-regression-logistic-regression-gradient-method-19c33f4274d5/
math: true
render_with_liquid: false
velog_id: b233c3a3-c5f9-4e28-812c-9c7d664d4b21
last_modified_at: 2026-12-16 13:29:56 +0900
image:
  path: /assets/images/velog/5c45ffdd7794718bc5d3cf6d1578de457d4acfe9c757a0f761b143cf7bcdd91f.png
fa50_velog: true
fa50_links: {"공간빅데이터마이닝-ch-5-기계학습선형공간회귀분석정규화": "/posts/ch-5-bc77a14711cf/"}
---


>- **Basic Setup**
。DataSet 정의 = $\{(X^i,Y^i)\}_{i=1,...,N}$ 설정.
▶ $X^i$는 스칼라값이거나, $d$ 차원의 vector일 수 있다. ($i.e , X^i=(x_1^i,x_2^i,...,x_d^i)$)
<span>
。해당 과정에서는 독립변수 $X$의 관점으로 종속변수 $Y$를 설명.
<br>
>- **Regression**
。**숫자데이터를 이용해 분석 및 모델링하여 모델추론 시 활용**되는 기법.
▶ 2개 이상의 종속변수와 독립변수간 관계를 탐구하여 모델을 생성.
>>  $Y=f(X;\theta)$ : 
  。확률모델의 함수적 관계를 지시하는 확률질량,밀도함수( `pmf`,`pdf` )의 표기법.
  ▶ 확률변수 $X$가 주어질 경우 특정 매개변수 $\theta$에 의해 결정되는 확률분포.
  <span>
  $X$ : 확률변수 ( 데이터 )
  $\theta$ : 확률모델($f$)의 parameter
  ▶ 데이터 $X$는 고정된 상수이므로, $\theta$가 `Regression`의 목적이 된다.

    
> **Linear Regression** [선형회귀분석](https://velog.io/@wjdtn747/%EA%B3%B5%EA%B0%84%EB%B9%85%EB%8D%B0%EC%9D%B4%ED%84%B0%EB%A7%88%EC%9D%B4%EB%8B%9D-ch-5-%EA%B8%B0%EA%B3%84%ED%95%99%EC%8A%B5%EC%84%A0%ED%98%95%EA%B3%B5%EA%B0%84%ED%9A%8C%EA%B7%80%EB%B6%84%EC%84%9D%EC%A0%95%EA%B7%9C%ED%99%94)
。입력변수와 반응변수간의 선형적인 상관성이 존재한다는 전제하에, 변수간 관계를 표현하는 선형 함수식을 수학적모형으로 모형화한 후 유의성 검정을 제공.
▶ `반복`하면서 `미분값 = 0`이 되는 `지점`을 찾아 `기울기값`을 갱신
>>$f$의 선형회귀모형식을 다음처럼 가정 시 
    <SPAN>
      $f(X^i;\theta)=\theta_0+\theta_1x_1^i+...+\theta_dx_d^i$ $i=[1,N]$
    <span>
 $\theta_0$ : 절편(bias)
 $\theta_{0,..,d}$ : 회귀계수 → target
    <span>
。$f(X^i;\theta)$ $i=[1,N]$ 식들의 각 회귀계수 $\theta_k$에 대해 설계행렬을 도출.
      <span>
 $f=X\theta$ 일때, $$f=\begin{bmatrix} 1 & x_1^1 & ... & x_d^1\\
      1 & x_1^2 & ... & x_d^2\\
     ... & ... & ... & ...\\
      1 & x_1^N & ... & x_d^N \end{bmatrix}\begin{bmatrix}\theta_0\\\theta_1\\...\\\theta_d\end{bmatrix}$$
        <SPAN>
    $X$ : 설계행렬 , $\theta$ : 회귀계수벡터
  <span>
 。이후 **해당 DataSet을 가장 잘 표현하는 $\theta$ 유도**.
 ▶  잔차 $Y-X\theta$를 최소로 하는 $\theta^*$ 도출하기.
    <span>
    $\theta^*$=$argmin_\theta(Y-X\theta)^2$
 <span>
$\theta^*=argmin_\theta(Y-X\theta)^2=argmin_\theta(Y-X\theta)^T(Y-X\theta)$
   <SPAN>
   $=argmin_\theta(Y^TY-Y^TX\theta-\theta^TX^TY+\theta^TX^TX\theta)$
     <SPAN>
   이때, $Y^TX\theta=\theta^TX^TY$
       <SPAN>
   $=argmin_\theta(Y^TY-2\theta^TX^TY+\theta^TX^TX\theta)$
         <SPAN>
   이때, $Y^TY$는 $\theta$와 관련없는 고정된 상수이므로, 임의로 제거
    <span>
따라서, $\theta^*=argmin_\theta(\theta^TX^TX\theta-2\theta^TX^TY)$
   <SPAN>
 。$argmin_\theta(\theta^TX^TX\theta-2\theta^TX^TY)$을 구하기 위해 미분하여 $\theta$의 극소값을 도출. ( 정규방정식 $N=A^TA$ 도출 )
     <span>
     $\theta^*=\displaystyle \frac{d}{d\theta}(\theta^TX^TX\theta-2\theta^TX^TY)=0$
       <SPAN>
       = $X^TX\theta+\theta^TX^TX-2X^TY=2X^TX\theta-2X^TY=0$
         <SPAN>
       $\theta^*=(X^TX)^{-1}X^TY=N^{-1}X^TY$

        
        
  > **로지스틱 회귀모형 ( Logistic Regression )**
。`독립변수`의 `선형결합`을 통해 `사건 발생 가능성`을 예측하여 `이진분류`를 수행하는 `통계 기법`
           <span>
        。**이진분류 ( `Binary Classification` ) : 입력값을 2가지 종류로 예측하는 이진문제에서 사용하는 확률분류모델( `Probabilistic Classifier` )**.
   ▶ 조건부확률($P(Y|X)$)을  `Logistic Function`을 통한 fitting을 수행하여 이진분류 문제를 해결.
     ▶ 선형회귀와 비슷하게 독립변수, 출력변수 간 관계의 회귀모형식을 모델링을 하나, 선형회귀와 달리 값의 범위를 제한하므로, 일반적으로 Sigmoid 함수를 회귀모형식으로 사용.
     <SPAN>
。**일반 선형회귀모형식에서 `Logistic Function`을 반영하여 모델링.**
     ▶ `Logit` 과 `Logistic`간의 역함수관계를 이용하여 선형회귀모형식에서 [0,1] 사이의 확률을 비선형함수로 추정하는 회귀모형 $f$를 모델링.
   <span>
 。입력값 $X$를 두가지 범주 중 하나가 될 $P(Y|X)$의 확률을 도출하기 위해 **함수( ex : 시그모이드 함수)**를 적용.
  ▶ Sigmoid 함수를 활용에 출력값이 0에 가까운지, 1에 가까운지 모델링하는데 초점.
        <SPAN>
        。**신경망모델**에서 한개의 뉴런으로서 출력값($Y$)이 두가지 범주로 구성 시(ex. `0,1` ) 데이터 $X_i$가 Class $0$에 속할 확률($P(Y=0|X)$)를 기준으로 특정값 ( ex $P(Y=0|X)\ge0.5$ ) 데이터 $X$의 범주에 대한 분류를 수행.
          
>**이진분류에서 분류(classification)이며 이진(binary)변수인 출력값 $Y$를 예측하기**
   <br>
     >- $Y=\{0,1\}$ 가정 시, 데이터 $X_i$의 Class $Y$를 예측하는 방법?
     。**data $X$가 분류될 `Class`의 확률 $P(Y|X)$을 예측하는 함수** $f()$를 통해 예측.
       <SPAN>
       。 $f(X)=P(Y=1|X)$ : 
        ** data $X$일때 Class($Y$) = 1에 속할 확률을 예측하는 함수**
         ▶ $Y$는 이진변수이므로,  나머지 확률 $P(Y=0|X)$을 쉽게 도출가능.
         ▶ $f$를 주로 비선형함수 ( ex. 시그모이드 함수 ) 사용.
         <BR>
  >>- **$P(Y|X)$ 예측함수 $f$가 선형함수이고, $Y=[0,1]$일때의 $f$의 그래프**
         ![](../images/6d2dc90659cb9f61739ac8519eecc57a0479a489f3373e3371b792b6afb4065e.png)
。 선형함수로 도출 시 결정경계가 제대로 관측치 $X_i$를 제대로 구분하지 못한다.
           ▶ 비선형함수 ( ex. 시그모이드 함수 ) 사용.
         <BR>
>>- **$P(Y|X)$ 예측함수 $f$가 비선형함수이고, $Y=[0,1]$일때의 $f$의 그래프**
    ▶ 비선형함수 : **시그모이드 함수** 일때,
![](../images/5d4398ce3d70012df6e282f8770532e075f85b7d6b345a326aebe6c3f547a734.png)
                                                            ▶ $X=[-\infty,\infty]$ 일때 $f$에 의해 대응되는 $Y$의 그래프꼴로서 **결정경계( `Decision Boundary` )**
                                                                                                         <span>
。$Y_0=f(X_0)=P(Y|X_0)=0.5$일때, 임의의 data $X_i$의 경우
           <span>
▶ $X_i\ge X_0$일때, $f(X_i)\ge 0.5$를 만족. $\rightarrow Y_i$는 Class 1에 속한다.
             <span>
▶ $o.w$ $f(x_i)<0.5$을 만족하므로, $\rightarrow Y_i$는 Class 0에 속한다.
                    <span>
분류를 수행할 Data $X$를 $f(X)$로 input하여 도출된 확률$P(Y|X)$을 기반으로 Data $X$의 Class 분류를 수행. 
>-  <BR>
                   <BR>
>- **로지스틱회귀모형 $f$ 추정유도** :    
                 <span>
 선형회귀모형  : $f(X;\theta)=X\theta$ , $_{f(X;\theta)=[-\infty,\infty]}$ 이 제시된 상황에서
                   <span>
 동일한 방식으로 $f(X)=P(Y|X)$   , $_{P(Y|X)=[0,1]}$를 추정하는 회귀모형을 생성.
  >>- **데이터 $X$를 입력하여 $P(Y|X)\in[0,1]$ 확률을 도출하는 로지스틱 회귀모형 $f$ 모델링**
                     <SPAN>
            $f(X;\theta)=X\theta=P(Y|X)$를 적용하려면 **등식의 좌항(LHS)과 우항(RHS)이 같은 범위**를 가져야한다.
                 <SPAN>
▶ **기존 선형회귀모형의 경우 출력값 범위가 $Y=[-\infty,\infty]$지만, $P(Y|X)$은 출력값 범위가 $Y =[0,1]$로 제한**
                 <span>
   。 **$P(Y|X)$의 출력값을 $Y=[-\infty,\infty]$로 설정하는 함수 $g$를 추가하여 $g(P(Y|X))$를 선형회귀모형식에 적용.** 
                   <SPAN>
     $f(X;\theta)=X\theta=g(P(Y|X))$
                     <SPAN>
     ▶ 선형회귀모형을 이용해 $P(Y|X)$을 추정.
                   <BR><BR>
 >>- **$P(Y|X)$ 범위를 $[-\infty,\infty]로$ 설정하는 함수 $g()$ 설정**
       ▶ 좌항, 우항의 범위를 통일하여 선형회귀모형으로 추정.
                     <span>
     。함수 $g()$는 **Logit Function**으로 설정.
     **Logit Function** 범위 : 
                       $X=[0,1]$ , $Y=[-\infty,\infty]$
                     <span>
       。선형회귀모형식 : 
$f(X;\theta)=X\theta=g(P(Y|X))$이 성립한다.
       ▶ 범위를 통일하여 선형회귀모형식으로 $g(P(Y|X))$를 유도 가능.    
       <SPAN>
 $g(P(Y|X))=X\theta$ $\rightarrow$ $P(Y|X)=g^{-1}(X\theta)$일때,
         <span>
    。**Logit Function** $g$의 역함수 $g^{-1}$는 **Logistic Function** $f$이므로 다음식이 성립.
     **Logistic Function** 범위 : 
           $X=[-\infty,\infty]$ , $Y=[0,1]$
           <span>
      $P(Y|X)=g^{-1}(X\theta)=f(X\theta)$ , 
             <span>
         ▶ `Logit` 과 `Logistic`간의 역함수관계를 이용하여 선형회귀모형식에서 [0,1] 사이의 확률을 비선형함수로 추정하는 회귀모형 $f$를 모델링.
               <span>
   따라서, **로지스틱회귀모형** $f(X)=P(Y|X)=f(X\theta)$의 관계가 성립
                 <SPAN>
  ▶  **로지스틱회귀모형** :   $\displaystyle P(Y|X)=f(X\theta)=\frac{1}{1+e^{-X\theta}}$
                   <BR><BR>
>>- **$f(X)=P(Y|X)=f(X\theta)$ 증명하기**
    <SPAN>
 선형회귀모형 $f(X;\theta)=X\theta=g(P(Y|X))$ 일때
      <SPAN>
 $g()$ 함수를 **logit function**으로 설정 시,
      <SPAN>
$\displaystyle X\theta=logit(P(Y|X))=log(\frac{P(Y|X)}{1-P(Y|X)})$
        <SPAN>
    양변에 $e$ 추가 시 $\displaystyle e^{X\theta}=\frac{P(Y|X)}{1-P(Y|X)}$ 성립.
   <span>
 $\displaystyle P(Y|X)=\frac{e^{X\theta}}{1+e^{X\theta}}=\frac{1}{1+e^{-X\theta}}$
     <span>
 이때, **Logistic Function**의 식은 $\displaystyle f(x)=\frac{1}{1+e^{-x}}$이므로 $X\theta$ 대입 시  로지스틱회귀모형의 $P(Y|X)$와
       서로 동일함을 확인 가능.
 ▶ $\displaystyle P(Y|X)=f(X\theta)=\frac{1}{1+e^{-X\theta}}$
>>>**함수 $g()$의 후보함수 종류**
  。**등식의 좌항(LHS)과 우항(RHS)이 같은 범위**를 가져야한다.
  ▶ 입력값( $P(Y|X)\in[0,1]$ ) 일때 출력값 $g(P(Y|X))$가 선형회귀모형의 범위 $[-\infty,\infty]$를 만족해야한다.
       <SPAN>
   >>>- **Odds function**
         <SPAN>
         $\displaystyle Odds(\mu)=\frac{\mu}{1-\mu}$
       <SPAN>
 $\mu=P(Y|X)\in [0,1]$일때, 
         ▶ $Odds(\mu)\in[0,\infty]$ 로서 음수를 가질 수 없는 하한이 존재. 
![](../images/a70447b6a9e63f8aa4e9cba651351ca068b739ffe93ab844cf94f5eef74364ba.png)
         <br>
>>>- **Logit Function**
         。Odds식을 $log$로 씌워서 유도.
         <span>
   $\displaystyle logit(\mu)=log(Odds(\mu))=log(\frac{\mu}{1-\mu})$
                 <span>
         $\mu=P(Y|X)\in [0,1]$일때, 
▶ $logit(\mu)\in[-\infty,\infty]$로서 일반 $Odds$식에 비해 범위에서 음수를 가질수 있다.
     ![](../images/2a0496ec64fe4d88a83719c73fed75531b421c8f89b020c4365634125482a107.png)
>- <BR>
<br> 
 >- **Logistic Regression 도출하기**
  `Logistic Regression` :  조건부확률( $P(Y|X)$ )을  `Logistic Function`을 통해 fitting을 수행하여 이진분류(Binary Classification) 문제를 해결하는 분류모델( `Probability Classifier` )
>>- **베르누이 확률변수의 확률분포 설정**
    `pmf` : $P(y|x)=p(x)^y(1-p(x))^{1-y}$
    <span>
          ▶ $P(y=1|x)=p(x)$
<br><BR>
>>- **$P(Y|X)$의 최적의 $\theta$ 도출하기**  
  기존 로지스틱 회귀모형의 회귀모형 식.
      <span>
     $\displaystyle f(X\theta)=P(Y|X)=\frac{1}{1+e^{-X\theta}}$
        <span>
   。Data $X$는 고정되있으므로, 해당 식의 $P(Y|X)$는 $\theta$값에 따라 확률이 결정.
    ▶ **`MCLE`**를 활용해 **Optimal $\theta^*$ 찾기.**
          ▶ 해당 `MCLE` 방식은 실패하므로, 차후 **경사법**을 활용해 **Optimal $\theta^*$**의 근사값을 추정
                   <BR><BR>
>>- **`MCLE`( Maximum Conditional Likelihood Estimation )**
 。기존 `MAP`의 우도(Likelihood) $P(D|\theta)$를 최대화하는게 아닌, **조건부 우도( Conditional Likelihood ) $P(Y|X;\theta)$를 최대화하는 $\theta^*$를 찾는것이므로 `MCLE` 활용.**
         <span>
    $P(Y_i|X_i;\theta)_{1\le i\le N}$ 이 서로 $i.i.d$를 만족 시,
           <SPAN>
  $\displaystyle \hat{\theta}=argmax_\theta P(D|\theta)=argmax_\theta \prod_{1\le i \le N}P(Y_i|X_i;\theta)$
             <span>
  **log likelihood 적용 시** 
     <span>
  $\displaystyle = argmax_\theta\ log(\prod_{1\le i \le N}P(Y_i|X_i;\theta))$
       <span>
  $= \displaystyle argmax_\theta\ \sum_{1\le i \le N}{log(P(Y_i|X_i;\theta))}$
         <SPAN>
  **베르누이 확률분포** $P(Y_i|X_i;\theta)=p(X_i)^{Y_i}(1-p(X_i))^{1-Y_i}$
<span>
  $= log(P(Y_i|X_i;\theta)=log(p(X_i)^{Y_i}(1-p(X_i))^{1-Y_i})$
  <span>
  $=Y_ilog(p(X_i))+(1-Y_i)log(1-p(X_i))$
    <span>
    $=Y_i\{log(p(X_i))-log(1-p(X_i)\}+log(1-p(X_i))$
      <span>
    $\displaystyle =Y_ilog(\frac{p(X_i)}{1-p(X_i)})+log(1-p(X_i))$
        <span>
        **$\displaystyle log(\frac{p(X_i)}{1-p(X_i)})=logit(p(X_i))=X\theta$**이므로
 <span>
   $=Y_iX_i\theta+log(1-p(X_i))$      
  <span>
  이때, $\displaystyle p(X_i)=P(Y|X_i)=\frac{1}{1+e^{-X_i\theta}}=\frac{e^{X_i\theta}}{1+e^{X_i\theta}}$
    <span>
   ▶ $\displaystyle 1-p(X_i)=\frac{1}{1+e^{X_i\theta}}$
   <span>
  $=Y_iX_i\theta -log(1+e^{X_i\theta})$
     <span>
 따라서, $\displaystyle \hat{\theta}=argmax_\theta (\sum_{1\le i \le N}Y_iX_i\theta -log(1+e^{X_i\theta}))$ 
<span>
>> **이후 해당 $\theta$를 미분하여 극소값을 도출.**
                   <span>     
 $\displaystyle \frac{\sigma}{\sigma\theta_j}\{\sum_{1\le i\le N}Y_iX_i\theta-log(1+e^{X_i\theta})\}=0$
    <span>
  $=\displaystyle \sum_{1\le i\le N}{Y_iX_{i,j}}-\sum_{1\le i\le N}(\frac{X_{i,j}e^{X_i\theta}}{1+e^{X_i\theta}})$
       <span>
 $=\displaystyle \sum_{1\le i\le N}X_{i,j}(Y_i-\frac{e^{X_i\theta}}{1+e^{X_i\theta}})$
         <span>
         $=\displaystyle \sum_{1\le i\le N}X_{i,j}(Y_i-P(Y_i=1|X_i;\theta))=0$
           <span>
      。이때, **로지스틱회귀분석**으로 `MCLE`를 수행하는 경우 더이상의 식전개가 불가능.
     ▶ **선형회귀분석( Closed Form )**의 사례처럼 정규방정식을 통한 $\theta=(X^TX)^{-1}X^TY$ 도출이 불가능.
       ▶ 대안으로 **Open form solution**으로서 **Gradient Method**를 활용하여 근사를 통해 **Optimal $\theta^*$**의 근사값을 추정
                   <br>
             <br>
>>- **경사법( Gradient Method )를 활용한 테일러급수 전개**
。`Gradient Ascent Method`를 활용하여 테일러 전개하여 근사식 도출.
<SPAN>
  $\displaystyle f(x)=f(a)+\frac{f'(a)}{1!}(x-a)+O(||x-a||^2)$
       <span>
    。$O(||x-a||^2)$ : T급수에서 $n=2,..,\infty$ 의 항을 표현.
   <span>
이때, 테일러급수를 경사법으로 적용하기위해 
     $x=x_{t+1}=x_t+h\mu$ , $a=x_t$로 정의 시
     <span>
   $h$ =  세기  , $\mu$ = 기울기 ( 방향 )
<span>
  $f(x_t+h\mu)$
  <span>
    $= f(x_t)+f'(x_t)(x_t+h\mu-x_t)+O(||x_t+h\mu-x_t||^2)$
   <span>
$=f(x_t)+h f'(x_t)\mu+O(||h\mu||^2)$
     <span>
  이때, `Norm(Unit Vector)=1`이므로, $||\mu||^2=1$ 
       <span>
$=f(x_t)+h f'(x_t)\mu+h^2O(1)$
<span>
  이때, 근사를 수행하는 도중의 $h^2$의 값을 매우 작으므로, 영향이 없다고 가정하여 임의로 제거.
  <span>
$f(x_t+h\mu) \cong f(x_t)+h f'(x_t)\mu$
 <br>
  >>- **근삿값 $\mu$ 도출하기.**
    <span>
       $h f'(x_t)\mu \cong f(x_t+h\mu)-f(x_t)$일때,
      <span>
。`Gradient Ascent Method`는 $x_t$가 $x_{t+1}$로 iteration 될때마다 $f(x_{t+1})$는 점점 커져야된다.
        <span>
      ▶ $f(x_t+h\mu)$항의 크기는 크고, $f(x_t)$항의 크기는 작을수록 좋다.
          <span>
      ▶ 따라서, $h f'(x_t)\mu$의 크기가 클수록 좋다.
    <span>
      목표 : $\mu^*=argmax_\mu(h f'(x_t)\mu)$ 도출.
      <span>
   。이때, $h$는 고정된 상수이므로 임의로 제거 및 ** $f'(x_t)\mu$의 최댓값을 도출 시 벡터내적의 개념 활용**
        <span>
  $f'(x_t)$ : Gradient Vector , $\mu$ : Unit Vector로서 개념은 두 벡터간의 내적이며, 내적의 최댓값을 도출 시
          $f'(x_t)\mu=|f'(x_t)||\mu|cos\theta$ 이며, $\theta=0$일때 내적이 최댓값.
   ▶ ** $f'(x_t)$와 $\mu$가 서로 동일한 방향일때 최댓값이 도출된다.**
        <span>
    ▶ $\mu^*=argmax_\mu(h f'(x_t)\mu)=f'(x_t)$
        <span>
  。이때, $\mu$는 **Unit Vector이므로 크기를 1로 유지**해야하기 때문에 $f'(x_t)$를 $f'(x_t)$의 norm으로 나눠야한다.
          <span>
       따라서, $\displaystyle \mu^*=\frac{f'(x_t)}{||f'(x_t)||}$
            <br><br>
  >>- **식정리**
            $\displaystyle x_{t+1}=x_t+h\frac{f'(x_t)}{||f'(x_t)||}$
            <span>
      이때, $\eta=\displaystyle \frac{h}{||f'(x_t)||}$이며, $\eta$는 **학습률( learning rate )**이라고 한다.
              <span>
         $\displaystyle x_{t+1}=x_t+\eta f'(x_t)$
   <span>
     ▶ **경사법의 Parameter를 테일러급수의 1차항 근사식에 대입하여 유도 시 `Gradient Method` 공식이 도출!**
     <span>
    ▶ 미분한 방향( $f'(x_t)$ )으로 계속 업데이트를 수행할 경우 함수의 최댓값으로 도출가능.
>>>- **경사하강법의 경우? (`Gradient Descent Method`)**
     <span>
 。목표 : $\mu^*=argmin_\mu(\eta f'(x_t)\mu)$ 도
    <span>
  。$\eta$는 고정된 상수이므로 임의로 제거 및 ** $f'(x_t)\mu$의 최솟값 도출 시 벡터내적 개념 활용.**
      <span>
   。$f'(x_t)\mu=|f'(x_t)||\mu|cos\theta$ 이며, $\theta=\pi$일때 내적이 최솟값.
   ▶ ** $f'(x_t)$와 $\mu$가 서로 반대방향일때 최솟값이 도출된다.**    
 >>- <BR>
        <BR>
   >>- **최종 정리**
<SPAN>
  。`Linear Regression` : $\displaystyle P(Y=1|X)=\frac{1}{1+e^{-\theta X}}$
  <SPAN>
  ▶ 선형회귀모형식 , 로지스틱회귀모형식과 `Logit function` , `Logistic function`으로 도출
  <SPAN>
  。Dataset에 최적화된 $\theta_{t+1} = \theta_t+\eta f'(\theta_t)$
    <span>
▶ T급수를 통한 근사식으로 유도한 **Gradient Method** 
>>>- **`unit vector`** : 
      。방향을 가지는 크기가 1인 벡터
      <span>
      **`Normalization`** : 특정 벡터를 단위벡터로 만드는 행위
        <span>
          $u=[x,y,z]$ 일때
          벡터 $u$의 norm : $||u||=\sqrt{x^2+y^2+z^2}$
          <span>
벡터 $u$ 정규화
 $\displaystyle \hat{u}=[\frac{x}{\sqrt{x^2+y^2+z^2}},\frac{y}{\sqrt{x^2+y^2+z^2}},\frac{z}{\sqrt{x^2+y^2+z^2}}]$
    
    
>- **시그모이드 함수 (sigmoid function)** : 
。CNN의 뉴런값을 결정하는 **비선형 활성화함수**
     ▶ **이진분류( `Binary Classification` ) 시 데이터가 특정 Class에 존재할 확률을 도출 시 주로 사용**
               <span>
  。입력값($X$)에 따라 범위가 Bounded된 출력값($Y$)이 연속적으로 변화하면서 실수를 Return.
  <span>
。연속적인 계단함수 형태로서, 계단함수와 달리 미분을 통한 최솟값의 도출이 가능.
 。시그모이드함수는 현재 사용되지않고, `ReLU`, `Softmax` 함수 사용.
 >>- **시그모이드 함수 조건**
    ▶ 다음 조건을 만족해야 시그모이드 함수로 정의가 가능.
    <span>
    。**Bounded** : 출력값 $Y$의 범위는 상한, 하한이 사전에 설정되야한다.
     ▶ $Y\ne[-\infty,\infty]$
    <span>
    。**Differentiate** : 함수가 미분이 가능해야한다.
      <span>
    。**Real function & Defined for all real inputs**
      ▶ $Y\in \mathbb{R}$ , $X\in \mathbb{R}$ , $X=[-\infty , \infty]$ 만족.
        <span>
     ▶ $Y$의 범위는 Bounded지만, $X$는 Bounded되면 안된다. 
        <span>
        。**positive derivative** :
          미분 시 도출되는 기울기의 부호가 항상 양(+)을 만족.
          ▶ 증가함수이어야한다.
      >- <br>
          <br>
      >- **시그모이드계열함수 종류**
             ▶ 위 시그모이드 함수조건을 만족하는 함수
    ![](../images/bd4eea42cf733683583dff96c3fa5d4edc0a7d70acd907c11cf7b0fb967d5dec.png)
          >>- **Logistic function** : $\displaystyle g(x)=\frac{1}{1+e^{-x}}$
            <span>
      。**시그모이드 계열 함수로서 활성화함수로서 사용되며 미분식을 간단하게 유도가 가능하므로** 이진분류에서 데이터의 특정 Class에 분류될 확률을 도출 시 주로 사용되는 함수.
          ▶ 사회과학분야에서 주로 사용.
              <span>
  。범위 : $X=[-\infty,\infty]$ , $Y=[0,1]$
          <span>
            。**Logit Function $\displaystyle f(x)=log(\frac{x}{1-x})$**과는 역함수 관계에 존재.
      ▶ 범위 : $X=[0,1]$ , $Y=[-\infty,\infty]$
![](../images/c2d61bbd326682820030c4de7d36de2e888d0ec436fd4a13edb98b8d02d7278b.png)
            <SPAN>
> **Logistic function $g(x)$ 미분식 유도** :
              。기존의 함수식을 이용해 미분식을 간단하게 유도 가능.
              <span>
              $\displaystyle \frac{d}{dx}g(x)=g(x)(1-g(x))$ 으로 간단한 식유도가 가능.
>>>**미분식유도**
                <span>
   $\displaystyle \frac{d}{dx}g(x) = \frac{e^{-x}}{(1+e^{-x})^2}$
      <span>
  $\displaystyle = \frac{1}{1+e^{-x}}*\frac{e^{-x}}{1+e^{-x}}=\frac{1}{1+e^{-x}}*\frac{1-1+e^{-x}}{1+e^{-x}}$
        <span>
 $\displaystyle =g(x)(1-g(x))$
>>- <br>
          <br>
 >>- **Hyperbolic Tangent Function**
   <span>
$\displaystyle g(x)=tanh(x)=\frac{e^{2x}-1}{e^{2x}+1}$
     <span>
  。시그모이드 조건을 만족하는 시그모이드 계열 함수로서 `Logistic Function`과 동일하게 미분식을 간단하게 유도가 가능
 。`LSTM` , `RNN`등의 텍스트 모델을 위한 Neural Network에서 주로 사용하는 함수
![](../images/a2fb68a93070becaff3f1b012db2da4b631744dcd75628a554807fc17fe273b8.png)
> **Hyperbolic Tangent $g(x)$ 미분식 유도** :
              。기존의 함수식을 이용해 미분식을 간단하게 유도 가능.
              <span>
              $\displaystyle \frac{d}{dx}g(x)=1-g^2(x)$ 으로 간단한 식유도가 가능.
>>> **미분식 유도**
                <span>
                $\displaystyle \frac{d}{dx}g(x)=\frac{2e^{2x}}{e^{2x}+1}-\frac{(e^{2x}-1)*2e^{2x}}{(e^{2x}+1)^2}=\frac{4e^{2x}}{(e^{2x}+1)^2}$
                  <span>
       $\displaystyle = \frac{e^{4x}+2e^{2x}+1-(e^{4x}-2e^{2x}+1)}{(e^{2x}+1)^2}=1-\frac{(e^{2x}-1)^2}{(e^{2x}+1)^2}$
                    <span>
      $=1-g^2(x)$
            
        
        
        

        