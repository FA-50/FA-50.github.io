---
title: 'statsmodels : 선형회귀모델'
date: 2026-11-27 23:35:20 +0900
categories:
- Pandas/Numpy
tags: []
permalink: /posts/statsmodels-4ffa96ce1d5d/
math: true
render_with_liquid: false
velog_id: d957f4b9-eb3d-44a8-83fc-6c80d397b1e0
last_modified_at: 2026-12-16 23:56:29 +0900
image:
  path: /assets/images/velog/c3b22d09c8b58d42785ab91118974ba544e230e7a456904c9f32709c68eac956.png
---

> **`statsmodels`**  
> 。`Python`에서 `통계 분석` / `가설검정` 및 `회귀분석`을 수행하기 위한 `라이브러리`  
> ▶ `scikit-learn`이 `모델 예측 성능`에 초점을 맞춘다면, `statsmodels`는 `변수 관계` 및 `통계 유의성` 분석에 초점

> **`OLS(Y, X)` (Ordinary Least Squares)**  
> 。`statsmodels.api 모듈`에서 가져오는 `선형회귀분석` `모형`  
> <SPAN.  
> 。`OLS`는 `sklearn`의 `LinearRegression().fit(X,Y)`과 달리, `회귀식`의 `절편`을 자동으로 추가하지않음.  
> ▶ `독립변수데이터셋 X`에 `statsmodels.api`의 `add_constant`를 `import`하여 사용  
> ▶ `X = add_constant(X)`
>
> > **`OLS객체.fit()`**  
> > 。선택된 `데이터셋`으로 `회귀모형` 학습
> >
> > 。`tol=1e-8` : `허용오차`  
> > ▶ `최적화` 과정에서 `수렴조건`을 결정하는 값이며, 더 낮추면 더 정확한 결과를 얻지만 수렴 시간이 오래걸림
> >
> > ```python
> > print(model.summary())      # 전체 회귀분석 결과
> > print(model.params)         # 회귀계수
> > print(model.pvalues)        # 회귀계수별 유의확률
> > print(model.tvalues)        # t 검정통계량
> > print(model.bse)            # 회귀계수별 표준오차
> > print(model.rsquared)       # 결정계수
> > print(model.rsquared_adj)   # 수정 결정계수
> > print(model.fvalue)         # F 검정통계량
> > print(model.f_pvalue)       # F 검정의 유의확률
> > print(model.resid)          # 잔차
> > print(model.ssr)            # 잔차제곱합(RSS)
> > print(model.conf_int())     # 회귀계수의 95% 신뢰구간
> > print(model.aic)            # AIC
> > print(model.bic)            # BIC
> > ```

> > **`model.rsquared`** :`결정계수` : `[0,1]`  
> > 。`모형`의 `설명력`으로 `모델 성능평가` 시 활용  
> > ▶ 독립변수가 종속변수를 얼마나 잘 설명하는지의 정도
> >
> > `model.rsquared_adj` : `독립 변수` 증가에 따른 `결정계수` 증가 부분을 제외
>
> > **`model.params`** :  `회귀계수`  
> > 。`독립변수`의 `영향력` 해석에 사용
> >
> > 。절편 + `독립변수 회귀계수`로 구성
> >
> > 。`영향력`이 가장 큰 변수 : `temp = model.params[1:].abs().idxmax()`  
> > ▶ `model.params[0]`은 `const : 절편`이므로 제외  
> > ▶ `회귀계수`는 `양수 / 음수` 모두 가능하며 `절댓값 크기`가 가장 큰 `독립변수`가 `영향력`이 제일큼
> >
> > 。가장 큰 `변수`의 `회귀계수` : `model.params[temp]`
> >
> > 。특정 `변수`의 `회귀계수` : `model.params['변수명']`
>
> > **`model.fvalue`**  : `F 통계량`  
> > 。`모델`의 `통계적 유의미 해석`에 사용
> >
> > 。`F 통계량`의 `pvalue` : `model.f_pvalue`
>
> > **`model.pvalues`** :  
> > 。`독립변수`의 `통계적 유의미 판단`에 사용  
> > ▶ `귀무가설`을 기각하는 `기준`
> >
> > 。`pvalue <= 0.05` 이하이면 `귀무가설`을 기각하여 `회귀모델`은 `유의미`  
> > ▶ `귀무가설` : 모든 `독립변수`가 `종속변수`에 영향을 주지않음  
> > ▶ `특정 변수`의 `회귀계수(기울기) == 0`로서 `독립변수`와 `종속변수`는 선형관계가 아님.
> >
> > ▶ `대립가설` : 적어도 하나의 `독립변수`가 `종속변수`에 영향을 줌  
> > ▶ `특정 변수`의 `회귀계수(기울기) != 0`로서 `독립변수`와 `종속변수`는 선형관계임
> >
> > ![](/assets/images/velog/061b1d5ee7aeff415c9cff3a0df582c5f1524363cec9c0356b18bdc4982257ce.png)
> >
> > 。`model.pvalues` 시 각 `독립변수`의 `pvalue`가 도출  
> > ▶ `cylinders`는 `0.413` > `0.05` 이므로, 해당 `변수`는 통계적으로 `종속변수`에 `유의미`하지 않음
> >
> > ```python
> > cond = model.pvalues <= 0.05
> > print(model.pvalues[cond])
> > ```
> >
> > ▶ `통계적`으로 `유의미`한 `독립변수`의 `pvalue` 도출
>
> > **`데이터 전처리`**  
> > 。`OLS / GLM`의 `선형모델`은 `원핫인코딩` 사용
> >
> > ```python
> > path = 'https://raw.githubusercontent.com/Soyoung-Yoon/bigdata/main/'
> > #
> > df = pd.read_csv(path+'mpg.csv')
> > print(df.info())
> > Y = df['mpg']
> > X = df.iloc[:,1:]
> > X = X.drop('name',axis=1)
> > X = pd.get_dummies(X, dtype='int32', drop_first=True)
> > # 절편추가하기
> > from statsmodels.api import add_constant
> > X = add_constant(X)
> > X_train = X.iloc[:300,:]
> > X_test = X.iloc[300:,:]
> > Y_train = Y.iloc[:300]
> > Y_test = Y.iloc[300:]
> > print(X_train.shape)
> > ```

> > **`모델링`**
> >
> > ```python
> > from statsmodels.api import OLS
> > model = OLS(Y_train,X_train).fit()
> > ```

> > **각 `pvalue > 0.05`인 `독립변수` 추출**  
> > 。`종속변수`에 `통계적`으로 유의미하지 않은 `독립변수`를 도출  
> > ▶ 다음 `모델 훈련` 시 제외
> >
> > ```python
> > cond = model.pvalues > 0.05
> > print(model.pvalues[cond])
> > ```

> > **`후진제거법` (Backward Elimination)**  
> > 。`p-value`가 유의미하지않은 `독립변수`를 제거하면서 모델을 반복적으로 재훈련
> >
> > ```python
> > X = df.iloc[:, [4,6,7,8]]
> > X = X.drop('name',axis=1)
> > X = pd.get_dummies(X, dtype='int32', drop_first=True)
> > from statsmodels.api import add_constant
> > X = add_constant(X)
> > X_train = X.iloc[:300,:]
> > X_test = X.iloc[300:,:]
> > Y_train = Y.iloc[:300]
> > Y_test = Y.iloc[300:]
> > model2 = OLS(Y_train,X_train).fit()
> >   # 모델 재 평가
> > cond = model2.pvalues > 0.05
> > print(model2.pvalues[cond])
> > ```

> > **`회귀모델` 성능평가**  
> > 。`RMSE`, `MAE`, `R^2` 등 사용
> >
> > ```python
> > print(model2.rsquared)
> > from sklearn.metrics import root_mean_squared_error as RMSE
> > Y_pred = model2.predict(X_test)
> > print(RMSE(Y_test, Y_pred))
> > ```

> > **해당 `독립변수`들의 `데이터`로 `종속변수` 예측**
> >
> > ```python
> > data = pd.DataFrame(
> >     [[1, 1795, 76, 1, 0]],
> >     columns=[
> >         'const',
> >         'weight',
> >         'model_year',
> >         'origin_japan',
> >         'origin_usa'
> >     ]
> > )
> > print(model2.predict(data)) # mpg 예측값 : 30.88
> > ```
> >
> > 。`const`는 `1`로 설정
> >
> > 。`origin`은 `원핫인코딩`한 `숫자`로 전달

> **`GLM(Y, X, family=families.Binomial())`**  
> 。`로지스틱 회귀모형` 구하는 `모델`
>
> ```python
> from statsmodels.api import GLM, families, add_constant
> ```
>
> > **`mofel.llf`**  
> > 。`로그-우도`로 `로지스틱회귀모델`이 얼마나 `데이터`에 적합한지 평가하는 척도  
> > ▶ `0`을 기준으로 큰/작은 경우 `우도`가 높음/작음  
> > ▶ `0`에 가까울수록 높은 `적합도`

> **`데이터 전처리`**  
> 。`OLS / GLM`의 `선형모델`은 `원핫인코딩` 사용
>
> 。`종속변수`는 `범주형`이므로 `라벨인코딩` 수행
>
> ```python
> path = 'https://raw.githubusercontent.com/Soyoung-Yoon/bigdata/main/'
> #
> df = pd.read_csv(path+'penguins.csv')
> print(df.info())
> from sklearn.preprocessing import LabelEncoder
> df['sex'] = LabelEncoder().fit_transform(df['sex'])
> Y = df['sex']
> X = df.iloc[:,[2,3,4,5]]
> print(X.select_dtypes(include='object').columns)
> from statsmodels.api import add_constant
> X = add_constant(X)
> X_train = X.iloc[:250, :]
> Y_train = Y.iloc[:250]
> X_test = X.iloc[250:, :]
> Y_test = Y.iloc[250:]
> ```
>
> > **`모델` 훈련**
> >
> > ```python
> > from statsmodels.api import GLM, families
> > model = GLM(Y_train, X_train, family=families.Binomial()).fit()
> > ```

> > **각 `pvalue > 0.05`인 `독립변수` 추출**  
> > 。`종속변수`에 `통계적`으로 유의미하지 않은 `독립변수`를 도출  
> > ▶ 다음 `모델 훈련` 시 제외
> >
> > ```python
> > print(model.pvalues[model.pvalues > 0.05])
> > ```

> > **`후진제거법` (Backward Elimination)**  
> > 。`p-value`가 유의미하지않은 `독립변수`를 제거하면서 모델을 반복적으로 재훈련
> >
> > ```python
> > X = df.iloc[:,[3,5]]
> > from statsmodels.api import add_constant
> > X = add_constant(X)
> > X_train = X.iloc[:250, :]
> > Y_train = Y.iloc[:250]
> > X_test = X.iloc[250:, :]
> > Y_test = Y.iloc[250:]
> > model2 = GLM(Y_train, X_train, family=families.Binomial()).fit()
> > print(model2.pvalues[model2.pvalues > 0.05])
> > ```

> > **`모델 예측`**
> >
> > ```python
> > data = pd.DataFrame([[1,18.6, 3600]], columns=['const','bill_depth_mm', 'body_mass_g'])
> > print(round(model2.predict(data))) # 0.51 로 1에 확률이 더 높음
> > ```

> > **`분류모델` 성능평가**
> >
> > ```python
> > print(model2.llf) # 우도
> > from sklearn.metrics import accuracy_score as ACC
> > Y_pred = round(model2.predict(X_test))
> > test_acc = ACC(Y_test, Y_pred)
> > print(test_acc) # 검증데이터 Accuracy
> > odds_ratio = np.exp(model2.params[1:])
> > print(odds_ratio) # 각 변수의 회귀계수별 오즈비
> > ```

> **`MNLogit`**  
> 。`다항로지스틱회귀`  
> ▶ `다항분류` 시 사용  
> `from statsmodels.api import MNLogit`
>
> 。`accuracy_score`와 `f1_score(average='macro')`로 성능 평가
>
> 。`model.predict(X)`후 반환된 `벡터`에서 `확률값`이 가장 큰 것을 `예측값`으로 설정
>
> 。다항로지스틱회귀 모델로 3개 이상의 범주를 갖는 종속변수의 분류에 사용
>
> 。독립변수의 순서 없는 범주형 데이터는 One-Hot Encoding 적용
>
> 。종속변수는 LabelEncoding 적용
>
> 。add_constant()를 활용하여 절편 추가
>
> ![](/assets/images/velog/335a6e02e6602813ba8c2c918b1e589d8264a0d984629a0fb88e106fd7a785e7.png)

> ![](/assets/images/velog/c3b22d09c8b58d42785ab91118974ba544e230e7a456904c9f32709c68eac956.png)