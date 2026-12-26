---
title: Python - 데이터 시각화 (pyplot / seaborn)
date: 2026-11-26 16:14:12 +0900
categories:
- Pandas/Numpy
tags: []
permalink: /posts/python-----pyplot-seaborn-2e68619006d5/
math: true
render_with_liquid: false
velog_id: fa4b00dd-4697-4ce1-adac-08f4c7a5e868
last_modified_at: 2026-12-17 12:39:21 +0900
image:
  path: /assets/images/velog/1f0ad9b9a4bd290038069bc7da88a01b7845b47d5f690e1e2f472c35dffd5597.svg
---

> **`라이브러리`**  
> `python -m pip install --upgrade setuptools`
>
> ```python
> import pandas as pd
> import numpy as np
> import matplotlib.pyplot as plt # pip install matplotlib
> import koreanize_matplotlib # pip install koreanize-matplotlib
> import seaborn as sns # pip install seaborn
> ```
>
> > **`koreanize_matplotlib`**  
> > 。`그래프`에 한글 표현 시 사용하는 `라이브러리`
>
> > **`matplotlib`**  
> > 。`Python`에서 `데이터`를 `그래프`로 시각화하기 위한 `라이브러리`

> 。**`matplotlib.pyplot` : `plt`**  
> `그래프` `생성` 및 `출력`을 지원하는 `모듈`
>
> > **`seaborn` : `sns`**  
> > 。`matplotlib`을 기반으로 `통계 데이터 시각화`를 편리하게 수행하도록 지원하는 `라이브러리`

> **`figure` 생성 `메서드`**  
> 。`figure` : `그래프`의 `객체`를 시각화할 `영역`을 지정
>
> ![](/assets/images/velog/44be5b7bb01998028649e1afd9753cf9ac768abfa8fa0f96626110c103067b83.png)
>
> > **`plt.figure(figsize=(가로크기인치,세로크기인치))`**  
> > 。새로운 `figure`를 생성하는 `메서드`  
> > ▶ `그래프`를 그리기 위한 공간을 생성
>
> > **`plt.title('제목')`**  
> > 。`그래프`의 제목을 설정하는 `메서드`
>
> > **`plt.xlabel('X축이름')`**  
> > 。`그래프`의 `X축` 이름을 설정하는 `메서드`
>
> > **`plt.ylabel('Y축이름')`**  
> > 。`그래프`의 `Y축` 이름을 설정하는 `메서드`
>
> > **`plt.xlim([하한, 상한])` / `plt.ylim([하한, 상한])`**  
> > 。`x축 / y축` 범위를 지정
>
> > **`plt.grid(Boolean)`**  
> > 。`격자` 표시 여부 설정
>
> > **`plt.legend(['범례1', ...], loc='lower right')`**  
> > 。`범례`를 설정
>
> > **`plt.show()`**  
> > 。생성된 `그래프`를 화면에 출력하는 `메서드`
> >
> > ```python
> > plt.figure(figsize=(8, 4))
> > plt.plot([1, 2, 3], [10, 30, 20])
> > plt.show()
> > ```

> **`그래프` 종류**  
> 。`1차원데이터 : Series` / `2차원데이터 : Dataframe`
>
> 。선행적으로 `figure`를 생성 및 `그래프 메서드` 실행 후 `plt.show()`를 통해 시각화
>
> > **`일변량 시각화`** : `plt.bar()`, `plt.plot()`, `plt.hist()`, `plt.pie()`, `plt.boxplot()`
>
> > **`다변량 시각화`** :  
> > 。2개 이상의 `변수` 간 `관계`를 분석하는 `그래프`  
> > ▶ `sns.scatterplot()`, `sns.catplot()`, `sns.lmplot()`, `sns.heatmap()`, `sns.countplot(

> **`막대 그래프` : `plt.bar(라벨용1차원데이터, 1차원범주데이터)`**
>
> ![](/assets/images/velog/56a9692cc3c2cf23b74c87ce3e87f752cb0c98e76900a9781ee1763f8febdd34.png)
>
> 。`범주`에 대한 `빈도 수`를 `막대 모양`으로 나타내는 `그래프`  
> ▶ 각 `데이터`의 크기를 `막대 높이`로 표현
>
> ```python
> df = df.groupby('airline')[['duration', 'days_left', 'price']].mean()
> label = df.index # x축 데이터를 airline으로 활용
> plt.figure()
> plt.bar(label, df['price']) # 평균가격에 대한 막대그래프 도출
> plt.xlabel('Airline')
> plt.ylabel('Price')
> plt.show()
> ```

> **`히스토그램` : `plt.hist(수치형1차원데이터, bins=구간개수)`**
>
> ![](/assets/images/velog/c8aa3b30682b31e7b586b2c5b7eeb58ad4a653bfde8fc303c7c32fcbd0b0c7af.png)
>
> 。`수치형 데이터`의 `구간별 빈도수`를 `막대 모양`으로 표시하는 `그래프`  
> ▶ `데이터`를 일정한 구간으로 나누고, 각 구간의 `빈도수`를 막대로 표현
>
> 。`데이터 특성`과 `분포`를 파악하기 쉬움  
> ▶ `빈도, 빈도밀도, 확률` 등의 `분포`를 그릴 때 사용
>
> ```python
> plt.figure()
> plt.hist(df['duration'], bins=10) # duration을 10 구간으로 분할
> plt.hist(df['duration'], bins=20) # duration을 20 구간으로 분할
> plt.xlabel('Duration')
> plt.ylabel('Flights')
> plt.legend(('Bin 10', 'Bin 20')) # 2개 히스토그램을 각각 범례를 지정 후 시각화
> plt.show()
> ```

> **`선 그래프` : `plt.plot(x축1차원데이터, y축1차원데이터)`**
>
> ![](/assets/images/velog/6b6e0e7ddc9e0a343f820ac29ece9f855171780d9ae3bdb67bb695e41932eb6c.png)
>
> 。`시간`이나 `순서`에 따른 데이터의 `연속적인 변화`를 관찰할 때 주로 사용되는 `그래프`  
> ▶ 각 `데이터`를 선으로 연결하여 표현
>
> `plt.plot(1차원데이터)` :  
> ▶ `X축 : [0, 1, 2, 3 ,...]`으로 시작하는 `인덱스`로 설정됨
>
> 。`증가`와 `감소`에 대한 `상태 변화`를 파악하는 데에 유용  
> ex) 시간에 따른 기온 변화, 환율 변동, 전염병 환자 발생 추이 등
>
> ```python
> df = df.groupby('days_left')[['duration', 'price']].mean()
> plt.figure()
> plt.plot(df['price'])
> plt.xlabel('Days_left')
> plt.ylabel('Price')
> plt.show()
> ```

> **`파이 그래프` : `plt.pie(1차원빈도데이터, labels=라벨용1차원데이터, autopct='%.1f%%')`**
>
> ![](/assets/images/velog/1f163c83ab33b215934783747e068a0513725bd9ee771a0a6ed945cba8d135fc.png)
>
> 。전체에 대한 `각 부분의 비율`을 `부채꼴 모양`으로 나타낸 `그래프`  
> ▶ `점유율`, `투표율`, `구성 비율` 등 표현 시 사용
>
> ```python
> df = df['departure_time'].value_counts()
> plt.figure(figsize=(10,6))
> plt.pie(df, labels=df.index, autopct='%.1f%%')
> plt.show()
> ```

> **`박스차트` : `plt.boxplot(1차원수치형데이터)`**
>
> ![](/assets/images/velog/447b2a0c8a0a743b8b570ca491ed7baca528c31b25041c89d78fcfbc049e7ec6.png)
>
> 。`사분위수`를 중심으로 `수치형 데이터`의 `통계정보`를  `박스모양`으로 `시각화`하는 `그래프`  
> ▶ `수치데이터`로부터 얻어낸 `5가지 통계량`( `최솟값, 제1사분위수, 중앙값, 제3사분위수, 최댓값` )을 시각화
>
> 。`데이터 분포`와 `이상치` 등 `통계적 특성`을 한눈에 파악할 수 있음
>
> ```python
> import matplotlib.pyplot as plt
> plt.figure()
> plt.boxplot(df['price'])
> plt.ylabel("price")
> plt.show()
> ```
>
> > **`df객체.boxplot(by='범주컬럼명', column='대상수치컬럼명')`**
> >
> > ![](/assets/images/velog/0f2f3ef4faab9a1ed412dacc0f0770e9713871e453ca7847d73e4bf28526cb83.png)
> >
> > 。`범주 변수` 별로 `수치 변수`에 대한 `박스차트` 도출
> >
> > ```python
> > plt.figure()
> > df.boxplot(by='departure_time', column='price', figsize=(10,8))
> > plt.show()
> > ```

> **`산점도` : `sns.scatterplot(data=DF객체, x='수치형1차원데이터컬럼명', y='수치형1차원데이터컬럼명')` : `수치-수치`**
>
> ![](/assets/images/velog/8f5f45b03037489877b1891a7b640a8361b74f3a0651b0e16ae94a11edeadf55.png)
>
> 。두 `수치형 데이터` 사이의 `관계`를 보여주는 `다변량 시각화` 방법  
> ▶ 두 `변수`의 `상관관계`를 `포인트`로 표현
>
> ```python
> sns.scatterplot(data=df, x='price', y='duration')
> plt.show()
> ```
>
> > **`범주형 산점도`** : **`sns.catplot(data=DF객체, x='범주형데이터1컬럼명', y='수치형1차원데이터컬럼명', col='범주형데이터2컬럼명')` : `범주-수치`**
> >
> > ![](/assets/images/velog/525dbb2547df3a63b251c301c769979956d8e697b8039d1566fc259467b4f3fb.png)
> >
> > 。`범주형데이터1` 별 `수치형 데이터`를 `범주형데이터2`로 구분하여 시각화
> >
> > ```python
> > sns.catplot(data=df, x='airline', y='price', col='class')
> > plt.show()
> > ```

> > **`선형회귀 산점도` : `sns.lmplot(data=DF객체, x='범주형1차원데이터컬럼명', y='수치형1차원데이터컬럼명',line_kws={'color' : 'red'})` : `수치-수치`**
> >
> > ![](/assets/images/velog/f3385e78cdf741ab095b0e473c1a3a9fee37baac4ca5aa883559cc93240f6d9f.png)
> >
> > 。두 `수치형 데이터` 간 `산점도`에서 두 `변수`의 `회귀선`을 `빨간색`으로 `시각화`
> >
> > ```python
> > sns.lmplot(data=df, x='duration', y='price', line_kws={'color':'red'})
> > plt.show()
> > ```

> > **`조인트그래프` : `sns.jointplot(data=DF객체, x='수치형컬럼명', y='수치형컬럼명')` : `수치-수치`**
> >
> > ![](/assets/images/velog/286cb5470cb64ab4828b56707f4f007e39a72b000610af2d90bd17b6ece3b511.png)
> >
> > ```python
> > sns.jointplot(data=df, x='price', y='duration')
> > plt.show()
> > ```

> **`빈도 그래프` : `sns.countplot(data=DF객체, x='범주형컬럼명1', hue='범주형컬럼명2')` : `범주-범주`**
>
> ![](/assets/images/velog/83d0717a825782628f8db60add2f667d54f9dd200bc5bb3d40eea1a88f82a005.png)
>
> 。`범주형데이터2`의 `빈도`를 `범주형데이터1`로 구분하여 `시각화`
>
> ```python
> sns.countplot(data=df, x='airline', hue='class')
> plt.show()
> ```

> **`히트맵` : `sns.heatmap(2차원데이터, cbar=False)`**
>
> ![](/assets/images/velog/60a676aabf42e99b1f232d415022a3c0dfe48e9781ad66abe1c2da26a800e135.png)
>
> 。두 `데이터` 간의 `상관관계`를 `색상`으로 표현해주는 `그래프`  
> ▶ `변수` 간 `상관관계` 표현 시 사용
>
> 。`-1~1`사이의 값을 가지며, `1`에 가까울수록 두 데이터의 `상관도`는 `비례`(`양의 상관관계`)하고, `-1`에 가까울수록 `반비례`(`음의 상관관계`) 함
>
> ```python
> sns.heatmap(df[['price', 'days_left', 'duration']].corr())
> plt.show()
> ```
>
> > **`히트맵 옵션`**
> >
> > > **`cbar=False`**  
> > > 。`색상 범례` 제거
