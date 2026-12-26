---
title: '공간빅데이터마이닝 : 비지도학습 : 차원축소 (  PCA / t-SNE )'
date: 2026-12-16 16:38:19 +0900
categories:
- 시립대-공간빅데이터마이닝
tags: []
permalink: /posts/pca-t-sne-bfa4cba4dfcf/
math: true
render_with_liquid: false
velog_id: 7895e0e8-eb0f-4e9f-893d-122ce64a0a98
last_modified_at: 2026-12-17 14:10:06 +0900
image:
  path: /assets/images/velog/da9bac65a8e0a671f8d464790ecb715a49856363c288e340a6c52d0955dfccd2.png
---

> **`차원축소` ( Dimensionality Reduction )**
>
> ![](/assets/images/velog/6d1ed7d6920f98cc85d6f8e8f573927aaa3353453c625e990484f05d3f5ceae9.png)
>
> 。`데이터`의 중요한 `특성`은 남기고, 불필요한 `특성`의 `갯수`를 제거하는 과정  
> ▶ **`다차원 속성공간`의 `차원`을 축소**하여 `저차원 공간`으로 변환
>
> 。`주성분분석` ( PCA ), `t-SNE`가 존재.
>
> 。`정보손실`이 발생할 수 있으므로, `원본 데이터`의 `정보손실`을 최소화하며 `원본데이터`를 `저차원`으로 `표현`하는 것이 중요.

> **`차원 축소` 특징**
>
> ![](/assets/images/velog/0805c570edd78afe41c380064ccbc38acb6f94f015bf5f71a43cf45518f930bf.png)
>
> > **`특성 선택` ( Feature Selection )**  
> > 。`모델 정확도 확보`를 위해 `훈련`에 가장 `유용한 특성`을 선택하는 것
>
> > **`특성 추출` ( Feature Extraction )**  
> > 。`데이터 표현`을 위해 `기존 특성`을 반영하여 `저차원 중요 특성`으로 압축하는 것

> **`주성분분석` (PCA : Principal Component Analysis)**  
> 。`데이터 분산`을 최대한 유지하면서 특성이 많은 `데이터셋 차원`을 `열 방향`으로 줄이는 `차원축소 방법`
>
> 。많은 수($p$)의 `변수`의 `패턴`을 쉽고 효율적으로 설명할 수 있는 더 `적은 수`($r$)개의 차원으로 요약.  
> ▶ **기존 `변수`들을 요약하는 $r$개의 새로운 변수를 생성**.
>
> 。다변량 분석 기법 중 하나로서 일반통계기법에 속한다.
>
> > **`PCA 알고리즘`**
> >
> > ![](/assets/images/velog/a21c6a196346415d78d54c5625300adaeb1b2217196c40edc125c66e3437adb1.png)

1. `원본 데이터 분산`을 최대한 보존하는 `축`을 찾는다.
  2. 해당 `축`에 `데이터`를 `투영`해서 `차원 축소`를 수행

ex ) `원본 데이터 차원 : 20차원`인 경우, 기존 `특성`들을 조합하여 `주성분`들을 생성
▶ 생성된 `주성분` : `PC1`, `PC2`, `PC3`가 `원본 데이터 정보`의 `90%`를 보존한다면, 해당 `PCA 변수`들을 선택하여 `3차원 데이터`로 `차원 축소`

> > **`PCA 장점`** :  
> > 。`변수`들을 `요약`하면서 `변수 간 관계`를 쉽게 설명이 가능.  
> > ▶ 변수가 $p$개 존재 시, 변수간 관계 표현 시 $p(p-1)/2$만큼의 2차원 산점도가 필요하지만  
> > $p$개의 변수를 2개의 변수로 요약하면 1개의 2차원 산점도로 설명이 가능!
> >
> > 。`시각화 용이` / 쓸모 없는 `변수`를 제거하여 `노이즈 제거` / `복잡성 감소`

> **`PCA 활용법`**  
> 。`변수의 관계`로 인한 `핵심 패턴`을 확인하는데 활용.
>
> 。다른 분석기법(`지도학습`, `군집분석` 등)의 입력자료로 활용할 **새로운 변수를 생성하여 data를 요약하여 적절한 변수를 설정**하기 위한 전처리방법으로 활용하며 **중복된 정보를 줄여서 분석의 정확도 향상**에 기여.  
> ▶ 새로운 변수를 생성하는 특성으로 일종의 **변수변환방법으로도 활용**;.
>
> > **변수차원축소 특징**
> >
> > 주성분분석을 통해 **기존 $p$개의 변수들을 요약하는 $r$개의 새로운 변수를 생성**할 경우  
> > 。변수 간 관계를 쉽게 설명 가능.  
> > 。**변수의 독립성** : 새로운 변수가 생성되면서 변수 간 상관관계가 사라지고 독립적으로 구축됨.  
> > ▶ 중복된 자료가 사라지는 특성이 생김!  
> > ▶ 선형회귀분석에서 매우 좋은 특징.

> > ![](/assets/images/velog/8683e0975279322c39423c7403b6045dbe2e8e4c3d0a0adb2a8a42d344c401fd.png)
> >
> > 。회귀모형에서 입력변수간 상관성 증가 시 반응변수에 대한 입력변수의 독립적인 영향에 대한 추론이 어렵다.  
> > 。bagging모형에서 입력변수간 상관성이 증가 시 결합할 경우 편향이 감소하고 분산이 증가하게되면서 과대적합!  
> > ▶ 입력변수의 독립성을 보장 시 이러한 문제가 해결.
>
> > **PCA 전제조건**
> >
> > ![](/assets/images/velog/d48661eed4eee46f0a1ab5f7c0542b22941df30ad8aa0dbb80dbba3fdf446709.png)
> >
> > 。PCA분석은 상관계수를 바탕으로 하므로, **등간&비율척도의 데이터만** 적용 가능!
> >
> > 。 PCA분석 시 반드시 표준점수등을 이용한** 변수간의 표준화가 수행**되어야한다.  
> > ▶ Z-score는 상관계수와 관계가 존재하므로.
> >
> > > **표준화**
> > >
> > > > **Z-변환**
> > > >
> > > > ![](/assets/images/velog/7c06978ba724e1008d030850b1b682cce522fdb612e6a145d75dae68876f745b.png)
> > > >
> > > > ![](/assets/images/velog/f4ba0316328beb741b97c6a1a8fdcee117e7df9060fd5707b9b49cd3562f6da5.png)
> > > >
> > > > 。$\displaystyle Z=\frac{x_i-\bar{x}}{s_x}$를 통해 $Z$~$N(0,1)$인 표준정규분포로 **표준화를 수행하여 변수간 상대적인 값을 비교**할 수 있게 한다.
> > > >
> > > > ![](/assets/images/velog/214443e2cfb16b02d9dff61c9ffd1f3938b04b6fa7c760d186df98980ab03629.png)
> > >
> > > > **피어슨 상관계수($r$)** [통계학](/posts/ch-2-1-0efdd63b0567/)
> > > >
> > > > ![](/assets/images/velog/53f55760042086fe1a3285c26b2a70200d3e803ce6833aabd5d534ee981a2909.png)
> > > >
> > > > ![](/assets/images/velog/f8a847ad9f54e9957c84f20d770ae3d2e0ab1b0676bcfa0ca377c474df2f888b.png)
> > > >
> > > > > **상관관계행렬**  
> > > > > 。속성공간(data space)에 n*p의 행렬이 존재 시 표준화할 경우  
> > > > > 각 i열별($i=[1,p]$)로 평균($\bar{x_i}$), 표준편차($s_{x_i}$)를 도출하여 열별로 데이터의 표준화를 수행한 행렬을 생성.

  $\displaystyle z_{i,j}=\frac{x_{i,j}-\bar{x_i}}{s_{x_i}}$ , $i=[1,p]$ , $j=[1,n]$ , $\displaystyle Z=\begin{bmatrix}z_{1,0} & z_{1,1} & ... & z_{1,p} \\
            z_{2,0} & z_{2,1} & ... & z_{2,p} \\
            ... & ... & ... & ... \\
            z_{n,0} & z_{n,1} & ... & z_{n,p} \end{bmatrix}$  , ($n$x$p$)

> > > > > 。이후 해당 열별 표준화 행렬 $Z$의 행렬간 곱을 통해 표준화를 수행.
> > > > >
> > > > > **상관관계 행렬** : $\displaystyle R=\frac{Z^T Z}{n}$ ($p$x$p$) ▶ 이는 z-score과 상관계수의 관계를 이용.
> > > >
> > > > > **두 표준화된 변수 간 분포**
> > > > >
> > > > > ![](/assets/images/velog/619263b7d6c023f49cdff8c859e4a0e8e2b9babff62dc3aab7c853f4bcab2bce.png)
> > > > >
> > > > > ![](/assets/images/velog/b94ea96bd30b0e57a6d90cfe836de36f0b1a13aa00348fc78cd16a864345c2e2.png)
>
> > **PCA의 개념**  
> > 。**관측지(포인트)가 가장 멀리 퍼진 방향(분산이 가장 큰)**을 찾아 가장 명확하게 설명이 가능한 축을 생성.  
> > ▶ **관측지와의 거리의 합계가 가장 작은 직선을 찾는것과 동치.**  
> > ▶ 기하학적으로는 **변수의 축을 회전변환시키는것을 의미**.($Z_1 \rightarrow F_1$)
> >
> > ![](/assets/images/velog/c5ffb8f810db6adbfd03874ba457fd6c1b9a68be29b2f2ea8ecaddbc9b9a3951.png)
> >
> > 。$F_1$ : 포인트가 가장 멀리 퍼진 축, $F_2$ : 그 다음으로 멀리 퍼져있는 축이며 $F_1$과 직교
> >
> > ▶ PCA는 축회전변환을 하기 위한 계수를 추정하는것이라고 할 수 있다
>
> > **PCA 수학적 계산**
>
> > **계산과정**
> >
> > ![](/assets/images/velog/f45b2351f4850e1be4c46567b0a66358f15a91126df7c7bbcb789ebb4f27a022.png)
> >
> > ▶ **상관관계행렬** 도출 후 고유벡터와 고유치로 분할 시 **고유벡터는 해당 축회전변환 계수벡터 $a_j$**가 된다.
> >
> > ![](/assets/images/velog/4126d49ed9f6d41dd541d798f00dd280afed539c26bc325afc7227822cf4c651.png)
> >
> > 검정축 -> 빨간축(PCA)으로 회전변환 할 경우   
> > 특정 포인트의 원래 좌표 $p&#95;i=(z&#95;{i,1},z&#95;{i,2})^T$ 에서 PCA 변환좌표 $p&#95;i=(f&#95;{i,1},f&#95;{i,2})^T$로 변환한다고 가정 시   
> > ![](/assets/images/velog/42bbd34d498708709c31e940a6e3b99d2a1add3cf278b1a1b82b4473502f0e18.png)  
> > 해당 주성분 축 $f$식 처럼 PCA축에 대하여 좌표에대한 회전변환식이 도출.  
> > ▶ 해당 주성분 축 식을 n개를 통해 행렬로 표현할 경우  
> > ![](/assets/images/velog/2aca9edebc32838ad514f28647d32cfe4705ac038643921b677abfb66f5be709.png)  
> > 다음 처럼 도출이 가능하며 표준점수행렬과 계수행렬로 분리 할 경우  
> > ![](/assets/images/velog/a5e8b72ec71029d7719602ac6783973e0ec8eeb4b46be74b7ea063a1a053e5c8.png)  
> > 다음처럼 도출되며 이때 **계수행렬은 고유벡터**라고 할 수 있음.  
> > ![](/assets/images/velog/61aa331a886d6e2793bf2f92a4c16021813fc763aed5ff90dff2821de4b022a0.png)  
> > 。**상관관계행렬은 고유벡터와 고유치**  
> > 。**고유벡터는 축회전변환을 위한 계수.**  
> > 。**고유치는 변환된 축 방향에서의 분산.**  
> > ▶ 고유치의 경우 분산을 최대에서 감소하는 축(i)이 새로 생길때마다 해당 축의 고유치($\lambda_i$)는 감소.

> **PCA 결과 해석**
>
> ![](/assets/images/velog/961f25bbf0e642308abd17b4aff47f27ba6e9158d22308bd9395070b68b732a0.png)
>
> 。PCA 분석을 통해 산점도에서 분산이 가장 큰 새로운 축방향을 생성하고 해당 축방향의 변수(주성분)를 생성.  
> ▶ 해당 변수를 해석하는 방법? **성분부하량, 성분점수**
>
> > **변수(주성분) 해석방법**
> >
> > > **성분부하량(적재량 : Component loadings)**  
> > > 。PCA분석을 통해 새롭게 생성된 $r$개의 변수(주성분)과 $p$개의 기존 변수간의 상관관계를 설명.  
> > > $a_{l,k}=corr(z_l,f_k)$ , $z_l :$ 기존변수, $f_k$ : 주성분변수
> > >
> > > ![](/assets/images/velog/8f3f2be4e6c27e7318e2962f22682c0fa32065e20ff4ff029b43b648c1e35a2b.png)
> > >
> > > x축 : 성분부하량  
> > > 。우측상단의 경우 양의상관성 , 좌측하단의 경우 음의상관성을 보인다.  
> > > ▶ 새로 발생한 주성분변수의 상관성이 0.3인 경우 , 기존변수 bulmers와는 상관성이 클 가능성이 높고, carrots와는 상관성이 작을 가능성이 높다.
> >
> > > **성분점수(Components scores : f_k)**
> > >
> > > ![](/assets/images/velog/dd45e632a5049828a0460db2d5334f2c8b7ac30e7f6ea7c64b5e53ca22fa4ab9.png)
> > >
> > > 。각 새롭게 생긴 변수(주성분)의 값을 의미. (ex: $p&#95;h(f&#95;{h1},f&#95;{h2})$)  
> > > 。주성분의 성분점수는 서로 상관성없이 직교하므로, 다른 분석의 입력자료로 활용되는 초석이 된다.  
> > > ▶ 회귀분석, 군집분석 등
>
> > **주성분 수의 선택**  
> > 。**PCA는 전체변수($p$)개를 몇개의 주성분($r$)개로 요약할 지 결정하는게 중요.**
> >
> > > 주성분 수가 중요한 이유?
>
> > **첫번째 $r$개의 주성분은 분산의 대부분을 설명하므로.**  
> > 。첫번째 축방향 결정 시 해당 축이 분산의 대부분을 설명하며 이후 새로이 추가되는 축방향은 남은 속성의 분산의 최대를 설명하는 방향으로 설정.
> >
> > > **주성분 수 도출하기**  
> > > **주성분의 설명량은 고유치($\lambda$)와의 상대적 비교로 추정이 가능하므로.**  
> > > 。PCA는 데이터가 아닌, 축만 변환하는 방식이므로 **데이터 전체 분산에는 영향이 없으며**, **고유치는 주성분의 분산**을 의미하고, 각 **주성분들은 서로 직교**하는 특성이 존재.  
> > > 。주성분들은 서로 직교(독립)이므로, 주성분 분산은 이산적으로 합산이 가능!
> > >
> > > 주성분의 분산 = $\displaystyle \sum^p_{j=1}{\lambda_j}$  
> > > ▶ 첫번째 **r개의 주성분의 분산의 합(설명량)** = $\displaystyle\frac{\sum^r&#95;{j=1}\lambda&#95;j}{\sum^p&#95;{j=1}\lambda&#95;j}$
> > >
> > > **선택가이드라인**  
> > > ![](/assets/images/velog/556dd7b797c06c486f23642b44310180f89a407e28b3de7daacc845cf83d2892.png)  
> > > 。PCA를 수행하기 전 각 기존 변수는 표준화를 수행하므로, 각 변수의 분산은 1이 되며, 원래 **기존 분산값보다 많아야 설명이 잘되기때문에** , **주성분 분산** $\lambda \ge 1$이 만족해야한다.

> > **PCA 정리**
> >
> > ![](/assets/images/velog/d88d2e30b4105048f272edb7b12f12b6d564726af8db2cc17bce51a2c2fd5381.png)
> >
> > 。PCA는 상관관계행렬을 기반으로 하기때문에 **변수간에 상관관계가 존재하지 않으면 PCA는 의미가 없다**.
> >
> > ![](/assets/images/velog/6f7f31ca3a8a7bee2b41339f480dc070e12d8f69476dbf7923e1f7c9e9eb427c.png)
> >
> > ![](/assets/images/velog/47011a037f513f0bd04bc4739587f65f89ecc1112d941d54eded31133cfc15c5.png)
> >
> > 。**PCA기반 결측치추정(MATRIX COMPLETION)** : 변수간의 상관성 이용하여 결측치를 추정한다.  
> > ▶ 내삽과 유사한 방식.

> **`PCA(n_components=추출할주성분컬럼수)`**  
> 。`sklearn.decomposition`에서 `PCA`를 `import` 후 활용
>
> `n_components` : `차원 축소` 이후 생성할 특성의 개수(일반적으로 2 또는 3)
>
> > **`PCA객체.fit_transform(데이터셋)`**  
> > 。설정된 `n_components` 만큼의 `2차원 주성분 데이터`들을 추출
>
> > **`PCA객체.explained_variance_` / `PCA객체.explained_variance_ratio_`**  
> > 。`PCA 벡터` 추출 이후 `원본데이터`를 `설명`할 수 있는 `분산값 / 분산비율`을 확인하는 `메서드`  
> > ▶ `비율 합산` 시 `1.0`이 되므로, 각 `PCA 벡터`의 `기여율 계산`이 가능
> >
> > ``PCA객체.explained_variance_ratio_.cumsum()` : `누적 기여율`

> **`PCA` 코드 구현**
>
> > **실습데이터 구축**
> >
> > ![](/assets/images/velog/da9bac65a8e0a671f8d464790ecb715a49856363c288e340a6c52d0955dfccd2.png)
> >
> > ```python
> > from sklearn.datasets import make_blobs
> > import matplotlib.pyplot as plt
> > # 실습용 데이터셋 생성하기
> > x, y = make_blobs(n_features=10,
> >                   n_samples=1000,
> >                   centers=5,
> >                   random_state=2023,
> >                   cluster_std=1)
> > plt.scatter(x[:, 0], x[:, 1], c=y)
> > plt.show()
> > ```

> > **`데이터 표준화`**
> >
> > ```python
> > from sklearn.preprocessing import StandardScaler
> > x = StandardScaler().fit_transform(x)
> > ```

> > **`PCA` 수행**  
> > 。`10 차원`의 `데이터`에서 `4차원`으로 압축된 `PCA 주성분` 도출
> >
> > ```python
> > import pandas as pd
> > from sklearn.decomposition import PCA
> > pca = PCA(n_components=4)
> > reduced_data = pca.fit_transform(x)
> > df = pd.DataFrame(reduced_data)
> > print(df.head())
> > ```

> > **각 `주성분벡터`의 `기여율` 확인**
> >
> > ```python
> > print(pca.explained_variance_ratio_)
> > print(pca.explained_variance_ratio_.cumsum())
> > ```
> >
> > ![](/assets/images/velog/858c075472116640fcee610c62add213d57698764cd6549a2ed3324b240ac5ec.png)
> >
> > ▶ 2개 `PCA 벡터`만으로 전체 `분산`의 약 `75%`를 설명 가능
>
> > **`차원축소` 결과 확인**  
> > 。`PCA`는 `설명분산`이 큰 순서대로 `주성분`을 생성하므로 보통 `PCA1`, `PCA2`의 `산점도`로 `시각화`
> >
> > ```python
> > import matplotlib.pyplot as plt
> > import seaborn as sns
> > sns.scatterplot(data=df, x=0, y=1, hue=y)
> > plt.show()
> > ```
> >
> > ![](/assets/images/velog/c4c2142f19e32ac541e2a55b56b6c8cde06651e55c585002c76ad67feb519766.png)

> **`t-분산 확률적 이웃 임베딩` ( `t-SNE` : t-Distributed Stochastic Neighbor Embedding )**
>
> ![](/assets/images/velog/49d568fc56567aa8afa44004162f6ad416130c532c20fa5b9ddf74f9c4d63433.png)
>
> 。`고차원`의 복잡한 `데이터`를 `2차원 / 3차원`으로 `축소`하는 방법  
> ▶ `PCA`는 `선형 변환`으로 `차원 축소` 시, `t-SNE`는 `비선형 변환`으로 `차원 축소`
>
> 。`복잡한 데이터`의 `시각화`를 수행하는 경우 사용
>
> > **`t-SNE 알고리즘`**  
> > 。`고차원 공간`에서 `데이터 유사성`과 그에 해당하는 `저차원 공간`에서의 `데이터 유사성`을 계산

> **`TSNE(n_components=축소할차원수, perplexity=30, random_state=42)`**  
> 。`sklearn.manifold`에서 `TSNE`를 `import` 후 활용
>
> `n_components` : 차원 축소 이후 생성할 특성의 개수(일반적으로 2 또는 3)  
> `perplexity` : 주변 데이터와의 관계를 고려하는 이웃 범위에 관련된 매개변수(일반적으로 5~50, 전체 데이터 개수 미만)
>
> > **`TSNE객체.fit_transform(데이터셋)`**  
> > 。설정된 `n_components`만큼 `차원 축소`된 데이터를 반환

> **`t-SNE` 코드구현**
>
> > **실습데이터 구축**
> >
> > ```python
> > import matplotlib.pyplot as plt
> > from sklearn.datasets import make_blobs
> > x, y = make_blobs(n_features=10,
> >                   n_samples=100,
> >                   centers=3,
> >                   random_state=42,
> >                   cluster_std=2)
> > plt.scatter(x[:, 0], x[:, 1], c=y)
> > plt.show()
> > ```
> >
> > ![](/assets/images/velog/9beafe2783ebdc69a064b6428d3725fbbb1117221b4d222a098d474874743ada.png)
>
> > **`2차원 t-SNE` 시각화**
> >
> > ```python
> > import pandas as pd
> > from sklearn.manifold import TSNE
> > tsne_np = TSNE(n_components=2, random_state=1).fit_transform(x)
> > tsne_df = pd.DataFrame(tsne_np, columns=['component 0', 'component 1'])
> >   # 시각화를 위한 클래스 배정
> > tsne_df['target'] = y
> > tsne_df_0 = tsne_df[tsne_df['target']==0]
> > tsne_df_1 = tsne_df[tsne_df['target']==1]
> > tsne_df_2 = tsne_df[tsne_df['target']==2]
> > ```
> >
> > ```python
> > plt.figure()
> > import seaborn as sns
> > sns.scatterplot(data=tsne_df_0, x='component 0', y='component 1', label=0)
> > sns.scatterplot(data=tsne_df_1, x='component 0', y='component 1', label=1)
> > sns.scatterplot(data=tsne_df_2, x='component 0', y='component 1', label=2)
> > plt.show()
> > ```
> >
> > ![](/assets/images/velog/d34173a47c7949b90ecd1b259d1b6a9bec567c310d258513b87ed8ae562aa016.png)
>
> > **`3차원 t-SNE` 시각화**
> >
> > ```python
> > import pandas as pd
> > from sklearn.manifold import TSNE
> > tsne_np = TSNE(n_components=3, random_state=15).fit_transform(x)
> > tsne_pd = pd.DataFrame(tsne_np, columns=['component 0', 'component 1', 'component 2'])
> > tsne_pd['target'] = y
> > tsne_df_0 = tsne_pd[tsne_pd['target']==0]
> > tsne_df_1 = tsne_pd[tsne_pd['target']==1]
> > tsne_df_2 = tsne_pd[tsne_pd['target']==2]
> > ```
> >
> > ```python
> > import matplotlib.pyplot as plt
> > fig = plt.figure(figsize=(9,6))
> > ax = fig.add_subplot(111, projection='3d')
> > ax.scatter(tsne_df_0['component 0'],tsne_df_0['component 1'],tsne_df_0['component 2'], label=0)
> > ax.scatter(tsne_df_1['component 0'],tsne_df_1['component 1'],tsne_df_1['component 2'], label=1)
> > ax.scatter(tsne_df_2['component 0'],tsne_df_2['component 1'],tsne_df_2['component 2'], label=2)
> > ax.set_xlabel('component 0')
> > ax.set_ylabel('component 1')
> > ax.set_zlabel('component 2')
> > plt.show()
> > ```
> >
> > ![](/assets/images/velog/fb95271d214523ebaac5e10a4eec6e6a6728b2e65739a14729e8f35b93ed8e43.png)
