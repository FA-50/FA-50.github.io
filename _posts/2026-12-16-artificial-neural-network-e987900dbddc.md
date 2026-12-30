---
title: 딥러닝 - Artificial Neural Network
date: 2026-12-16 15:10:34 +0900
categories:
- 시립대-딥러닝
tags: []
permalink: /posts/artificial-neural-network-e987900dbddc/
math: true
render_with_liquid: false
velog_id: 4592c79a-15be-4d41-b1d6-94414bf1676f
last_modified_at: 2026-12-16 15:18:09 +0900
fa50_velog: true
fa50_links: {"딥러닝-인공신경망": "/posts/velog-70af1f940761/", "딥러닝-활성화-함수": "/posts/velog-5c0489ab4f7f/"}
---
> **Artificial Neural Network**
 。상호연결된 Perceptron의 집합으로서 예측을 수행하는 신경망 모형
 ▶ 기존 단층퍼셉트론 ( = Neuron )의 선형결정경계로 인한 단점을 극복하기위해 다층퍼셉트론으로 Network를 구축하여 비선형 결정경계를 생성. 
        <SPAN>
 。모형의 성능을 높이기 위해 경사하강법을 통한 손실함수를 최소화하는 가중치 매개변수를 찾도록 신경망을 학습.  
  <SPAN>        
。각 Perceptron들의 `pre-activation` - `Neuron Activation` 과정을 통한 정보취합 - 활성화를 거치는 과정을 Recursive로서 반복하여 복잡한 비선형 신경망 모형을 구축.
▶ `Neuron`의 `Pre-Activation` 과정을 수정하여 `Neural Network`를 통해 복잡한 신경망모형을 구축하여 Non Linear Decision Boundary을 생성.
    <SPAN>
。Neural Network의 층을 쌓는것은 전단계의 층에서 전달되는 데이터로부터 가중합을 통해 새로운 특성을 제작하는것을 의미.
▶ 층이 많을수록 무조건 좋은건 아니며, 모델링을 특정 데이터셋이 아닌, 임의의 데이터셋에도 적합하도록 제작하는게 중요.
      <span>
 。**`Neural Network` 모형을 정립 시 모형의 성능을 증대하기 위해 `Loss Function`을 통해 예측지와 정답치의 차이를 최소화하도록 모형을 훈련하여 fitting.**
      <span>
**신경망 표기법** $w_{1\ \ 2}^{(1)}$ : 1층의 가중치로서 이전층의 두번째 뉴런으로부터 다음층의 첫번째 뉴런으로 적용. 
        。지수 : Layer 층
        。앞 밑 : 다음 층의 뉴런 
        。뒤 밑 : 이전 층의 뉴런
   
        
        
        
> **Neural Network의 구성**
<br>
      >- **`입력층` ( Input Layer )**
      。`Neural Network` 모형의 초기 입력자료를 받는 층
      。입력된 Data 갯수에 따라서 Neuron수가 결정됨.
      ▶ Row 수가 결정.
      <span>
        。입력자료는 Data 특성에 따라서 전처리가 필요.
        ▶ 범주형(Cartegorical) 데이터의 경우 반드시 전처리를 필요로한다.
        >>**입력층 전처리**
        >>- **원핫 인코딩**
        ![](../images/29aa8f409f3ff394cbdbd5194738522d00efaa211da92566a7a12973165fe4a5.png)
        。기존 범주형 데이터를 정답만 1이고 나머지는 0인 배열로 전처리하는 기법.
        ▶ 선택지 갯수만큼 차원을 가지면서, 각 선택지의 Index에 해당하는 원소에 1, 나머지는 0의 값을 가지는 표현방법.
      >- <br>
        <br>
      >- **`은닉층` ( Hidden Layer )**
        。입력층과 출력층을 제외한 모든층을 의미.
       。각 은닉층마다 여러 가중치매개변수를 포함한 새로운 특성을 지님.
        。`pre-activation` - `Neuron Activation` 과정을 거치면서 비선형 활성화함수을 통해 비선형 변환을 수행하면서 층을 적층하면서 새로운 특성을 생성.
        。확인이 어려운 단점이 존재
      <br>
      >- **`출력층` ( Output Layer )**
        。특성의 결과가 도출되는 Network 모형의 마지막 층
        <span>
         。은닉층과 동일하게 `pre-activation` 단계가 존재하지만, 활성화함수가 아닌, `softmax`함수를 쓰는 차이 존재.
          <span>
       。 **출력층 뉴런 수는 분류될 Class의 수**로 설정.
        ▶ 입력이미지를 0~9 중에 하나로 분류하는 `MNIST` 문제의 경우 출력층 뉴런의 수를 10개로 설정.

            
            
> **`ANN`이 [비선형결정경계](https://velog.io/@wjdtn747/%EB%94%A5%EB%9F%AC%EB%8B%9D-%EC%9D%B8%EA%B3%B5%EC%8B%A0%EA%B2%BD%EB%A7%9D)를 생성하는 원리**
<span>
      。 `ANN`이 다음 `3층 Layer`로 구성 시 
![](../images/477c8cdfb0988b81d6eb2288a267d378a66a0811e1815235cf4142e0eeda5db3.png)
    。활성화함수가 Logistic Function ( $\displaystyle g(x)=\frac{1}{1+e^{-x}}$ ) 인 경우,
          <span>
     활성화값2 $h=g(w_1x_1+w_2x_2-b)$
            <span>
      。$h_1=g(0.5x_1+0.5x_2-50)$
      。$h_2=g(-0.5x_1-0.5x_2-50)$
      ▶ $o=g(100h_1+100h_2-100)$
        <span>
     ▶ $h_1$( `AND` )와 $h_2$( `NAND` ) 조합으로 $o$( `XOR` )을 구축.
        ![](../images/28197000cdd740bfb7c3eab0a2b039a968c8b1332a0720b2f943f03cb4b7ca9c.png)


> **`MNIST` Dataset을 통해 숫자의 예측을 수행하도록 `ANN`을 학습하는 원리**
          ![](../images/511d9fff53c0ea0137b2880692aaebc3c166f09eb8e11d544b64397514a170d8.png)
          >- **`입력층` Input Layer** :
          。`MNIST` Dataset을 Input.
          ▶ 해당 이미지를 구성하는 784개의 각 픽셀은 $[0,255]$ 사이의 정숫값으로 구성.
          <span>
          。각각의 Pixel의 값은 입력값 $X_i$에 대응.
            <br>
         >- **`은닉층` Hidden Layer** : 
            。$k$번째 은닉층에 $i$개의 뉴런이 존재할때,
            <span>
           **pre-activation** :
              <span>
             취합된 값 $a^{k,i}(x)=b^{k,i}+W^kh^{k-1}(x)$
                <span>
              。$W^k$ : $k$번째 은닉층의 가중치매개변수를 포함하는 가중치 벡터.
                  <span>
              。$h^{k-1}$ : $k-1$번째 은닉층의 활성화값( $h^{k-1}_{post,pre}$ )들로 구성된 벡터
                  <span>
       。$b^{k,i}$ : k번째 은닉층의 개별 노드의 bias term
                  <span>
             **activation** :
                    <span>
             활성화 값 $h^{k,i}(x)=g(a^{k,i}(x))$
        <br>
         >- **`출력층` Output Layer**
            。Output Layer($L$)에 $i$개의 뉴런이 존재할때
            <span>
         **pre-activation** :
              <span>
            취합된 값 $a^{L,i}(x)=b^{L,i}+W^Lh^{L-1}(x)$
                <span>
          **Activation** : 
              <span>
              $h^L(x)=o(a^{L,1}(x),a^{L,2}(x),...,a^{L,C}(x))=f(x)$
                <span>
           $o$ : [softmax 함수](https://velog.io/@wjdtn747/%EB%94%A5%EB%9F%AC%EB%8B%9D-%ED%99%9C%EC%84%B1%ED%99%94-%ED%95%A8%EC%88%98)
           $o(a)$ : softmax 함수로 생성된 확률로 구성된 벡터
                  <span>
           $C$ : 총 분류 Class의 수 = 10     
                <span>
      。데이터가  `softmax`함수를 통해 도출된 확률로 구성된 벡터에서 해당 벡터의 가장 큰 확률이 index에 해당하는 Class에 속하는것을 예측.
      。전체 `ANN`의 Process를 모형 $f(x)$로 표현.
                  <span>
                    <span>
$\displaystyle o(a)=softmax(a^L)=[\frac{e^{a^{L,1}}}{\sum_Ce^{a^{L,1}}},...,\frac{e^{a^{L,C}}}{\sum_Ce^{a^{L,C}}}]$
                      <SPAN>
    。$\frac{e^{a^{L,1}}}{\sum_Ce^{a^{L,1}}}$ : 데이터가 Class 1에 속할 확률
                        <span>
    。 해당 값이 가장 크면 입력값 $X_i$는 숫자 1일 확률이 가장 높다.
                          <span>
   ▶  이렇게 **`Neural Network` 모형을 정립 시 모형의 성능을 증대하기 위해 `Loss Function`을 통해 예측지와 정답치의 차이를 최소화하도록 모형을 훈련하여 fitting.**
          >> `MNIST` : 손글씨 숫자 이미지 데이터셋
          ![](../images/8cd7705d0b413097aff327cc2e0b89585514c1755e9acd7fcd0bebc3dd2e79e9.png)
          。train : 60000장 , test : 10000장, 이미지크기 : 28*28 = 784pixel 
          。이미지를 구성하는 784개의 각 픽셀은 $[0,255]$ 사이의 정수로 구성된 흑백채널.
          ▶ 0 : Black, 255 : White
          <span>
          。Label ( = Class ) = $[0 , 9]$까지의 정수
          ▶ 10개의 Class
