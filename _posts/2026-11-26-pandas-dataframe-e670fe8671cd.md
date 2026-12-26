---
title: Pandas - I/O / DataFrame 전처리 메서드
date: 2026-11-26 15:04:30 +0900
categories:
- Pandas/Numpy
tags: []
permalink: /posts/pandas-dataframe-e670fe8671cd/
math: true
render_with_liquid: false
velog_id: d64fed0c-56bc-4210-8bb9-9873306b114a
last_modified_at: 2026-12-16 23:35:14 +0900
image:
  path: /assets/images/velog/ecc6a5c551431881eb9b8ed6e9b47370f7919ad12b27a848a532af5b53cf53be.png
---

> **`pandas I/O API`**
>
> 。`XXX` : `csv / json / html / clipboard / excel / pickle / sql`
>
> > **`pd.read_XXX('파일명', header=열이름 지정된 행번호, index_col=인덱스 역할 열번호/열이름)`**  
> > 。`파일`을 읽어서 `DataFrame 객체`로 반환
> >
> > 。`df`가 변경 시 다시 `재복원`을 위해 `original = df.copy()`를 활용해 원본을 저장.
> >
> > ```python
> > import pandas as pd
> > urlcsv = 'https://raw.githubusercontent.com/Soyoung-Yoon/data_01/main/youtube_rank.csv'
> > df = pd.read_csv(urlcsv)
> > original = df.copy()
> > print(type(df))
> > ```
> >
> > 。`DataFrame` 생성 시 `Column` 별로 `dtype`이 자동으로 결정되므로 추가적으로 `dtype`을 바르게 변경해야함.  
> > ▶ `숫자`는 `int,float` , 나머지는 `object`로 결정  
> > ▶ `DataFrame`의 특정 `Series`의 `dtype` 변경 시 `df객체['열이름'].astype['dtype명']` 입력
> >
> > 。`header=열이름 행번호` : `열 이름`이 표시된 `행 번호`를 입력  
> > ▶ 정의하지 않는 경우, 첫 행을 `header`로 사용 ( `header=0` )  
> > ▶ `파일 내부`에 `header`가 없는 경우, `header=None` 설정 후 `names=[열이름1, ...]`으로 각 `열`의 이름을 설정.
> >
> > 。`index_col='열이름'` : `인덱스 역할`을 수행하는 `열 이름/ 열 번호`를 입력  
> > ▶ 지정하지않으면 `일련번호`로 부여됨
> >
> > 。`na_filter=False` : `파일`에서 `데이터`를 가져올 때 `결측치`를 `np.nan`으로 읽는 것을 방지  
> > ▶ `문자열 NA`로 읽어옴

> -
> >
> > > **`pd.read_csv('파일명.csv', sep = '구분자', encoding = "cp949")`**  
> > > 。`CSV 파일`을 `DF`로 읽을 떄 사용
> > >
> > > 。`구분자`가 `,`가 아닌 경우, `sep='구분자'` 지정
> >
> > > **`pd.read_excel('XXX.xlsx')`**  
> > > 。`일반 엑셀파일`을 불러올 때 사용  
> > > ▶ 선행적으로 `xlrd`, `openpyxl` 등을 설치해서 `엑셀 형식`을 지원하도록 해야함.
>
> > **`DataFrame객체.to_XXX()`**  
> > 。`DataFrame 객체`를 해당 `파일 유형`으로 변환하여 저장하는 `메서드`
> >
> > > **`df객체.to_csv('파일명.csv', index=False)`**  
> > > 。 `DataFrame`에서 `Index`( = `Row Index` )를 포함하지 않은 상태로 `CSV 파일`로 저장  
> > > ▶ `index=False` 설정 시 `Row Index`를 미포함
> >
> > > **`df객체.to_numpy()`**  
> > > 。`DataFrame`을 `numpy ndarry`로 변환하여 반환하는 `메서드`
> >
> > > **`df객체.to_list()`**  
> > > 。`Dataframe`을 `List 자료형`으로 변환하여 반환하는 `메서드`

> **`데이터 타입` 변경**  
> 。`Series 객체`에 대해 적용
>
> > **`Series객체.astype('dtype명')`**  
> > 。특정 `Series`의 `dtype`을 변경하는 `메서드`  
> > ex ) `df['subscriber'].astype('int64')`
> >
> > 。`dtype 종류` :
> >
> > ![](/assets/images/velog/9560b6c1510ddad2930e0e5c1216ac256f3bd6413307560ee432b8da5edb9b40.png)
> >
> > 。`숫자`로 변환 시, `pd.to_numeric(Series객체)`를 입력하는 경우 어떤 `데이터`에서 문제 발생 시 파악 가능
> >
> > ![](/assets/images/velog/0460bcbb0f5497c127b57f21abc99a7b633be8018712e1fd280507bfeb9572ef.jpg)
>
> > **`pd.to_numeric(Series객체)` / `pd.to_datetime(Series객체)` / `pd.to_timedelta(Series객체)`**  
> > 。특정 `Series`의 `dtype`을 `숫자 / 날짜시간 / timedelta`로 변경 시 사용하는 `메서드`
> >
> > **`pd.to_datetime(Series객체, format='형식', errors='coerce')`**  
> > 。`%Y` : `4글자 년도` / `%y` : `2글자 년도` / `%m` : `2글자 월` / `%d` : `2글자 일`
> >
> > 。`errors='coerce'` 설정 시 변환이 안되는 데이터 출력
> >
> > 。`데이터 : 21-01-01` 인 경우, `pd.to_datetime(Series객체, format='%y-%m-%d')` 지정  
> > ▶ `2021-01-01` 로 `datetime64[ns]`로 설정
>
> > **`pd.Categorical(Series객체, categories=['카테고리1', ...], ordered=True)`**  
> > 。`카테고리` 역할의 `Series객체`를 `Categorical dtype`으로 변경 시 사용하는 `메서드`  
> > ▶ `ordered=True` 설정 시 정렬됨
> >
> > ![](/assets/images/velog/4254077f30d16f6434a28aed646ce94e99119ee9cf76f5578b5b20b0e92daf06.png)
>
> > **`pd.Timedelta(days=일)`**  
> > 。`n일`에 해당하는 `timedelta`(= 시간의 양) 생성  
> > ▶ `timedelta` : `n days hh:mm:ss`
> >
> > 。`timedelta객체.dt.days`
> >
> > 。`datetime +- timedelta = datetime`  
> > 。`datetime - datetime = timedelta`
> >
> > ```python
> > s = pd.Series([20211130, 20211205])
> > date['오늘'] = pd.to_datetime(s,format = '%Y%m%d')
> > date['내일'] = date['오늘'] + pd.Timedelta(days=1)
> > date['어제'] = date['오늘'] - pd.Timedelta(days=1)
> > date['일수'] = date['내일'] - date['어제']
> > print(date.head())
> > ```
> >
> > ![](/assets/images/velog/fd68fb129d4324a0b1d15c91f4acdc25c9c63c06cc82dfabbb69feba186fbbc3.png)
>
> > **`Timedelta`로 `시간 / 분 / 초` 도출하기**
> >
> > ```python
> > temp = pd.DataFrame()
> > s1 = pd.Series(["07:30:45", "20:15:12", "35:20:19"])
> > s2 = pd.Series(["07:30:50", "20:21:40", "38:11:08"])
> > temp['시간1'] = pd.to_timedelta(s1)
> > temp['시간2'] = pd.to_timedelta(s2)
> > temp['차이'] = temp['시간2'] - temp['시간1']
> > temp['합계'] = temp['시간2'] + temp['시간1']
> > temp['days'] = temp['합계'].dt.days
> > temp['seconds'] = temp['합계'].dt.seconds
> > ```
> >
> > ```python
> > temp['시간'] = temp['seconds'] // 3600
> > temp['분'] = temp['seconds'] % 3600 // 60
> > temp['초'] = temp['seconds'] // 60
> > print(temp[['합계','시간','분','초']])
> > ```
> >
> > ![](/assets/images/velog/2b8e4f224f66842976edadbc530539538ed061b613563baa5e982c0871fdb9a8.png)

> **`데이터` 변경**
>
> > **`Series객체.replace(변경대상, 변경내용, regex=True)`**  
> > 。특정 `Series`의 `전체 데이터`를 대상으로 `데이터 변경` 수행  
> > ▶ `일부 데이터`을 대상으로 수행 시 `regex=True`를 선언
> >
> > ![](/assets/images/velog/6a71f584ec360f5c975190c2be90eb11ea55b0cf631d642add480834531dac43.png)
> >
> > ▶ `Series` 내 데이터 : `5140만`을 `51400000`으로 변경
> >
> > ```python
> > df['subscriber'] = df['subscriber'].replace('만','0000',regex=True).astype(int)
> > print(df['subscriber'].head(3))
> > ```
> >
> > ▶ 다음처럼 `데이터 변경` 후 `dtype` 변경 수행 가능
> >
> > 。**`Series객체.replace(["변경대상1", "변경대상2",...], ["변경내용1", "변경내용2", ...])`**  
> > 。해당 `Series` 내 변경할 `데이터 대상`이 여러 개 일 경우 두 개의 `list`를 정의  
> > ex ) `df['view'].replace(['억', '만'], ['', '0000'], regex=True)`  
> > ▶  `128억5130만 -> 12851300000`
>
> > **`str타입S객체.str.upper() / lower()`**  
> > 。`영문자 소/대문자` 변경
>
> > **`str타입S객체.str.split("분리자", n=숫자, expand=불리언)`**  
> > 。`Dataframe`의 선택된 `Column` 또는 `Series`를 구성하는 Row들의 문자열 요소에 대해 분리자를 기준으로 분리하는 역할을 수행하는 함수  
> > ▶ `python` 내장함수 `문자열.split()`의 경우 `str`을 대상으로 수행.
> >
> > **`str타입S객체.str.split()`** : `공백 / 탭` 기준으로 `문자열` 분리
> >
> > `n=숫자` : 분리자 기준 최대분할수  
> > ▶ `n=1`의 경우 행의 내용에서 가장 처음 출현하는 분리자를 분할
> >
> > `expand=True` : 분할 시 새 column을 생성하여 분할  
> > `expand=False` : 기존 column을 내용을 분할한 list로 update
> >
> > ![](/assets/images/velog/1ed15b88ea1cce6bb422867943e4f5151bdde814bc79937d718211944a0d261e.png)
> >
> > ![](/assets/images/velog/e7d53f2a7fd6180eb9f28c72762f4d19432c23b52cf89b26ead72beafcb82268.png)
>
> > **`S객체.apply(함수)`**  
> > 。`Dataframe` 또는 `Series`를 구성하는 각 `Row`의 데이터에 대해 순회하면서 각각 특정함수를 적용할 수 있도록 하는 함수  
> > ▶ `javascript`의 `map`과 비슷한 함수
> >
> > 。선언된 함수 또는 람다식으로 선언 가능.
> >
> > ```python
> > S객체.apply(lambda x : x[0])
> > ```
> >
> > ```python
> > df['인허가일자'] = df['인허가일자'].apply(lambda x :
> >                          x * 100 + 1 if len(str(x)) == 6
> >                          else x * 10000 + 101 if len(str(x)) == 4
> >                          else x
> > )
> > ```
> >
> > ```python
> >   def split_name(name):
> >   return pd.Series(name.split(" ",1))
> >   dataframe[['first','last']] = dataframe['열'].apply(split_name)
> >   dataframe[['first','last']] = dataframe['열'].apply(lambda x: split_name(x))
> > ```

> **`정렬 메서드`**
>
> > **`Series객체.sort_index(ascending=True)`**  
> > 。해당 `Series`의 `Index명`을 기준으로 `오름차순 정렬`
>
> > **`D객체.sort_values('열이름', ascending=True)`**  
> > 。해당 `열`의 `데이터` 기준으로 `정렬` 수행  
> > ▶ 요일의 경우 `'일'`, `'월'`,... 순으로 정렬
> >
> > **`DataFrame객체.sort_values(['열이름1',...], ascending=[True, ...])`**  
> > 。`기준`이 여러개 인 경우

> **`결측치` 관련**  
> 。`np.nan`, `pd.NaT`, `None`에 해당하는 값이 없는 `데이터`  
> ▶ `nan : float` / `NaT : np.datetime64`
>
> 。`파일`을 읽을 때, `na_filter=Fasle`를 설정하여 `결측치`를 `np.nan`으로 읽는 것을 방지  
> ▶ `문자열 NA`로 읽어옴
>
> 。`결측치`가 포함된 경우, 후속으로 `모델링` 진행을 할 수 없다.  
> ▶ `수치형 데이터 : 평균값 / 중앙값 / 예측값` 등으로 대체  
> ▶ `빈도형 데이터 : 최빈값, 유사벡터값`으로 대체
>
> > **`D,S객체.isna(axis=0) / D,S객체.isnull()`**  
> > 。`결측치`에 해당하는 경우 `True` / 비해당 시 `False`를 `Series`로 반환
> >
> > 。`D객체.isna().sum()` : `결측치`에 대한 `컬럼 별 갯수`
> >
> > 。`axis=0 / 1` : `행 / 열` 방향으로 판단 결정
> >
> > 。`any() / all()` 사용 시  
> > `D객체.isna().all()` : `컬럼` 별 모든 `항`이 `결측치` 인 경우 `True`  
> > `D객체.isna(axis=1).all()` : `행` 별 모든 `항`이 `결측치` 인 경우 `True`  
> > `D객체.isna().any()` : `컬럼` 별 `결측치` 가 한개라도 존재 시 `True`  
> > `D객체.isna(axis=1).any()` : `행` 별 모든 `항`이 `결측치` 인 경우 `True`
>
> > **`D,S객체.fillna(특정 값)`**  
> > 。`결측값`을 `특정 값`으로 채우는 `메서드`  
> > ▶ `D객체.loc[D객체['컬럼명'].isna(), ['컬럼명']] = 특정값`
>
> > **`df객체.dropna(axis=0, how='any', thresh=None, subset=None, inplace=False)`**  
> > 。`df객체` 내 `결측치`를 제거하는 `메서드`
> >
> > > **`axis=0`**  
> > > 。`행 방향`으로 동작  
> > > ▶ 한 `행`에 `결측치`가 포함되는 경우 삭제
> >
> > > **`how='any'`**  
> > > 。`any` : `결측치`가 하나라도 포함된 `행`을 삭제  
> > > 。`all` : `행`의 모든 `데이터`가 `결측치`가 모두 포함된 경우 `행` 삭제
> >
> > > **`thresh=숫자`**  
> > > 。`숫자` 이상의 `데이터`를 가진 `행`은 삭제 안함  
> > > ex ) `subset`으로 `3개 컬럼` 지정 및 `thresh=2`인 경우 해당 `3개 컬럼` 중 `1개 이하 컬럼`에 대해서 `데이터`를 가진 경우 해당 `행` 삭제
> >
> > > **`subset=['열이름1', '열이름2',...]`**  
> > > 。해당 `열`의 `데이터`에 한해서 `결측치`를 포함하는지 `삭제 대상 데이터` 검색  
> > > ▶ `subset`에 정의되지 않은 다른 `열`에 `결측치`가 존재하더라도 삭제 X

> **`데이터프레임` `열` 삽입**
>
> > **`D객체.insert(열위치인덱스, '삽입할 열이름', 값)`**  
> > 。`데이터프레임`에 해당 `열 위치`에 `컬럼` 삽입
> >
> > 。`inplace`로 동작하여 기존 `데이터프레임`을 수정하며 반환 없음  
> > ▶ `데이터프레임['삽입할 열이름'] = 값`의 경우 맨 뒤에 추가되므로 `열 위치` 지정 시 `D객체.insert()` 사용

> **`데이터프레임` `열 / 데이터` 제거**
>
> > **`del D객체['컬럼명']`**  
> > 。해당 `Column` 삭제한 `데이터프레임` 반환
>
> > **`df객체.drop([행이름1, 행이름2,...])`**  
> > 。해당 `Row` ( = `인덱스` ) 삭제한 `데이터프레임` 반환
>
> > **`df객체.drop([열이름1, 열이름2,...], axis=1)`**  
> > 。해당 `Column` 삭제한 `데이터프레임` 반환
>
> > **`df객체.drop([행/열이름, ...], inplace=True)`**  
> > 。원본 `DF 객체`를 변경하여 해당 데미터를 삭제

> **`인덱스`( = `Row Index` ) 설정**
>
> > **`D객체.set_index('컬럼명')`**  
> > 。지정한 `컬럼`을 `Index`로 설정  
> > ▶ 기존 `index`는 삭제됨
> >
> > ![](/assets/images/velog/5906023d47318c07cda2af0f9798c862187501ec6b3c78b4776571e48369c31b.png)
> >
> > **`D객체.set_index(['컬럼명1', '컬럼명2', ...])`**  
> > 。`List` 내 `컬럼`들을 `MultiIndex`로 설정  
> > ▶ `MultiIndex`인 경우 `인덱싱`을 `tuple`로 수행  
> > ex ) `['년', '월']`인 경우, `(2017,6)`으로 검색
>
> > **`D객체.reset_index()`**  
> > 。모든 `index`가 일반 `column`으로 초기화  
> > ▶ `index`는 `RangeIndex`로 대체

> **`데이터프레임` 병합**
>
> > **`pd.concat([D객체1, D객체2,...], ignore_index=True , axis=0)`**  
> > 。`행 방향`으로 `데이터프레임`들을 병합한 `데이터프레임` 반환  
> > ▶ `axis=1` 설정 시 `열 방향`으로 `데이터 프레임` 병합
> >
> > 。`ignore_index=True` : `병합`된 `DF`들의 `인덱스`가 처음부터 계산
>
> > **`pd.concat([D객체1, D객체2], join='outer')`**  
> > 。두 `DF 컬럼명`이 다른 경우, `join=inner`으로 설정 시 두 `df`의 겹치는 `인덱스`에 대해서만 `결합`을 수행
>
> > **`pd.merge(D객체1, D객체2, on='컬럼명', how='left')`**  
> > 。`on`에 해당하는 `컬럼`을 기준으로 `Join`을 수행  
> > ▶ `how` : `outer / inner / left / right`
