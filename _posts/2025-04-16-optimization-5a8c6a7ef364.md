---
title: 딥러닝 - 손실함수
date: 2025-04-16 14:08:11 +0900
categories:
- 시립대-딥러닝
tags: []
permalink: /posts/optimization-5a8c6a7ef364/
math: true
render_with_liquid: false
velog_id: 14815b5d-80f4-4acd-ada2-0b4f39d7dc9d
last_modified_at: 2026-12-16 14:46:21 +0900
image:
  path: /assets/images/velog/bd4beb525c8d42d033cc0eda003ca6d19b99f92f30d75df3f6a8e8fcb48cf74d.png
---

> **`손실함수` ( Loss Function )**  
> 。`Neural Network` 모형의 성능을 측정하는 척도.  
> ▶ 정답지( $y$ )와 `Neural Network` 모형의 예측지( $\hat{y}$ )를 계산 후 차이를 계산하여 `오차`를 도출.
>
> 。**신경망 학습**의 목적은 `오차`( = `예측지와 정답지의 차이` )인 `손실함수`를 `최소`($argmin$)로하는 가중치를 찾는 것  
> ▶ `손실함수 값`이 가장 작은 `가중치`를 찾는게 `신경망학습`의 핵심.
>
> 。**`Gradient Descent Method`**를 사용하여 손실함수값을 최소화하는 `x`의 지점을 찾는원리.
>
> 。신경망 학습 시, 매개변수의 미분이 대부분 0이 되므로 정확도를 지표로 하면 안되며, **연속적인 손실함수를 활용하여 미세한 차이를 반영**해야한다.

> **손실함수 종류**
>
> > **오차제곱합 ( `MSE` : Mean Square Error )** :
> >
> > $\displaystyle L=\frac{\sum&#95;k(y&#95;k-t&#95;k)^2}{2}$
> >
> > 。$y&#95;k$ : Network Model에 의해 예측된 값  
> > 。$t&#95;k$ : 정답 label ( 정답 1, 오답 0 )  
> > 。$k$ : 데이터 차원수
> >
> > 。입력데이터 각각의 **네트워크 모형의 예측값과 참값 간 차이의 제곱의 평균**을 계산.  
> > ▶ 회귀분석 시 주로 사용.
>
> > **이진 교차엔트로피 손실함수 ( $BCE$ : `Binary Cross-Entropy Loss` )**
> >
> > $\displaystyle BCE = -\frac{1}{n}\sum^n&#95;{i=1}{y&#95;i}log{(\hat{y&#95;i})}+(1-y&#95;i)log(1-\hat{y&#95;i})$
> >
> > $\displaystyle if,\ y&#95;i=1\ \rightarrow -\frac{1}{n}\sum^n&#95;{i=1}log(\hat{y&#95;i})$
> >
> > $\displaystyle if,\ y&#95;i=0\ \rightarrow -\frac{1}{n}\sum^n&#95;{i=1}log(1-\hat{y&#95;i})$
> >
> > $y \in 0\ or\ 1$ , $\hat{y}\in [0,1]$
> >
> > 。이진정답 label ( $y&#95;i$ )와 모형의 확률분포 예측값( $\hat{y&#95;i}$ )간 차이를 측정하는 손실함수.  
> > ▶ 이진분류문제에 사용됨.
>
> > **(분류) 교차엔트로피 손실함수 ( $CE$ : `Categorical Cross Entropy Loss` )**
> >
> > $\displaystyle CE=-\frac{1}{n}\sum^n&#95;{i=1}\sum^C&#95;{j=1}y&#95;{ij}log(\hat{y}&#95;{ij})$
> >
> > $\hat{y},\ y\in\R^C$ , $C$ : 분류카테고리의 갯수
> >
> > 。 특정 범주의 데이터를 `one-hot encoding`으로 인코딩한 정답지( $y&#95;{ij}$ )와  모형의 확률분포 예측값( $\hat{y&#95;{ij}}$ )의 차이를 측정하는 손실함수.  
> > ▶ $BCE$와 달리, 다중분류문제에 사용됨.
> >
> > 。$y&#95;{i}$의 경우 `one-hot encoding`으로 인해 $C$차원의 벡터로 주어진다.  
> > ▶ 데이터를 $\sum^C&#95;{j=1}y&#95;{ij}$로 표현/
> >
> > > **교차엔트로피( Cross Entropy Error )** :  
> > > 。정답지( $y&#95;{ij}$ )와 모형 값( $y&#95;k$ )에 관해서만 자연로그값으로 표현.  
> > > ▶ 손실함수의 값이 0이 되지않도록 $log$를 사용
> > >
> > > 。분류를 수행 시 주로 사용.
> > >
> > > ![](/assets/images/velog/a146b91c70797cdfad53ad9f71572e32d6d4ff675961662ff611279fac19168b.png)
> > >
> > > $\displaystyle \lim&#95;{x\rightarrow 1}$에 극한 시 $y$는 0에 가까워지고, $\displaystyle \lim&#95;{x\rightarrow 0^-}$에 극한 시 $y$는 $-\infty$에 가까워짐.
> > >
> > > 。`Neural Network`의 출력값( $y&#95;k$ )이 0.6이고, $t&#95;k=1$일때,  
> > > $-1&#42;log&#95;e(0.6)=0.51$  
> > > ▶ $y&#95;k$값이 작을수록 오차값이 커진다.
> >
> > > **원핫 인코딩( `one-hot encoding` )**
> > >
> > > ![](/assets/images/velog/29aa8f409f3ff394cbdbd5194738522d00efaa211da92566a7a12973165fe4a5.png)
> > >
> > > 。기존 범주형 데이터를 정답만 1이고 나머지는 0인 배열로 전처리하는 기법.  
> > > ▶ Category의 선택지 갯수( $C$ )만큼 차원을 가지면서, 각 선택지의 Index에 해당하는 원소에 1, 나머지는 0의 값을 가지는 표현방법.
>
> > **`Focal Loss`** :  
> > 。`이진분류`에서의 `Object Detection`에서 발생하는 이미지데이터에서 **데이터 불균형 ( `Class Imbalance` ) 문제를 해결하기 위해** 이진교차엔트로피 ( $BCE$ )를 변형한 손실함수.
> >
> > $FL(p&#95;t)=-(1-p&#95;t)^\gamma log(p&#95;t)$
> >
> > $\displaystyle p&#95;t= { p\ \ if\ y=1 \brace 1-p \ \  \  otherwise}$
> >
> > $p$ : 모형이 물체를 `Positive Class`로 예측할 확률
> >
> > $p&#95;t$ : 물체를 `Positive Class`로 예측한 확률  
> > ▶ `Positive Class`로 예측할 확률이 그대로 도출.
> >
> > $y=1$ : `Positive  Class`  
> > 。 이미지의 `Bounding Box` 내 물체가 존재하는 경우
> >
> > $otherwise$ : `Negative Class`  
> > 。 이미지의 `Bounding Box` 내 물체가 존재하지않는 경우  
> > ▶ `Positive`와 `Negative`의 두가지 Class에 대해 물체를 labeling하여 이진분류를 수행.
> >
> > > **Focal Loss 원리**  
> > > 。$BCE$와 **Focal Loss**는 원리상 동일.
> > >
> > > $CE(p&#95;t)=-log(p&#95;t)$  
> > > ▶ 기존 $CE$식에 $p&#95;t$ 적용.
> > >
> > > ![](/assets/images/velog/817956c9a5435a9183ebb2a1054d561265a8e9d8175572db9b3e2b468cddb6da.png)
> > >
> > > 。$BCE$에서 $p$의 차이에도 $p&#95;t$는 동일한 값이 도출된다.
> > >
> > > $FL(p&#95;t)=-(1-p&#95;t)^\gamma log(p&#95;t)$
> > >
> > > 。 **`Positive Class` Data와 `Negative Class` Data의 손실함수값의 격차를 증대**시키기위해 기존 $BCE$에서 $(1-p&#95;t)^\gamma$를 곱한다.  
> > > ▶ 신경망학습 시 기존 $BCE$보다 손실함수의 값 차이가 더 크게 발생하는 `Positive Class` Data의 손실함수 값을 우선적으로 최소화.
> >
> > > **`Object Detection`** :  
> > > 。 이미지 내 모든 물체의 `Bounding box`의 위치와 물체의 분류될 `Class`를 예측.  
> > > ▶ 기존 이미지 Object의 Class 예측에서 `Bounding box` 위치 예측이 추가됨.
> >
> > > **`Object Detection`에서 $BCE$보다 Focal Loss를 사용하는 이유?**
> > >
> > > ![](/assets/images/velog/bd4beb525c8d42d033cc0eda003ca6d19b99f92f30d75df3f6a8e8fcb48cf74d.png)
> > >
> > > 。 `Object Detection`에서 사용되는 이미지데이터에서 `Negative Class`의 데이터는 `Object`가 `Bounding Box` 내부에 들어간 `Positive Class`의 데이터보다 훨씬 더 많이 발생하므로 데이터불균형 ( `Class Imblance`) 발생.  
> > > ▶ 모형 훈련 시 `Positive Class`의 데이터는 갯수가 적으므로 학습에 적게 들어가서 모형입장에서는 어려운 데이터에 속하며, `Negative Class`의 데이터는 갯수가 많으므로, 쉬운 데이터로 판단.
> > >
> > > ![](/assets/images/velog/6e0cfe80ef7b456ffef2caf616df13e8b2de8163b004dfd96b55916b72007970.png)
> > >
> > > 。따라서 `NN` 모형의 출력된 예측값에서 `Negative Class`에 비해`Positive Class`의 손실함수값이 더 크게 발생.
> > >
> > > 。기존 $BCE$식에서 $(1-p&#95;t)^\gamma$ 를 곱할 경우 `Positive Class`의 Data의 손실함수 값이 0.2정도 적게 감소하지만, `Negative Class`의 Data의 손실함수값은 10배정도 감소.  
> > > ▶ **$BCE$의 경우 쉬운데이터와 어려운데이터의 상대적인 손실함수의 격차는 23배이지만, `Focal Loss`의 경우 손실함수 격차가 210배가 발생.**
> > >
> > > 。**신경망학습은 손실함수를 최소화시키는게 목적**인데 `Focal Loss`의 경우 $BCE$에 비해 쉬운데이터와 어려운데이터의 상대적인 손실함수의 격차가 매우 크다.  
> > > ▶ `Negative Class`의 Data에 비해 기존 $BCE$의 23배보다 210배정도 더 차이가 발생하는** `Positive Class`의 Data에 대해서 모형이 더욱 집중하여 학습하여 손실함수를 줄이는 효과**를 볼 수 있다.

> **손실함수 관련 과제**
>
> > **Formulate the error function 𝐽(𝜃) when 𝑦=1 and 𝑦=0,respectively, and state the condition when the error function is minimized.(15pt)**  
> > $\displaystyle J(\theta)=-\frac{\sum^{n}&#95;{i=1}y^{(i)}log(\hat{y}^{(i)})+(1-y^{(i)})log(1-\hat{y}^{(i)})}{n}$  
> > $\displaystyle J(\theta&#124;y=1)=-\frac{1}{n}\sum^n&#95;{i=1}(log(\hat{y}^{(i)}))$
> >
> > $\displaystyle J(\theta&#124;y=0)=-\frac{1}{n}\sum^n&#95;{i=1}(log(1-\hat{y}^{(i)}))$
> >
> > $y^{(i)}$는 Groundtruth 이므로 상수항으로 가정하고, $\hat{y}^{(i)}$은 Prediction이므로 $\theta$를 포함하므로 해당 항을 미분 시
> >
> > $\frac{d}{d\theta}J(\theta)=\displaystyle -\frac{1}{n}\sum^n&#95;{i=1}{(y&#95;i&#42;\frac{1}{\hat{y&#95;i}}&#42;\frac{\partial \hat{y&#95;i}}{\partial \theta}+(1-y&#95;i)&#42;(-\frac{1}{1-\hat{y&#95;i}})&#42;\frac{\partial \hat{y&#95;i}}{\partial \theta})}$일때,  
> > $\hat{y}$을 Logistic function으로 가정 후  식정리 시 $\frac{\partial \hat{y&#95;i}}{\partial \theta}=\hat{y&#95;i}(1-\hat{y&#95;i})$를 만족.
> >
> > $\frac{d}{d\theta}J(\theta)=\displaystyle -\frac{1}{n}\sum^n&#95;{i=1}{(y&#95;i&#42;\frac{\hat{y&#95;i}(1-\hat{y&#95;i})}{\hat{y&#95;i}}+(1-y&#95;i)&#42;(-\frac{\hat{y&#95;i}(1-\hat{y&#95;i})}{1-\hat{y&#95;i}}))}=-\frac{1}{n}\sum^n&#95;{i=1}(\hat{y&#95;i}-y&#95;i)=0$
> >
> > $\rightarrow \hat{y}^{(i)}=y^{(i)}$일때 손실함수가 가장 최소.
>
> > .
> >
> > ![](/assets/images/velog/4e9920a465d8f1f626da2a7286756250bbe0d463d41ef87b534bd0c7cd9aa1aa.png)
> >
> > $\displaystyle \hat{y}=\frac{1}{1+e^{-X\theta}}$이면
> >
> > $\displaystyle \hat{y}=\frac{1}{1+e^{-z}}$ , $z=X\theta$일때, $\displaystyle \frac{\partial \hat{y&#95;i}}{\partial \theta}=\frac{\partial \hat{y&#95;i}}{\partial z}\frac{\partial z}{\partial \theta}=\hat{y&#95;i}(1-\hat{y&#95;i})X&#95;i$

그러므로

$\frac{d}{d\theta}J(\theta)=\displaystyle -\frac{1}{n}\sum^n&#95;{i=1}{(y&#95;i\frac{1}{\hat{y&#95;i}}\frac{\partial \hat{y&#95;i}}{\partial \theta}+(1-y&#95;i)(-\frac{1}{1-\hat{y&#95;i}})\frac{\partial \hat{y&#95;i}}{\partial \theta})}$

 $=\displaystyle -\frac{1}{n}\sum^n&#95;{i=1}(y&#95;i\frac{\hat{y&#95;i}(1-\hat{y&#95;i})X&#95;i}{\hat{y&#95;i}}+(1-y&#95;i)(-\frac{\hat{y&#95;i}(1-\hat{y&#95;i})X&#95;i}{1-\hat{y&#95;i}}))$

$=\displaystyle \frac{1}{n}\sum^n&#95;{i=1}X&#95;i(\hat{y&#95;i}-y&#95;i)$

 이를 벡터형태로 바꾸면 다음 식이 도출된다.

   $\frac{d}{d\theta}J(\theta)=\displaystyle \frac{1}{n}\sum^n&#95;{i=1}X&#95;i(\hat{y&#95;i}-y&#95;i)=\frac{1}{n}X^T(\hat{y}-y)$

> > **Prove that the gradient descent algorithm for minimizing the error function is the equivalent to the gradient ascent algorithm for maximizing the likelihood.**
> >
> > Logistic Regression으로 예측 시  
> > 。손실함수를 최소화하는 경사하강법 식
> >
> > $\theta&#95;i=\theta&#95;{i-1}-\eta&#42;\sum^n&#95;{i=1}X&#95;i(\hat{y&#95;i}-y&#95;i)$
> >
> > 。`MCLE`를 통해 Likelihood( $P(D&#124;\theta)$ )를 최대화하는 경사상승법
> >
> > $\theta&#95;i=\theta&#95;{i-1}+\eta&#42;\sum^n&#95;{i=1}X&#95;{i,j}(y&#95;i-\hat{y&#95;i})$
> >
> > ▶ 위에 경사하강법 식에 부호를 적용하면 아래 경사상승법 식이 도출.