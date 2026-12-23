---
title: 딥러닝 - Recurrent Neural Network
date: 2025-06-04 20:24:32 +0900
categories:
- 시립대-딥러닝
tags: []
permalink: /posts/recurrent-neural-network-ac789b8802de/
math: true
render_with_liquid: false
velog_id: 4bfa64c0-f59b-4647-bf86-fb980e6a0066
last_modified_at: 2026-06-27 20:32:50 +0900
---

> **`RNN`을 사용하는 이유?**
>- **기존 `FNN 구조`의 문제**
。다양한 `Domain`에 적용하기에 기존 `FNN  구조`는 학습은 가능하더라도 성능상에 한계가 존재.
▶ `시계열 데이터`의 경우, 시간에 따라서 `데이터 변화`를 관측하므로 사용된 `NN`을 재활용할 필요가 있어서 `RNN`을 사용
>> **기존 `FNN`의 한계 : `Temporal Modeling`**
。`시계열 Dataset`의 `Sequence` 중 `현재 시점` ( `t` )의 `데이터`를 `FNN`에 Input하여 `Feed Forward`를 수행 시 `현재 시점` ( `t` )의 output을 도출.
<SPAN>
。`FNN`의 경우 다음 `t+1` 시점의 `데이터`를 input 시 `t`시점과 `t+1`시점의 `두 시점` 간 `입력층`과 `은닉층`의 **`temporal modeling`**( = `시간관계 모델링` )이 존재하지 않음.
  ▶ `시계열데이터`는 서로 `시간축` ( `t` )에 대해 `상관관계`가 존재하는데, `FNN`상에서는 이러한 `temporal modeling`이 존재하지 않아서 `학습된 FNN 모형`은 `시계열 특징`을 제대로 반영하지못해 성능이 저하.
<br>
>>- **`Feed Forward`** : 
`입력층`에서 데이터가 입력되고, `은닉층`을 거쳐서 `출력층`으로 `출력값`을 보내는 일련의 과정
![](/assets/images/velog/33800986c0f261f93ffe389b23b17925bff33eb5632947ece05059f8a8fd47e6.png)
>- <BR>
  <br>
  >- **`시계열 데이터` ( `time-series data` ) 특화**
  。`시계열 형태`의 데이터를 기반으로 `Task` 수행 시 `RNN`이 필요
  <span>
  。기존의 `FNN` 또는 `CNN`으로 수행한 이미지데이터셋은 **`single time point`**로서 `동일시점`에서 수집된 데이터.
▶ **`RNN`**의 경우 `텍스트 데이터`, `이미지 데이터` 등을 `시계열` 형태로 각각 다른 시점에서 수집된 데이터를 활용 시 활용되는 방식.
    >> **`시계열 데이터` ( `time-series Data` )**
    。특정 시간간격( ex. `0.001`초 )으로 수집되어 **`시계열`** 형태로 존재하는 `Data Point`들의 `Sequence`
    ▶ 각 `시계열 데이터`들은 서로 특정시점 `t`와 `t+1`간 `상관관계`가 존재.
![](/assets/images/velog/d0599e2e3543f85a703ab8f663fa3c6f0f589f411be5064af18933eef2c0bc5b.png)
   。주로 `데이터`의 `시간`에 따른 변화를 `Tracking`하는 `Task`에서 주로 활용됨
      ▶ `Trend Analysis` / `Forecasting` / `Casuality Analysis`
  <span>
    。`Data Point` ( = `Observation` ) : `DataSet`에 속해있는 관측치
   。`Sequence` : 시간 / 순차적 순서가 존재하는 연속적인 데이터의 집합 ( Set )
 ▶ `Data Point` $\in$ `Sequence`  
 ![](/assets/images/velog/e1c53a241eee41932d192387e81b7b20356398365c969df06a96d2eb8fed7701.png)
 ▶ `Column` : `Sequence` / `Row` : `Data Point`
    
    
    
>**`RNN` ( Recurrent Neural Network )**
    。현 시점의 `은닉층`을 구현 시 이전 시점의 `은닉층`을 추가반영.
    <span>
    。보통 `RNN` / `LSTM`의 활성화함수는 $tanh$ 함수를 사용
![](/assets/images/velog/be4782c81a6da70e19632d2d0763552e2677aa1e0262f501ea7a54f6f1a3191f.png)
![](/assets/images/velog/7795339d42c465fb1781f18d31212772cd3aee1f21dc219e1b24551474d4cd9a.png)
![](/assets/images/velog/922c0af4040347e1f1ce2cb3bb5e8ecd7f1c8cf197c0360a0648c135029efdcf.png)
     $h_{t+1}=\sigma(Wx_{t+1}+Uh_{t}+b)$
    $U$ : 이전 시점의 은닉층에서 현시점 은닉층으로 정보전달 시 가중치
    <span>
。기존 `FNN` 구조에서 `t+1`시점에서 은닉층을 구현하고자 `pre-activation` 시 추가적으로 이전 `t`시점에서 구현된 은닉층( $U^{1}*h^{t,1}(x)$ )의 정보를 반영 및 활성화하여 `t+1` 시점의 은닉층( $h^{t+1,1}(x)$ )을 도출.
    <SPAN>
▶ 해당 과정을 time interval 마다 반복( `Recurrent` )하여 데이터 시점 간 `Temporal Modeling`을 구현.
>- **`pytorch` 상 RNN 구조**
   `torch.nn.RNN` 모듈로 구현.
   ![](/assets/images/velog/bf19c0607d01f2a2fc2840c9329eccb600bc6982201b87931bf3c9393e7072e1.png)  
 。`input` : `input` 데이터 
   ▶ `tensor shape` : $(N,L,H_{in})$
                  $N$ : batch size
                  $L$ : sequence Length
                  $H_{in}$ : input size
      <span>
 。`output` : `output` 데이터
    ▶ `tensor shape` : $(N,L,H_{out})$ 
 $H_{out}$ : hidden size
       <span>
。$h_0$ : 최초 `hidden state`
 ▶ `tensor shape` : $($ Numlayers , $N$ , $H_{out}$ $)$
         <span>
 。$h_n$ : 마지막 `hidden state`
    ▶ `tensor shape` : $($numlayer , $N$ , $H_{out}$$)$
      <br>
 >- **Variants of RNN**
  。기존 `RNN` 구조에서 변형을 가한 형태.
      >>- **Bi-directional RNN**
![](/assets/images/velog/8ca49bbf8e03ba11920292e58de03ad17fb771e56a35d15461088fec0b887da5.png)
      。이전( `t-1` ), 이후 시점( `t+1` )의 은닉층 정보를 양방향으로 전달 및 전달받아서 활성화한 은닉층을 생성
      <span>
   $U_{1,R}$ : 이후 시점으로부터 전달되는 1번째 은닉층정보의 가중치 ▶ `from right`
   $U_{1,L}$ : 이전 시점으로부터 전달되는 1번째 은닉층정보의 가중치 ▶ `from Left`
      <br>
   >>- **Deep RNN**
   ![](/assets/images/velog/6ef73d63fbbf4c9400bd8a79769f0d3351680dbc737510f0007236d182845274.png)
        。은닉층을 추가적으로 쌓아서 `Complexity`한 은닉층 구조를 가진 `RNN`
        <span>
。 딥러닝에서 초기 은닉층의 경우 간략하게 전체적인 특징을 담은 Feature들로 구성되었다고하면, **은닉층이 Deep해질수록 중요한 의미를 갖는 특징을 담은 Feature로 구성되면서 성능이 좋은 `Hidden Layer`을 구축**이 가능하게하여 더 유의미한 결과를 도출
        <SPAN>
    。`Deep RNN`은 일반 `FNN`에 비해 Cost가 높고 구현이 복잡한 특징이 있으므로, 보통은 은닉층 구조를 2~3층으로 구성하여 충분히 질 좋은 Hidden Layer를 구축할 수 있다.
  >- <BR>
          <BR>
   >- **Types of RNN**
       。 `입력데이터 수` to `출력물 수`
      。`One to One`을 제외한 나머지 type들이 `RNN`에 속한다.
 ![](/assets/images/velog/65592af3527b9e3896cacd1dce25791cb5ba4d48c00a0a395d685186497f7c3f.png)
    ▶ `one to one` : 일반적인 `FNN`의 type.
   >>- **One to Many**
            。`RNN`에 1개의 데이터를 Input하여 여러개의 Output을 예측
            ex) `Image captioning`
            ▶ 이미지를 설명하는 문장을 생성
![](/assets/images/velog/e6bf756a6107f7644d3e9b353e77b158b0ec23fb5fac018e1f9a21ab3343de54.png)
▶ 단일 `Image` Data를 input하여 Output으로 복수의 글자를 추출
            <br>
    >>- **Many to One**
            。`RNN`에 여러개의 데이터를 Input하여 단일 Output을 예측
            ex) `Sentiment Analysis`( 감정분석 )
     ▶ 복수의 단어들을 통해 감정을 유추
        ![](/assets/images/velog/f506ded24ce205d05162f2a23c68360ee751194178310dc7ab7fd4ecaad6dcb9.png)
▶ 복수의 단어를 Input하여 Output으로 감정의 정도를 도출
          <br>
   >>- **Many to Many**
    。`RNN`에 여러개의 데이터를 input하여 여러개의 Output을 예측
   >>>- **`Time Delay`가 존재하는 경우**
    。모든 input data들이 input된 후 순차적으로 Output data들을 도출
            <span>
    **`Seq2Seq model`** :
              。`Time delay`가 존재하는 구조의 `RNN`
              ▶ 주로 `Sequence`를 input하여 output으로 `Sequence`를 출력
            <SPAN>
            ex) `machine translation`(기계번역)
            ▶ 입력된 단어들로 구성된 문장의 맥락을 분석 후 다른나라 언어의 단어들로 구성된 문장으로 번역
![](/assets/images/velog/b1df489cadcd424a5c56327c53bad086d1e6b4a7b88627050008810ccbb8a437.png)
            ▶ `Seq2Seq` : 복수의 단어로 구성된 문장을 입력하여 마지막 단어의 입력이 끝난 후 번역된 단어를 생성하면서 복수의 번역된 단어로 구성된 문장을 출력
              <br>
>>>- **`Time Delay`가 존재하지않는경우**
    。각각의 `input`이 들어오는 즉시 해당하는 output을 도출.
              <span>
ex) `sentence generations`( 문장생성 : `chatgpt` )
     。자연어처리 ( `NLP` )의 핵심 기술
    ▶ 특정 단어가 input되는 경우 해당 단어 다음에 오기 적합한 단어를 생성하는 과정을 반복하여 즉각적으로 문장을 도출
![](/assets/images/velog/ce7dae2e4c6d04d4e2571abdff0302d429a327cef7078d48f4a829fc2990bbad.png)
▶ 단어들을 input할때마다 가장 확률이 높은 단어들을 통해 문장을 생성하여 출력
>- <br>
                <br>
>- **RNN에서의 역전파알고리즘**
  。`RNN`은 `FNN`에 비해 시간적으로 연속되는 데이터 속성에 따른 추가적으로 반복( `Recurrent` ) 구조를 가지므로 역전파 알고리즘이 복잡함
>>- **`BTT`( Backprogation Through Time )**
 。`RNN`을 학습시키는 역전파 알고리즘 中 가장 통용되는 알고리즘 
   ▶ **이전 시점의 은닉층까지 모두 고려하여 역전파를 수행**하며 , 해당 알고리즘은 `pytorch`에 의해 구현되었으므로 직접 연산하여 도출할 필요는 없다.
                <SPAN>
。기존 `FNN`의 역전파 알고리즘이 `Layer`를 따라서 `gradient`를 역전파하였다면, **`RNN`의 경우 `Layer` 뿐만 아닌, `time step`를 따라서 이전시점의 `gradient`까지 모두 고려하여 `gradient`를 역전파**
   ▶ `RNN`의 경우 `FNN` / `CNN`와 달리 층이 깊으면 안된다.
                <SPAN>
![](/assets/images/velog/e4a836f240c59be3e02f8e389a00aedd740fc35ff6157857798a6eeca60f0b24.png)
  $H_t=\sigma (W_1X_t+U_1H_{t-1})$
                  <span>
 $O_t=W_2H_t$
                    <span>
   $l_t$ : $t^{th}$의 timestep일때 출력층의 손실함수값
                      <span>
           $W_2$에 대한 기울기를 도출하고자 역전파 시
                        <SPAN>
   $\displaystyle \frac{\partial l_t}{\partial W_2}=\frac{\partial l_t}{\partial o_t}*\frac{\partial o_t}{\partial W_2}$
![](/assets/images/velog/2e98342470c015462b736e2923a49c229420cb2483e8f0a713f48e5f74b72f45.png)
$U_1$에 대한 기울기를 도출하고자 역전파 시
                          <span>
$\displaystyle \frac{\partial l_t}{\partial U_1}=(\frac{\partial l_t}{\partial o_t}*\frac{\partial o_t}{\partial H_t}*\frac{\partial H_t}{\partial U_1})+(\frac{\partial l_t}{\partial o_t}*\frac{\partial o_t}{\partial H_t}*\frac{\partial H_t}{\partial H_{t-1}}*\frac{\partial H_{t-1}}{\partial U_1}) + ... + (\frac{\partial l_t}{\partial o_t}*\frac{\partial o_t}{\partial H_t}*\frac{\partial H_t}{\partial H_{t-1}}*\frac{\partial H_{t-1}}{\partial H_{t-2}}*\frac{\partial H_{t-2}}{\partial H_{t-3}}*...*\frac{\partial H_{1}}{\partial U_1})$
                            <span>
 ▶ **은닉층 $H_{t}$의 경우 $H_{t-1},...,H_{1}$까지의 이전 시점의 은닉층에 의해 생성된 것으로서 종속되어있으므로 역전파 시 이를 고려하여 미분한 `gradient`를 도출**
     <span>
$W_1$에 대한 기울기를 도출하고자 역전파 시
       <SPAN>
$\displaystyle \frac{\partial l_t}{\partial W_1}=(\frac{\partial l_t}{\partial o_t}*\frac{\partial o_t}{\partial H_t}*\frac{\partial H_t}{\partial W_1})+(\frac{\partial l_t}{\partial o_t}*\frac{\partial o_t}{\partial H_t}*\frac{\partial H_t}{\partial H_{t-1}}*\frac{\partial H_{t-1}}{\partial W_1}) + ... + (\frac{\partial l_t}{\partial o_t}*\frac{\partial o_t}{\partial H_t}*\frac{\partial H_t}{\partial H_{t-1}}*\frac{\partial H_{t-1}}{\partial H_{t-2}}*\frac{\partial H_{t-2}}{\partial H_{t-3}}*...*\frac{\partial H_{1}}{\partial W_1})$
         <span>
▶ $U$와 동일하게 $H_t$를 미분해야하는 상황이므로, 이전 시점의 은닉층 $H$까지 모두 고려.
 >- <br>
     <br>
  >- **시계열데이터 학습 시 `RNN`에서 발생하는 문제점**
           。`Information Loss` / `Gradient Vanishing`
           >>- **`Information Loss`**
    。너무 많은 활성화함수를 거쳐서 초기 과거시점에 입력된 데이터의 정보가 희석되어 손실이 되는 현상
             ▶ 초기 `time step`의 `input Data`의 Information은 학습이 진행되는동안 `RNN` 전체에서 반복하면서 전파되어야한다.
           <span>
    。`RNN`은 현 시점 기준으로 근접한 `near time step` 내에 존재하는 **`short-term dependencies`**에 대해서는 잘 확보할 수 있지만, 근접하지않은 `far time step`의 **`long-term dependencies`**에 대해서는 확보하기가 어렵다.
             <span>
 ex) `sentence generation task` 의 경우
![](/assets/images/velog/61437b62ea8a46f193f5decb2dca1089f01b30fa4d34d2c9099c0b4ac6e1c7a2.png)
    $x_1$ : dogs 
 $y_t$ : "Those **dogs** ate their food..... **they** were very happy." 일때
               <span>
        $y_1=\sigma(x_1)$
               $y_2=\sigma(\sigma(x_1))$
               $y_3=\sigma(\sigma(\sigma(x_1)))...$
               <span>
  ▶ 입력값으로 input 및 활성화하면서 Output을 도출하는 과정을 반복하면서 계속 activation이 수행되는 경우 초기 입력한 $x_1$ : **dogs** 에 대한 정보가 희석되면서 **they**로 도출됨
<br>
 >>- **`Gradient Vanishing` / `Gradient Exploding`**
                 <span>
。**`BTT`** 알고리즘을 통한 이전 시점의 은닉층의 `gradient`를 모두 고려하면서 역전파 시 `Gradient Vanishing`이 발생하여 `Gradient`가 급격하게 감소하거나 증가하는 현상을 의미. 
     ▶ **`CNN`**에서 `gradient` 값이 적고 층이 Deep하면서 역전파 시 `Gradient Vanishing`이 발생하여 Update가 수행되지 않는 현상과 동일
     <span>
 $h_t=tanh(Wx_t+UH_{t-1}+b)$
       ▶ 활성화함수로서 $tanh$를 사용. 
       <span>
 $\displaystyle \frac{\partial H_{T}}{\partial H_{t}}=\frac{\partial H_{T}}{\partial H_{T-1}}*\frac{\partial H_{T-1}}{\partial H_{T-2}}*...*\frac{\partial H_{t+1}}{\partial H_{t}}$
         <span>
。 $\displaystyle \frac{\partial H_T}{\partial H_{T-1}}=U*tanh'(Wx_T+UH_{T-1}+b)$
             <span>
。$\displaystyle \frac{\partial H_{T-1}}{\partial H_{T-2}}=U*tanh'(Wx_{T-1}+UH_{T-2}+b)$
               <span>
.....
                 <span>
。$\displaystyle \frac{\partial H_{t+1}}{\partial H_{t}}=U*tanh'(Wx_{t+1}+UH_{t}+b)$
         <span>
따라서. $\displaystyle \frac{\partial H_{T}}{\partial H_{t}}=	U^{T-t}*\prod^T_{i=t+1}\ tanh'(Wx_i+UH_{i-1}+b)$
           <span>
▶ $U$ , $tanh'$ 가 누적곱되면서 $U$ , $tanh'$ 값이 너무 작은 값일 경우, 점점 작아져서 `vanishing`되고, $U$ , $tanh'$ 값이 너무 큰 값일 경우, 점점 커져서 `Exploding`.
>>> **$tanh$를 $RNN$에서의 활성화함수로 활용하는 이유?**
>>>- **`sigmoid function`의 경우**
             <span>
 `sigmoid` : $\displaystyle g(x)=\frac{1}{1+e^{-x}}\in[0,1]$
             <span>
  $\displaystyle \frac{d}{dx}g(x)=g(x)(1-g(x)) \le \frac{1}{4}$
![](/assets/images/velog/798b015c220a22fc69ed8bedec7e00d57894ffe37083752cffc47ae0e1999179.png)
。 `Sigmoid` 함수의 `Gradient`( $\displaystyle \frac{d}{dx}g(x)$ )의 경우 $\displaystyle g(x)=\frac{1}{2}$에서 최댓값 $\displaystyle \frac{d}{dx}g(x)=\frac{1}{2}(1-\frac{1}{2})=\frac{1}{4}$이 도출.
               <span>
 ▶ `sigmoid` 함수의 `Gradient`의 최댓값은 $\displaystyle \frac{1}{4}$이며 대다수의 도출되는 `Gradient`는 해당 값보다 작기 때문에 `Gradient Vanishing`에 취약
    <br>
 >>>- **`tanh function`의 경우**
           <span>
`tanh` : $\displaystyle g(x)=\frac{e^{2x}-1}{e^{2x}+1}\in [-1,1]$
             <span>
 $\displaystyle \frac{d}{dx}g(x)=1-g(x)^2\le 1$
 ![](/assets/images/velog/f0a178db206ffe16b5763540b287c264bd0d0b14c8dfa0914c2514c922204bda.png)
。`tanh` 함수의 `Gradient`의 경우 최댓값은  $g(x)=0$에서 $\displaystyle \frac{d}{dx}g(x)=1-0^2=1$이 도출.
               <span>
    ▶ `sigmoid`의 `Gradient` 최댓값 $\displaystyle \frac{1}{4}$보다 `tanh`의 `Gradient` 최댓값이 4배 더 크므로, `Gradient` 값의 크기가 크기때문에 **`tanh` 함수가 `sigmoid`에 비해 `Gradient`의 누적곱으로 발생하는 누적곱으로 발생하는 `Gradient Vanishing` 문제를 보다 더 완화시킬 수 있다**
   