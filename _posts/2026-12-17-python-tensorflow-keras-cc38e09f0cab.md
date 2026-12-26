---
title: Python - Tensorflow, Keras
date: 2026-12-17 02:05:43 +0900
categories:
- Pandas/Numpy
tags: []
permalink: /posts/python-tensorflow-keras-cc38e09f0cab/
math: true
render_with_liquid: false
velog_id: 9d5dae89-29be-4343-bfea-27af926e1e64
last_modified_at: 2026-12-20 07:49:05 +0900
image:
  path: /assets/images/velog/c66b4d3bfe347e650b8d1183fd9974854e30099fc63d4c8e1a83a4b657877c76.png
---

> ```python
> tf.config.run_functions_eagerly(True)
> ```

> **`Tensorflow`**  
> 。`딥러닝 모델`을 개바랗고 실행하기 위한 `프레임워크`
>
> ```python
> import tensorflow as tf
> ```

> **`Keras` : `tensorflow.keras as tf`**  
> 。`Tensorfolw`에서 제공하는 `딥러닝 모델`을 쉽게 구축하고 학습시키기 위한 `고수준 파이썬 딥러닝 API`
>
> ```python
> from tensorflow.keras import Sequential
> from tensorflow.keras.layers import Dense
> ```
>
> > **`Keras` 주요 기능**  
> > 。다양한 `Layer` 제공 ( `Dense` / `Convolutional` / `Recurrent` ,... )
> >
> > 。`손실 함수` 및 `최적화 알고리즘` 제공
> >
> > 。`내장 데이터셋` 및 `데이터 전처리` 기능 제공

> **`keras.models`** :  
> 。`신경망 모델`을 포함하는 `모듈`
>
> > **`Sequential`**
> >
> > ```python
> > from tensorflow.keras.models import Sequential
> > ```
> >
> > 。`여러 층`을 순차적으로 연결하여 `신경망 모델`을 구성하는 `클래스`
> >
> > 。`Sequential`은 `신경망 전체`를 구성하는 `틀`  
> > ▶ `Dense` 등은 `Sequential` 내에 배치하는 `신경망 구성요소`
> >
> > ```python
> > from tensorflow.keras import Sequential
> > from tensorflow.keras.initializers import GlorotUniform
> > from tensorflow.keras.layers import Dense
> > model = Sequential()
> > layer = Dense(units=1, input_shape=(1,), kernel_initializer=GlorotUniform())
> > model.add(layer)
> > ```

> **`모델 메서드`**
>
> ```python
> model.add(Dense(32, activation='relu', input_shape=(25,), kernel_initializer=GlorotUniform(seed=42)))
> model.add(Dense(64, activation='relu'))
> model.add(Dense(128, activation='relu'))
> model.add(Dense(64, activation='relu'))
> model.add(Dropout(0.3))
> model.add(Dense(32, activation='relu'))
> model.add(Dropout(0.2))
> model.add(Dense(1, activation='sigmoid'))
> model.summary()
> model.compile(optimizer='adam', loss='binary_crossentropy', metrics=['accuracy'])
> es = EarlyStopping(monitor='val_loss', min_delta=0, patience=10, verbose=1, restore_best_weights=True)
> model_trained = model.fit(x_train, y_train, batch_size=128, epochs=100, callbacks=[es], validation_data=(x_test,y_test), verbose=1)
> ```
>
> > **`모델객체.add(층객체)`**  
> > 。`Layer객체`를 해당 `신경망 객체`으로 구성되도록 추가하는 `메서드`
>
> > **`모델객체.summary()`**
> >
> > ![](/assets/images/velog/c66b4d3bfe347e650b8d1183fd9974854e30099fc63d4c8e1a83a4b657877c76.png)
> >
> > 。해당 `신경망 모델 구조`를 확인하는 `메서드`
>
> > **`모델객체.compile(optimizer='옵티마이저명', loss='손실함수명', metrics=['평가척도', ...])`**  
> > 。`모델`의 `학습방식`을 결정하는 `메서드`  
> > ▶ `optimizer` : `'sgd'`, `'adam'`  
> > ▶ `loss` : `'mse'`, `'binary_crossentropy'`  
> > ▶ `metrics` : `'mae'`, `'accuracy'`
>
> > **`모델객체.fit(훈련데이터셋, 정답데이터셋, epochs=Epoch수, batch_size=배치사이즈수, verbose=1, validation_data=(X_val, y_val), callbacks=[콜백함수객체])`**  
> > 。`모델 학습`을 수행하는 `메서드`
> >
> > `verbose=1` : `학습과정 출력`  
> > `epochs=100` : 전체 학습 데이터를 최대 100번 반복 학습  
> > `batch_size=128` : 한 번에 128개의 데이터를 사용하여 가중치 업데이트  
> > `validation_data` : 각 Epoch 종료 후 모델 성능을 검증할 데이터  
> > `callbacks=[es]` : 학습 과정에서 실행할 `콜백 함수` 목록
>
> > **`모델객체.predict(데이터셋)`**  
> > 。`훈련`된 `모델`을 활용하여 `데이터셋`을 통해 `예측`을 수행하여 `예측값`을 반환하는 `메서드`
>
> > **`모델객체.weights.numpy()` / `Sequential객체.bias.numpy()`**  
> > 。해당 `모델`의 `가중치`를 출력
>
> > **`모델객체.history`**  
> > 。`Keras 모델`의 `학습 과정`에서 발생한 `손실값(loss)`과 `평가 지표(metrics)`를 기록한 `딕셔너리`
> >
> > 。기록되는 `평가척도`는 `모델.compile()` 설정에 따라서 변경 가능  
> > ▶ 각 `평가척도`에 해당하는 `리스트`의 `원소`는 `Epoch별 측정값`
> >
> > 。`학습결과 시각화` 시 주로 활용  
> > ▶ `Epoch별 측정값`이므로, `X축 데이터`를 `[0, 1, 2,...]`의 `리스트`로 설정
> >
> > ```python
> > {
> >     'loss': [0.85, 0.62, 0.43],
> >     'accuracy': [0.65, 0.78, 0.89],
> >     'val_loss': [0.91, 0.71, 0.53],
> >     'val_accuracy': [0.61, 0.73, 0.85]
> > }
> > ```

> **`keras.layers`** :  
> 。`신경망모델`( ex. `Sequential` )을 구축시 사용하는 `신경망 Layer 클래스`
>
> > **`Input`**  
> > 。`신경망`에 입력되는 `입력 데이터 형태`를 지정하는 `클래스`
>
> > **`Dense(units=뉴런수, activation='활성화함수', input_shape=(열의수,), kernel_initializer=초기화객체)`**
> >
> > ```python
> > from tensorflow.keras.layers import Dense
> > ```
> >
> > 。`이전 층`의 모든 `뉴런`과 현재 층의 `모든 뉴런`이 연결되는 `완전연결층 객체`
> >
> > `units` : 해당 `층`의 `뉴런 수`  
> > `activation` : `활성화함수` ex ) `relu`, `softmax`, `sigmoid`, `linear`  
> > `input_shape` : `입력데이터 형태`, `입력층 역할`인 경우 정의  
> > ▶ `튜플`로 전달해야하므로, `1차원 데이터`의 경우 `(열의 수,)`로 표현  
> > `kernel_initializer` : `가중치 초기화 방법`
> >
> > ```python
> > layer = Dense(units=1, input_shape=(1,), kernel_initializer=GlorotUniform())
> > ```

> > **`Dropout(rate=0.3)`**  
> > 。`학습 과정`에서 일부 `뉴런`의 출력을 무작위로 `0`으로 만들어 `뉴런` 간의 `의존성`을 없애 `과적합`을 방지하는 `정규화 기법`  
> > [dropout](/posts/regularization-and-generalization-f2010da51712/)
>
> > **`BatchNormalization`**  
> > 。`배치단위 정규화`를 수행하여 `학습 안정화`를 도출하는 `클래스`

> **`keras.initializers` : `가중치 초기화 함수`**
>
> > **`GlorotUniform` = `Xavier Uniform`**
> >
> > ```python
> >   from tensorflow.keras.initializers import GlorotUniform
> > ```
> >
> > 。`신경망학습` 전 `가중치`를 `적절한 범위`에서 `균등분포`로 `무작위 초기화`

> **`keras.callbacks`**  
> 。`모델 학습 과정`의 특정 시점에 동작하는 `콜백함수`를 가진 `클래스`  
> ▶ `model객체.fit(callbacks=[콜백객체])`에 정의하여 활용
>
> > **`EarlyStopping(monitor='val_loss', min_delta=0, patience=10, verbose=1, restore_best_weights=True)`**
> >
> > ```python
> > from tensorflow.keras.callbacks import Earlystopping
> > ```
> >
> > 。`모델 성능`이 `일정 횟수` 이상 개선되지 않으면 학습을 `조기 종료`하는 기능  
> > ▶ `불필요한 학습`을 줄이고 `과적합 방지`에 유용
> >
> > `monitor` : 관찰할 `성능 지표`  
> > `patience` : `성능`이 개선되지 않아도 기다리는 `Epoch 횟수`  
> > `mode` : `성능 개선`을 판단하는 방향 (`min, max, auto`)  
> > `verbose` : `조기 종료` 관련 `메시지 출력` 여부  
> > `restore_best_weights` : 가장 좋은 성능을 기록한 `가중치`로 `복원`할지 여부  
> > `min_delta` : `성능`이 개선되었다고 판단하는 `최소 변화량`

> **`딥러닝 모델` 학습**  
> 。`모델 학습` 전 `훈련 / 검증 데이터`의 `전체 데이터`를 `수치형 데이터`로 변환해야한다.  
> ▶ `DF객체.select_dtypes(include='object').columns`으로 조회
>
> > **전처리 과정**  
> > 。[ML](/posts/sklearn-c6d1582f21c7/)에서 수행했던 `전처리`와 동일
>
> > **`심층신경망 모델` 생성**  
> > 。`과적합 방지`를 위해 중간에 `Dropout Layer`를 배치
> >
> > 。`입력층 크기`는 `데이터`의 `독립변수 수`에 따라서 결정  
> > ex ) `(5000,25)`의 `데이터셋`인 경우 `(25,)` 설정
> >
> > 。각 `은닉층`의 `뉴런 수`는 `개발자 임의로 설정`  
> > ▶ 보통 `2`의 `거듭제곱`으로 설정
> >
> > 。`출력층 뉴런 수`의 경우  
> > ▶ `이진분류` : `시그모이드함수` : `뉴런 수 : 1`  
> > ▶ `다중 클래스 분류` : `softmax함수` : `뉴런수 : 클래스 수`  
> > ▶ `단일 값 회귀` : `linear` : `뉴런 수 : 1`
> >
> > ```python
> > import tensorflow as tf
> > from tensorflow.keras import Sequential
> > from tensorflow.keras.initializers import GlorotUniform
> > from tensorflow.keras.layers import Dense, Dropout
> > #
> > model = Sequential()
> > model.add(Dense(32, activation='relu', input_shape=(25,), kernel_initializer=GlorotUniform(seed=42)))
> > model.add(Dense(64, activation='relu'))
> > model.add(Dense(128, activation='relu'))
> > model.add(Dense(64, activation='relu'))
> > model.add(Dropout(0.3))
> > model.add(Dense(32, activation='relu'))
> > model.add(Dropout(0.2))
> > model.add(Dense(1, activation='sigmoid'))
> > model.summary()
> > ```
> >
> > ![](/assets/images/velog/33292d5a372a14f03143c5860728ff411f26fb5813c904eee72bfbfed295f8a6.png)
>
> > **`모델 컴파일`**
> >
> > ```python
> > model.compile(optimizer='adam', loss='binary_crossentropy', metrics=['accuracy'])
> > es = EarlyStopping(monitor='val_loss', min_delta=0, patience=10, verbose=1, restore_best_weights=True)
> > model_trained = model.fit(x_train, y_train, batch_size=128, epochs=100, callbacks=[es], validation_data=(x_test,y_test), verbose=1)
> > ```

> > **`모델 학습과정 시각화`**
> >
> > ```python
> > # 정확도 시각화
> > plt.figure()
> > plt.plot(model_trained.history['accuracy'])
> > plt.plot(model_trained.history['val_accuracy'])
> > plt.title('Model Accuracy')
> > plt.xlabel('Epoch')
> > plt.ylabel('Accuracy')
> > plt.legend(['Train', 'Test'], loc='lower right')
> > # 손실 시각화
> > plt.figure()
> > plt.plot(model_trained.history['loss'])
> > plt.plot(model_trained.history['val_loss'])
> > plt.title('Model Loss')
> > plt.xlabel('Epoch')
> > plt.ylabel('Loss')
> > plt.legend(['Train', 'Test'], loc='upper right')
> > plt.show()
> > ```
> >
> > ![](/assets/images/velog/a816210b395c05a628b85b5c0b649dd74a26a6fe2d3f5cfaba5d795c60bbb358.png)
