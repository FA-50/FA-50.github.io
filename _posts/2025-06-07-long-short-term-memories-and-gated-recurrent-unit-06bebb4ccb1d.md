---
title: 딥러닝 - Long-Short Term Memories and Gated Recurrent Unit
date: 2025-06-07 22:34:30 +0900
categories:
- 시립대-딥러닝
tags: []
permalink: /posts/long-short-term-memories-and-gated-recurrent-unit-06bebb4ccb1d/
math: true
render_with_liquid: false
velog_id: 3e61225b-f6cf-446f-94b7-35dbcde371f4
last_modified_at: 2026-06-27 20:33:48 +0900
image:
  path: /assets/images/velog/fa5d949c9c3cebb6064de3ca324978a601f9da0ac5b76129519a4397113ea644.png
---

![](/assets/images/velog/f9bafdc789ee4029ecf5369c45a26ad31eca89f0f0976c0548a395b2fcb1699c.png)
좌 : `RNN` / 중간 : `LSTM` / 우 : `GRU`

> **`Gate Mechanism`**  
> 。`Neural Network`에서 `information`의 통로를 선택적으로 허용 / 억제하여 `information flow`를 제어하는 `Mechanism`  
> ▶ `Deep Architecture`에 `information flow`에 대한 모델러의 가정을 삽입
>
> 。뉴런 $x$에서 $y$로 정보 전달 시 중간에 뉴런 $h$를 `switch`로서 도입하여 정보전달의 정도를 제어
>
> > **`Gating Mechanism` 종류**
> >
> > > **`Switch Gates` ( Layer-level )**
> > >
> > > ![](/assets/images/velog/fa5d949c9c3cebb6064de3ca324978a601f9da0ac5b76129519a4397113ea644.png)
> > >
> > > 대표적으로 두가지 방법이 존재.  
> > > 。$\displaystyle y={ x,\ \ if\ h=1 \brace 0, \ \ ow }$  
> > > ▶ $h=1$일때 $x$를 전달하고, 아닐 경우 0을 전달.  
> > > $or$  
> > > 。$\ y=h&#42;x$  
> > > $x$의 information을 $h$ 만큼 조절하여 $y$에 전달.  
> > > ▶ $h$ : `sigmoid function`의 활성화값 일 경우, $h=[0,1]$
> >
> > > **`Multiplicative Gates`( Element-Level )**  
> > > 。주로 사용하는 방식으로서 input data $x$의 경우 `3D Tensor` 형태이므로 이에 $h$의 경우도 똑같은 size의 `tensor` 형태로 뉴런을 생성 후 요소곱하여 $y$를 도출.  
> > > ▶ `LSTM`이 활용하는 방식.
> > >
> > > ![](/assets/images/velog/cc076f37bb322cca56a1125ead58d281ea848b229034fc9d43a97bb414be1353.png)
> > >
> > > $x$와 $h$는 동일한 차원의 `tensor`일때,  
> > > $y=x\circ h$  
> > > $\circ$ : 요소곱 ( `Pointwise Multiplication` )

> **`LSTM` ( Long Short Term Memory )**  
> 。Hochreiter, Sepp, and Jürgen Schmidhuber . "Long short term  
> memory." Neural computation 9.8 (1997): 1735 1780.
>
> ![](/assets/images/velog/b716c5d4e68f7b6b017f5c024d8c4099669dc8a17baaf3d4965b9d9881761996.png)
>
> O : Operation / ㅁ : Neuron  
> $C&#95;{t-1}$ : `Cell State` : 이전 `time step`에서 축적된 모든 `hidden state`의 `information`
>
> 。기존 `RNN`의 `long-term dependencies` 문제로 인한 `Information loss`를 해결하기 위해 설계된 `RNN`의 변형 모형  
> ▶ `Cell State`와 `Gate`를 포함하여 `information flow`를 조절하여 중요정보는 오래 기억하고, 불필요한 정보는 잊도록 설정.
>
> 。`RNN`의 `단기기억`만 저장하는 `특성`을 개선하여 `중요한 내용`을 위주로 기억
>
> > **`LSTM`의 Key point**
> >
> > > **`Gate Mechanism`**  
> > > 。각 Gate 구축 시 주로 `Sigmoid function`을 활용하여 `Information`의 망각 정도를 결정  
> > > ▶ 활성화값 $[0,1]$ 범위의 값을 통해 정보전달의 여부를 결정하는 `Switch`로 활용됨.
> > >
> > > 。요소곱( `Pointwise Multiplication` )을 통해 `Information Flow`를 제어
> >
> > > **Gate 종류**  
> > > 。보통 `gate`는 `sigmoid function`을 활용하여 $[0,1]$의 스칼라값을 도출
> > >
> > > > **`forget gate`** :  
> > > > 。과거 시점의 `Information`의 망각 정도를 설정
> > >
> > > > **`input gate`**  
> > > > 。새로 생성된 `Information`을 받아들이는 정도를 결정.
> > >
> > > > **`output gate`**  
> > > > 。`Cell State` 중 `hidden state`으로 도출될 `Cell State`를 결정
> >
> > > **`Cell State`**  
> > > 。`LSTM`에서 활용되면서 새롭게 등장하여 정보를 장기적으로 전달  
> > > 。초기 시점($1$)에서 현 시점($t$)까지의  `time step`의 모든 `hidden state`( $h&#95;i$ )를 축적하여 포함하여 과거 시점의 모든 정보를 저장하는 역할을 수행.
>
> > **`LSTM` 구동원리**
> >
> > ![](/assets/images/velog/b716c5d4e68f7b6b017f5c024d8c4099669dc8a17baaf3d4965b9d9881761996.png)
> >
> > > **Forgetting Process**  
> > > 。`input data` ( $x&#95;t$ )와 이전시점 `hidden state`( $h&#95;{t-1}$ )을 통해 `forget gate`( $f&#95;t$ )를 도출하여 $C&#95;{t-1}$ 의 `Information flow`의 망각정도를 결정하여 제어  
> > > ▶ **과거 정보의 반영 정도를 결정**
> > >
> > > $f&#95;t=\sigma(W&#95;f&#42;[h&#95;{t-1},x&#95;t]+b&#95;f)$  
> > > ▶ $h&#95;{t-1}, x&#95;t$에 `weight` 및 `bias`를 반영하여 `pre-activation` 후 `sigmoid function`을 통해 활성화하여`forget gate` ( $f&#95;t=[0,1]$ ) 을 도출.
> > >
> > > $f&#95;t\approx0 \rightarrow$  정보($C&#95;{t-1}$)를 거의 삭제  
> > > $f&#95;t\approx1 \rightarrow$  정보($C&#95;{t-1}$)를 온전히 전달  
> > > 。 이후 `Cell State`( $C&#95;{t-1}$ )와 요소곱을 수행하여 $C&#95;{t-1}$를 $f&#95;t$ 만큼 전달.
> > >
> > > ![](/assets/images/velog/38ed35ca6f6469fdab0f9c4d75e3c0d4a398a71401be32764c23b8ca00264392.png)
> > >
> > > 。$C&#95;{t-1}$ : $t$시점 이전의 모든 과거 information을 축적하는 `Cell State`  
> > > 。$f&#95;t$ : 과거정보($C&#95;{t-1}$)의 망각정도를 결정하는 `forget gate`
> > >
> > > 。`Forgetting Process` 산출값 :  
> > > $f&#95;t&#42;C&#95;{t-1}$  
> > > ▶ 이전 시점의 축적된 모든 정보 $C&#95;{t-1}$ 중 중요하지 않은 오래된 정보를 $(1-f&#95;t)$만큼 망각
> >
> > > **Remembering Process**  
> > > 。`input data` ( $x&#95;t$ )와 이전시점 `hidden state`( $h&#95;{t-1}$ )을 통해 $i&#95;t$와 $\dot{C&#95;t}$를 도출  
> > > ▶ 입력정보 $x&#95;t$, $h&#95;{t-1}$를 `pre-activation` 후 `tanh` 함수를 통해 활성화하여 후보 `Cell State` $\dot{C&#95;t}$를 생성  
> > > ▶ `input gate`( $i&#95;t$ )를 통해 후보 $\dot{C&#95;t}$ 중 최종 `Cell State`( $C&#95;t$ )의 유력한 후보를 결정
> > >
> > > $i&#95;t=\sigma(W&#95;i&#42;[h&#95;{t-1},x&#95;t]+b&#95;i)$
> > >
> > > $i&#95;t\approx0 \rightarrow$ 정보를 거의 삭제  
> > > $i&#95;t\approx1 \rightarrow$ 정보를 온전히 전달
> > >
> > > $\dot{C&#95;t}=tanh(W&#95;C&#42;[h&#95;{t-1},x&#95;t]+b&#95;C)$  
> > > $\dot{C&#95;t}$ : `candidate cell state update` : `LSTM`이 `Cell State`를 새롭게 update 하고자 새로운 정보를 통해 생성한 현 시점의 후보 `Cell State`
> > >
> > > ![](/assets/images/velog/aef4c5a9ae43d8d67335f17c05ab413dff53ebbb9e453267ca4cc2632ec4db0a.png)
> > >
> > > 。`Remembering Process` 산출값 :  
> > > $i&#95;t&#42;\dot{C&#95;{t}}$  
> > > ▶ 새로 생성된 후보 `Cell State` $\dot{C&#95;{t}}$를 $(1-i&#95;t)$만큼 망각
> >
> > > **Updating Process**  
> > > 。**Forgetting Process**와 **Remembering Process**에서 산출된 각각의 망각정도가 반영된 `Cell State`들을 취합하여 현 시점의 새로운 `Cell State`( $C&#95;t$ )로 Update.
> > >
> > > 。`Updating Process` 산출값 :  
> > > $C&#95;t=f&#95;t&#42;C&#95;{t-1}+i&#95;t&#42;\dot{C&#95;t}$
> > >
> > > ![](/assets/images/velog/5a7bd8c7ccf474e47ef6f3317127a5b791a665c755fb9c0c8b6e3587efb69f87.png)
> >
> > > **Output Process**  
> > > 。Update된 현시점의 `Cell State` 중 현 시점의 `hidden state`($h&#95;t$)로 도출될 `Cell State`를 결정
> > >
> > > 。Updating Process를 통해 새롭게 Update된 `Cell State`( $C&#95;t$ )를 $tanh$로 활성화.  
> > > 。 $x&#95;t$ , $h&#95;{t-1}$를 기반으로 `output gate`( $o&#95;t$ )를 생성하여 활성화된 `Cell State` ( $tanh(C&#95;t)$ )에 요소곱을 수행
> > >
> > > $o&#95;t=\sigma(W&#95;o&#42;[h&#95;{t-1},x&#95;t]+b&#95;o)$
> > >
> > > ![](/assets/images/velog/1fdf1f1047d57908d61d33899d29a5343eff766f8a8f8f3b6807f528ba1c80a0.png)
> > >
> > > 。`Output Process` 산출값 :  
> > > $h&#95;t=o&#95;t&#42;tanh(C&#95;t)$  
> > > ▶ Updated된 현시점의 $C&#95;t$ 중 `output gate`를 통해 현시점의 `hidden state` ($h&#95;t$)로 도출될 `Cell State`를 결정
>
> > **기존 `RNN`대비 `LSTM`의 개선점**  
> > 。`Cell State`와 `Gate Mechanism`을 통해 개선
> >
> > > **Preventing Information Loss**  
> > > 。`Long Sequence`에 대해서도 `LSTM`의 과거정보들을 포함하는 `Cell State`들의 모든 정보를 선택적으로 `Gating Mechanism`을 통해 중요한 정보를 더 기억할 수 있도록 Update하면서 모든 과거 정보들을 유지하여 `Long-Term Dependencies`를 해결.
> >
> > > **Solving Gradient Vanishing / Exploding Problem**  
> > > 。 `BTT` 알고리즘을 통한 $T$시점에서 $t$시점의 `Cell State`의 `gradient`를 도출하고자 역전파 시
> > >
> > > $\displaystyle \frac{\partial C&#95;T}{\partial C&#95;t}=\frac{\partial C&#95;T}{\partial C&#95;{T-1}}\frac{\partial C&#95;{T-1}}{\partial C&#95;{T-2}}...\frac{\partial C&#95;{t+1}}{\partial C&#95;t}$
> > >
> > > 。`LSTM`의 Updating Process를 상기하면  
> > > $C&#95;t=f&#95;t&#42;C&#95;{t-1}+i&#95;t&#42;\dot{C&#95;t}$일때,
> > >
> > > $\frac{\partial C&#95;t}{\partial C&#95;{t-1}}=f&#95;t$이 성립.
> > >
> > > ▶ `Cell State`의 `gradient`는 `gate mechanism`에 의한 산출값 $f$와 동일.
> > >
> > > 따라서, 식 정리시
> > >
> > > $\displaystyle \frac{\partial C&#95;T}{\partial C&#95;t}= f&#95;{T}&#42;f&#95;{T-1}&#42;...&#42;f&#95;{t+1}=\prod^T&#95;{i=t+1}f&#95;i$ 이 성립.
> > >
> > > 。이때, `gate` 산출값 $f$는 sigmoid를 활용 시 $f=[0,1]$의 값범위를 가지므로, `Gradient Vanishing / Exploding Problem` 문제를 해결.
> > >
> > > 。 $\frac{\partial C&#95;t}{\partial C&#95;{t-1}}=f&#95;t \approx 1$의 큰 값일 경우,  
> > > $C&#95;t=f&#95;t&#42;C&#95;{t-1}+i&#95;t&#42;\dot{C&#95;t}$에서  
> > > `LSTM`이 과거 정보( $C&#95;{t-1}$ )이 중요하다고 판단.

> **`GRU` (Gated Recurrent Unit)**  
> 。기존 `LSTM`을 좀 더 간소화하여 연산량을 줄인 `RNN` 모델  
> ▶ 실시간 서비스 등 간단한 `Task`에서 활용.
>
> ![](/assets/images/velog/506f7d71f2ecabeff75575a4211cf7bcc5b5e6eba5992a07fe4f1a43209d11ad.png)
>
> 좌 : `LSTM` / 우 : `GRU`  
> 。 `LSTM`의 gate를 3개 도출 시 ( $f&#95;t$ , $i&#95;t$ , $o&#95;t$ ) `GRU`의 경우 gate를 2개 도출. ( $r&#95;t$ , $u&#95;t$ )  
> ▶ 연산량 감소하면서 $u&#95;t$ / $1-u&#95;t$를 통해 3개의 gate 효과를 도출.
>
> > **GRU 구동원리**
> >
> > > **Reset Process**  
> > > 。과거 `hidden state`를 Reset하는 용도의 `Reset Gate`($r&#95;t$)를 생성.  
> > > ▶ `reset gate`만큼 과거 `hidden state`를 전달.
> > >
> > > $r&#95;t=\sigma(W&#95;r&#42;[h&#95;{t-1},x&#95;t]+b&#95;r)$  
> > > $r&#95;t\in[0,1]$ ( `Reset Gate` ) :  
> > > 과거 `hidden state` ( $h&#95;{t-1}$ )를 Reset하는 용도의 `gate`
> > >
> > > ![](/assets/images/velog/a1ef7a0bb62a25f39add74a7d7d7f8690a6135ffacbd6f887721d8e303adb65f.png)
> >
> > > **Update Process**  
> > > 。`Update Gate`( $u&#95;t$ )를 생성하여 `LSTM`의 `input gate`와 `forget gate`와 같은 작업을 수행.
> > >
> > > $u&#95;t=\sigma(W&#95;u&#42;[h&#95;{t-1},x&#95;t]+b&#95;u)$  
> > > $u&#95;t\in[0,1]$ ( `Update Gate` ) :  
> > > $u&#95;t$는 `forget gate`와 비슷한 역할을 수행하며 $1-u&#95;t$는 `input gate`와 비슷한 역할을 수행.
> > >
> > > ![](/assets/images/velog/418a518ec19b90ecde835f4c7ec30d63dc9573f244191da853fa80c71beb8063.png)
> >
> > > **Current Memory Content**  
> > > 。현시점의 input $x&#95;t$와 $h&#95;{t-1}$를 $r&#95;t$만큼 반영한 $r&#95;t&#42;h&#95;{t-1}$를 가중치와 편향을 통해 취합하여 `pre-activation` 후 $tanh$ 함수를 통해 활성화한 $\dot{h&#95;t}$를 도출
> > >
> > > $\dot{h&#95;t}=tanh(W&#95;h&#42;[r&#95;t&#42;h&#95;{t-1},x&#95;t]+b&#95;h)$
> > >
> > > ![](/assets/images/velog/36193192e831ac06ad36e4be99cc2b9d9be77699432fd0184342c51425743176.png)
> >
> > > **Final hidden state**  
> > > 。$h&#95;{t-1}$를 $u&#95;t$만큼 반영하고, $\dot{h&#95;t}$를 $(1-u&#95;t)$만큼 반영한 현 시점의 최종 `hidden state` ($h&#95;t$)로 update  
> > > ▶ $u&#95;t$는 `LSTM`의 `forget gate`( $f&#95;t$ ) 작용을 하고, $(1-u&#95;t)$는 `input gate` ( $i&#95;t$ ) 작용을 수행.
> > >
> > > $h&#95;t=u&#95;t&#42;h&#95;{t-1}+(1-u&#95;t)&#42;\dot{h&#95;t}$
> > >
> > > ![](/assets/images/velog/16e8103a7464f63144038e99a242f0274184ff04444a439ce96cb68d370467e0.png)
>
> > **`GRU`의 이점**
> >
> > > **단순 / 효율**  
> > > 。3개의 gate를 가진 `LSTM`에 비해 2개의 gate를 가진 단순한 구조를 가진다.  
> > > ▶ 도출해야할 parameter 수가 감소하여 연산적으로 효율적이므로 주로 `short-term`의 실시간 서비스에 활용됨.
> >
> > > **학습이 빠름**  
> > > 。구조가 단순하므로 학습해야할 parameter 수가 적어서 빠른 학습이 가능.