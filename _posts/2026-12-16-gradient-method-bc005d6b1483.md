---
title: 딥러닝 - 경사하강법 ( Gradient Method ) 및 최적화
date: 2026-12-16 14:38:52 +0900
categories:
- 시립대-딥러닝
tags: []
permalink: /posts/gradient-method-bc005d6b1483/
math: true
render_with_liquid: false
velog_id: cdf756a3-3263-4c1b-b322-dfd36c6630ea
last_modified_at: 2026-12-16 15:06:11 +0900
image:
  path: /assets/images/velog/fdd250529d1d6b2bff586f3e63537f235aa4390dffc405e4f2462a170ddf8d00.png
---

> **전통적인 `ANN` 모형의 문제점**
>
> > **경사법( `Gradient Method` )의 문제점**  
> > 。`Local Optima` : 경사법은 최적해를 찾기 위해 기울기가 0이 되는 지점을 찾게되는데, 복잡한 함수에서는 해당 기울기가 0이 되는 지점이 최댓값이나 최솟값이 아닌 극솟값, 극댓값 , 안장점인 경우가 존재.  
> > ▶ 해당 문제점을 해결하기 위해 다양한 `optimizer`와 `regularization`이 제안됨.
> >
> > 。`Zero-gradient` or `gradient vanishing` : 여러 은닉층을 쌓으면서 층이 깊어지면서 역전파 시  여러 gradient 간의 곱셈으로 인하여 초기층으로 갈수록 gradient가 0에 근사하거나 0이 되는 경우를 유발.  
> > ▶ `Residual Connection` 또는 `LSTM`이 해당 `graident signal`을 유지하기 위해 사용됨.
> >
> > > **`Local Optima`** :  
> > > 。복잡한 비선형함수에서 입력데이터의 국소( Local ) 영역에서는 주변 점들보다 더 높거나 낮은 값을 가지지만, 전체( Global ) 영역에서는 최댓값이거나 최솟값은 아닌 지점들을 의미.  
> > > ▶ Local Optima에 빠진 경우, 더 좋은 해를 찾을 수 없음.
> > >
> > > 。`Local Minimum` : Local 영역에서는 극솟값이지만, Global 영역에서는 최솟값이 아닌 경우  
> > > 。`Local Maximum` : Local 영역에서는 극댓값이지만, Global 영역에서는 최댓값이 아닌 경우
> > >
> > > > **안장점 ( Saddle Point )** :  
> > > > 。기울기 방향에따라 극솟값 or 극댓값이 되는 점.
> > >
> > > > **고원 ( Plateau )**  
> > > > 。복잡한 함수에서 기울기가 0인 평평한 지점에서 학습이 진행되지 않는 정체를 의미.
> >
> > > **Residual Connection** :  
> > > 。딥러닝에서 은닉층이 깊어지면서 발생하는 `Gradient Vanishing`으로 인한 성능저하를 줄이기 위해 만든 구조  
> > > ▶ 입력을 바로 출력으로 더해주는 방식.
> > >
> > > 。일반적인 신경망의 출력 : $y=F(x)$  
> > > 。Residual Connection : $y=F(x) + x$  
> > > ▶ 입력정보가 그대로 다음층으로 전달되므로 `gradient vanishing` 문제가 해결.
> >
> > > **LSTM (Long Short-Term Memory)** :  
> > > 。시계열데이터, 자연어처리(`NLP`) 같은 순차적 데이터를 다룰 때 사용하는 `RNN`의 개선형 구조.
> > >
> > > 。 `RNN`은 은닉층 순서를 따라가면서 기억하지만, 기억력이 짧고 오래된 입력정보는 잘 잊는 단점이 존재.  
> > > ▶ 장기기억( `Long-term memory` ), 단기기억( `short-term memory` )로 정보를 관리하는 구조를 도입.
>
> > **다양한 도메인의 처리로 인한 데이터 구조의 문제**  
> > 。이미지데이터는 의미있는 구문( `local information` )을 식별하기위해 `CNN`의 경우 Connectivity를 고려.
> >
> > 。시계열데이터는 Neural Network의 구조를 재활용하도록 재반복하며 반복되는 `NN`은 반복을 고려한다.

> **경사법  : Gradient Method**
>
> ![](/assets/images/velog/fdd250529d1d6b2bff586f3e63537f235aa4390dffc405e4f2462a170ddf8d00.png)
>
> 。`손실함수`의 현재 `가중치`에서 `기울기`를 도출해서 `오차`를 줄이는 `기울기 방향`으로 `업데이트`하는 방식
>
> $\displaystyle x&#95;{t+1}=x&#95;t+\eta\ f'(x&#95;t)$
>
> 。$f'(x&#95;t)$ : 기울기  
> 。$x&#95;t$ : 현재 $x$ 위치  
> 。$x&#95;{t+1}$ : update 된 $x$ 위치  
> 。 $\eta$ : 학습율 ( learning rate )
>
> 。**`현 위치`($x&#95;t$)**에서 **`기울기`($f'(x&#95;t)$)**를 구한 후 `기울어진 방향`으로 **`학습율` ($\eta$ : learning rate)**로 조정된 **`일정거리` ( $\displaystyle \eta f'(x&#95;t)$ )만큼 이동을 `반복`**하면서 `점진적`으로 이동하여 최종적으로 `함수`( $f(x)$ )의 **`최댓값 or 최솟값`이 위치한 근사한 $x^&#42;$을 유추**하는 방법.  
> ▶ 함수 $f(x&#95;i)$에서 **최댓값 or 최솟값일때의 $x&#95;i^&#42;$를 근사를 통해 추정**.
>
> 。**초기값 $x&#95;0$는 임의의 값으로 설정**하여 update하면서 최종적으로 $x^&#42;$ 도출.
>
> 。보통 기계학습을 최적화 시 사용.
>
> 。**경사법에서 찾는 $x^&#42;$는 무조건 최솟값은 아니다.**  
> ▶ 경사법은 기울기=0인 곳을 찾게되는데, 이는 안장점 or 극소점 or 극대점 일 수 있기 때문.
>
> > **학습률( $\eta$ learning rate )** :  
> > 。경사법에서 매 iteration마다 기울기방향으로 갱신되는 크기를 결정.
> >
> > ex) $\eta=0.01$
> >
> > 。`hyper parameter`로서 사용자가 직접 따로 설정하는 매개변수.  
> > ▶ $x&#95;0$에서 iteration을 통해 $x^&#42;$ 접근 시 학습률을 미미하게 설정하여 iteration마다 과하게 접근하지 않도록 설정.

> > > **테일러 전개(Taylor Expansion)**
> > >
> > > $\displaystyle f(x)=\sum^\infty&#95;{n=0}{\frac{f^{(n)}(a)}{n!}(x-a)^n}$
> > >
> > > $a$ : 고정된 특정 상수
> > >
> > > 。미분가능한 함수 $f(x)$에서 특정 상수 $a$에 대해 무한개항을 가진 멱급수로 표현하는 방법.  
> > > ▶ **$a=0$에서의 테일러급수는 맥클로린 급수라고 한다.**
> > >
> > > 。`T`급수는 무한개의 항을 지닌 멱급수를 통해 어떤 함수를 참으로 표현하는거지만, 실제 사용 시 **유한개의 항을 사용하여 근사의 형태로 활용.**
> > >
> > > 。 **비선형함수를 근사형태로 선형함수**로 표현가능.  
> > > ▶ $f(x)=x^2$등의 비선형함수일때, $f(x)\cong a+f(a)(x-a)$  
> > > $\rightarrow f(x)=a+a^2(x-a)$
> > >
> > > ![](/assets/images/velog/d149388950901661fec2d763ba333be25e6a3b40b92351856d66744a3e52e959.png)
> > >
> > > 。$f(x)=log(x)$일때 테일러급수  
> > > ▶ T급수 항이 많을수록 참값에 근사한다.
>
> > **경사법**  
> > **경사상승법 ( Gradient Ascent Method )** :
> >
> > $\displaystyle x&#95;{t+1}=x&#95;t+\eta\ f'(x&#95;t)$
> >
> > 。$x^&#42;&#95;{Ascent}=argmax&#95;xf(x)$  
> > ▶ $f(x)$의 최댓값일때의 $x^&#42;$ 도출 시 사용.
> >
> > **경사하강법 ( Gradient Descent Method )** :  
> > 。경사하강법의 경우 **음의 기울기를 가진다.**
> >
> > $\displaystyle x&#95;{t+1}=x&#95;t-\eta\ f'(x&#95;t)$
> >
> > 。$x^&#42;&#95;{Descent}=argmin&#95;xf(x)$  
> > ▶ $f(x)$의 최솟값일때의 $x^&#42;$가 목표.
> >
> > 。손실함수를 최소화하는 $x^&#42;$ 도출 시 사용.
>
> > **Optimizer 종류**  
> > 。`Batch size` , `Gradient` , `Learning rate` 최적화에서 차이 존재.
> >
> > ![](/assets/images/velog/b206a04d269ba730229ecd7c745f1229d5db9c0b8604cb2c60d836ed57bbc5de.png)
> >
> > 。`Gradient` 계산방법과 학습률 조절에서 차이 발생.
> >
> > 。현재는 $Loss$와 동시에 `Generalization ability`를 증대시키는 `Sharpness`를 추가로 고려한 `SAM Optimizer`이 유명
>
> > **`Batch`를 통한 경사하강법 학습**  
> > 。훈련데이터가 큰 경우, **전체 훈련데이터셋( $N$ : Batch )**에서 각 시행마다 **`batch size`( $m$ )**만큼 셔플링 후 부분집합으로서의 데이터셋을 가져와서 `gradient`를 도출 후 가중치를 Update하는 경사하강법  
> > ▶ $m$의 경우 GPU의 성능에 따라 결정하며 보통 2승으로 결정 ( 128, 256, ... )
> >
> > > **(Batch) 경사하강법 ( $GD$ ) $\rightarrow$ $m=N$**  
> > > 。비용이 너무 크다.
> >
> > > **Stochastic Gradient Descent** ( $SGD$ ) $\rightarrow$ $m=1$  
> > > 。$m=1$의 `batch size`로 `gradient`를 도출하는 경사하강법  
> > > ▶ 각 `Gradient` 계산 시 **Noise가 많이 발생하는 단점**이 존재.
> >
> > > **Mini-batch Gradient Descent** ( $MGD$ ) $\rightarrow$ $1&#60;m&#60;N$  
> > > 。$1&#60;m&#60;N$의 `batch size`로 `gradient`를 도출하는 경사하강법  
> > > ▶ $m$은 GPU의 성능에 따라 결정
> >
> > > **Batch학습 알고리즘**
> > >
> > > > **필요한 데이터**  
> > > > 훈련데이터셋 : $D=&#92;{(x^{(1)},y^{(1)}),...,(x^{(N)},y^{(N)})&#92;}$  
> > > > Batch Size : $m$ , 학습률 : $\eta$ , 전체데이터 수 : $N$
> > >
> > > > **hyper parameter $w&#95;0$을 설정하여 가중치 초기값 설정.**
> > >
> > > > **다음 과정을 T `epoch` 만큼 반복.**  
> > > > **`epoch`** : 신경망학습에서 모든 훈련데이터를 소진했을때의 `index`  
> > > > 。$\frac{N}{m}$번 만큼 Batch 학습 수행 시 `1 epoch`
> > > >
> > > > 。 신경망학습 시 `Overfitting`의 방지를 위해 보통 `1 epoch` 당 훈련데이터와 시험데이터의 정확도를 기록.  
> > > > ▶ `epoch`가 높아지면서 훈련데이터와 시험데이터의 정확도가 증가할 경우, `Overfitting`이 존재하지않음으로 관측 가능.
> > > >
> > > > > **다음 과정을$\frac{N}{m}$번 만큼 `Iteration`** :  $\displaystyle \frac{N}{m}=\frac{전체데이터수}{배치사이즈}$  
> > > > > 。미니배치 → 기울기 산출 →  가중치매개변수 갱신
> > > > >
> > > > > **`iteration`** : 각각의 `Batch`학습으로서 경사하강법을 수행 시의 `index`
> > > > >
> > > > > 。**미니배치**를 통해 $m$ ( `batch size` ) 만큼 $D=&#92;{(x^{(1)},y^{(1)}),...,(x^{(m)},y^{(m)})&#92;}$의 훈련데이터를 셔플링하여 Sampling.  
> > > > > 。주어진 훈련데이터로 **`gradient` 예측값**을 계산.
> > > > >
> > > > > $\displaystyle \hat{g}=\frac{1}{m}&#42;\frac{d}{dw}(\sum^{m}&#95;{i=1}L(f(x^{(i)};w),y^{(i)}))$
> > > > >
> > > > > 。**가중치 Update**
> > > > >
> > > > > $w=w-\eta\hat{g}$
> >
> > > **`Gradient`를 최적화한 `Optimizer`**
> > >
> > > > **`Momentum Optimizer`**
> > > >
> > > > $w&#95;{t+1}=w&#95;t-\eta\hat{\Delta}^{(t)}&#95;{w}$
> > > >
> > > > where $\hat{\Delta}^{(t)}&#95;{w}=\Delta&#95;wL(f(x;w&#95;t),y)+\beta\hat{\Delta}^{(t-1)}&#95;{w}$  
> > > >
> > > > $\beta\hat{\Delta}^{(t-1)}&#95;{w}$ : 관성 term $\rightarrow$ 초기 관성 term( $\hat{\Delta}^{(0)}&#95;{w}$ )은 0으로 설정.  
> > > > $\beta$ : decay factor $\beta\in[0,1]$ $\rightarrow$ 보통은 0.9로 설정.
> > > >
> > > > 。 현 시점(`t`)의 `gradient` 계산 시 이전시점(`t-1`)의 `gradient`를 반영하여 가중치 Update를 수행하는 `Optimizer`.  
> > > > ▶ 현 시점의 `gradient=0`이더라도, **축적된 이전 시점의 `gradient`를 활용하여 안장점을 벗어날 수 있다.**  
> > > > ( `Local Optima` or `Saddle point` 문제 해결 )
> > > >
> > > > ![](/assets/images/velog/2868ea1fb93fcc3c3f3f40f06bd231f7b04c08d7d9adbd7c98061ab0d26031a1.png)  
> > > > 。이전 `gradient`가 너무 클 경우 축적된 속도로 인해 매개변수값이 너무 크게 Update되는 **Overshooting** 문제가 발생하면서 최솟값으로 접근하지 못하는 단점 존재.

> > > > **Nesterov Accelerated Gradient ( NAG )** :  
> > > > 。`Momentum Optimizer`의 `Overshooting` 문제를 개선한 `Optimizer`.
> > > >
> > > > $w&#95;{t+1}=w&#95;t-\eta\hat{\Delta}^{(t)}&#95;{w}$
> > > >
> > > > where $\hat{\Delta}^{(t)}&#95;{w}=\Delta&#95;wL(f(x;(w&#95;t-\eta\beta\hat{\Delta}^{(t-1)}&#95;{w})),y)+\beta\hat{\Delta}^{(t-1)}&#95;{w}$  
> > > >
> > > > 。`Look-ahead` : **기존 모형의 예측값의 가중치( $w&#95;t$ )에서 추가적으로 관성 방향으로 이동을 미리 반영한 모형의 예측치( $f(x;(w&#95;t-\eta\beta\hat{\Delta}^{(t-1)}&#95;{w}))$ )를 생성**하여 손실함수를 통해 정답지와 비교 후 손실함수값을 계산.  
> > > > ▶ **관성모멘트를 통해 최적해를 지나친 `weight parameter`로 미리 가본 후 해당 자리에서의 손실함수의 `gradient`를 계산**한 후 이동함으로써 최적해를 건너뛰는 `Overshooting` 문제를 해결.  
> > > > ![](/assets/images/velog/fe81999eaad70f45c4602352a9b2e3cc331cfab4d4491f6b5f302b3c9e834bd4.png)  
> > > > ▶ 미리 **momentum step**을 통해 이동하여 최적해를 지나친 위치에서 손실함수의 gradient를 계산하여 최적해로 이동.

> > > **학습률을 최적화한 Optimizer**
> > >
> > > > **`AdaGrad` ( Adaptive Gradient ) Optimizer**
> > > >
> > > > $\displaystyle w&#95;{t+1}=w&#95;t-\frac{\eta}{\sqrt{G&#95;t+\epsilon}}\Delta&#95;wL(f(x;w&#95;t),y)$
> > > >
> > > > where $G&#95;t=G&#95;{t-1}+(\Delta&#95;wL(f(x;w&#95;t),y))^2$  
> > > > $\epsilon$ : 학습률 분모가 0이 되는것을 방지하는 parameter.  
> > > > $(\Delta&#95;wL(f(x;w&#95;t),y))^2$ : `gradient`의 규모
> > > >
> > > > 。학습률에 손실함수 `gradient` 제곱의 누적합( $G&#95;t$ )의 제곱근으로 scale을 조정.
> > > >
> > > > 。현재 시점에서 계산한 `gradient`의 크기에 따라 학습률을 조정.  
> > > > ▶ **`Exploitation`의 개념**으로 현재 `gradient`가 너무 클 경우, 학습률을 감소시키고, 현재 `gradient`가 너무 작을 경우, 학습률을 증가시킴으로써 학습률을 능동적으로 조정.  
> > > > ▶ `Overshooting`은 현재 `gradient`가 과거의 `gradient`로 인해 비교적 적게 고려되는 경우 발생하므로 `Overshooting`을 해결.
> > > >
> > > > 。**`vanishing learning rate` : $G&#95;t$의 누적합으로 인해 `gradient`가 너무 커질 경우, 학습률이 너무 작아져서 Update가 더 이상 수행되지않는 단점이 존재.**  
> > > > ▶ `RMSProp` 사용.
> > > >
> > > > > **`Exploration` and `Exploitation`**  
> > > > > 。`Exploration` : 모르는 분야를 중점으로 더 많이 학습  
> > > > > ▶ 어려운 분야에 대해 `gradient`가 클 경우 학습률을 그만큼 증대.
> > > > >
> > > > > 。`Explotation` : 아는 분야를 좀 더 견고하게 하도록 많이 학습  
> > > > > ▶ Balance를 중시하여 어려운 분야에 대해서 `gradient`가 클 경우 학습률을 감소.
> > >
> > > > **`RMSProp` ( Root Mean Square Propagation ) Optimizer**
> > > >
> > > > $\displaystyle w&#95;{t+1}=w&#95;t-\frac{\eta}{\sqrt{G&#95;t+\epsilon}}\Delta&#95;wL(f(x;w&#95;t),y)$
> > > >
> > > > where $G&#95;t=\gamma G&#95;{t-1}+(1-\gamma)(\Delta&#95;wL(f(x;w&#95;t),y))^2$
> > > >
> > > > $\gamma$ : decay rate , 보통 0.9 , 0.99
> > > >
> > > > 。기존 `AdaGrad`식에서 $G&#95;t$ 식에 $\gamma$를 이용해 이전까지의 `gradient`제곱의 누적합($G&#95;{t-1}$)과 현재 `gradient`의 제곱의 비율을 100%로 유지.  
> > > > ▶ $G&#95;{t-1}$로 인해 `AdaGrad`의 학습률이 너무 작아지는 단점을 해결.
> > > >
> > > > 。`Exponential Moving Average` : 특정 parameter ( $\gamma$ )를 추가하여 매개변수의 총합이 100%가 되도록 scaling을 수행하는것.
> > >
> > > > **`AdaDelta` ( Adaptive Delta ) Optimizer**
> > > >
> > > > $\displaystyle w&#95;{t+1}=w&#95;t-\frac{\sqrt{H&#95;{t-1}+\epsilon}}{\sqrt{G&#95;t+\epsilon}}\Delta&#95;wL(f(x;w&#95;t),y)$
> > > >
> > > > where $G&#95;t=\gamma G&#95;{t-1}+(1-\gamma)(\Delta&#95;wL(f(x;w&#95;t),y))^2$  
> > > > and $H&#95;t=\gamma H&#95;{t-1}+(1-\gamma)(w&#95;t-w&#95;{t-1})^2$
> > > >
> > > > ▶ $G&#95;t$ : Exponential Moving Average of gradient squares  
> > > > ▶ $H&#95;t$ : Exponential Moving Average of parameter difference squares
> > > >
> > > > 。`RMSProp` 에서 학습률 ( $\eta$ )를 대체하는 term ( $H&#95;{t-1}$ ) 추가하여 `AdaGrad`의 `vanishing learning rate` 문제를 해결.  
> > > > ▶ 학습률에 이전 가중치와 현재 가중치에 따라 능동적으로 조정.
> > > >
> > > > 。이전 가중치 차이의 제곱의 누적합( $H&#95;{t-1}$ )과 이전 가중치와 현재 가중치 차이의 제곱( $(w&#95;t-w&#95;{t-1})^2$ )을 `Exponential Moving Average`를 통해 100%를 유지.
> > >
> > > > **`Adam` ( Adaptive Momentum Estimation ) Optimizer**
> > > >
> > > > $\displaystyle w&#95;{t+1}=w&#95;t-\frac{\eta}{\sqrt{G&#95;t+\epsilon}}\hat{\Delta}^{(t)}&#95;{w}$
> > > >
> > > > where $\hat{\Delta}^{(t)}&#95;{w}=\beta&#95;1\hat{\Delta}^{(t-1)}&#95;{w}+(1-\beta&#95;1)\Delta&#95;wL(f(x;w&#95;t),y)$  
> > > > and $G&#95;t=\beta&#95;2 G&#95;{t-1}+(1-\beta&#95;2)(\Delta&#95;wL(f(x;w&#95;t),y))^2$
> > > >
> > > > 보통 $\beta&#95;1=0.9$ , $\beta&#95;2=0.999$이 적용됨.
> > > >
> > > > ▶ $\hat{\Delta}^{(t)}&#95;{w}$ : `Momentum` Optimizer  
> > > > ▶ $G&#95;t$ : `RMSProp` Optimizer
> > > >
> > > > 。`Exponential Moving Average`이 적용된 `RMSProp`과 `Momentum`을 반영하여 매번 손실함수에 경사법 적용 시 `gradient`와 `learning rate`를 전부 능동적으로 변경.
> > > >
> > > > 。$\beta&#95;1$ , $\beta&#95;2$를 적용하여 해당 공식 도출 시 발생하는 편향 (`biase`)를 제거하여  `Unbiased Estimator` ( 불편 추정량 )을 구축.  
> > > > ![](/assets/images/velog/cdd1fff3d940f8a2e87c33f597d4b8cef2a1120d036a17ed409db7140d7946cc.png)  
> > > > 。$\eta$ , `gradient`가 고정된 일반 $SGD$는 `saddle point`에서 벗어나지 못하지만, $\eta$ , `gradient`에 과거의 정보를 반영하는 다른 기법들을  `saddle point`에서 벗어나는것을 관측 가능.