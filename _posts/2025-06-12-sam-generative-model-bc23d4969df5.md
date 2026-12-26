---
title: 딥러닝 - Sharpness , SAM , Generative Model
date: 2025-06-12 12:52:16 +0900
categories:
- 시립대-딥러닝
tags: []
permalink: /posts/sam-generative-model-bc23d4969df5/
math: true
render_with_liquid: false
velog_id: a6d4ccc7-f265-46ed-a97e-7e285a57db6b
last_modified_at: 2026-06-27 20:27:52 +0900
image:
  path: /assets/images/velog/61448fed4ac24d974799b28b928952d33ee5a2902ba3ce13e4fa41955ce8b6d4.png
---

> **Sharpness**  
> 。`On Large-Batch Training for Deep Learning`( ICLR 2017 Conference Paper ) 논문에서 정의된 개념  
> `"Flat minima lead to better generalization."`
>
> 。모형을 학습하면서 `Optimizer`를 통해 손실함수의 $Loss$값을 `minimize`를 수행하여 도달한 **`Optical Minimal Loss Point`의 주변 지형이 비교적 평평한 지형( = `flat minima` )일 경우 `sharp minima`에 비해 Model의 `Generalization` 능력이 우수**  
> ▶ `Generalization` : 훈련데이터로 학습된 `Neural Network` 모형이 처음 접하는 데이터에 대해서 좋은 성능을 보이도록 하는 능력
>
> 。`sharpness`는 `Loss Landscape`를 기준으로( `w.r.t` : with respect to ) 정의된다.
>
> > **DL `Loss Landscape` 상 최소점( `minima` )**
> >
> > ![](/assets/images/velog/083f7bc9fe6c82c35e6445b6d2053aae65f7c6de99302c7e755278d02f3d264f.png)
> >
> > 검정 실선 : 훈련데이터 학습 시 $Loss$  
> > 빨간 점선 : 검정데이터 학습 시 $Loss$
> >
> > **`Sharp Minimum`**  
> > 。주변지형이 좁고 깊은 골짜기의 형태의 $Loss$의 최소점  
> > 。`Model Parameter`가 조금만 변화해도 민감하게 반응하여 $Loss$가 급격하게 변화  
> > ▶ `Generalization` 관점으로 **학습으로 도출된 훈련데이터 기준 `Sharp Minima`의 `Model Parameter`은 검정데이터 기준으로 $Loss$가 매우 큰 `Model Parameter`**
> >
> > **`Flat Minimum`**  
> > 。주변지형이 넓고 평평한 형태의 $Loss$의 최소점  
> > 。`Model Parameter`가 조금만 변화해도 안정적으로 반응하여 $Loss$가 적게 변화  
> > ▶ `Generalization` 관점으로 **학습으로 도출된 훈련데이터 기준 `Flat Minima`의 `Model Parameter`은 검정데이터 기준으로도 평탄한 특징으로 $Loss$가 동일하게 작은 `Model Parameter`**
>
> > **Loss Landscape**  
> > 。`Deep Learning Model`의 `Weight Parameter`와 손실함수( `Loss Function` ) 간 관계를 시각적으로 표현한 개념  
> > ▶ 가중치 변화에 따른 $Loss$의 변화를 그래프로 표현
> >
> > 。x축 : `Model Params` / y축 : `Model Loss`  
> > ▶ y축이 높을수록 Model의 $Loss$가 커서 성능이 나쁘다.
> >
> > 。실제 `DL`은 수백만개의 `Weight Parameter`를 가지므로 실제 지형을 모두 표현할 수 없고, 일부 방향만 투영해서 시각화를 수행
> >
> > `global minimum` : 이론적으로 가장 이상적인 최적화 Model  
> > `local minima` : 최선은 아닌 최적화된 Model

   * `minima` : `minimum`의 복수형

> > **Shapness of Minima 개념**  
> > `Sharpness` 개념을 수식으로 표현하는 경우
> >
> > $C&#95;{\epsilon}=&#92;{z\in \R^p:-\epsilon(&#124;(A^+x)&#95;i&#124;+1)\le z&#95;i \le \epsilon (&#124;(A^+ x)&#95;i&#124;+1)&#92;}$  
> > $\forall\ \ i\in&#92;{1,...,p&#92;}$ 일때
> >
> > $x\in\R^n$ , $\epsilon&#62;0$ , $A\in\R^{n&#42;p}$를 만족 시
> >
> > $\displaystyle \Phi&#95;{x ,f} (\epsilon,A)=\frac{[max&#95;{y\in C&#95;{\epsilon}}f(x+Ay)]-f(x)}{1+f(x)}&#42;100$
> >
> > $x,y$ : `Model Parameter`
> >
> > **`Sharpness`**( $\Phi$ ) : `Model Parameter`( $x$ )의 $Loss$와 $(x+Ay)$만큼 `Perturbation`을 부여 시 발생 가능한 가장 큰 $Loss$간 차이를 통해 도출한 변화량
> >
> > > **용어 설명**  
> > > 。$A\in\R^{n&#42;p}$ :  고차원공간 ( $\R^n$ )에 속한 임의의 $p$개의 Vector를 열벡터로서 구성한 **부분공간의 $n&#42;p$차원 행렬로서 `manifold`의 역할**을 수행  
> > > ▶ 고차원 ( $\R^n$ )에서 저차원( $A$ )를 정의하여 `Sharpness`를 계산.
> > >
> > > 。 $p$ : `manifold`의 차원
> > >
> > > 。$f$ : `Loss function`
> > >
> > > 。$max&#95;{y\in C&#95;{\epsilon}}f(x+Ay)$ : `maximally pertubed Loss`  
> > > ▶ `Model Parameter`에 작은양의 변화를 부여 시 발생할 수 있는 가장 큰 $Loss$
> > >
> > > 。 $C&#95;{\epsilon}=&#92;{z\in \R^p:-\epsilon(&#124;(A^+x)&#95;i&#124;+1)\le z&#95;i \le \epsilon (&#124;(A^+ x)&#95;i&#124;+1)&#92;}$
> > >
> > > $C&#95;{\epsilon}$ : 제약조건을 통한 허용범위를 설정하여 탐색범위를 제한하는 용도의 `box`  
> > > $A^+$ : 의사역행렬  
> > > $x\in \R^n$ : 현재 `weight parameter` 위치
> >
> > > **Manifold** :  
> > > 。전체적으로는 곡률을 가진 복잡한 구조를 가진 공간을 부분공간으로서 국소적으로 저차원의 단순한 유클리드공간으로 표현
> > >
> > > ex) 고차원 공간 $\R^n$을 임의의 $p$차원 `Manifold`로 표현.  
> > > ▶ 전체 공간이 너무 크므로, 계산효율성을 위해 저차원 영역에서 탐색하고자 임의로 정의

> > **`Sharpness`가 `Model Generalization`에 어느정도 영향이 있는가?**  
> > `Fantastic Generalization Measures and Where to Find Them` ( ICLR 2020 )  
> > 。 기존 `Generalization Measuring`에 활용되는 `metric`들을 비교분석하면서 실제로 `Model`의 `Generalization` 성능을 잘 지시하는지 평가한 논문  
> > ▶ 모델의 `Generalization ability`와 `Metric` 간 `Correlation`를 도출
> >
> > 。`Generalization metric` 종류 : `Norm/margin-based` , **`sharpness`** , ... etc
>
> > **모델의 `Generalization ability`와 `Metric` 간 `Correlation` 산출하기**
> >
> > > **Option을 부여하면서 `DL Model`을 학습을 반복하여 각 모델의 `Weight Parameter`($\theta$) 도출**  
> > > 。7개의 `Weight Parameter` 중 3개의 parameter를 임의로 선택 후 Option을 부여하여 학습을 반복하여 총 $3^7=2187$개의 모형을 생성
> > >
> > > 학습할 `Weight Parameter` : `weight decay` / `Width of the layer` / `Mini-batch size` / `Learning rate` / `Dropout probabilty` / `Depth of the architecture` / `Optimizer`
> >
> > > **각 Model의 `Generalization Gap`( $g(\theta)$ ) 산출**  
> > > `Generalization Gap`  : 모델이 훈련 데이터에 비해 테스트 데이터에서 얼마나 성능이 떨어지는지를 나타내는 지표
> > >
> > > `Generalization Gap` = `Train Accuracy` - `Test Accuracy`  
> > > ▶ `Gap`이 작을수록 좋은 `Generalization ability`를 가짐.
> >
> > > **각각 Model의 `Generalization Metric`( $\mu(\theta)$ )들을 측정**
> >
> > > **$g(\theta)$, $\mu(\theta)$  간 Correlation( $\tau(T)$ )을 분석**
> > >
> > > ![](/assets/images/velog/65c5bf21cef9988a586e6063aed9f4e60c5ab188a7717f0883e362bc07ce1029.png)
> > >
> > > ▶ 해당 과정을 총 2187개의 모형에 대해 반복하여 상관성을 도출.
> >
> > > **$\mu(\theta)$ , $g(\theta)$ 간 Correlation 도출 결과**  
> > > 。`Baseline / Oracle Measure` / `Norm & Margin-based Measures` / `Sharpness-based Measures` / `Optimization-based Measures` 로 분류
> > >
> > > ![](/assets/images/velog/a0b9337ac5eabf20ce96aab7b5779b199f5a00c8821aef04b1abe6bc070d79aa.png)
> > >
> > > 。 `sharpness` 계열 `metric`의 `Correlation`이 가장 높게 도출됨.  
> > > ▶ `sharpness`가 `Model`의 `Generalization` 성능과 밀접한 것을 확인 가능.
> >
> > > **기대효과**  
> > > 。모델 학습 후 검증단계에서 `Generalization ability`를 확인 시 `Sharpness`를 측정하는게 유효함.
> > >
> > > 。**`Sharpness`를 고려하여 학습을 수행**함으로써 모형 학습을 통한 `Optimal Loss Minimal Point`를 찾을때 되도록 `flat minimum`으로 갈 수 있도록 설정하여 `Generalization ability`를 증대.  
> > > ▶ `SAM Optimizer`

> **`SAM`( Sharpness-Aware Minimization ) Optimizer**  
> 。Model 학습 시 $Loss$를 최소로하면서 동시에 `Generalization ability`를 증대하는 Optimizer  
> ▶ $Loss$를 최소화하면서 `Flat Minimum`을 만족하는 `Model Parameter`를 식별
>
> 。`Sharpness`를 추가로 고려하면서 `robust`한 Model을 구축할 수 있다.
>
> > 원리  
> > 。`Population Loss`( $L&#95;D(w)$ )의 `Upperbound`를 `minimize`할 경우 $Loss$와 함께 `sharpness`를 감소.  
> > ▶ $Loss$를 최소화하는 `flat minimum`을 찾는것과 동일.
> >
> > 。일반적으로 `SAM Optimizer`가 `Generalization`을 고려하면서 기존 Optimizer ($SGD$ 등) 에 비해 성능이 좋지만, **$max&#95;{&#124;&#124;\epsilon&#124;&#124;\le \rho}L&#95;S(w+\epsilon)$를 도출 후 해당 `Maximally Pertubed Loss`를 최소화하는 2번의 Optimize를 거치기 때문에 기존 $SGD$에 비해 2배 가량의 시간이 더 소요됨**
> >
> > > **부등식 증명**  
> > > 。Sample의 `Maximally Perbuted Loss`는 모집단의 `Population Loss`보다 항상 크다는 수식을 만족  
> > > ▶ **Sample의 `Maximally Perbuted Loss`를 통해 `Population Loss`의 `Upperbound`를 규정할 수 있음**
> > >
> > > $\displaystyle L&#95;D(w)\le max&#95;{&#124;&#124;\epsilon&#124;&#124;\le\rho}L&#95;S(w+\epsilon)+h(\frac{&#124;&#124;w&#124;&#124;^2&#95;2}{\rho^2})$
> > >
> > > 。$D$ : population dataset : 실세계로부터 획득한 모든 Dataset  
> > > 。$S$ : training dataset : 실제로 가질 수 있는 $D$의 부분 DataSet ( $S\in D$ )
> > >
> > > 。$L&#95;D(w)$ **: `Population Loss`** : 모집단의 전체 DataSet에서 `Model`의 `Expected Loss`  
> > > ▶ 현실세계의 데이터에 대해 얼마나 잘 작동하는지를 의미
> > >
> > > 。$max&#95;{&#124;&#124;\epsilon&#124;&#124;\le\rho}L&#95;S(w+\epsilon)$ : **`Maximally Perbuted Loss`** : `Model Parameter`에 작은양의 변화를 부여 시 발생할 수 있는 가장 큰 Loss  
> > > ▶ $\epsilon$은 사용자가 정의
> >
> > > **모집단 `Population Loss`의 `Upperbound`를 `Minimize`할 경우 `Sharpness`도 동일하게 `Minimize`됨**
> > >
> > > 。위 부등식을 다음처럼 refomulate
> > >
> > > $\displaystyle L&#95;D(w)\le [max&#95;{&#124;&#124;\epsilon&#124;&#124;\le\rho}L&#95;S(w+\epsilon)-L&#95;S(w)]+L&#95;S(w)+h(\frac{&#124;&#124;w&#124;&#124;^2&#95;2}{\rho^2})$
> > >
> > > 。해당 부등식에서,  
> > > $max&#95;{&#124;&#124;\epsilon&#124;&#124;\le\rho}L&#95;S(w+\epsilon)-L&#95;S(w)$ 의 경우
> > >
> > > `sharpness` 공식에서의 $max&#95;{y\in C&#95;{\epsilon}}f(x+Ay)-f(x)$와 똑같은 개념.
> > >
> > > ▶ $\displaystyle L&#95;D(w)\le Sharpness+Loss+h(\frac{&#124;&#124;w&#124;&#124;^2&#95;2}{\rho^2})$ 로 해석할 수 있다.
> > >
> > > 。 **`Population Loss`( $L&#95;D(w)$ )의 `Upperbound`를 `minimize`할 경우,  $Loss$( $L&#95;S(w)$ )를 감소시키면서 동시에  
> > > `sharpness`( $max&#95;{&#124;&#124;\epsilon&#124;&#124;\le\rho}L&#95;S(w+\epsilon)-L&#95;S(w)$  )도 함께 감소하는 의미로 해석**  
> > > ▶ $Loss$를 최소화하는 `flat minimum`을 찾는것과 동일.
> >
> > > **`SAM` 식 정의**
> > >
> > > $min&#95;w(L&#95;S^{SAM}(w))+\lambda&#124;&#124;w&#124;&#124;^2&#95;2$
> > >
> > > where $L_S^{SAM}=max_{&#124;&#124;\epsilon&#124;&#124;\le \rho}L_S(w+\epsilon)$
> > >
> > > 。 $\epsilon$을 조정하면서 `Maximally Pertubed Loss`( $max&#95;{&#124;&#124;\epsilon&#124;&#124;\le \rho}L&#95;S(w+\epsilon)$ )를 도출 후 `Optimizer`을 통해 해당 Loss를 최소화하도록 역전파를 수행.  
> > > ▶ `Maximally Pertubed Loss`를 최소화 시 `Sharpness`와 `Loss`를 최소화.
> > >
> > > $L&#95;S^{SAM}=max&#95;{&#124;&#124;\epsilon&#124;&#124;\le \rho}L&#95;S(w+\epsilon)=[max&#95;{&#124;&#124;\epsilon&#124;&#124;\le \rho}L&#95;S(w+\epsilon)-L&#95;S(w)]+L&#95;S(w)=sharpness+Loss$  
> > > ![](/assets/images/velog/25b08ddcf6afcda939cdc1a7ee7ac4aa55542f8218394e1f000093ddea229d41.png)  
> > > 이후 수식 전개 시 다음처럼 도출  
> > > ▶ `Inner maximization`에서 $L&#95;S^{SAM}=\epsilon^&#42;$를 도출하여 가상으로 이동 후 해당지점에서 Gradient $\Delta&#95;wL^{SAM}&#95;S(w)$ 도출하고 실제 `Model Parameter`를 해당 Gradinet만큼 Update  
> > > ![](/assets/images/velog/925ce557d6a417b605d44feacc81ed01249df96394044e3f69ea1270952cda6c.png)  
> > > 。`SAM Optimizer`로 Update 시 기존 `SGD Optimizer`과 다른 방향으로 Update.  
> > > ▶ **`Flat Optima`로 이동**

> > **`SAM`과 기존 Optimizer와 성능비교**
> >
> > 。일반적으로 `SAM Optimizer`가 `Generalization`을 고려하면서 기존 Optimizer ($SGD$ 등) 에 비해 성능이 좋지만, **$max&#95;{&#124;&#124;\epsilon&#124;&#124;\le \rho}L&#95;S(w+\epsilon)$를 도출 후 해당 `Maximally Pertubed Loss`를 최소화하는 2번의 Optimize를 거치기 때문에 기존 $SGD$에 비해 2배 가량의 시간이 더 소요됨**
> >
> > 。따라서 각각 **`SGD Optimizer`를 `SAM Optimizer` 대비 2배의 `Epoch`**로 설정하여 다양한 `DL Model`과 `Data Augmentation`를 사용하여 학습 후 성능비교 시 다음처럼 도출.
> >
> > ![](/assets/images/velog/2097666f3a13e474fa6ed97cf13589876363c52c208314abe0ff6517d02841f5.png)
> >
> > ▶ `SAM Optimizer`는 `SGD`에 비해 2배가량 `Epoch`가 적음에도 불구
> >
> > 하고 대부분 성능이 좋음을 관측가능.
