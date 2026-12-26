---
title: 딥러닝 - Seq2Seq Model , Attention Mechanism , Transformer
date: 2025-06-08 17:40:32 +0900
categories:
- 시립대-딥러닝
tags: []
permalink: /posts/seq2seq-model-attention-mechanism-transformer-73d7f327f60c/
math: true
render_with_liquid: false
velog_id: a8d2ac32-bd78-4d90-81b3-994a2de34e9e
last_modified_at: 2026-12-16 15:02:04 +0900
image:
  path: /assets/images/velog/153081e334f6d6ac5e275c66d1f577c506b56c4c39e774220b94f69352177635.png
---

> **Recap : 기존 `RNN` Type 中 `Many to Many`에서 Time-Delay가 존재하는 경우**  
> 。모든 input data들이 input된 후 순차적으로 Output data들을 도출
>
> **`Seq2Seq model`** :  
> 。`Time delay`가 존재하는 구조의 `RNN`  
> ▶ 주로 `Sequence`를 input하여 output으로 `Sequence`를 출력
>
> ex) `machine translation`(기계번역)  
> ▶ 입력된 단어들로 구성된 문장의 맥락을 분석 후 다른나라 언어의 단어들로 구성된 문장으로 번역
![](/assets/images/velog/b1df489cadcd424a5c56327c53bad086d1e6b4a7b88627050008810ccbb8a437.png)
            ▶ `Seq2Seq` : 복수의 단어로 구성된 문장을 입력하여 마지막 단어의 입력이 끝난 후 번역된 단어를 생성하면서 복수의 번역된 단어로 구성된 문장을 출력

> **`Seq2Seq` Model( Sequence-to-Sequence )** :  
> 。`Encoder`와 `Decoder`를 포함하는 `LSTM`구조를 가진 `Many to Many` `Type`의 Model
>
> > **`Encoder`**  
> > 。`Input Sequence`를 설정된 Size로 `Context-Vector`로서 압축  
> > 。**`Context-Vector`** : `Encoder`가 `Input Sequence`를 처리 후 Output으로서 생성하는 고정된 크기의 `Vector`  
> > ▶ `Decoder`는 `Context-Vector`를 기반으로 `initial state`로 활용하여 `Output Sequence`를 생성
>
> > **`Decoder`** :  
> > 。이전 `Output Sequence`를 고려하여 새로운 `Output Sequence`를 생성  
> > 。**`Teacher Forcing`** : `Decoder`가 `Output`을 예측 시 `Model`이 예측한 `output` 대신 정답지 `Groundtruth`를 `Decoder`의 다음 입력으로 전달하는 기법  
> > ▶ 초기부터 `Decoder`가 정확한 `Output`을 도출하는것은 어려우므로, 실제 `groundtruth`를 `Decoder`의 다음 input으로 전달하여 학습이 안정적으로 이루어지도록 함.
>
> > **Seq2Seq 원리**
> >
> > ![](/assets/images/velog/18aad74e9f31be9f46fab140155341b816bb55635c047bd0cc5a376074c5ff64.png)
> >
> > 。각각의 `Encoder`와 `Decoder`는 해당 역할을 수행하는 `LSTM`들을 의미
> >
> > 。input으로 전달될 각 단어들은 컴퓨터가 인식하기위해 `Vector`로 `Embedding`하여 `Encoder`의 `LSTM`으로 전달
> >
> > 。`Encoder`는 임베딩되어 input된 `input sequence`들이 순차적으로 다 input 된 경우 `Context Vector`로 압축하여 출력
> >
> > 。`Decoder`의 `LSTM`은 `Context Vector`와 `groundtruth` ( = "je suis etudiant" )를 입력받아서 번역을 수행하여 새로운 `Output Sequence`를 생성  
> > ▶ `Decoder LSTM`은 `<sos>` : start of signal 을 input 받아 번역을 시작  
> > ▶ **`Decoder LSTM`은 `Context Vector`를 기반으로 이전 Step의 `LSTM`이 생성한 `output`을 반영하여 새로운 `Output Sequence`를 순차적으로 생성**  
> > ▶ 이때, 초기 `Decoder LSTM`은 학습이 안된 Model이므로 해당 output을 다음 `LSTM`으로 전달하는 대신 실제 `groundtruth`를 전달하는 **`teacher forcing`** 방식을 활용.
> >
> > 。모든 번역과정이 완료된 경우 `<eos>` : end of signal를 전달하여 `eos` 이전의 모든 단어를 문장으로 취합하여 번역이 수행된 문장으로 설정.
> >
> > > **Embedding**  
> > > 。단어, 문자 등의 이산(`discrete`) 데이터를 `Model`이 이해하도록 고정된 차원의 실수 Vector로 변환하여 벡터공간으로 표현하는 방법
> > >
> > > 。단어 간 문법/의미의 유사성을 Vector의 거리/방향으로 표현  
> > > ex)  
> > > cat : [0.8, -0.3, 0.5]  
> > > dog : [0.9, -0.2, 0.6]  
> > > cow : [0.2, -0.5, 0.7]  
> > > ▶ `One-hot encoding`보다 훨씬 작은 차원으로 정보 표현이 가능.
> > >
> > > 。`Text`에서 `Vector`로 임베딩하는 경우 `word2vec` , `Glove` , `FastText` 등이 존재
>
> > **`Seq2Seq` Model의 한계**  
> > **사전설정**  
> > 。각각의 `Encoder` 역할의 `LSTM`이 생성하는 `hidden state` : $h_1,...,h_N$  
> > ▶ $N$ : `Input Sequence`의 요소 수
> >
> > 。각각의 `Decoder` 역할의 `LSTM`이 생성하는 `hidden state` : $s_1,...,s_T$  
> > ▶ $T$ : `Decoder`가 번역한 전체 문장의 수
> >
> > 。`Encoder`로 부터 도출된 `Context Vector` : $a$로 정의  
> > ▶ `Encoder`의 마지막 `hidden state`는 모든 `input sequence`를 요약하므로 $h_N=a$
> >
> > > **병목현상 ( Context Bottleneck )**
> > >
> > > ![](/assets/images/velog/d7b525fb6c9d66be7eb5b865ed8a62bbe5a6b82b6584a56a79cb6cb6c691df32.png)
> > >
> > > 。 `Context Vector`( $a$ )를 통해 `Decoder`의 `hidden state` 생성 시 $s_1$만 직접적으로 $a$가 활용되고, $s_2,...$ 이후는 병목으로 인해 직접적인 연결이 없는 현상
> > >
> > > 。 잘 구축된 `Context Vector`를 처음 $s_1$ 생성시에만 사용하고 나머지 `hidden state` 생성 시 직접적으로 사용하지않는 단점 존재.
> > >
> > > 。 **각각의 `Decoding Step`( $t$ ) 후 `Decoder`의 `hidden state` 생성시마다 해당 시점의 Context Vector ( $a_t$ )를 새로 생성하여 직접 연결**  
> > > ▶ $a_1$으로 연결된 $s_1$ 생성 후 $a_2$를 새로 생성하여  $s_2$를 생성하는 과정을 `Decoding Step`마다 반복
> >
> > > **정보손실 ( Information Loss )**
> > >
> > > ![](/assets/images/velog/e872a1b807e70d475a5b0139bf1e2791bbe96ae043d4b37788fbbd9765d7aa78.png)
> > >
> > > 。`Enocder`의 `hidden state`를 통해 `Context Vector` ($a$) 생성 시  
> > > $a=h_N$에 의해 마지막 $h_N$만 직접적으로 연결되어 있고 $h_1,...h_{N-1}$과는 직접적인 연결이 없어 초기 `hidden state` (ex : $h_1$)의 정보가 희석이 된 현상
> > >
> > > 。`LSTM`에 의한 `Cell State`를 도입하더라도 `Context Vector` 기준 $h_N$보다는 $h_1$의 정보가 적게 고려가 되었으므로 정보가 많이 손실.
> > >
> > > 。$h_N$ : `information Loss`가 적용된 모든 `hidden state`를 포함
> > >
> > > 。 **`Context Vector` 생성 시 `Encoder`의 모든 `hidden state`를 직접적으로 포함하도록 설정( `Attention Mechanism` )**
> > >
> > > $a&#95;t=a&#95;1&#42;h&#95;1+...+a&#95;N&#42;h&#95;N$
> > >
> > > $a_t$ : **`Attention Value`** : `attention score`를 반영한 모든  
> > > `Encoder hidden state`를 포함하는 `Context Vector `           <span>  
> > > $a_i\ \ i=[1,N]$ : **`Attention Score`** :
> > >
> > > 각 `hidden state` $h_i$의 유사도 가중치  
> > > ▶ $\sum^N_{i=1}a_i=1$  
> > > $t$ : `Decoding Step`
> > >
> > > ▶ `Decoding Step`( $t$ )을 기준으로 `Encoder`를 구성하는 모든 `hidden state`( $h_i$ )의 `attention score`( $a_i$ )를 매번 Update 및 반영해서 취합하여 $t$에 적합한 `Attention Value`( $a_t$ ) 생성.
> > >
> > > ▶ `Decoder`의 `Decoding Step` 시점에 적합한 `Context Vector`를 생성하여 추가적으로 **병목현상** 방지.
> > >
> > > ▶ `attention score` $a_i$의 경우 `similarity`를 기준으로 결정되며 $\sum^N_{i=1}a_i=1$을 만족  
> > > ex) `<sos>`를 통해 신호를 전달 후 `Decoder`에서 `Decoding Step` $t$에서 $s_t$ `hidden state` 생성 시 $s_t$를 모든 `encoder hidden state` ( $h_1$, $...,$ $h_N$ )까지 전부 비교 후 **비슷한 $h_i$에 대해 가중치( $a_i$ )를 높이는 방식**으로 가중치를 조절하여 `Attention Value` $a_t$를 생성 후 `Decoding Step` $t+1$에서 $s_{t+1}$ 생성 시 직접적으로 반영하도록 설정
> > >
> > > 이때, `Attention Score`를 통해 취합된 `Context Vector`( $a_t$ )를 `Attention Value`라고 지칭하기도하며, $a_t$의 가중치 $a_i$를 `attention score`라고 지칭.

> **Attention Mechanism** :  
> 。 `Decoder`가 `Decoding Step`에 따른 각각의 `Output Sequence`를 생성 시 해당 `Decoding Step`에 따른 `Encoder`의 특정 `Input Sequence`에 집중할지 결정하는 Mechanism
>
> 。`Seq2Seq Model`의 **병목현상**과 **`Information Loss`**를 방지하기위해 각 `Decoding Step` $t$ 마다 생성된 $s_t$와 가장 유사도가 높은 `Encoder`의 $h_i$에 대해 높은 `attention score`를 부여한 `Attention Value` $a_t$를 생성.
>
> $a&#95;t=<s&#95;t,h&#95;1>&#42;h&#95;1+...+<s&#95;t,h&#95;N>&#42;h&#95;N$
>
> ▶ Attention Score : $<s_t,h_i>=a_i$로서 `Dot-Product Attention` 기법등 으로 산출.
>
> > **`Attention Mechanism`에서 활용되는 용어**
> >
> > > **Key / Query / Value**
> > >
> > > > **Query( $Q$ )**  
> > > > 。`Sequence`의 다른 element간의 `relevance` 또는 `similarity`를 산출하도록 중요도의 기준으로 활용하는 element  
> > > > ▶ 어떤 정보를 참고할지를 설정
> > > >
> > > > 。현재 `Decoding Step`의 `Decoder`의 `hidden state` 를 의미.  
> > > > ▶ `Self Attention`에서는 자기 자신을 의미
> > >
> > > > **Key ( $K$ )**  
> > > > 。`Encoder`의 모든 `hidden state` ( $h_i$ )  
> > > > ▶ `Similarity` 등을 통한 중요도를 판단하고자 `Query`와 비교되는 대상을 의미
> > >
> > > > **Value ( $V$ )**  
> > > > 。`Key`( $h_i$ )와 `Query`( $s_t$ ) 간의 산출된 `Attention Score`가 실제로 적용되는 실제  `hidden state`( $h_i$ )
> > > >
> > > > 。 **`Query`와 `Key`는 실제로는 동일하지만 의미상으로 활용시점에서 차이 존재**  
> > > > ▶ `Key`는 비교대상이 되는 `encoder`의 모든 `hidden state`를 의미하면, `Value`는 산출된 `Attention Score`가 실제 적용되는 `encoder`의 `hidden state`을 의미
> >
> > > **Attention Score** $<s_t,h_i>$ or $a_i$ :  
> > > 。`Query`( $s_t$ )와 `Key`( $h_i$ ) 사이 `Similarity`를 계산한 가중치.  
> > > ▶ `Decoding Step`( $t$ )을 기준으로 생성된 **$s_t$와 가장 유사한 $h_i$에 대해 해당하는 attention score( $a_i$ )에 높은값을 부여**
> > >
> > > 。 매 `Decoding Step`( $t$ )마다 `Encoder`는  `Attention Score` 기반으로 $h_i$들의 가중합을 통해 `Attention Value`( $a_t$ )를 구축.
> > >
> > > 。`attention score`( $a_i$ )는 `softmax function`을 통해 산출되며  $\sum^N_{i=1}a_i=1$를 만족.
> >
> > > **Attention Distribution $a^t$**  
> > > 。`Attention Score`로 구성된 Vector에 대해 `softmax function`을 적용한 확률분포  
> > > ▶ `Softmax`를 통해 $sum(a^t)=1$이 되는 확률분포 구축.
> >
> > > **Attribution Value $a_t$**  
> > > 。`Attention Score`를 적용한 `Encoder`의 `hidden state`를 가중합한 `Context Vector`
> > >
> > > ▶ 일반 `Seq2Seq Model`의 `Context Vector` : $a=h_N$  
> > > ▶ `Attention` 적용한 `Seq2Seq Model`의 `Attention Value`:  
> > > $a&#95;t=a&#95;1&#42;h&#95;1+...+a&#95;N&#42;h&#95;N$
>
> > **Attention Mechanism 원리**  
> > 。하단의 과정을 `Attention Mechanism`이라고 한다.  
> > 。`Encoder`의 `hindden state` : $h_i$ , $i=[1,N]$  
> > 。`Decoding Step`( $t$ ) 시점 `Decoder`의 `hidden state` : $s_t$
> >
> > > **Calculation Attention Score** ($a_i$)
> > >
> > > ![](/assets/images/velog/04e6f867c716c70f6c5dec09a082df56e63ff9f2c7e3e3e3a99cab609f7ae8a7.png)
> > >
> > > 。`Dot-Product Attention` 기법을 통해 $h_i$와 $s_t$의 행렬곱으로 실수 `Attention Score`를 산출  
> > > ▶ 다른 기법으로도 `Attention Score`의 산출이 가능
> > >
> > > 。$s_t$ , $h_i$는 반드시 동일한 차원을 가져야한다.
> > >
> > > $score(s_t,h_i)=s_t^Th_i\in \R$  
> > > ▶ `Decoding Step` $t$에서 $h_i$의 `Softmax`를 적용하지 않은 attention score
> > >
> > > 。이때 $h_i$ , $i=[1,N]$의 모든 attention score를 포함하는 Vector를 $e^t$라고 선언.
> > >
> > > $e^t=[s_t^Th_1,s_t^Th_2,...,s_t^Th_N]\in \R^N$
> >
> > > **Calculation Attention Distribution** ( $a^t$ )
> > >
> > > ![](/assets/images/velog/93bd0b0d5945309bb3ae8608b153fb5a939b0de2016952097d3c50bc9691a5e8.png)
> > >
> > > 。`Attention Score`로 구성된 Vector $e^t$에 대해 `softmax function`을 적용한 **`Attention Distribution` ( $a^t$ )**를 구축  
> > > ▶ $sum(a^t)=1$이 되는 확률분포 구축.
> > >
> > > $\displaystyle a^t=softmax(e^t)=[\frac{e^{s_t^Th_1}}{\sum_i^Ne^{s_t^Th_i}},\frac{e^{s_t^Th_2}}{\sum_i^Ne^{s_t^Th_i}},...,\frac{e^{s_t^Th_N}}{\sum_i^Ne^{s_t^Th_i}}]$
> > >
> > > ▶ $a^t$의 각 element는 `encoder`의 각 $h_i$의 attention score ( $a_i$ )
> >
> > > **Calculate Attention Value ( $a_t$ )**
> > >
> > > ![](/assets/images/velog/25eaf3880ea15d4f1b71a365135476fd1c82ff3efceff0c5700c47c19455d48c.png)
> > >
> > > 。$a^t$를 구성하는 `Attention Score`를 `Encoder`의 `hidden state`에 적용하여 가중합한 `Context Vector`를 도출
> > >
> > > $\displaystyle a&#95;t=\sum&#95;{i=1}^Na&#95;i^th&#95;i=\frac{e^{s&#95;t^Th&#95;1}}{\sum&#95;i^Ne^{s&#95;t^Th&#95;i}}&#42;h&#95;1+...+\frac{e^{s&#95;t^Th&#95;N}}{\sum&#95;i^Ne^{s&#95;t^Th&#95;i}}&#42;h&#95;N$
> >
> > > **predict output**
> > >
> > > ![](/assets/images/velog/a5171f7fe17c71b50a336e6bf32a8fbe2d562524f3092650cf88ba213394ae21.png)
> > >
> > > 。`Decoder`에서 `Attention Value` $a_t$와 `Decoding Step`( $t$ )의 `Decoder hidden state` $s_t$를 `Concatenate`한 Vector $v_t$를 생성  
> > > $v_t=[a_t;s_t]$
> > >
> > > ▶ $v_t$를 `MLP`를 통한 `FNN`과 `softmax`를 적용하여 최종적으로 도출될 유추가능한 모든 단어 중 다음번 단어로 적합한 가장 확률이 높은 단어를 `Output Sequence`로서 예측
>
> > **Attention Score 산출법**
> >
> > 。$a&#95;t=<s&#95;t,h&#95;1>&#42;h&#95;1+...+<s&#95;t,h&#95;N>&#42;h&#95;N$ 에서  
> > Attention Score $<s_t,h_i>=a_i$ 산출 시 사용하는 기법
> >
> > 。`Scaled Dot-Product Attention`를 가장 많이 사용
> >
> > > **Dot-Product Attention ( = Multiplicative Attention )**
> > >
> > > $score(s_t,h_i)=s_t^Th_i$
> > >
> > > 。$s_t$ , $h_i$는 반드시 동일한 차원을 가져야한다.  
> > > 。$s_t$ , $h_i$ 외에 추가로 학습해야할 `weight params`가 없는 이점이 존재한다.
> > >
> > > **`hidden state`의 차원이 클 경우, 좋은 성능을 보이기 어렵다**  
> > > 。 $score(s_t,h_i)$ 값 크기는 `hidden state` $h_i$의 차원 ( = $s_t$의 차원 )에 의해 결정되며 $s_t$의 차원이 클 경우, `dot product`을 통해 매우 큰 값이 도출.  
> > > ▶ 이후 $softmax$ 함수를 적용하여 `exp`를 통해 값의 크기를 증대시킨 후 $sum(a^t)=1$으로 구축 시 **특정값만 이상치로서 굉장히 크고 나머지는 매우 작게 차이가 발생**하는 불균형이 발생됨.
> >
> > > **Scaled Dot-Product Attention**
> > >
> > > $\displaystyle score(s_t,h_i)=\frac{s_t^Th_i}{\sqrt{n}}$  
> > > $n$ : `hidden state`의 차원 ( = $h_i$의 차원 )
> > >
> > > 。`Dot-Product Attention`의 높은 `hidden state`차원에 따른 성능하락의 문제를 극복하기 위해 **기존 `Dot-Product Attention`의 산출값에서 `hidden state`의 차원으로 나눠서 Scailing을 적용.**  
> > > ▶ 값이 폭증하는것을 방지
> > >
> > > 。`Dot-Product Attention`과 동일하게 $s_t$ , $h_i$ 외에 추가로 학습해야할 `weight params`가 없는 이점이 존재하므로 **가장 많이 사용하는 방식**
> >
> > > **Bilinear ( Concat ) Attention**
> > >
> > > $score(s_t,h_i)=s_t^TW_ah_i$  
> > > $W_a$ : 학습되는 가중치 매개변수 행렬
> > >
> > > `hidden state` $s_t$ , $h_i$ 사이 가중치 행렬 $W_a$를 삽입하여 학습하여 좋은 `Task` 성능을 낼 수 있는 `Attention Score`가 될 수 있도록 `Optimize`.
> >
> > > **Multi-Layer( General ) Attention**
> > >
> > > 。가중치매개변수가 2개인 경우
> > >
> > > $score(s_t,h_i)=W_a^Ttanh(W_b*[s_t;h_i]])$  
> > > $[s_t;h_i]$ : $s_t$와 $h_i$를 `concatenate`
> > >
> > > $or$
> > >
> > > 。가중치매개변수가 3개인 경우  
> > > $score(s_t,h_i)=W_a^Ttanh(W_bs_t+W_ch_i)$
> > >
> > > $W$ : 학습되는 가중치 매개변수 행렬

> **Transformer**  
> 。 기존 모형의 `Recurrence`를 완전히 제거하고, 문맥적정보( `Contextual Information` )를 찾기위해 **`Attention Mechanism`과 `Self-Attention Mechanism`**을 활용하는 `Seq2Seq Model`
>
> ![](/assets/images/velog/153081e334f6d6ac5e275c66d1f577c506b56c4c39e774220b94f69352177635.png)
>
> 。`Transformer` = `Encoder` + `Decoder`
>
> ![](/assets/images/velog/8e0a2952abb8486c0a6b0bf9660888553b2c34088a99878c8a9937116b739a18.png)
>
> 。`Transformer`의 `Encoder` or `Decoder`= `Attention` + `Positional Encoding` + `Feedforward Neural Network`  
> ▶ 여러개의 `LSTM` 대신 단일 `FNN`으로 구성  
> ▶ `Transformer`는 `Sequence`가 아닌 단일 `Embedding Vector`를 Input 받으므로, `LSTM`이 아닌 `FNN`을 사용.
>
> > **`Attention is All you need`**  
> > 。2017년에 `Transformer` 구조를 처음 발표한 구글브레인의 논문
> >
> > 。과거 특징전달( `transduction` ) 용도의 딥러닝 모형의 경우 전통적인 `RNN` / `CNN` 모형을 주로 활용했으며 성능 향상을 위해서도 `Attention mechanism`을 활용한`Encoder` & `Decoder`를 활용한 `RNN` / `CNN` 모형을 활용
> >
> > 。해당 논문은 온전히 `Attention Mechanism`에 집중한 단순한 모형인 **`Transformer`**를 제안  
> > ▶ `Transformer`는  `LSTM`으로 구성된 `Encoder` & `Decoder`와 기존 모형의 `RNN` , `CNN` 등의 구조와 관련이 없다.  
> > ▶ 해당 논문을 기점으로 `Attention Mechanism`을 활용하는 딥러닝 모형은 대부분 `Self Attention` 방식은 채택하게됨.
>
> > **기존 `Seq2Seq Model` 대비 `Encoder` / `Decoder` 차이**  
> > 。  기존 `Seq2Seq Model`의 `Encoder` / `Decoder`와 역할만 동일하고 실질적인 `Model` 구조 자체는 크게 다르다  
> > ▶ `Transformer`는 `Sequence`가 아닌 단일 `Embedding Vector`를 Input 받으므로, `LSTM`이 아닌 `FNN`을 사용.
> >
> > ![](/assets/images/velog/1ce087b79f193810d904b29590f3a2fc1231a7442036f2e445204ba298c92daf.png)
> >
> > > **`Conventional Seq2Seq Model`의 `Encoder` / `Decoder`**  
> > > 。`Encoder` / `Decoder`는 다수의 `LSTM`으로 구성됨  
> > > ▶ `Sequence`의 element를 각 `LSTM`에 input하여 `Context Vector`를 구축하는 방식
> >
> > > **Transformer의 `Encoder` / `Decoder`**  
> > > 。 `Encoder` / `Decoder`는 하나의 `FNN` 구조로 구성.  
> > > ▶ `Encoder`에서는 `Sequence`의 element들을 `Self-Attention`을 통해 하나의 `Attention Value`로 변환하여 `Encoder FNN`을 통해 `Context Vector`를 생성하여 `Decoder`로 전달  
> > > ▶ **Information Loss 문제 해결**
> >
> > > **`Embedding Vector` 이점**
> > >
> > > > **Information Loss 제거**
> > >
> > > > **병렬화(parallelization)에 의한 빠른연산이 가능**
>
> > **일반 `Seq2Seq Model`의 한계**
> >
> > > **Sequential Processing**  
> > > 。각각의 `hidden state`는 이전 `hidden state`들의 정보만을 포함.  
> > > ▶ 과거의 `hidden state` 정보에 대해서만 의존하는 문제점
> >
> > > **Long-term Dependency**  
> > > 。현재 시점의 `hidden state`에서 너무 먼 초기 `hidden state`의 `input data`의 대부분의 information은 망각.
>
> > **`Seq2Seq Model` 간 `Context Vector` 생성 시 차이점**
> >
> > > **일반 `Seq2Seq Model`의 `Context Vector`**
> > >
> > > $a=h_N$
> >
> > > **`Attention Mechanism`을 적용한 `Seq2Seq Model`의 `Attention Value`**
> > >
> > > $a&#95;t=<s&#95;t,h&#95;1>&#42;h&#95;1+...+<s&#95;t,h&#95;N>&#42;h&#95;N$
> >
> > > **`Attention Mechanism`과 `Self-Attention Mechanism`을 적용한 `Transformer`의 `Attention Value`**  
> > > 。`Self-Attention`을 통해 각 `hidden state` $s&#95;t^&#42;$와 $a&#95;i^&#42;$를 도출 후 `Attention`을 통해 `Attention Value` 산출
> > >
> > > $a&#95;t=<s&#95;t^&#42;,h&#95;1^&#42;>&#42;h&#95;1^&#42;+...+<s&#95;t^&#42;,h&#95;N^&#42;>&#42;h&#95;N^&#42;$
> > >
> > > ▶ $h&#95;i^&#42;$과 $s&#95;t^&#42;$의 경우 `Self-Attention Mechanism`에 의해서 도출
> > >
> > > 。$h&#95;i^&#42;=<h&#95;i,h&#95;1>&#42;h&#95;1+...+<h&#95;i,h&#95;N>&#42;h&#95;N$
> > >
> > > 。$s&#95;t^&#42;=<s&#95;t,s&#95;1>&#42;s&#95;1+...+<s&#95;t,s&#95;t>&#42;s&#95;t$
>
> > **Self-Attention Mechanism**  
> > 。`특정 단어`가 이외 다른 `모든 단어`와 어떤 `관계`를 형성하고 있는지 한번에 계산하는 방식  
> > ▶ 。다른 `단어`( `element` )와의 `연관관계`를 `수치화`를 통해 계산하여 부여
> >
> > 。`Attention Mechanism`을 확장한 개념으로서 `Attention Calculation`에 활용하기 위한 `Source Sequence` , `Target Sequence`의 생성 시 둘 다 `input sequence`만을 반영 .  
> > ▶ 동일한 `Sequence`내에서 특정 element가 자신을 포함한 다른 모든 element간의 연관관계( `similarity` 등 )을 계산해서 정보를 가지는 방식
> >
> > 。**`input sequence`로서 문장을 입력 시 해당 문장을 구성하는 모든 단어에 대해 짝을 지어서 동일 문장의 단어 간의 상관성을 행렬로 도출하는 과정  
> > ▶ 다른 문장의 개입없이 온전히 입력된 문장에 대해서만 구성하는 단어 간 상관성을 도출하므로  `Self-Attention`이라고 지칭.**
> >
> > 。 특정 `Sequence`를 구성하는 각각의 `element`( $h_1,...,h_N$ )들은 `Sequence` 내 다른 모든 `element`에 대한 `attention weight`( $<h_i,h_1>,..,<h_i,h_N>$ )이 각각 존재.
> >
> > ex) $h&#95;i^&#42;=<h&#95;i,h&#95;1>&#42;h&#95;1+...+<h&#95;i,h&#95;N>&#42;h&#95;N$  
> > ▶ 각각의 `element`는 `Sequence` 내 모든 element에 대한 연관관계를 포함.

> > > **`Tranformer`에서의 `Self Attention`**  
> > > 。`Transformer`에 `Input Sequence`( `"I am a student"` )를 전달 시 각각의 단어 element를  `Embedding Vector`로 `Encoding`하여 ( $"I"$=$[1\ 1\ 1\ 1]$ )를 입력할 경우 `Self-Attention Mechanism`에 의해 `Sequence`의 `Embedding Vector`의 자신을 포함한 모든 `element`에 대한 `Attention Score`를 연산.  
> > > ▶ $score("I","I")$ , $score("I","am")$ , $score("I","a")$ , $score("I","student")$
> > >
> > > ▶ 해당 과정을 `Sequence`의 `Embedding Vector`를 구성하는 모든 단어에 대해서 반복
> > >
> > > ![](/assets/images/velog/db4e937e2dbac604562d0e7f8b838ec60857e0761afb5de9a2b74f41a71c8578.png)
> > >
> > > ▶ `Input Sequence` (`"I am a student"`)의 각 element를 `Embedding Vector`로 인코딩 후 각 단어의 `Embedding Vector`를 `Self-Attention` 시 `I`와 `Student`는 높은 상관성이 존재하는 것을 관측가능
>
> > **`Self Attention Mechanism` 원리**  
> > 。`Input Sequence`의 각 element를 `Encoding`한 `Embedding Vector`인 `Matrix` ( `"I am a student"` )를 Transformer에 전달 시
> >
> > ![](/assets/images/velog/eea6e2030edb348b4e2e9f16f3b129250b099df0d454ac40fd2860344c39f050.png)
> >
> > 。`Multi-Head Attention`으로서 3개의 `Head`를 통해 3개의 `Attention Value` 도출
> >
> > > **`Attention Score` 계산을 위한 $Q,K,V$ 도출**
> > >
> > > ![](/assets/images/velog/42d945c4cf22716556d3500cb45a37510a1d04401c1eb282116e895ab30e148d.png)
> > >
> > > 。단어 $"I"$의 인코딩된 임베딩벡터 $I_{Embedding}=[1,1,1,1]$ 일때,
> > >
> > > 단어 $I$의 `Attention Score` 계산을 위한 **각각의 임베딩된 Query( $Q$ ) , Key( $K$ ) , Value( $V$ ) Vector**를 각각 도출.  
> > > ![](/assets/images/velog/5fefd4e0ccc28e6f400b45a6af661e9b5bdc55c71570646f061d6e62dcba9356.png)  
> > > 각각의 가중치행렬 ($W^Q,W^K,W^V$)는 학습이 가능한 가중치행렬
。$W^Q$ : 특정 `Embedding Vector`를 `Query 
        <SPAN>Embedding Vector`로 Mapping 하기위한 가중치행렬
。$W^K$ : 특정 `Embedding Vector`를 `Key Embedding Vector`로 Mapping 하기위한 가중치행렬
 。$W^V$ : 특정 `Embedding Vector`를 `Value Embedding Vector`로 Mapping 하기위한 가중치행렬

   ▶ **해당 과정을 나머지 단어 `am` , `a` , `student`에 대해서 반복하여 각각의 $Q,K,V$ 도출**

> > > **`Attention Score` 산출**
> > >
> > > ![](/assets/images/velog/a37a0cd7ba40792f37a9eae3c350504345ebc81631364b90d3448cfe1ba6299f.png)
> > >
> > > 。 원본 `scaled dot-product attention`
> > >
> > > $\displaystyle score(s_t,h_i)=\frac{s_t^Th_i}{\sqrt{n}}$
> > >
> > > 。 **단어 $I$ , $I$의 $Q,K,V$ 대해 `scaled dot-product attention` 적용하여 $score("I","I")$ 도출 시**
> > >
> > > $\displaystyle score("I","I")=\frac{Q_{"I"}K^T_{"I"}}{\sqrt{d_k}}=\frac{\begin{bmatrix} 1&1&1&1 \end{bmatrix}*\begin{bmatrix}1\\0\\1\\1\end{bmatrix}}{\sqrt{4}}=\frac{3}{\sqrt{4}}=1.5$
> > >
> > > 。**`Sequence`를 구성하는 모든 단어에 대해 각각 `scaled dot-product attention`를 적용한 `Attention Score`의 matrix를 도출 시**
> > >
> > > $\displaystyle score(Q,K)=\frac{QK^T}{\sqrt{d_k}}$
> > >
> > > ![](/assets/images/velog/c7411eea87c045324e9eae5be827c825270260e9982d43582aa5985bb7d817d7.png)

> 。**이후 `Softmax` 함수 적용한 `Attention Distribution` 도출**
>
> $\displaystyle a=softmax(\frac{QK^T}{\sqrt{d_k}})$
>
> ![](/assets/images/velog/ad50fd69be2d8fa3f59a7ccbad088ba08322ea1a940c8ec07477ff55c9c4d405.png)
>
> 。`softmax`를 통해 $sum(score(Q,K_i))=sum(score(Q_i,K))=1$을 만족하는 확률분포를 구축  
> ▶ $"I"$는 $"student"$와 0.27만큼 유사한 `attention score`를 가진다
> >
> > > **`Attention Value` 도출**  
> > > 。 `Attention Value` = `Attention Mechanism`의 `Context Vector`
> > >
> > > ![](/assets/images/velog/e65316c80209ad88a52d16bf7fe72cd28e744e96f249c936c4bb1f60815c8639.png)
> > >
> > > $\alpha=a*V$
> > >
> > > 。도출된 `Attention Value`의 경우 `Positional Encoding`이 포함되어있음
> > >
> > > 。`Attention Distribution` $a$ 를 `Value Embedding Vector` $V$와 행렬곱하여 최종 `Attention Value` $\alpha$ 도출
> >
> > > **`Self Attention Mechanism`은 `Attention Value`는 `Attention Mechanism`에 의해 `Attention Value` ( $a&#95;t$ ) 도출 시 활용되는 $s&#95;t^&#42;$ , $h&#95;i^&#42;$ 산출 시 활용**
> > >
> > > `Attention Mechanism`에 의한 `Attention Value` $a&#95;t=<s&#95;t^&#42;,h&#95;1^&#42;>&#42;h&#95;1^&#42;+...+<s&#95;t^&#42;,h&#95;N^&#42;>&#42;h&#95;N^&#42;$
> > >
> > > ▶ $h&#95;i^&#42;$과 $s&#95;t^&#42;$의 경우 `Self-Attention Mechanism`에 의한 `Attention Value`로서 도출
> > >
> > > 。$h&#95;i^&#42;=<h&#95;i,h&#95;1>&#42;h&#95;1+...+<h&#95;i,h&#95;N>&#42;h&#95;N$
> > >
> > > 。$s&#95;t^&#42;=<s&#95;t,s&#95;1>&#42;s&#95;1+...+<s&#95;t,s&#95;t>&#42;s&#95;t$

> **Transformer 구조 및 원리**
>
> ![](/assets/images/velog/8e0a2952abb8486c0a6b0bf9660888553b2c34088a99878c8a9937116b739a18.png)
>
> 。`Transformer = Encoder + Decoder`의 구조로 구성.
>
> 。`Transformer`의 `Encoder` or `Decoder`= `Attention` + `Positional Encoding` + `Feedforward Neural Network`  
> ▶ 여러개의 `LSTM` 대신 단일 `FNN`으로 구성
>
> > **`Encoder`**  
> > 。 `Encoder`에서는 `Sequence`의 element들을 `Self-Attention`을 통해 하나의 `Attention Value`로 변환하여 `Encoder FNN`을 통해 `Context Vector`를 생성하여 `Decoder`로 전달
> >
> > ![](/assets/images/velog/723b49a508d7a6c475d5caa0042eef3f9ca54907ae216db109b0892863bff1ae.png)
> >
> > > **`Encoder` Input Embedding with `Positional Encoding`**
> > >
> > > ![](/assets/images/velog/6db74789f2bbc6939d17fc8f1e23eb4b591c52ddded899fd107687407d2e641d.png)
> > >
> > > > **`Input Embedding`** :  
> > > > 。문장 `Input Sequence`를 각 단어 element의 `Embedding Vector`로 `Encoding`  
> > > > ▶  문장 `Input Sequence`를 구성하는 각각의 단어 `element`들을 `512-dimensional embedding vector`로 각각 인코딩
> > >
> > > > **`Positional Encoding`** :  
> > > > 。문장 `Sequence`의 `Embedding Vector`에서 각 단어 element의 문장내의 위치를 지시하는 정보를 element의 `Embedding Vector`에 추가  
> > > > ▶ 문장 `Input Sequence`를 단일 `Embedding Vector`로 변환 시 각 단어 `element`들의 입력순서가 존재하지않으므로 `element`의 위치정의가 추가로 필요
> > > >
> > > > 。`Positional Encoding Matrix`( $PE$ ) 구현 시 $sin$ , $cos$ 등의 주기함수를 사용
> > > >
> > > > $\displaystyle PE(pos,2i)=sin(\frac{pos}{10000^{2i/d_k}})$
> > > >
> > > > $\displaystyle PE(pos,2i+1)=cos(\frac{pos}{10000^{2i/d_k}})$
> > > >
> > > > $pos$ : `sequence`에서 단어의 위치  
> > > > $i$ : `embedding`된 단어의 index $\displaystyle i=[0,\frac{d_k}{2}]$
> > > >
> > > > ![](/assets/images/velog/c07ec366a1552afac5482300ebd65eca6ee5699c1b0639de05d97f9394c32045.png)
> > > >
> > > > 。 `Sequence`의 각 element들을 512차원으로 인코딩된 `Embedding Vector`와 위치를 표현하는 $PE$를  결합하여 활용  
> > > > ▶ `Embedding Vector`와 $PE$를 결합하면서 더이상 512차원이 아니게됨.
> > >
> > > > **`positional encoding`이 중요한 이유?**
> > > >
> > > > 。  `RNN`의 경우 `Input Sequence`에 따른 각 element의 입력순서가 존재.  
> > > > 。`Transformer`의 경우 각 element들이 단일 `Embedding Vector`로서 한번에 input되므로 문장내 순서에 대한 정보가 존재하지않음.
> > > >
> > > > “The movie was **not** boring, but sound was terrible.”  
> > > > “The movie was boring, but sound was **not** terrible.”
> > > >
> > > > ▶ 문장의 단어 순서에 대한 정보가 없으므로, **not** 위치에 대한 변동이 발생하면서 문장 맥락이 뒤바뀜.
> >
> > > **Encoder Self-Attention**
> > >
> > > ![](/assets/images/velog/c2b3e315c27c3a443de9d8fcb0414efc2cbd7bfd361db27f877574e81592e7b4.png)
> > >
> > > ![](/assets/images/velog/6040b4bebe622012ea92c58309ebac615a4df86f1df382d66a01dbbcae5ecd3c.png)
> > >
> > > 。4개의 단어 element의 `embedding vector`를 **`Multi-Head Attention`**을 통해 4개의 `Head`로 분산 및 각각 `Self-Attention`을 수행하여 각각의 `Attention Value`를 도출 후 `Concatenate`한 최종 `Attention Value`를 도출.  
> > > ▶ 각 `Head`에서  $Q,K,V$와 `attention distribution`( $a$ )을 계산 및 `attention value` ( $\alpha=a*V$ ) 각각 도출 후 `Concatenate`
> > >
> > > 。`Embedding Vector`를 `Head`로 분산하여  `Self-Annotation`을 적용하면서 병렬처리하고 각각의 `Head`의 $Q,K,V$와 **`Attention Value`의 차원이 작아지면서 연산이 빨라짐**
> > >
> > > 。각각의 `Head`에서 도출된 `Attention Value`를 `Concatenate`하면서 **각 `Head`에서 관측된 다양한 상관관계를 포함하는 최종 `Attention Value`를 획득**
> >
> > > **`Multi-Head Attention`**  
> > > 。`Transformer`의 핵심 요소로서, 문장의 다양한 의미적 관계를 포착하기위해 **`Self-Attention`을 복수의 `Head`로서 병렬로 실행함으로써 여러 관계의 정보를 관측 후 결과를 하나로 취합**  
> > > ▶ `Self-Attention`의 단일 `Attention Head`는 한가지 종류의 관계만 포착하므로 문장의 다양한 의미적 관계를 포착할 수 없음
> > >
> > > 。병렬로 분산처리를 수행하므로 $Q,K,V$의 차원이 감소하여 연산량이 획기적으로 감소
> > >
> > > ex) 각 $N$개 단어들이 4차원 `Embedding Vector`로 구성이 된 경우

> > > > **일반 `Self-Attention`**  
> > > > 。1개의 `Head`
> > > >
> > > > ![](/assets/images/velog/3f056143afc3c4d56ead10a521e5dc5fd30dad59a7a852c61108a0aedcad328f.png)
> > > >
> > > > 。단일 $Q,K,V$의 차원 : $N*8$차원
> > > >
> > > > 。단일 `Attention Distribution`( $a$ )의 차원 : $N*N$차원
> > > >
> > > > 。단일 `Attention Value`( $\alpha$ )의 차원 : $N*8$  
> > > > ▶ $\alpha=a*V$ 이므로 $[N,N]$ * $[N,8]=[N,8]$
> > > >
> > > > 。**단일 `Head`의 경우 하나의 $N,8$ 차원의 행렬을 도출해야므로 연산량이 많고 다양한 관계성 포착이 어려움**
> > >
> > > > **`Multi-Head Attention`**  
> > > > 。4개의 Head
> > > >
> > > > ![](/assets/images/velog/6040b4bebe622012ea92c58309ebac615a4df86f1df382d66a01dbbcae5ecd3c.png)
> > > >
> > > > 。각 Head의 $Q,K,V$의 차원 : $N*2$차원
> > > >
> > > > 。각 Head의`Attention Distribution`( $a$ )의 차원 : $N*N$차원
> > > >
> > > > 。각 Head의 `Attention Value`( $\alpha$ )의 차원 : $\alpha=a&#42;V\rightarrow N&#42;2$차원
> > > >
> > > > 。각 Head의 `Attention Value`을 `Concatenate`한 최종 `Attention Value`의 차원 : $N*(2+2+2+2)$ 차원
> > > >
> > > > 。 **4개의 `Head`의 경우 $Q,K,V$ 차원이 상대적으로 작으며 4개의 $N,2$ 차원의 행렬을 병렬로 도출 후 `Concatenate`하여 $N,8$차원 행렬을 생성하므로 연산량이 상대적으로 적고 다양한 관계성 포착이 가능**
> >
> > > **Encoder Activation with `FNN`**
> > >
> > > ![](/assets/images/velog/f121fdf956b6aa46705d131dfa152af2bcf29252908246714a6cfe5f84e455be.png)
> > >
> > > 。 `Multi-head Attention`을 통해 하나로 합산되어 도출된 `Attention Value`를 `FNN`에 전달하여 `input sequence`의 모든정보를 축약한 **Context Vector**를 생성  
> > > ▶ 여러 요소로 구성된 `input sequence` 하나의 `Attention Value`로 변환하여 `Encoder FNN`으로 전달
> > >
> > > ▶ `FNN`을 통해 생성된 `Context Vector`는 `Decoder`로 전달됨
> > >
> > > **`FNN` : `RELU function`을 사용하는 2개의 `MLP` Layer로 구성**
>
> > **Decoder**
> >
> > ![](/assets/images/velog/e230be81af1e7662bff6a110d592c6aaae846a5f7d662e95373d4e2706e70e88.png)
> >
> > > **Output Embedding with Positional Encoding**
> > >
> > > ![](/assets/images/velog/31b17d65c738a9e914108b1aff9d8c8a704ac5331286a8cf8baab3ebc2c2ee0f.png)
> > >
> > > ![](/assets/images/velog/34b664721b3b8e8f415910ed000c8bd40b76ead660115408cec3c1b8be6b4218.png)
> > >
> > > 。`Transformer`의 `Decoder`의 경우 `machine translation`을 수행하여 `output word`를 번역하기위해 **`Encoder`에서 전달된 `Context Vector`와 `Decoder`가 이전 시점까지 번역한 `output sequence`를 필요로한다**
> > >
> > > 。`Decoder`를 통해 도출된 `output sequence`( `Je suis etudiant` )를 `Cross-Attention`을 수행하기위해 `Encoder`의 `Context-Vector`와 함께 전달하고자 `Output Sequence`를 `shifted right`( `<sos> Je suis etudiant` )하여 `Embedding Vector`로 인코딩 후 `Positional Encoding`을 적용
> >
> > > **Masked Decoder Self-Attention**
> > >
> > > ![](/assets/images/velog/32c64f547e2e88f23ade860e5e5e96d3f42421a8dcd198719103ace8fd4498a8.png)
> > >
> > > 。`Decoder`에서 `Cheating`을 방지하기위해 미래에 번역할 단어를 가리면서 ( `Masked` ) `Multi-Head Attention`을 수행하는 구조  
> > > ▶ `Embedding Vector`의 $t$번째 단어의 `Self-Attention` 시 $1$~$t$번째 단어까지만 참조가 가능하고 $t+1$ 이후의 단어는 **`mask` 처리되어 0으로서 없는 취급의 `Attention Score`으로 설정하여 학습 시 사용하지 않도록 설정**
> > >
> > > 。**`Decoder`에서 `Sequence`의 특정 단어의 `Self-Attention` 산출 시 해당 단어를 함께 고려하여 `Self-Attention` 시 `Cheating`의 문제점 존재**  
> > > ▶ `Masked Decoder Self-Attention`에서 `Attention Distribution` 도출 시 $mask$ 행렬을 적용하여 미래 시점의 단어위치를 masking.
> > >
> > > $\displaystyle a=softmax(\frac{QK^T}{\sqrt{d_k}}+mask)$
> > >
> > > $mask$ : 요소가 $-\infty$로 구성된 상삼각행렬  
> > > ▶ 4개 단어의 경우  
> > > $mask = \begin{bmatrix}0 & -\infty & -\infty & -\infty \\0 & 0 &-\infty&-\infty \\ 0&0&0&-\infty\\0&0&0&0\end{bmatrix}$
> > >
> > > 。이후 `softmax` 적용하여 `Attention Distribution` 도출 시 $-\infty$는 0이 되어 masking 처리됨.  
> > > ▶ **행렬의 요소값을 큰 음수값으로 설정 후 `Softmax`를 적용할 경우 해당 요소값은 0이 된다.**
> > >
> > > $a = \begin{bmatrix}1.00 & 0 & 0 & 0 \\0.24 & 0.76 &0&0 \\ 0.1&0.35&0.55&0\\0.28&0.13&0.12&0.47\end{bmatrix}$
> > >
> > > 。**`Attention Value` 산출 시 `Attention Score Matrix`의 미래 단어위치의 Index의 값을 활용하지못하도록 모두 0으로 설정한 `Attention Ditribution` 도출**
> > >
> > > 。이후 `Attention Ditribution`에 $V$ Vector를 곱하여 각각의 `Head` 의 `Attention Value`를 도출 후 취합
> >
> > > **ex) `I am a student` → `Je suis etudiant`로 번역 시**  
> > > 。**output sequence ( `<sos> Je suis etudiant` )** 의 `Embedding Vector` 를 `Self-Attention`을 통한 `Attention Value` 도출 시 만약 `suis`를 `Self-Attention` 할 경우 `<sos> Je`까지 고려하고 `etudiant`를 고려하면 안된다.
> > >
> > > ![](/assets/images/velog/8bfc25dbf411c82708af466b49c12127568c0070d9b6556f0146360e5faba90c.png)
> > >
> > > 。 각 `Head`의 `Attention Score Matrix`를 도출 시 **$mask$ 역할의 $-\infty$요소로 구성된 상삼각행렬을 더한 후** $softmax$를 적용하여 **미래단어 index 요소값이 0이 되어 masking된 `Attention Distribution`을 도출**
> > >
> > > ▶ 최종적으로 `Attention Distribution`을 통해 각 Head의 `Attention Value`를 도출 후 취합
> >
> > > **Cross-Attention( Encoder-Decoder Attention )**
> > >
> > > ![](/assets/images/velog/89a9fa8f1ec6d84ec23b1b900d440f1ad9e2add4e25c61328aa397f0e246828a.png)
> > >
> > > 。`Encoder`에서 도출된 `Context Vector`와 이전 `Decoder`의 `Output Sequence`로 생성된 `Annotation Value` 간  `Attention Score`를 산출.  
> > > ▶ `Encoder`의 `Context Vector`를 `Decoder`에서 $Key$와 $Value$로 Mapping 및 `Decoder`의 `Attention Value`를 $Query$로 활용
> > >
> > > 。`Decoder`의 `Annotation Value`를 $Query$로서 `je`라는 단어를 번역 시 `Encoder`의 `Context Vector`를 mapping한 $Key$ Vector에서 `i am a student` 中 어느 단어를 번역하면 좋을 지 `attention score`를 산출 후 $softmax$ 적용하여 `attention distribution` 도출  
> > > ▶ 이후 **`Encoder`의 `Context Vector`를 mapping한 $Value$ Vector**에 `attention distribution`을 곱한 `Attention Value`를 도출
> > >
> > > ![](/assets/images/velog/bc9499206a6e35779f8c9acccf654d0bf3d76c06cde0ecfab42b025f9a4e6932.png)
> > >
> > > 。해당 과정을 통해 `Decoding` 中 `Decoder`가 `Input Sequence`의 모든 element를 참조가 가능하게됨.
> >
> > > **Output Probabilities**
> > >
> > > ![](/assets/images/velog/2840b91cc5b78ecdaa0a21a171a17412907d21d775293c2a59ae0e5ffea55e7a.png)
> > >
> > > 。 산출된 `Attention Value`를 `Decoder`의 `FNN`을 거쳐서 `Linear` 함수를 통해 선형화 한 후 `Softmax function`을 적용하여 모든 단어를 포함하는 집합의 단어에 대해 개별적으로 확률을 계산 후 가장 높은 확률을 지닌 단어를 **`Machine Translation `**의 Output으로서 도출하여 번역 Task를 마무리
> > >
> > > 。`Encoder`와 동일하게 `FNN` 2개의 MLP Layer로 구성됨.

> **`Chatgpt`와 `Transformer`의 관련**  
> 。`Chatgpt`는 `Transformer`를 다량의 데이터로 `Free training` 후 `Encoder`를 제외한 `Decoder`로 구성됨.  
> ▶ 이후 사용자가 데이터 입력 시 `Decoder`를 통해 대답을 생성.