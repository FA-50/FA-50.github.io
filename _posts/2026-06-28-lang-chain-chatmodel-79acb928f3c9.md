---
title: Lang Chain - ChatModel
date: 2026-06-28 18:08:30 +0900
categories:
- Lang Chain / Lang Graph
tags: []
permalink: /posts/lang-chain-chatmodel-79acb928f3c9/
math: true
render_with_liquid: false
velog_id: f31a82ef-8e21-4959-91d6-7df77930e006
last_modified_at: 2026-12-09 22:39:51 +0900
---

> **`ChatModel`**  
> 。`LLM`과 대화하기 위한 `LangChain`의 `추상 클래스`  
> ▶ `외부 LLM`의 `ChatModel 구현체`를 활용해서 `소통`을 수행
>
> 。`Runnable 인터페이스`의 `구현 클래스`로서 `LLM`과 `소통`을 담당  
> ▶ `LCEL 파이프라인`의 `구성요소`로서 작용하며, `invoke()`를 실행 시 `LLM`에게 실제로 `Prompt`를 전달.
>
> 。전달 후 `LLM`으로 부터의 결과는 `Message 객체`로서 도출
>
> > **`ChatModel객체.invoke(프롬프트)`**  
> > 。`ChatModel`은 `Runnable`을 `구현`하므로, `invoke() 메서드`를 구현
>
> > **`ChatGoogleGenerativeAI` / `ChatGroq` / `ChatOllama`**  
> > 。`Groq 클래스`에 대한 `ChatModel 구현체`
> >
> > 。`인터페이스 분리 원칙`을 통해 `추상클래스`에 구현된 `메서드`만 확인해서 사용.  
> > ▶ `추상화`를 통해 `내부 구현`을 알지 못해도 사용이 가능.
> >
> > ```python
> > !pip install -Uq langchain-groq dotenv
> > ```

> **`ChatModel` 생성 옵션**
>
> ```python
> model = ChatGroq(
>     model=모델명,
>   	api_key=API_KEY,
>     temperature=정도,
>   	max_tokens=토큰수,
>   	base_url='주소'
> )
> ```
>
> > **`model`** :  
> > 。사용할 `LLM 제공자`의 `모델`을 설정
>
> > **`api_key`** :  
> > 。`LLM API KEY` 설정  
> > ▶ `Local Ollama`를 사용하는 경우, `ChatOllama`에 `API Key`를 정의하지않아도 된다.
>
> > **`temperature`** :  
> > 。`AI 모델`의 `응답 다양성 정도`를 결정하는 `옵션`
> >
> > 。`temperature 값`이 낮으면 `확률 높은 결과`만 제공하며 비교적 `정확한 답변`을 도출하지만, `짧은 답변`이 도출될 수 있음.  
> > ▶ 보통 `temperature=0.1` 설정
> >
> > 。`temperature 값`이 높으면 `확률 낮은 결과`만 제공하며, 다양하고 유연한 `답변`을 도출하지만, 정확하지 않음.  
> > ▶ 보통 `temperature=1.0` 설정
>
> > **`max_tokens`** :  
> > 。`응답`할 `토큰`의 `최대 수`를 지정  
> > ▶ 적게 설정 시 중간에 `문맥`이 끊길 수 있으나, `토큰수`를 제한해야 경제적으로 돈을 절약 가능하므로 설정하는게 좋다.
>
> > **`base_url`** :

> **`Lang Chain` 구성 시 `서비스`를 사용하기 위해 `API-KEY`를 구축해야한다.**  
> 。각 `AI Service` ( `Google`, `ChatGPT`, `Claude` )에 적합한 모델이 있는지 확인 후 결제해서 사용하기
>
> 。`Ollama` 등의 `Hugging Face`를 사용해서 로컬에서 테스트 가능

> **`OpenAI API`** [OpenAI API](https://platform.openai.com/login)  
> 。`API Key`는 `프로젝트 단위`로 제공.  
> ▶ `계정`에 금액 결제 시 `프로젝트 단위`로 독립적으로 결제를 수행
>
> > **`OpenAI` -> `API 플랫폼` 진입 및 `API Key` 발급**  
> > 。좌측 `Control Panel`에서 `API Keys -> Create new secret key`를 통해 `API Key` 생성
> >
> > ![](/assets/images/velog/7ddbf5c1e791a5449208d902c6811b14b42cc765f00ee378c1b8423a16fc3554.png)
> >
> > 。`Project` : `Secret Key`를 생성할 `프로젝트` 설정
> >
> > 。`Permission` : 해당 `Secret Key`가 수행가능한 `권한`을 설정
> >
> > ▶ 이후 `GPT Secret Key`를 생성 및 해당 `Key`로 `API`를 사용 가능

> **[Google AI Studio](https://aistudio.google.com/welcome?utm_source=google&utm_medium=cpc&utm_campaign=Cloud-SS-DR-AIS-FY26-global-gsem-1713578&utm_content=text-ad&utm_term=KW_google%20ai%20studio&gad_source=1&gad_campaignid=23417416052&gbraid=0AAAAACn9t65CVoEMHF69oS8Ledf1P_9It&gclid=Cj0KCQjwjIPSBhCCARIsABGyK7uA3vGnm_-1N9EPehwpwUfNwJ6rRu5mPdbORTtYqVA_FANTFESeuKQaAjRIEALw_wcB)**
>
> > **`Dashboard` -> `API Key` 발급**
> >
> > ![](/assets/images/velog/a8aeb5c61028e79ac44a52e95167138aa0f25ccef9979fdfc3dc0f2a87e02409.png)
>
> > **`bash shell`에 `명령어`를 통해 `uv add 의존성` 설치**
> >
> > ```
> > uv add langchain-google-genai langchain langchain-groq dotenv
> > ```

> > **`.env 파일` 정의**  
> > 。`GOOGLE_API_KEY` 변수에 설정
> >
> > ```
> > GOOGLE_API_KEY=API키명
> > ```

> > **`Python`을 통해 `Google` 전용 `ChatModel`( = `ChatGoogleGenerativeAI` ) 생성**  
> > 。[모델 종류](https://ai.google.dev/gemini-api/docs/models?hl=ko)
> >
> > ```python
> > from langchain_google_genai import ChatGoogleGenerativeAI
> > import os
> > from dotenv import load_dotenv
> > load_dotenv()
> > API_KEY = os.getenv("GOOGLE_API_KEY")
> > model = ChatGoogleGenerativeAI(
> >     model="gemini-2.5-flash", # 무료모델
> >     api_key=API_KEY
> > )
> > ```

> **[Groq](https://console.groq.com/home?utm_source=website&utm_medium=outbound_link&utm_campaign=dev_console_click&_gl=1*1jigc4n*_gcl_au*MjU0NTcyMy4xNzgyNDM2MjQ2*_ga*NjAyMjc4NDk3LjE3ODI0MzYyNDY.*_ga_4TD0X2GEZG*czE3ODI2NDIxNzIkbzMkZzAkdDE3ODI2NDIxNzIkajYwJGwwJGgw)**  
> 。`무료`로 사용할 수 있는 장점이 존재
>
> > **`Api Keys -> Create API Key`를 통해서 `API Key` 생성**
> >
> > ![](/assets/images/velog/b288745b347d6fb05dfa7dfa4e4aa002ee279cd3ec8a2f6d84a909680b34e421.png)
>
> > **`.env 파일` 정의**  
> > 。`GROQ_API_KEY` 변수에 설정
> >
> > ```
> > GROQ_API_KEY=API키명
> > ```

> > **`bash shell`에 `명령어`를 통해 `uv add 의존성` 설치**
> >
> > ```
> > uv add langchain-groq langchain langchain-groq dotenv
> > ```

> > **`Python`을 통해 `Groq` 전용 `ChatModel` ( = `ChatGroq` ) 생성**  
> > [모델 종류](https://console.groq.com/docs/models)
> >
> > ```python
> > from langchain_groq import ChatGroq
> > import os
> > from dotenv import load_dotenv 
> > load_dotenv() # .env파일을 OS 환경변수로 등록
> > model = ChatGroq(
> >     model="llama-3.1-8b-instant"
> > )
> > ```
> >
> > 。`환경변수명`이 `GROQ_API_KEY`이면, `API_KEY`를 설정하지 않아도, `객체 생성시점`에서 자동으로 감지하면서 `환경변수`를 사용가능.

> **`ollama`**
>
> > **`ollama` 설치** : [ollama](https://ollama.com/library/qwen3.5)
> >
> > ```python
> > ollama pull qwen3.5:9b
> > ```
> >
> > ▶ `학습파라미터 수` :  `b : billion` / `m : million`
> >
> > 。`ollama pull qwen3.5:9b`를 통해 `pull` 및 `ollama list`를 통해 현재 `로컬 Ollama`의 `모델`을 확인
> >
> > ![](/assets/images/velog/8446545f07ebcb715e15535dec5bbfb8bdc1d295923c2cdaeacb0fc5f1297a2e.png)
>
> > **`ollama`에서 `Expose Ollama to the network` 활성화**
> >
> > ![](/assets/images/velog/6fc040262777a54d868479f876dfb015f1f5b308fab6ec775b41f6cdcb47d75e.png)
>
> > **`bash shell`에 `의존성 라이브러리` 설치**
> >
> > ```python
> > uv add langchain-ollama
> > ```

> > **`ChatModel` 정의** [ChatOllama Integration](https://docs.langchain.com/oss/javascript/integrations/chat/ollama)  
> > 。`로컬 Ollama`를 사용하는 경우 `ChatOllama`에 `API Key`를 정의하지 않아도 괜찮다.
> >
> > ```python
> > from langchain_ollama import ChatOllama
> > model = ChatOllama(
> >     model="qwen3.5:9b", # 모델 정의
> >     base_url="http://localhost:11434" # 로컬 루프백 IP 정의
> > )
> > ```