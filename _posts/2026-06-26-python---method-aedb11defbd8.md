---
title: Python - 함수 ( Method, *args, **kwargs )
date: 2026-06-26 09:34:17 +0900
categories:
- Python
tags: []
permalink: /posts/python---method-aedb11defbd8/
math: true
render_with_liquid: false
velog_id: 616002b6-639a-44a3-a6f8-2c7eee1d6b74
last_modified_at: 2026-11-24 11:00:26 +0900
fa50_velog: true
fa50_links: {"JAVA-8-기능-함수형프로그래밍-순수함수-고차함수-일급객체-사이드이펙트": "/posts/java-8-a42b66d5a5d4/"}
---
> **`메서드` ( Method ) **
。`함수명`은 보통 `동사`로 지정
<span>
。`파이썬 메서드`는 [일급객체](https://velog.io/@wjdtn747/JAVA-8-%EA%B8%B0%EB%8A%A5-%ED%95%A8%EC%88%98%ED%98%95%ED%94%84%EB%A1%9C%EA%B7%B8%EB%9E%98%EB%B0%8D-%EC%88%9C%EC%88%98%ED%95%A8%EC%88%98-%EA%B3%A0%EC%B0%A8%ED%95%A8%EC%88%98-%EC%9D%BC%EA%B8%89%EA%B0%9D%EC%B2%B4-%EC%82%AC%EC%9D%B4%EB%93%9C%EC%9D%B4%ED%8E%99%ED%8A%B8)
▶ `클로저`를 사용할 수 있음.





> **`매개변수`로 값을 전달하는 방법**
。`가변위치인자` ( = `*args` )와 `가변키워드인자` ( = `**kwargs` )
<span>
。`가변위치인자`로 입력 시 `순서`가 중요
<span>
。`키워드 인자`로 입력 시 `순서`는 중요하지 않다.


> **`가변위치인자` ( var positional argument ) : `*매개변수명`**
。`함수`의 `매개변수`에 전달되는 `가변 갯수`의 `원소`를 `tuple`로서 받는 `기능`
<span>
。관행적으로 `네이밍컨벤션` : `*args`로 지정하며, 가장 `마지막 순서`의 `매개변수`로 위치하도록 설정
>```python
def append_all(a:str, *args):
    print(type(args))
append_all("아라랄",1,2,3,4,5)
>```
>- **`매개변수`에 `Unpacking`**
  。`*Sequence객체` 수행 시 `unpacking` 으로 전달
>```python
def add(a,b,c):
    return a+b+c
val_1 = [1,2,3]
print(add(*val_1))
>```
  
  
  
> **`가변 키워드 인자` ( var keyword argument ) : ** `**매개변수명`
。`가변 갯수`의 `key=value`를 `함수`의 `인자`로 전달하는 경우 `Keyword Arguments`로서 `매개변수`를 `Dictionary 객체`로서 받는 `기능`
<span>
。관행적으로 `네이밍컨벤션` : `**kwargs`로 지정
▶ `kwargs`로 `dict 객체`가 전달됨
>```python
def create_user(**kwargs):
    print(type(kwargs)) # <class 'dict'>
    print(kwargs['name'], kwargs['age']) # 펭귄 20
create_user(name='펭귄',age=20);
>```
>- **`매개변수`에 `Unpacking`**
  。`**Dict객체` 수행 시 `unpacking` 으로 전달
>```python
def describe(name,age,city):
    print(f"""
    이름 : {name}
    나이 : {age}
    도시 : {city}
    """)
info = { 'name' : '이정수', 'age' : 21, 'city': "시안" }
describe(**info) 
>```
>```python
def func(a,b,c,d):
    return a + b + c + d
positional = [1,2]
keyword = {'c':3, 'd':4}
# 가변위치인자 + 가변 키워드 인자 를 통해 매개변수로 전달
print(func(*positional, **keyword)) # 10
>```


> **`가변위치인자` + `가변키워드인자`를 통해 `AOP` 구현하기**
>```python
# 인터셉트 대상 메서드
def describe(name,age,city):
    print(f"""
    이름 : {name}
    나이 : {age}
    도시 : {city}
    """)
# AOP 메서드
def log_wrapper(func, *args, **kwargs):
    print(f'전처리')
    result = func(*args, **kwargs)
    print(f'후처리')
    return result
# 호출
log_wrapper(describe, "이정수", 20, city="원주")
>```
▶ `*args 매개변수`에 `"이정수", 20`으로 전달 및 `**kwargs 매개변수`에 `city="원주"`으로 전달


> **`람다 대수` ( Lambda Calculus )**
。`익명함수`를 생성하는 기능
▶ `순수함수`로서 하나의 `객체`로 취급되며, 주로 다른 `함수`의 `argument`로서 활용
  ex ) `map 함수`
>```python
multiply = lambda x: x * 2
print(multiply(2))
>```

> **`중첩 함수`( Netsted Function )**
。`중첩 함수`를 통해 `함수` 내 `함수`를 정의
>```python
def outer(x):
      def inner(y):
            return x+y
      return inner
add5 = outer(5) # x=5가 설정된 inner(y)를 반환
print(add5(3)) # inner(3) 설정하며 `x=5`의 정보를 클로저를 통해 알고 있음.
>```
▶ `python`의 `함수`는 `일급객체`로서 `함수`를 반환하며, `클로저`에 의해 `x=5`가 기억된 `inner(y)`를 반환








