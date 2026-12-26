---
title: Pandas - 통계 (groupby, pivot_table)
date: 2026-11-26 15:09:43 +0900
categories:
- Pandas/Numpy
tags: []
permalink: /posts/pandas---groupby-pivottable-e2daee700a99/
math: true
render_with_liquid: false
velog_id: 22bce052-1c11-4bd3-953c-f06b6fd0eb29
last_modified_at: 2026-12-16 21:40:01 +0900
image:
  path: /assets/images/velog/7b151cca1a15210120acbe10fc511ea1f2c3119be057614ecfc124b1095aa65a.png
---

> **`데이터 종류` 확인**
>
> > **`S객체.unique()`**  
> > 。`결측치`를 포함하는 `중복`을 제외한 `데이터 종류`를 `numpy ndarray`로 반환
>
> > **`D객체.nunique()`**  
> > 。`DF객체`의 각 `컬럼` 별 `범주 갯수` 반환
>
> > **`Series객체.value_counts(dropna=True)`**  
> > 。해당 `Series` 내 `데이터` 별 `갯수`를 `Series`로 반환
> >
> > 。`dropna=True 옵션` 활성화 시 `결측치`를 포함하지 않음
> >
> > 。`Series객체.value_counts(sort=True)`  
> > ▶ `갯수`가 많은 것부터 `내림차순 정렬`되어 반환
> >
> > ![](/assets/images/velog/1802e6037af2eaf0f52393e6e2afc157a5f736fada342eeffa4b55eab78bd682.png)
> >
> > 。`Series객체.value_counts(normalize=True)`  
> > ▶ `0~1 범위`로 `정규화`하여 도출하며 `데이터 비율`을 도출
> >
> > ![](/assets/images/velog/cc41ddc6896f51dfeded90f4423d37dad65552da5a6fdc3d7214d99b97711894.png)

> **`데이터 집계` 메서드**
>
> > **`D,S객체.apply(['함수명1', '함수명2', ...])`**  
> > 。각 `컬럼`에 대한 설정된 `통계함수`에 대한 `통계값`을 반환
> >
> > 。`'min', 'max', 'count', 'std', 'var', 'mean', 'median'`
> >
> > 。`D객체.apply(lambda x : x[1])`를 통해 `익명함수`를 설정 가능  
> > ▶ `temp2.iloc[0,:] = temp2.iloc[0,:].apply(lambda x : x[1])` 처럼 재할당시 사용
>
> > **`D,S객체.describe(include='all')`**  
> > 。전체 `통계값`을 도출
>
> > **`D,S객체.count()`**  
> > 。해당 `Series` 내 `데이터 수`를 반환  
> > ▶ `Series객체.shape[0]`과 동일
> >
> > 。`결측치` 제외
>
> > **`D,S객체.sum()`**  
> > 。해당 `Series` 내 `데이터 합계`를 반환
> >
> > 。`Boolean`의 경우 `True = 1`이므로, `True` 갯수를 반환
>
> > **`D,S객체.mean()` / `D,S객체.std()` / `D,S객체.var()` / `D,S객체.median()`**  
> > 。`평균` / `표준편차` / `분산` / `중앙값`을 반환
> >
> > 。**`ddof=자유도수`**  
> > ex ) `표본 표준편차 / 분산` : `S객체.std(ddof=1)` , `S객체.var(ddof)`  
> > ▶ `표본 : 자유도 1` / `모집단 : 자유도 0`
>
> > **`D,S객체.mode()`**  
> > 。`최빈값`을 `Series`로 반환  
> > ▶ `S객체.mode()[0]`으로 가져오기
>
> > **`D,S객체.max() / D,S객체.min()`**  
> > 。`최대 / 최소값`을 반환
>
> > **`D,S객체.quantile(비율)`**  
> > 。`분위수`를 반환하는 `메서드`  
> > ▶ `quantile([0.2, 0.9])`는 각각 하위 20%와 상위 10%에 해당하는 값 출력
> >
> > ![](/assets/images/velog/16c6b54457657a503620d5a1e6163b53e55b24c28abdb26ad37432108d69c0f8.png)
> >
> > 。`폐업비율` 하위 20%인 곳을 구하는 경우?  
> > `temp['폐업비율'] <= temp['폐업비율'].quantile(0.2)`
> >
> > 。`D,S객체.quantile([0.25, 0.5, 0.75])` 설정 시 `사분위수`를 `Series`로 반환  
> > ▶ `IQR = Q3 - Q1`을 도출 가능
> >
> > ```python
> > Q1, Q2, Q3 = df['subscriber'].quantile([0.25, 0.5, 0.75])
> > IQR = Q3 - Q1
> > print(Q1, Q2, Q3, IQR)
> > ```

> > **`옵션` 종류**
> >
> > > **`numeric_only=True`**  
> > > 。`숫자형 데이터`에 대해서만 `집계` 적용  
> > > ex ) `df['열이름'].sum(numeric_only=True)`
> > >
> > > 。`통계 함수` 사용 시 `Error` 발생 시 `numeric_only=True` 옵션 선언
> >
> > > **`skipna=True`**  
> > > 。`결측치`를 제외하여 `집계`를 수행  
> > > ▶ 기본값으로 `skipna=True`이므로, `결측치`가 제외된 채로 `통계값` 도출  
> > > ex ) `df['열이름'].sum(skipna=True)`
> >
> > > **`axis=0 / 1`** :  
> > > 。`행 / 열` 방향으로 `통계값` 결정  
> > > ▶ `axis=1` 설정 시 `컬럼`과 `컬럼` 간 `연산` 수행

> **`DF객체.groupby(['그룹 기준 열이름'], observed=True)[['적용할 열이름1', '적용할 열이름2', ...]].통계함수(numeric_only=True)`**
>
> ![](/assets/images/velog/bf05b2844c90b3cdbea84b0674470ac949e525eb4f3efc4a5ae78bb8f7c1dc67.png)
>
> 。`DataFrame`의 `그룹` 별 `통계값` 구할 경우 사용하는 `메서드`
>
> 。`그룹 기준 컬럼`이 `dtype='category'`인 경우 `observed=True` 선언  
> ▶`dtype = object`인 경우 설정 안해도됨.
>
> 。`통계함수` 사용 시 `numeric_only=True 옵션`을 선언
>
> 。`groupby`를 수행하는 경우, `기준 컬럼`은 `index`로 설정되면서 `통계값` 도출  
> ▶ `groupby(['기준 열이름']).transform('통계함수명')` 적용 시 `index`가 변경되지않고 계속 유지
>
> ![](/assets/images/velog/f0f00977a6439d3049c6fb27f46017939974e5af15cfaa2daa98895df4549454.png)
>
> > **`DF객체.groupby(['그룹 기준 열이름1', '그룹 기준 열이름2', ...], observed=True)[['적용할 열이름1', '적용할 열이름2', ...]].통계함수(numeric_only=True)`**  
> > 。복수의 `기준 컬럼`을 설정하여 `MultiIndex`로서 `그룹화`를 수행
> >
> > ![](/assets/images/velog/7b151cca1a15210120acbe10fc511ea1f2c3119be057614ecfc124b1095aa65a.png)
> >
> > 。`MultiIndex`인 경우 `인덱싱`을 `tuple`로 수행  
> > ex ) `['년', '월']`인 경우, `(2017,6)`으로 검색  
> > ▶ `df.loc[:(2017,6),:]`
>
> > **`D,S객체.groupby('기준컬럼명').agg(['함수명1', '함수명2', ...])`**  
> > 。`컬럼`에 대해 `그룹화`된 `데이터`에서 여러 `통계값`을 동시에 도출해야하는 경우 `agg()`를 사용  
> > ▶ `apply`와 동일한 역할을 수행하나, `groupby()` 적용 시 사용
> >
> > 。 `D,S객체.groupby('기준컬럼명').agg(['함수명1', '함수명2', ...])`
>
> > **``D객체.groupby(['기준 열이름']).transform('통계함수명')``**  
> > 。`원본 index`를 유지한 채로 `통계함수`를 적용하여 `통계값` 반환
> >
> > ![](/assets/images/velog/e73d6346bf39cfe7286691252abd36679970f4928a768f1645f39db49f7c1822.png)

> **`교차표` ( cross table )**
>
> > **`pd.crosstab(S객체1, S객체2)`**  
> > 。두 개 이상의 `범주형 변수` 간의 `빈도수`나 `관계`를 요약하여 `교차표` 형태로 만들어주는 함수  
> > ex ) `pd.crosstab(df['성별'], df['선호음료'])`
> >
> > ![](/assets/images/velog/f34b8295808e2a06c577a8d9778a0f40eb03de578b570d8ed77cd841ef59bc37.png)

> **`pivot table`**  
> 。`데이터`를 `행 / 열` 기준에 따라서 `그룹화`하고, `평균` 등 `통계량`을 계산하여 `표`  
> ▶ `데이터프레임`의 `그룹화`와 `통계`를 동시에 수행
>
> > **`df객체.pivot_table(index = '기준컬럼명', values = ['적용할컬럼명1', '적용할컬럼명2', ...], aggfunc='통계함수1', '통계함수2')`**  
> > 。`pivot table`을 생성하는 `메서드`
> >
> > ![](/assets/images/velog/ecc6a5c551431881eb9b8ed6e9b47370f7919ad12b27a848a532af5b53cf53be.png)
> >
> > 。`df객체.groupby('기준컬럼명')[['적용할컬럼명1', '적용할컬럼명2']].agg(['통계함수1', '통계함수2', ....])`와 `반환 구조`만 다르고 동일
> >
> > ![](/assets/images/velog/3d584a933ad496ea25a67bed6b5377d34725ccaf046423bb5bf4a8b6052423a4.png)
