---
title: Python 데이터 라이브러리 및 함수
date: 2025-03-14 14:30:37 +0900
categories:
- Python
tags: []
permalink: /posts/python-numpy-pytorch-abe3a6314150/
math: true
render_with_liquid: false
velog_id: 49bc452a-2f47-4f54-8e31-3c7d59e2dc9f
last_modified_at: 2026-12-16 15:39:46 +0900
image:
  path: /assets/images/velog/4ffc5a7b0a8fa9a37b6cb3aab0e2c3dec88ecb507795a3144cbf534152b6e682.png
---

Python
-

> 데이터 관련 라이브러리
<br>
>- **`pandas` [판다스](/posts/pandas-db02206f63d9/)**
<br>
>- **`numpy` [Numpy](/posts/numpy-4010139370db/)**
<br>
>- **`nltk` ( Natural Language Toolkit )**
    。`cmd`에서 `pip install nltk`로 라이브러리 설치
  。자연어처리 ( `NLP` )를 위한 `python library`
  <span>
  。영어 기반 문장의 전집 ( `corpus` )에 대하여 `Text Preprocessing`를 위한 `Capitalization`, 토큰화( `Tokenization` ), 불용어 제거 ( `Stopword Removal` ) 같은 기능을 제공
<br>
- **`PyTorch`** :
。딥러닝 및 신경망 모형을 훈련 및 구현하는데 활용되는 `Python Machine Learning Library`
▶ GPU를 통한 고속연산이 가능.
<br>
>- **`BeautifulSoup`**
。**웹크롤링 라이브러리** : 웹페이지의 `HTML` 또는 `XML` 문서에서 특정 태그에 담긴 원하는 정보를 추출하여 `Parsing`( 구문분석 ) 할 수 있도록 하는 라이브러리
  <br>
>- **`string`** : `import string`
  。`python`의 표준 library에 포함된 문자열 관련 `module`
    ▶ 문자, 숫자, 기호, 문자열 상수 등의 함수를 제공
    <span>
 。`string.punctuation`을 통해 구두점을 확인 가능
  
 > **`정규표현식` ( `Regex` : Regular Expression )**
      。`문자열`에서 특정 `패턴`을 검색, 처리하기 위한 문법체계
<br> 
      > **`정규표현식` 문법**
<span>
      >- **`문자열.문자열`** : 특정 문자열 사이 임의의 한 문자로서 검색
      ▶ `'a.b'` ▶ `acb` , `arb`를 포함하는 문자열 선택
      <br>
      >- **`^문자열`** : 특정 문자열로 시작하는 경우 검색
      ▶ `'^abc'` ▶ `abc`로 시작하는 문자열 선택
      <br>
      >- **`$문자열`** : 특정 문자열로 끝나는 경우 검색
      ▶ `'$abc'` ▶ `abc`로 끝나는 문자열 선택
      <br>
      >- **`문자열*`** : 문자열이 0번 이상 반복하는 경우 검색
      ▶ `'a*'` ▶ ` ` , `a` , `aa` , ... 를 포함하는 문자열 선택
      <br>
      >- **`문자열+`** : 문자열이 1번 이상 반복하는 경우 검색
      ▶ `'a+'` ▶  `a` , `aa` , ... 를 포함하는 문자열 선택
      <br>
      >- **`?`** : 문자열이 0개 또는 1개일때 선택
      ▶ `'a?'` ▶ ` ` , `a` 를 포함하는 문자열 선택
      <br>
      >- **`[문자열]`** : 문자 집합에 해당하는 경우 선택
      ▶ `[abc]` ▶ `a` , `b` , `c` 를 포함하는 문자열 선택
      <br>
      >- **`[^문자열]`** : 문자 집합에 해당하지않는 경우 선택
      ▶ `[^0-9]` ▶ 숫자를 제외한 문자열 선택
      <br>
      >- **`문자열{m,n}`** : 설정된 반복횟수만큼의 문자열을 검색
      ▶ `a{2,4}` ▶ `aa` , `aaa` , `aaaa` 를 포함하는 문자열 선택
      <br>
      >- **`\d`** : 0~9의 숫자를 포함하는 문자열 선택
      <br>
      >- **`\w`** : 단어문자( 영문자 + 숫자 + `_` )를 포함하는 문자열 선택
      <br>
      >- **`\s`** : 공백문자( ` ` , `탭` )를 포함하는 문자열 선택
  >> **`Regex` 예시**
      。`[A-Z]\w+` : 대문자 영문자로 시작하는 단어를 선택
   
      

  
 
      
      
      
      
> **`PyTorch`** : 
    。딥러닝 및 신경망 모형을 훈련 및 구현하는데 활용되는 `Python Machine Learning Library`.
    ▶ `GPU`를 통한 고속연산이 가능.
    <span>
。기존 `Tensor`에서 많이 개선되었으며, `Gradient`를 자동으로 계산하여 `ANN`의 구현이 간편.

 > **`torch`** : `import torch as t`
  >- **`t.utils.data.DataLoader(데이터셋, batch_size=배치데이터수, shuffle=Boolean)`**
      。미니배치학습을 수행하기위한 데이터로더
      <br>
  >- **`t.optim.Adam(모형매개변수, lr=학습율)`** : 
      。`adam` 형식의 `optimizer`객체를 생성.
      <span>
        **`optimizer객체.zero_grad()`**:
        。현재 `gradient` 초기화
        ▶ `배치 학습` 중 매 `iteration`마다 `gradient`를 초기화하여 누적하는 것을 방지
        <span>
  >**`optimizer객체.step()`**
       。모형의 매개변수를 update.
        <br>
>- **`t.argmax(tensor)`** :
        `tensor`에서 가장 큰 값의 index를 반환.


 > **`torchvision`** : `import torchvision`
        。이미지 데이터의 처리, 변환을 수행하는 모듈
<br>
        >- **`torchvision.datasets`** : `import torchvision.datasets as datasets`
<span>
    **`datasets객체.MNIST(root=".data", train=훈련데이터여부, download= root경로에서 다운로드여부, transform=transform변수)`**
      。`MNIST` 데이터셋을 생성.
      <BR>
>- **`torchvision.transforms`** : `import torchvision.transforms as transforms`
      。`이미지`를 `Tensor`로 변환 및 `정규화`를 수행하는 역할을 수행.
        ex)
        ![](/assets/images/velog/e9c4014f47f4ff46f731adfe87d88a73d6e0be6e5f4f06a7e96f03dbc37fb8bd.png)
▶ `0.5, 0.5` 를 평균으로 갖는 값으로 `정규화` 후 변환.
<br>
>- ** `torch.nn`** 
        。`Neural Network` 모형을 구현하는 모듈
        `import torch.nn as nn`
        >>>- **`nn.Module`** : 
        。`Pytorch`의 모든 신경망의 기본 Class.
        ▶ 신경망 모형 생성 시 해당 Class를 상속하여 활용.
        <span>
          。신경망 모형 내부에 여러 Layer ( `nn.Linear`, `nn.Conv2d` )를 정의.
          ▶ 이후 순전파연산 `forward` 구현
          <span>
         。`모형객체.train()` : 모형 학습수행
          <br>
        >>>- **`nn.ReLU()`**
          。활성화함수에서 `ReLU` 함수 구현.
          <BR>
       >>>- **`nn.CrossEntropyLoss()`** : 
            。교차엔트로피 손실함수 생성.
            <br>
       >>>- **`교차엔트로피객체(신경망모형출력값, groundtruth)`**
            。신경망모형의 정답지와 예측치의 차이를 도출하여 **$CEE$ 적용 시 `softmax` 활성화 함수를 적용하지 않은 예측치를 적용**
       <br>
      >>>- **`손실함수결과객체.backward()`** : 
            。$\frac{\partial L}{\partial w}$의 역전파를 수행하여 기울기만 도출.
            ▶ `optimizer객체.step()`을 통해 매개변수 update.
            <br>
            >>>- **`nn.Conv2d(Input 채널수, Output 채널수 , Kernel size , Stride Size , Padding size )`**
    。`Convolution Layer`를 구현하는 `pytorch` module
            <span>
    。**`input 채널수`** : `Input Feature Map`의 `depth`
    ex) RGB의 `Image`의 경우 3
  。**`output 채널수`** : `Output Feature Map`의 `depth`
  。**`Kernel size`** : `Kernel`( = `Filter` )의 size
 ex ) 2의 경우 2*2 
  。**`stride`** : `Kernel`의 `step size`
  ▶ 기본값 = 1
   。**`padding`** : `Input Feature Map`의 가장자리에 추가되는 `padding`의 크기
      ▶ 기본값 = 0
              <br>
    >>>- **`nn.MaxPool2d(kernel_size,stride,padding)`**
       。`Max Pooling Layer`를 구현하는 `pytorch` module
              <span>
      。`stride` : 기본값 = `kernel_size`
      。`padding` : 기본값 = 0
                <br>
    >>>- **`nn.Linear(input_size, Output_size, 편향사용여부)`** : 
    。**`Fully-Connected Layer`**를 구현하는 `pytorch` module
         ▶ `Fully-Connected Layer`를 활용하기 전에, `input tensor`를 1차원 Vector로 `flattening`
          ex) `CNN`에서 $x$의 size가 ( $N$,$C$,$H$,$W$ )의 `tensor`일때, **`x=x.view(-1,H*W*C)`**로 1차원 벡터로 Flattening.
                <span>
    。뉴런의 `PreActivation`으로 $y=b+\sum wx$와 동일.
        。`Network` 모형의 `__init__()`에서 class 기본속성을 설정 시 정의.
        ▶ 해당 기능은 `forward()`에서 활용. 
                  <br>
 >>>- **`torch.nn.RNN(input_size, hidden_size, num_layers, nonlinearity,batch_first,Bidirectional)`**
   。`RNN` Layer를 구현하는 `pytorch` module
 ![](/assets/images/velog/bf19c0607d01f2a2fc2840c9329eccb600bc6982201b87931bf3c9393e7072e1.png)  
  **`torch.nn.RNN`의 입력 / 출력 차원**    
 **`input`** : [ `input` 데이터 , $h_0$ ]
 。`input` 데이터
   ▶ `tensor shape` : $(N,L,H_{in})$
                  $N$ : batch size
                  $L$ : sequence Length
                  $H_{in}$ : input size
      <span>
 。$h_0$ : 최초 `hidden state`
 ▶ `tensor shape` : $($ Numlayers , $N$ , $H_{out}$ $)$
        <span>
**`output`** : [ `output` 데이터 , $h_n$ ]
`output` 데이터
    ▶ `tensor shape` : $(N,L,H_{out})$ 
 $H_{out}$ : hidden size
       <span>
 。$h_n$ : 마지막 `hidden state`
    ▶ `tensor shape` : $($numlayer , $N$ , $H_{out}$$)$
 >>>>- **`input_size`** : 
                  입력층으로 전달한 데이터 ( =뉴런 )의 크기(= 차원)
                  <br>
 >>>>- **`hidden_size`**  : 
           각 `time step`($t$)에서 전달하는 `hidden state`( $h_t$ )의 차원
      ▶ $x_t$와 이전 `hidden state` $h_{t-1}$을 통해 새로운 $h_t$ 구축 시의 $h_t$의 차원
                    <br>
   >>>>- **`num_layers`** : 
   `Deep RNN` 구현을 위해 쌓을 여러층의 `RNN`의 Layer 수를 설정
 ▶ `num_layers=2`일 경우, 2층 RNN으로서 첫번째 층 `RNN`의 출력이 두번째 층 `RNN`의 입력이 된다.
                      <br>
  >>>>- **`nonlinearity`**
                  。`RNN`에 사용될 비선형 활성화함수 설정.
          ex) `tanh` , `relu`
  ▶ default : `tanh`
                  <br>
  >>>>- **`batch_first`** : 
                  。`input` 또는 `output` 의 `tensor`가 (`batch` , `seq` , `feature`)로서 `batch` 차원을 가장 앞에 둘 경우 `True`로 설정.
  ▶ (`seq` , `batch` , `feature`) 순서일 경우 `false`로 설정.
  <br>
  >>>>- **`bidirectional`** : 
     。`RNN`을 양방향으로 구성 시 `True`로 설정.
                  ▶ 하나의 `time step`에 대해 양방향으로 `hidden state`가 반영됨.
    >>>- <br>
           <br>
   >>>- **`torch.nn.LSTM(input_size, hidden_size,num_layers,batch_first,Bidirectional)`**
  。`LSTM` 을 구현하는 `pytorch` module
![](/assets/images/velog/49fc5a37848241360c2600ecfc1c57d952781008d12e852b5dc88b46cec9d9e5.png)
**`torch.nn.LSTM`의 입력 / 출력 차원**    
  **`input`** : [ `input` 데이터 , [ $h_0$ , $c_0$ ] ]
  。 `input` 데이터 
           ▶ `tensor shape` : $(N,L,H_{in})$
                  $N$ : batch size
                  $L$ : sequence Length
                  $H_{in}$ : input size
      <span>
 。$h_0$ , $c_0$ :
  ▶ `tensor shape` : $($`num_layers`$,L,H_{out})$
                  $L$ : sequence Length
                  $H_{out}$ : hidden size
<span>
**`output`** : [ `output` 데이터 , [ $h_n$ , $c_n$ ] ]
。`output` 데이터
    ▶ `tensor shape` : $(N,L,H_{out})$ 
 $H_{out}$ : hidden size
  <span>
 。$h_n$ , $c_n$ :
  ▶ `tensor shape` : $($`num_layers`$,N,H_{out})$
   >>- <br>
            <br>
            >>- **`import torch.nn.functional as F`**
            >>>- **`F.softmax(모형출력값,dim=1)`**
            。출력값을 softmax로 적용하여 확률로 변환
            <br>
            >>>- **`F.cross_entropy(모형예측값,정답지,reduction="none")`**
            。손실함수결과값객체생성.
            `reduction="none"` : `iteration`의 sample마다 `loss`를 따로 계산하여 반환.
            `reduction="mean"` : 전체 batch에 대한 loss 평균을 반환.
            `reduction="sum"` : 전체 loss의 합

    
    
> **`Tensor`**
      。`PyTorch`에서 `데이터`를 `배열`로 표현하는 기본단위로서 `NumPy array`와 유사하지만, `GPU 가속`을 활용할 수 있는 특징이 존재.
      ▶ `다차원 행렬`로 표현하는데 좋다.
<span>
> **`Tensor` 생성**
<br>
 >- **`torch.tensor( [리스트] )`** : 
    。`1차원 Tensor` 생성
    <br>
>- **`torch.tensor( [ [리스트1], [리스트2], [리스트3], ... ] )`**
   。 `다차원 정방행렬`의 `Tensor` 생성.
    ▶ `정방행렬`이므로, 각 리스트의 `요소의 수`와 `리스트 수`가 동일해야한다.
![](/assets/images/velog/b970e6b9aa4b1dad6e7970b6b39a4843cf6e023c21b4e9f55057fde0e92748ae.png)
 <br>
 >- **`torch.rand( (행수,열수) )`**
      。랜덤값으로 구성된 `Tensor` 생성
      <br>
 >- **`torch.ones( (행수,열수) )`**
     。요소가 1로 구성된 `Tensor` 생성
      <br>
>- **`torch.zeros( (행수,열수) )`**
     。요소가 0으로 구성된 `Tensor` 생성.
      <br>
>- **`torch.ones_like(tensor)`** : 
      。입력 `tensor`와 동일한 `shape`을 가지는 원소가 1로 구성된 `Tensor` 반환
      <br>
  >- **`torch.rand_like(tensor, dtype=torch.float)`** : 
      。입력 `tensor`와 동일한 `shape`을 가지는 원소가 `[0, 1]` 사이의 랜덤한 값으로 구성된 `Tensor` 반환
      。기본적으로 입력 `Tensor`의 `dtype`과 `device`를 상속
      ▶ `dtype` 속성을 통해 임의로 `dtype=torch.float` 또는 `device="cuda"`로 변환이 가능.
      <br>
 >- **`torch.form_numpy(npArray배열)`**
      。`Numpy 배열`에서 `Tensor`로 형변환.
     ![](/assets/images/velog/cbfab909807598c63282cfdd8a9b9addfbbb8b001f2e36e97ce97d523fdc9928.png)
      <br>
> **`Tensor` 관련 함수**
<br>
>- **`torch.matmul(Tensor1, Tensor2)`** : 
    。두 `Tensor`의 행렬곱을 수행.

      

 > **`nltk` ( Natural Language Toolkit )**
  。자연어처리 ( `NLP` )를 위한 `python library`
  <span>
  。영어 기반 문장의 전집 ( `corpus` )에 대하여 `Text Preprocessing`를 위한 `Capitalization`, 토큰화( `Tokenization` ), 불용어 제거 ( `Stopword Removal` ) 같은 기능을 제공
 >>- **`from nltk.corpus import stopwords`**
    。`Stopword Removal`을 수행
    ▶ `Stopword`( 의미가 없는 단어 : is, the .. )를 제거.
    >>>- **`stopwords.words('english')`**
    。영어로 구성된 `Stopword`의 `list`를 불러오기
    >>- <br>
    <br>
    >>- **`from nltk.tokenize import word_tokenize`**
    。공백과 구두점 기준으로 자동으로 `Tokenize`를 수행
    ▶ 문장을 단어 or 형태소 ( `morpheme` ) 단위로 분할하는 작업
    <span>
    。유연하게 단어( = `token` )을 분리 시 `RegexpTokenizer`를 통해 정규식패턴( `Regex` )을 활용해서 유연하게 `token`을 분리 가능.
    >>>- **`word_tokenize("문장")`**
    。 문장을 단어와 구두점 단위로 분할
    <span>
    ex)
      >>>```python
tokens = word_tokenize("This is a sample sentence.")
      # 출력: ['This', 'is', 'a', 'sample', 'sentence', '.']
      >>>```
  >>- <br>
      <br>
 >>- **`from nltk.tokenize import RegexpTokenizer`**
      。정규표현식(`Regex`) 기반 `Tokenizer`로서 `Regex`를 통해 문장에서 사용자가 원하는 패턴에 따라 단어( `token` )을 분리
    >>>- **`RegexpTokenizer("정규표현식패턴")`** : 
      。해당 `Regex` 기반으로 `Tokenize`를 수행하여 `Token`을 추출하는 `Tokenizer` 생성
      ▶ **`RegexpTokenizer("정규표현식패턴").tokenize(문장)`** 을 통해 `tokenize`를 수행
      <span>
     ex) 
    ![](/assets/images/velog/fd915293a6cbaa68839dc03036ba29dd9938d0d544ebbd8fa174ad85acfd6133.png)
  >>-    <br>
      <br>
>>- **`from nltk.stem import WordNetLemmatizer`**
      。`Lemmatizer`로서 단어의 문법적원형( `lemma` )를 찾아주는 도구
      <span>
        ex ) `run` , `running` , `ran` 
        ▶ `run`으로 변환
        ex ) 	`better → good`
  >>>- **`WordNetLemmatizer객체.lemmatize("단어")`**
        。입력된 단어를 원형으로 return.
> > > ```python
> > > WordNetLemmatizer().lemmatize("running")   # 출력: 'running' (기본은 명사로 인식)
> > > WordNetLemmatizer().lemmatize("running", pos='v')  # 출력: 'run'
> > > ```
      >>- <br>
        <br>
   >>- **`from nltk.stem.porter import PorterStemmer`**
    。`Stemmer`로서 단어의 접미사를 잘라서 단어의 어간( `stem` )을 추출
        <span>
。`Lemmatizer`와 동일하게 단어를 원형화하는 도구지만, 의미를 고려하지않고 단순하게 어간을 추출하기위해 단어를 자르는 방식으로서 정확도가 낮음
> > ```python
> >  from nltk.stem import WordNetLemmatizer
> > from nltk.stem.porter import PorterStemmer
> > lemmatizer = WordNetLemmatizer()
> > stemmer = PorterStemmer()
> > print(stemmer.stem("studies"))        # 결과: "studi" (잘림)
> > print(lemmatizer.lemmatize("studies"))# 결과: "study" (문법적 처리)
> > print(stemmer.stem("better"))         # 결과: "better" (변화 없음)
> > print(lemmatizer.lemmatize("better", pos="a"))  # 결과: "good" (형용사로 처리)
> > ```
    >>>- **`PorterStemmer().stem("단어")`**
     。단어의 단순 규칙 기반 접미어 제거
        
        
 > **`BeautifulSoup`** : `from bs4 import BeautifulSoup`
。**웹크롤링 라이브러리** : 웹페이지의 `HTML` 또는 `XML` 문서에서 특정 태그에 담긴 원하는 정보를 추출하여 `Parsing`( 구문분석 ) 할 수 있도록 하는 라이브러리
    >>- **`BeautifulSoup('html구문', '파싱방법')`**
     。특정 `HTML Document`에서 특정 태그의 `text`를 쉽게 추출할 수 있도록 `BeautifulSoup` 객체 생성
   ▶ 특정 `HTML`문서에서 정보를 웹크롤링 시 사용
          <span>
 。`'lxml'` : `HTML/XML`문서를 `Tree` 구조로 파싱하여 `tag` / `attribute` / `text` 등을 쉽게 검색하고 추출할 수 있도록 설정
>>>- **`BeautifulSoup객체.find('태그종류').text`**
       。`HTML`문서의 태그에 해당하는 `innerHTML`를 return
      >>>```python
html = "<html><body><h1>Hello</h1></body></html>"
soup = BeautifulSoup(html, 'html.parser')
print(soup.find('h1').text)   # 출력: Hello
      >>>```
   .
>>>- **`BeautifulSoup객체.get_text()`** : 
            。`BeautifulSoup` 객체에서 모든 태그가 제거된 순수한 텍스트 내용을 추출하여 하나의 문자열로 반환
> > > ```python
> > > def remove_html(text):
> > >   soup = BeautifulSoup(text,'lxml')
> > >   return soup.get_text()
> > > html = "<html><body><h1>안녕하세요</h1><p>여기는 <b>ChatGPT</b>입니다.</p></body></html>"
> > > print(remove_html(html))
> > >   # 출력 : 안녕하세요여기는 ChatGPT입니다.
> > > ```
            