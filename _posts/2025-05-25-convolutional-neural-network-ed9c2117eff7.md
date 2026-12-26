---
title: 딥러닝 - Convolutional Neural Network
date: 2025-05-25 18:12:21 +0900
categories:
- 시립대-딥러닝
tags: []
permalink: /posts/convolutional-neural-network-ed9c2117eff7/
math: true
render_with_liquid: false
velog_id: f0f431d9-029a-4e1d-906e-2f7ceacb50a1
last_modified_at: 2026-06-25 09:56:56 +0900
image:
  path: /assets/images/velog/dde1d3c9ffe9975030edb7bfb09a8a8a7bf97d20aaa0f2cab0e3722e476c3b8f.png
---

> **기존 `FNN` ( Fully Connected Neural Network = `ANN` )의 문제점**  
> 。`FNN` : 모든 뉴런들이 서로 다 연결된 네트워크
>
> > **경사법의 문제**
> >
> > > `Local Optima` , `Saddle Point`의 문제  
> > > 。 `MLE`를 통한 `Closed Form`을 사용하지 못하여 근사를 통해 도출한 경사법의 단점.  
> > > ▶ 다양한 `Optimizer`와 `Regularization`이 제안되어 해결방안이 제시.
> >
> > > `Zero Gradient`의 문제  
> > > 。 여러 층을 쌓게 될 경우, 역전파시 각 Layer마다 도출될 $\delta$ gradient signal의 누적곱이 진행되는데, $\delta$ 자체의 값이 매우 작은값 일 경우, 누적곱을 통해 거의 0으로 `gradient`가 도출되게 되어 경사법에 의한 update 시 변화가 거의 없어져 Update가 수행되지않음.  
> > > ▶ `Residual Connection` 또는 `LSTM`을 통해 gradient signal 값을 유지.
>
> > **`FNN` 자체 구조의 문제**  
> > 。다양한 Domain에 적용하기에 기존 `ANN` 자체의 구조는 성능에 한계가 존재  
> > ▶ 다양한 도메인에 적합한 `NN`을 사용
> >
> > > Domain : `image data`  
> > > 。이미지 데이터에 포함된 특정지역( Local )의 모인 정보들의 의미가 담긴 맥락들을 뽑는 능력이 중요  
> > > ▶  `CNN` 사용
> >
> > > **고차원 이미지데이터를 `FNN`에 사용 시 도출되는 문제점**  
> > > 。차후 `CNN`의 `Local Connectivity`를 통해 해결.
> > >
> > > > **`Weight Parameter`가 과도하게 많야짐**  
> > > > 。기존 `FNN`은 모든 뉴런들이 서로 다 Fully-Connected 되어있고, Computer-Vision 분야에서 사용되는 이미지데이터의 경우 Input Data가 고차원이므로 요구되는 각 Layer의 Weight Parameter의 수가 과도하게 많아짐
> > > >
> > > > ![](/assets/images/velog/86d7f091513c84f6c3060432628b15b0f986c75a1ee6e6a4669e323f24c98981.png)
> > > >
> > > > ex) [0,255] 범위의 RGB 3채널의 $150(W)&#42;100(H)&#42;3(C)$의 이미지 한장을 Input 시 총 45,000개의 실수값으로 구성된 데이터가 input.  
> > > > ▶ 입력층의 뉴런 갯수는 45,000개의 뉴런으로 구성되어야하며 `FNN`으로서 전부 연결할 경우, `weight parameter`의 경우 총  
> > > > $45,000 &#42; n$개의 가중치가 필요하며, 은닉층이 전개될수록 중간까지 분포가 넓어졌다가 Feature들을 전부 표현 후 좁아지는 구조이므로 여기서 $n&#62;45000$개이므로 엄청나게 많은 `Weight Parameter`가 요구됨을 확인 가능.
> > > >
> > > > **`Weight Parameter`의 수가 과도하게 많아지면 안좋은 이유?**  
> > > > 。사용자의 `Local Machine`의 `GPU`가 동일한 경우, 활용할 수 있는 `Weight Parameter`수가 동일하다는 의미로서, 많이 구성된 신경망일 수록 Layer를 깊게 쌓을 수 없다.  
> > > > ▶ 층이 깊어야되는 딥러닝을 제대로 수행할 수 없음.
> > >
> > > > **각각의 Input된 이미지 데이터에 대해 서로 독립적이므로, `Invariance`가 낮음.**  
> > > > 。input되는 이미지 데이터의 개별 pixel들이 서로 다 독립으로 가정되어 서로 다른 weight를 사용하게 되면서 `weight parameter` 수 증가
> >
> > > Domain : `time-series data`  
> > > 。시계열 데이터의 경우, 시간에 따라서 데이터의 변화를 관측하므로 사용된 NN을 재활용할 필요가 있음  
> > > ▶ `RNN` 사용

> **`CNN`( Convoluntional Nerual Network )**  
> 。최소한의 전처리가 수행된 pixel로 구성된 이미지데이터로부터 `feature map`을 자동으로 추출하여 image의 `Visual Pattern`을 인식하여 학습하는 모형.
>
> 。이미지 기반 Domain의 Task( 분류, 탐지 등 )를 수월하게 처리하고자 기존 `ANN` 구조 에서 `Local Connectivity` 를 충분히 활용할 수 있도록 구조 개선  
> ▶ `Image Data`의 경우, 정보가 지역적으로 밀집되어있으므로, `FNN`과 달리 특정 지역의 정보들만 이용해서 다음 뉴런을 만들고자하는 원리.
>
> 。`FNN`에 비해 `Weight Parameter`의 수를 획기적으로 감소시켜 한정된 GPU Resource에서 모형의 층을 깊게할 수 있으므로 원활한 딥러닝이 가능  
> ▶ 층을 깊게하여 학습을 통해 복잡한 이미지데이터의 맥락을 쉽게 파악을 할 수 있다.
>
> > **`Local Connectivity`**
> >
> > ![](/assets/images/velog/8acfb06ba2845949af0e1897265091e4179825c5913736bd6e84cf455b8e4a6b.png)
> >
> > 。**`Convolutional Layer`**에서 입력된 이미지데이터의 특정지역내 neuron들이 상호간에 독립되지않고 연결되어 있어 해당 `Receptive Field`의 `neuron`들만 한정하여 다음 층의 `neuron`에 정보 전달
> >
> > 。`FNN`과 달리 이미지 특정지역 이내의 Neuron들만 서로 연결되므로 `Weight Parameter`의 수가 감소.  
> > 。기존 `FNN`의 입력값 간 독립으로 인한 `Invariance`가 약한 단점을 해결
>
> > **`Local Connectivity` 원리**
> >
> > ![](/assets/images/velog/0a54647d87ab5ddfe19593db0935575c3e42edb8174b75f56461fd52a4ec5a70.png)
> >
> > 。기존 `ANN`의 경우 Input의 모든 입력값들의 관계가 서로 독립적이며 모든 `input neuron`과 `output neuron`이 `Dense`하게 상호간에 연결됨.
> >
> > ![](/assets/images/velog/0b63e1aeea7e7cb0c0f1995f3d5ce0b5860a2ef0a60af469112e05ae7fe32110.png)
> >
> > 。`CNN`의 `Local Connectivity`의 경우 각각의 개별의 `Output neuron`이 `Receptive Field`에 위치한 일부 `input neuron`간에 연결됨.  
> > ▶ 다음 층의 뉴런 $s&#95;2$는 특정 `Sub-Region`에 속한 에 대해서만 $x&#95;1,x&#95;2,x&#95;3$의 정보를 받고, 나머지 $x&#95;4,x&#95;5$로부터는 정보를 받지 않음.
> >
> > **FNN의 경우 weight parameter가 25개지만, CNN의 경우 13개로 획기적으로 감소.**
> >
> > **`Receptive Field`** : 활성화영역  
> > 。다음층의 Neuron과 연결되어 정보를 전달하는 이전층의 neuron들이 속한 영역
>
> > **`CNN`의 특징**
> >
> > > **`FNN`의 Weight Parameter가 과도하게 많은 단점을 해결**  
> > > 。`Local Connectivity`를 통해 `FNN`과 달리 특정지역의 `Neuron`들만 서로 연결하여 필요한 weight parameter의 수가 감소.
> >
> > > **모형이 `Local Connectvity`를 활용하여 `Robust`됨**  
> > > 。이미지 데이터가 위치가 변형되거나 10도 정로 회전되는 등의 약간에 변형에도 `Invariance`의 변화가 최대한 없이 `Robust`되도록 `Local Connectivity`의 이미지 내 지역적인 영역의 정보를 잘 보존하면서 다음 뉴런에 전달.  
> > > ▶ `FNN`을 사용하는 경우 `Local Connectivity`의 고려없이 각 Pixel들이 서로 독립으로 가정됨.
> > >
> > > **`Robust`** : 강직성  
> > > 。Model이 이상값에 더 적은 영향을 부여하여 Noise에 대해 크게 영향을 받지않는 의미.

> **`CNN`의 구조**
>
> ![](/assets/images/velog/8408fddabbbbfe5b537482b34ec3cb99af32c3daad0f8635d293aa56c4e46b33.png)
>
> > **`Convolutional Layer`**  
> > 。`3D Tensor`형태의 입력된 `image` 데이터에 대해 **`Convolution Operation`**을 수행하는 Layer
> >
> > ex) image는 `2D grid` 형태의 feature( $W&#42;H$ )들로 구성된 `R G B`의 `channel`( $C$ )로서 3차원 tensor ( $W&#42;H&#42;C$ )의 `feature map`
> >
> > ![](/assets/images/velog/65d512a2418630e2b8040b2cb998382a4ab474d64432a58725fe5b8afca22055.png)
> >
> > 。`input`되는 `feature map`은 여러 feature들을 표현한 `2D grid`의 여러 `Channel Dimension`로 구성된 `3D tensor` 형태.  
> > ▶ `Convolution Operation`에 활용되는 `Filter`의 `channel`은 연산을 위해 `Image`의 `channel`과 반드시 동일해야한다.
> >
> > 。`CNN` 학습 시 `Filter`의 `Weight Parameter`를 학습하여 손실함수값( `Task Loss` )를 최소화하는 `Weight Parameter`를 찾아서 Update.
> >
> > > **기존 `ANN`과의 차이**  
> > > 。`CNN`의 경우 `Filter`를 통해 `Output Feature Map`을 도출하면서 기존 `ANN`에 비해 `weight parameter`의 수를 획기적으로 감소시킬 수 있다.  
> > > ▶ `Filter`를 구성하는 `weight parameter`만 구하면된다.
> > >
> > > ![](/assets/images/velog/dd39d174c044205210071b0ae2e46563f6a3f25aa2a8b764e90d9b77a5aee8f7.png)
> > >
> > > `Input feature map` ( = 150 ) , `filters` ( = 72 ) , `Output feature map` ( = 48 )일때 각각의 값을 뉴런의 수로 간주 시  
> > > 。 기존 `ANN`의 경우 신경망전파를 위해 총**150 * 48개의 `weight parameter`**를 필요로한다.  
> > > 。 `CNN`의 경우, 신경망전파를 위해 오직 `Filter`를 구성하는 **72개의 `weight paramter`**를 필요로한다.  
> > > ▶ `CNN`을 통해 `Weight Parameter`의 수를 획기적으로 감소시킬 수 있다.
> >
> > > **`Convolution Operation`** :  
> > > 。주로 이미지 처리 또는 딥러닝 (`CNN`)에서 활용되는 수학연산으로서, `Filter` ( = `Kernel` )을 이용해 입력데이터인 이미지에 적용하여 특징( `feature` )를 추출.
> > >
> > > $s(t)=(x&#42;w)(t)=\int x(a)w(t-a)\ da$
> > >
> > > 。$x$ : input feature map = image  
> > > 。$w$ : `filter` or `kernel` ( `NN`의 weight parameter )  
> > > 。$s(t)$ : output of feature map
> > >
> > > ![](/assets/images/velog/0a7083a5480741b29da84208a019d30711d2ce8d57a0fbdb297007b25434be0f.png)
> > >
> > > 。각각의 `Filter size`의 `Receptive Field` 안에서 연산 후 합하여 `feature map`의 output을 생성.  
> > > ▶ 복수의 input( `image` , `kernel` ) 중 `image`를 고정 후 나머지 입력값( `kernel` )을 움직이면서 연산 후 Integral ( $\int$ )을 적용.
> > >
> > > > **상황가정**  
> > > > **Input Feature Map ( $I$ )의 크기** : $W&#95;{in}&#42;H&#95;{in}&#42;C&#95;{in}$
> > > >
> > > > **k번째 filter ($F^k$) 의 크기** : $W&#95;F&#42;H&#95;F&#42;C&#95;{in}$  
> > > > 。 모델러의 임의대로 `Filter`의 수, `width`와 `height`를 지정할 수 있지만, `channel`은 Input된 `Image`의 `channel`과 동일해야한다.  
> > > > 。k=$[1,..,C&#95;{out}]$  
> > > > ▶ $C&#95;{out}$ : `Filter`의 총 갯수로서 `Output Feature Map`의 `depth` 또는 `channel`의 수
> > > >
> > > > **Output Feature Map ( $O$ )의 크기 :**  
> > > > $W&#95;{out}&#42;H&#95;{out}&#42;C&#95;{out}$
> > > >
> > > > > **`Convoliution Operation`시 `Output Feature Map`의 $W&#95;{out}$ , $H&#95;{out}$ 도출하기**  
> > > > > 。`Input Tensor` = ( $N$ , $C&#95;{in}$ , $H&#95;{in}$ , $W&#95;{in}$ )  
> > > > > 。`Output Tensor` = ( $N$ , $C&#95;{out}$ , $H&#95;{out}$ , $W&#95;{out}$ ) 라고 가정시. ( $N$ : Batch size )
> > > > >
> > > > > `pytorch`에서 `nn.Conv2d(`$C&#95;{in}$,$C&#95;{out}$`,kernel_size,stride)`로 설정하여 `Convolution Layer`을 도출했을때,
> > > > >
> > > > > $\displaystyle H&#95;{out}=\frac{(H&#95;{in}+2&#42;padding)-kernelsize}{stride}+1$
> > > > >
> > > > > $\displaystyle W&#95;{out}=\frac{(W&#95;{in}+2&#42;padding)-kernelsize}{stride}+1$
> > > > >
> > > > > 。연산에 사용되는 각각의 `Feature Map` 또는 `Kernel`의 `tensor`은 보통 정방행렬( `square matrix` )을 활용  
> > > > > ▶ $H&#95;{in}=W&#95;{in}$ , $H&#95;{out}=W&#95;{out}$ , $H&#95;{kernel}=W&#95;{kernel}$
> > > > >
> > > > > 。**`Pooling Layer`의 연산후의 `Output Feature Map`의 $W&#95;{out}$ , $H&#95;{out}$도 동일!**
> > >
> > > > **`Convoliution Operation`으로 도출된 Output Feature Map ( $O&#95;{i,j,k}$ )** :
> > > >
> > > > $\displaystyle O&#95;{i,j,k}=\sigma ( \sum^{C&#95;{in}-1}&#95;{l=0}\sum^{H&#95;{F}-1}&#95;{m=0}\sum^{W&#95;{F}-1}&#95;{n=0} I&#95;{i+m,\ j+n,l}&#42;F^k&#95;{m,n,l}+b&#95;k )$  
> > > > 。$b&#95;k$ : k번째 filter의 bias term
> > >
> > > > **단계별 도출**
> > > >
> > > > > $I&#95;{i+m,\ j+n,l}&#42;F^k&#95;{m,n,l}+b&#95;k$ :
> > > > >
> > > > > ▶  개별적인 `Convoliution Operation`으로 도출된값
> > > >
> > > > > $\displaystyle \sum^{C&#95;{in}-1}&#95;{l=0}\sum^{H&#95;{F}-1}&#95;{m=0}\sum^{W&#95;{F}-1}&#95;{n=0} I&#95;{i+m,\ j+n,l}&#42;F^k&#95;{m,n,l}+b&#95;k$
> > > > >
> > > > > ▶ input된 Image와 Filter가 접하는 모든 영역을 `Convolution Operation`을 수행 후 더하여 정보를 취합 ( = `pre-activation` )
> > > >
> > > > > $\displaystyle O&#95;{i,j,k}=\sigma ( \sum^{C&#95;{in}-1}&#95;{l=0}\sum^{H&#95;{F}-1}&#95;{m=0}\sum^{W&#95;{F}-1}&#95;{n=0} I&#95;{i+m,\ j+n,l}&#42;F^k&#95;{m,n,l}+b&#95;k )$
> > > > >
> > > > > ▶ 취합된 정보를 활성화 ( = $O&#95;{i,j,k}$ )
> >
> > > **`Filter`** :  
> > > 。`CNN`의 `Convolution Operation`을 통한 신경망전파 시 활용되는 `weight paramter`를 포함.  
> > > ▶ `Filter`의 수 만큼 `Output Feature Map`의 `depth`가 설정.
> > >
> > > 。`CNN`의 `Filter`에 의해 `Input Image`의 `Receptive Field`를 통해 국소적으로 적용되어 **`Local Connectivity`가 충분히 반영**됨.  
> > > ▶ `Weight Parameter`의 수를 `ANN`에 비해 획기적으로 감소
> > >
> > > 。`Filter`의 수, `width` , `height` , `stride` , `margin`은 사용자가 `hyper parameter`로서 직접 정의
> > >
> > > 。**`CS` 분야에서의 `Filter`는 고정되어있지만, `DL`의 `CNN`에서의 `Filter`는 Randome으로 설정된 Filter `Weight Parameter`에서 `CNN`를 학습하면서 손실함수값( = `Task Loss` )을 최소로해주는 Filter의 `Weight Parameter`를 찾도록 학습.**
> > >
> > > > **`CS`에서의 `Computer Vision`에서 `Filter`의 개념**
> > > >
> > > > ![](/assets/images/velog/a9c72ccabe63540451a69a40763a69a1282c6bbe4aa8f8374aca840e37389868.png)
> > > >
> > > > 。`Input Feature Map`에서 특정부분을 Detect하는 `Filter`를 이용하여 특정부분을 검출.
> > > >
> > > > ![](/assets/images/velog/9c0a8ea43a21eea26cda386fd9e6143bfdf6b5ad5331b3896b171f98003bd639.png)
> > > >
> > > > 。`Input Feature Map`의 좌측상단을 Detect 시,  
> > > > $conv(w,x)=(50&#42;30)+(50&#42;30)+(50&#42;30)+(50&#42;30)+(20&#42;30)+(0&#42;30)=6600$  
> > > > ▶ 분포가 비슷한 곳에 `Filter`와 `Input Feature Map`간 연산곱을 적용하여 `Convolution Operation` 수행 시 큰 값을 도출
> > > >
> > > > ![](/assets/images/velog/9260d7d04c81cc2f21275c1b1722acf8d999aa29e641a9de4c62dcb924a2e627.png)
> > > >
> > > > 。`Input Feature Map`의 우측상단을 Detect 시,  
> > > > $conv(w,x)=0$
> > > >
> > > > ▶ `CS`분야에서 이미지 상 특정 모양을 Detect 시, 해당 모양의 Filter를 이용해 `Input Feature Map`에 `Convolution Operation`을 수행하여 값이 가장 큰 ( =활성화가 되는 ) 영역이 Detect된 특정 모양이 존재.
> > >
> > > > **`CS`분야에서의 `Filter`의 종류**  
> > > > **`Identity`**
> > > >
> > > > ![](/assets/images/velog/cb72433be4a172c9d19ac5c05365eaa8530639f958d3450286e4dd7c9243f153.png)
> > > >
> > > > 。이미지를 그대로 보존하는 `Filter`
> > > >
> > > > **`Edge Detection`**
> > > >
> > > > ![](/assets/images/velog/a828fe0285cf44e1a1e2a4da262dd0798e7684d96d8ca22d25d44d3d6f585748.png)
> > > >
> > > > 。`Image`의 `Edge`를 Detect하는 `Filter`
> > > >
> > > > **`Sharpen`**
> > > >
> > > > ![](/assets/images/velog/fc1a2b0f713e538df3e3983f9c72c8da5b50d9ab6fbc3be9648ac3ae6743a339.png)
> > > >
> > > > 。`Image`의 `Edge`를 날카롭게 표현하는 `Filter`
> > > >
> > > > **`Box Blur` = `normalized`**
> > > >
> > > > ![](/assets/images/velog/5e07976fabf34418c66a4c5825f498c90eaaabcf69e2efcbe9f7e06045eae83c.png)
> > > >
> > > > 。`Image`의 `Edge`를 `Box` 형태로 `Blurring` 표현하는 `Filter`
> > > >
> > > > **`Gaussian blur 3*3`**
> > > >
> > > > ![](/assets/images/velog/aca5c59f745916e3e0c0311b2ba506e5c9d26b0568d890392c00f5d5451e71c8.png)
> > > >
> > > > 。`Image`에서 중심점은 잘 표현하고 바깥쪽은 `Blurring` 표현하는 `Filter`
> > > >
> > > > ▶ **`CS` 분야에서의 `Filter`는 고정되어있지만, `DL`의 `CNN`에서의 `Filter`는 Randome으로 설정된 Filter `Weight Parameter`에서 `CNN`를 학습하면서 손실함수값( = `Task Loss` )을 최소로해주는 Filter의 `Weight Parameter`를 찾도록 학습.**
> >
> > > **`stride`**  
> > > 。`input`된 `image`상에서 `Filter`가 움직이는 보폭으로서 사용자가 사전에 정의
> >
> > > **`feature map`** :  
> > > 。input된 `image`와 `filter` 간 `Convolution Operation`의 결과값  
> > > ▶ image의 특징( feature )를 catch하는 map.
> >
> > > **`Channel`**  
> > > 。`Convolution Operation`에 활용되는 **`Filter`의 `channel`은 연산을 위해 `input`된 `Image`의 `channel`과 반드시 동일**  
> > > **`Depth`** : `channel`의 수
> > >
> > > ![](/assets/images/velog/51de642ccaae0fc963300707002699fbff0d21b3e50c8620ca442719b0474f60.png)
>
> > **`Pooling Layer`**  
> > 。`CNN`에서 `Convolution Layer`의 사이에 배치되어 **`Kernel`**을 이용해  주요 `Feature`를 추출하여 유지하는 역할을 수행  
> > ▶ `Convolution Layer`에서 도출된 `Output Feature Map`에서 사용자에 의해 설정된  **`Kernel`**을 이동하면서 `neuron`을 pooling.
> >
> > 。**`Kernel`**을 이용해 `Feature Map`의 `Channel`의 `Depth`는 유지하고 공간크기( `width` & `height` )를 감소.
> >
> > 。`Convolution Layer`와 달리 `Pooling Layer`의 `Kernel`의 parameter는 학습할 필요가 없음.
> >
> > > **`Pooling Layer`의 역할**  
> > > 。**`Dimensionality Reduction` & `Efficiency`** :  
> > > `Feature Map`의 공간적 크기를 줄여서 추가적으로 학습해야하는 `Weight Parameter`가 감소하여 효율적이며 이에 `Model`이 `Sparse` 되면서 `Overfitting`도 감소.
> > >
> > > 。**`Translation Invariance`** :  
> > > **`Image`의 적은 `Translation`에도 `Robust`하여 `Invariance`한 Feature를 획득 가능**  
> > > ▶ `Image`에서 각도 차이 발생시 `Kernel`의 범위 안에서 사소한 변화가 발생한 경우 동일한 `Neuron`을 `Pooling`하여 `Invariance`한 `Feature`를 도출.
> >
> > > **`Pooling Layer`에서의 `Kernel` 종류**  
> > > 。`Kernel`의 Size / `stride`는 `Modeler`가 설정.  
> > > 。`Convolution Layer`의 `Kernel` ( = `Filter` )와 역할에서 차이 존재.
> > >
> > > ![](/assets/images/velog/5ee557ced387fb08665d751fc319cbdebfbf85b6a7d56d66bfd25687cfafbff6.png)
> > >
> > > **`Max Pooling`** / **`Average Pooling`** / **`Global Average Pooling`**
> > >
> > > > **`Pooling`시 `Output Feature Map`의 $W&#95;{out}$ , $H&#95;{out}$ 도출하기**  
> > > > 。`Input Tensor` = ( $N$ , $C&#95;{in}$ , $H&#95;{in}$ , $W&#95;{in}$ )  
> > > > 。`Output Tensor` = ( $N$ , $C&#95;{out}$ , $H&#95;{out}$ , $W&#95;{out}$ ) 라고 가정시. ( $N$ : Batch size )
> > > >
> > > > `pytorch`에서 **`nn.MaxPool2d(kernel_size,stride,padding)`**로 설정하여 `Max Pooling Layer`을 도출했을때,
> > > >
> > > > $\displaystyle H&#95;{out}=\frac{(H&#95;{in}+2&#42;padding)-kernelsize}{stride}+1$
> > > >
> > > > $\displaystyle W&#95;{out}=\frac{(W&#95;{in}+2&#42;padding)-kernelsize}{stride}+1$
> > > >
> > > > 。**`Convolution Operation`의 연산후의 `Output Feature Map`의 $W&#95;{out}$ , $H&#95;{out}$도 동일!**
>
> > **`Fully-Connected Layer`**  
> > 。`CNN`에서 마지막 순번의 `Convolution Layer` 또는 `Pooling Layer`에서 도출된 `3D Tensor`인 `Output Feature Map`을 `1D Vector`로 `Flattening`.  
> > ▶ `Fully-Connected Layer`은 모든 입력층의 뉴런에 대하여 서로 연결된 상태로 학습을 수행.                 <span>  
> > 。지도학습의 목표는 Input된 `Image`의 `Class`를 예측하는 것이므로 **`Fully-Connected Layer`의 `Output`은 `softmax` 활성화함수를 통해 `Class`에 속할 확률을 연산**.
> >
> > > **`nn.Linear(input_size, Output_size, 편향사용여부)`** :  
> > > 。**`Fully-Connected Layer`**를 정의하는 함수  
> > > ▶ `Fully-Connected Layer`를 활용하기 전에, `input tensor`를 1차원 Vector로 `flattening`
> > >
> > > ex) `CNN`에서 $x$의 size가 ( $N$,$C$,$H$,$W$ )의 `tensor`일때, `x=x.view(-1,H*W*C)`로 1차원 벡터로 Flattening.

> **CNN 종류**
>
> > **`LeNet`**  
> > 。 첫번째 `CNN Architecture`로서 1988년 `Yann LeCun`에 의해 제안됨.  
> > ▶ 본래 수기로 작성된 Digits( 손가락으로 표현가능한 0~9까지의 숫자 )를 인식하기위해 개발됨.
> >
> > `Architecture` :  
> > 。`Input Layer`  
> > 。[ `Convolutional Layer` , `Pooling Layer` ] `*` 2  
> > 。`Fully Connected Layer` `*` 2
>
> > **`AlexNet`**  
> > 。  
> > `Architecture` :  
> > 。`Convolutional Layer * 5` + `Pooling Layer * 3`  
> > 。`Fully Connected Layer` `*` 2
>
> > **`ILSVRC`( The ImageNet Large Scale Visual Recognition Challenge)**
> >
> > ![](/assets/images/velog/cd232161f24b6aae7412f071864e75a50333fc1261445e57b077170fb7d625e4.png)
> >
> > 。2010년 ~ 2017년까지 개최된 `Image Recognition` 분야에서 가장 유명한 `Computer Vision` 대회  
> > 。`CNN`이 주목을 받게된 계기가 된 대회로서 전부 `CNN` 구조로 구성되어있으며, 구조를 변경하면서 Error를 개선
> >
> > 。대규모 `Image Dataset` ( 1000개의 Class로 구성된 `1500`만개의 `3*256*256`의 `Image` )