---
title: sklearn - Grid Search / Random Search
date: 2026-12-16 16:02:03 +0900
categories:
- Pandas/Numpy
tags: []
permalink: /posts/grid-search-random-search-5a51bdd47a83/
math: true
render_with_liquid: false
velog_id: 983015e0-c54a-48d6-9604-41449e192388
last_modified_at: 2026-12-20 21:14:24 +0900
image:
  path: /assets/images/velog/a7c73e16f68eecb2a5adaaa5f3e3c36d0edb02e7d46b8285ebe5ff885b934e1a.png
---

> **`모델`의 `Hyperparameter`를 자동으로 `튜닝`하는 기법 : `Grid Search` / `Random Search`**

> **`그리드 서치` ( Grid Search )**  
> 。가능한 모든 `Hyperparameter 값` 조합에 대해 `모델 성능`을 측정하고 비교하면서 최적의 `Hyperparameter`를 찾는 방식  
> ▶ `모든 값`을 탐색하므로, 높은 `성능`을 보장하지만, 시간이 많이 소요되므로 비효율적
>
> 。`sklearn.model_selection 모듈`의 `GridSerchCV 클래스`를 활용
>
> > **`GridSearchCV(estimator=모델, param_grid=하이퍼파라미터 딕셔너리, scoring='평가척도', cv=Fold횟수)`**  
> > 。`모델 객체`를 `GridSearch 방식`으로 `훈련`하고 `하이퍼파라미터 튜닝`을 수행
> >
> > `param_grid` : `모델`의 `HyperParameter 조합`으로 구성된 `딕셔너리`를 설정  
> > ▶ 해당 `딕셔너리 조합값`을 기반으로 `훈련`을 수행  
> > `scoring` : `평가척도` : `'accuracy'`  
> > `cv` : `교차검증`을 위한 `fold 횟수`

> **`랜덤 서치` ( Random Search )**  
> 。`랜덤 조합`으로 최적의 `HyperParameter`를 찾아 비교하면서 최적의 `Hyperparameter`를 찾는 방식  
> ▶ `파라미터 탐색범위`가 넓거나, `연속값`을 탐색해야하는 경우에 효율적
>
> 。`반복횟수`를 지정하여 지정 횟수만큼만 `조합`을 반복하며 평가
>
> 。`sklearn.model_selection 모듈`의 `RandomizedSearchCV 클래스`를 활용
>
> > **`RandomizedSearchCV(estimator=모델, n_iter=반복횟수 , param_grid=하이퍼파라미터 딕셔너리, scoring='평가척도', cv=Fold횟수)`**  
> > 。`모델 객체`를 `RandomizedSearch 방식`으로 `훈련`하고 `하이퍼파라미터 튜닝`을 수행
> >
> > `n_iter` : `지정 횟수`만큼만 반복하면서 `평가`를 수행 : `기본값 : 10`

> **`sklearn.model_selection`**
>
> > **`GridSearchCV(estimator=훈련안된모델, param_grid=하이퍼파라미터 딕셔너리, cv= 5, verbose=1)`**
>
> > **`RandomizedSearchCV(estimator=훈련안된모델, param_distributions=하이퍼파라미터 딕셔너리, n_iter = 500, cv= 5, verbose=1 )`**  
> > 。`반복횟수`를 지정하여 지정 횟수만큼만 `조합`을 반복하며 평가  
> > ▶ `n_iter`로 설정하며, 효율적
>
> > **관련 `프로퍼티 / 메서드`**
> >
> > > **`CV모델.fit(훈련데이터, 검증데이터)`**  
> > > 。가장 좋은 `파라미터`를 얻기 위해 `훈련`을 수행
> >
> > > **`CV모델.best_params_`**  
> > > 。`최적 하이퍼파라미터` 선정 결과 도출
> >
> > > **`CV모델.best_score_`**  
> > > 。해당 `최적 하이퍼파라미터`의 `예측 정확도` 도출
>
> > **해당 `데이터셋`에 대해 성능 가장 좋은 `모델` 도출하기**
>
> > **모델 종류**
> >
> > ```python
> > from sklearn.linear_model import LinearRegression
> > from sklearn.tree import DecisionTreeRegressor
> > from sklearn.ensemble import RandomForestRegressor, GradientBoostingRegressor
> > from xgboost import XGBRFRegressor
> > from lightgbm import LGBMRegressor
> > ```
> >
> > ```python
> > # 훈련/검증데이터 분리
> > x_train, x_test, y_train, y_test = train_test_split(X,Y, test_size=0.3, random_state=2023)
> > # 모델 훈련
> > lr = LinearRegression().fit(x_train,y_train)
> > dt = DecisionTreeRegressor(random_state=1).fit(x_train,y_train)
> > rf = RandomForestRegressor(random_state=1).fit(x_train,y_train)
> > gb = GradientBoostingRegressor(random_state=1).fit(x_train,y_train)
> > xb = XGBRFRegressor(random_state=1).fit(x_train,y_train)
> > lgbm = LGBMRegressor(random_state=1).fit(x_train,y_train)
> > # 가장 성능 좋은 모델 추출
> > from sklearn.metrics import r2_score as R2, root_mean_squared_error as RMSE
> > models = [lr, dt, rf, gb, xb, lgbm]
> > r2_score = []
> > rmse_score = []
> > for model in models:
> >     y_pred = model.predict(x_test)
> >     r2_score.append(round(R2(y_test, y_pred),5))
> >     rmse_score.append(round(RMSE(y_test, y_pred),5))
> > print(r2_score)
> > print(rmse_score)
> > ```
> >
> > ![](/assets/images/velog/24d4144a75aba0ace0574a7a2bbeeefc0392792c24d53f170f855a31d0d84538.png)
> >
> > ▶ `LGBM`이 가장 좋게 도출
>
> > **`GridSearchCV`를 통해 `최적 파라미터` 찾기**  
> > 。전달할 `비교 하이퍼파라미터` 선정
> >
> > ```python
> > param_grid = {
> >     'learning_rate' : [0.1, 0.01, 0.001],
> >     'colsample_bytree' : [0.5, 0.7],
> >     'max_depth' : [20, 30, 40]
> > }
> > ```
> >
> > ▶ `모델 생성자`에 들어갈 `후보 파라미터값`들을 설정
> >
> > ```python
> > from sklearn.model_selection import GridSearchCV
> > model = LGBMRegressor(random_state=1)
> > param_grid = {
> >     'learning_rate' : [0.1, 0.01, 0.001],
> >     'colsample_bytree' : [0.5, 0.7],
> >     'max_depth' : [20, 30, 40]
> > }
> > cv_lgbmr = GridSearchCV(
> >     estimator=model,
> >     param_grid = param_grid,
> >     cv = 5,
> >     verbose = 1
> > )
> > cv_lgbmr.fit(x_train,y_train)
> > print(cv_lgbmr.best_params_)
> > # {'colsample_bytree': 0.5, 'learning_rate': 0.1, 'max_depth': 30}
> > print(cv_lgbmr.best_score_) # 0.8127990353053264
> > ```
> >
> > ▶ `0.1 / 0.5 / 30`에서 가장 좋은 `퍼포먼스` 도출
>
> > **`최적 파라미터`로 `모델 재학습` 및 평가**
> >
> > ```python
> > model = LGBMRegressor(
> >     learning_rate=0.1,
> >     colsample_bytree=0.5,
> >     max_depth=30,
> >     random_state=1
> > )
> > model.fit(x_train,y_train)
> > y_pred = model.predict(x_test)
> > r2_sc = R2(y_test,y_pred)
> > rmse_sc = RMSE(y_test,y_pred)
> > print(r2_sc, rmse_sc) # 0.7964700894015745 2050.2107267200536
> > ```