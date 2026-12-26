---
title: Docker Compose - 개요
date: 2025-10-09 23:17:56 +0900
categories:
- 도커
tags: []
permalink: /posts/docker-compose-2e92f7bff0ea/
math: true
render_with_liquid: false
velog_id: a7b9b2a7-359d-4345-b0c9-af0413bfe0c7
last_modified_at: 2026-12-10 18:28:34 +0900
---

> **`도커 컴포즈` ( Docker Compose )**  
> 。초기에는 `fig`라는 이름으로 개발되었으나 `Docker Compose`라는 이름으로 공식화
![](/assets/images/velog/c33d433b19b70cb74fcd4f2cb574f94d2b2601a1ffdea8be04567b6604539989.png)
 。여러개의 `서비스`( = `컨테이너` )로 구성된 `어플리케이션`을 하나의 `인프라`로서 관리할 수 있는 작업환경을 제공
▶ 복잡한 `컨테이너` 구성의 `어플리케이션`의 `배포`를 단순화
▶ 기술적으로 `도커 컨테이너`를 일일이 생성하여 `어플리케이션`을 구축할 수 있으나 `YAML 파일`에 환경을 정의하고 `Docker Compose`에 의해 관리를 수행하는게 훨씬 간편
  <span>
 。**`YAML 파일`( `docker-compose.yml` )에 `어플리케이션`을 구성하는 `서비스`( = `컨테이너` ) , `Docker Network` , `Docker Volume` 등을 정의하여 해당 `구성요소`들을 한묶음으로 동시에 `배포`, `삭제`, `관리` 등을 수행가능**
    ▶ 각 `서비스`는 `도커컨테이너`를 의미
    ▶ 기존에 각 `명령어` 당 `컨테이너` 하나를 `배포`, `삭제` , `관리`한 것과 대조적
    <SPAN>
。`도커 컴포즈`의 경우 `V1`( `파이썬` 기반 )과 `V2`( `Go` 기반 )로 나뉘며 `V1`의 경우 `compose.yml` 작성 시 `version`( `1.x , 2.x , 3.x` )이라는 항목을 반드시 명시해야하나 현재 사용하는 `V2`는 이러한 `version`을 무시.
<br>
>- **`도커 컴포즈` 특징**  
> 。여러 개의 `도커 컨테이너`로 구성된 `어플리케이션`을 쉽게 정의, 설정, 실행이 가능
<span>
。`개발` , `테스트` , `배포` 등 여러 환경에서 일관된 `어플리케이션 실행 환경`을 유지
  <SPAN>
    。각 `서비스`는 `도커 컨테이너`를 의미하고 여러 `서비스`를 하나의 `어플리케이션`으로 그룹화

    
> **`docker-compose.yaml`**  
> 。`어플리케이션`을 구성하는 `서비스`( = `컨테이너` ) , `Docker Network` , `Docker Volume` 등의 환경을 정의하는 파일  
> ▶ `도커컴포즈`에 의해 해당 `구성요소`들을 묶음으로 `인프라`로서 동시에 `배포`, `삭제`, `관리` 등을 수행
    <span>
  。`docker-compose.yml` , `docker-compose.yaml` , `compose.yml` , `compose.yaml` 로 `파일명` 설정 시 `도커 컴포즈`에 의해 자동으로 감지되어 `빌드`
      <span>
   。`양식`의 경우 `복잡한 인프라`를 가진 경우 `도커허브`에서 제공됨
> ```yaml
> name: for-production
> services:
>   webserver:
>     image: nginx:latest
>     container_name: asset-box-web
>     ports:
>       - "80:80"
>       - "443:443"
>     networks:
>       - assetbox
>     volumes:
>       - './configs/nginx-app1.conf:/etc/nginx/conf.d/nginx-app1.conf'
>   backend:
>     image: topofthehead/asset-box:latest
>     container_name: asset-box-backend
>     depends_on:
>       - db
>       - redis
>     env_file:
>       - .env.development
>     ports:
>       - "8080:8080"
>     networks:
>       - assetbox
>   db:
>     image: mysql:latest
>     container_name: asset-box-mysql
>     volumes:
>       - mysql_data:/var/lib/mysql
>     env_file:
>       - .env.development
>     networks:
>       - assetbox
> 	deploy:
>       resources:
>         limits:
>           cpus: '1'
>           memory: 1g
>   redis:
>     image: redis:latest
>     container_name: asset-box-redis
>     ports:
>       - "6379:6379"
>     networks:
>       - assetbox
> ```
>
>- **`services : `**  
> 。내부에 생성할 `도커컨테이너`를 기입  
> ▶  `도커컨테이너명:`
<span>
。해당 `도커컨테이너명`은 향후 `도커네트워크`에서 `IP주소` 대신의 `DNS`로서 사용됨
>>**`서비스` 구성요소**
>>- **`image: 도커이미지:태그명`**  
>> 。`컨테이너 빌드` 시 사용할 `도커이미지` 설정
<BR>
>>- **`container_name: 컨테이너식별명`**  
>> 。해당 `컨테이너`를 식별할 `명칭`을 지정
        <br>
>>- **`ports:`**  
>> 。`포트포워딩` 설정  
>> ▶ `- "호스트포트:컨테이너포트"`
        <br>
>>- **`hostname: 호스트명`**  
>> 。`호스트 명칭`을 부여
<br>
>>- **`environment:`**  
>> 。`환경변수` 설정  
>> ▶ `환경변수명: 변수값`
<br>
>>- **`env_file:`**  
>> 。`환경변수`를 정의한 [.env 파일](/posts/spring-boot-application-yml-567b91d94387/)을 등록  
>> ▶ `env_file: - .env파일명`
<span>
。다량의 `환경변수`를 포함하는 경우 활용
<SPAN>
。`Spring Boot`의 `application.yml` 내 `${}`에 해당하는 `환경변수`와 `MySQL 컨테이너`의 `MYSQL_ROOT_PASSWORD` 등의 `환경변수`를 정의
<br>
>>- **`volumes:`**  
>> 。`컨테이너`에서 사용할 `도커볼륨` 설정  
>> ▶ `- 도커볼륨:/컨테이너내경로`  
>> ▶ `- 호스트내경로:/컨테이너내경로`
 <br>
>>-  **`networks:`**  
>> 。`컨테이너`에서 사용할 `도커네트워크` 설정  
>> ▶ `- 도커네트워크명`
<br>
>>- **`depends_on:`**  
>> 。우선 실행할 `도커 컨테이너`를 지정하여 `의존성`을 부여함으로써 `컨테이너` 간 `시작 순서`를 제어  
>> ▶ `- 컨테이너명`을 정의 시 해당 `컨테이너`를 실행 후 본 `컨테이너`를 실행
    ex ) `웹 서버`가 `DB`보다 먼저 실행되지 않도록 설정
        <br>
>>- **`build: 경로`**  
>> 。`로컬`의 `Dockerfile`을 기반으로 `도커이미지`의 직접 `빌드`를 수행 시 정의  
>> ▶ `docker-compose up`을 통해 `도커이미지 빌드` 시 사용 
        <span>
   。`build: .` : 현재 `docker-compose.yaml 파일`의 디렉토리의 `Dockerfile`을 통해 `yaml`의 `런타임`에서 `이미지 빌드`를 수행
          <br>
  >>- **`expose:`**  
  >> 。`도커네트워크`의 `컨테이너` 간 `통신` 시 `노출`될 `컨테이너 포트번호`를 설정  
  >> ▶ `동일` `도커네트워크` 상 `서비스`끼리 해당 `포트`를 통해 통신을 수행  
  >> ▶ 해당 `포트`는 외부( = `호스트`)에 노출되지않음.  
  >> ▶ `- "포트번호"`
    <br>
  >>- **`deploy:`**
 >>```yml
    deploy:
      resources:
        limits:
          cpus: "2"  # 최대 2개의 코어 할당
          memory: 2GB   # 최대 2GB 메모리 할당
  >>```
  >>>- **`resource:`**  
  >>> 。`CPU / 메모리`의 `사용량 제한`
          <span>
。무거운 작업을 수행하는 경우 해당 `컨테이너`에 매우 큰부하가 발생할 수 있음.
  ▶ 해당 `컨테이너`의 `docker-compose.yml`에서 `컨테이너`가 사용중인 `HW자원`을 증가시키기
>-   <br>
        <br>
>- **`volumes : `**  
> 。내부에 생성할 `도커볼륨`을 기입  
> ▶  `도커볼륨명:`
        <br>
>- **`networks :`**  
> 。내부에 생성할 `도커네트워크`를 기입  
> ▶  `도커네트워크명:`
  >>- **`driver: 드라이버명`**  
  >> 。`도커네트워크 종류`를 설정
          `bridge` , ...
        
> **기존 `도커 컨테이너` 생성문과 차이**
>
> ```
> docker network create wp -d bridge
> docker volume create mysql_data
> docker run -d --name mysql_db \
>             -e MYSQL_DATABASE=wordpress \
>             -e MYSQL_ROOT_PASSWORD=test1234 \
>             -v mysql_data:/var/lib/mysql \
>             --network wp \
>             --cpus="1.0" \
>             --memory="1g" \
>               mysql:latest
> docker run -d -p 80:80 \
>              --name wp \
>              -e WORDPRESS_DB_NAME=wordpress \
>              -e WORDPRESS_DB_HOST=mysql_db \
>              -e WORDPRESS_DB_USER=root \
>              -e WORDPRESS_DB_PASSWORD=test1234 \
>              -v $(pwd)/wordpress:/var/www/html \
>              --network wp \
>              --cpus="1.0" \
>              --memory="1g" \
>              wordpress:latest
> ```
>
> ```yaml
> services:
>   wordpress:
>     image: wordpress:latest
>     ports:
>       - 80:80 # VM 포트번호에 맞게 수정
>     environment:
>       WORDPRESS_DB_HOST: mysql_db
>       WORDPRESS_DB_USER: root
>       WORDPRESS_DB_PASSWORD: test1234
>       WORDPRESS_DB_NAME: wordpress
>     volumes:
>       - ./wordpress:/var/www/html
>     networks:
>       - wp
>     deploy:
>       resources:
>         limits:
>           cpus: '1'
>           memory: 1g
>   mysql_db:
>     image: mysql:latest
>     environment:
>       MYSQL_DATABASE: wordpress
>       MYSQL_ROOT_PASSWORD: test1234
>     volumes:
>       - mysql_data:/var/lib/mysql
>     networks:
>       - wp
>     deploy:
>       resources:
>         limits:
>           cpus: '1'
>           memory: 1g
> volumes:
>   mysql_data: 
> networks:
>   wp:
>     driver: bridge
> ```
。`도커 볼륨` , `도커 네트워크` , `도커 컨테이너`를 `명령어`를 일일이 입력하여 생성해야한다.
  ▶ `도커 컴포즈`의 경우 `yaml 파일` 내 이들 요소를 일괄적으로 정의 , 생성 , 관리가 가능.
        
    
    
    
    
    
 
> **`도커 컴포즈` 명령어**  
> 。명령어 실행 시 `YAML 파일`의 명칭이 다음처럼 정의된 경우 따로 `명칭`을 명시하지않아도 자동으로 감지  
> ▶ `docker-compose.yml` , `docker-compose.yaml` , `compose.yml` , `compose.yaml`
    <SPAN>
 。 `파일명`이 위처럼 설정되지않은 경우, 다음처럼 명시하여 사용
**`docker-compose -f YAML파일명 up`**
    <br>
>- **`docker-compose`**  
> 。`docker compose`의 `명령어` , `옵션`을 확인
<br>
>- **`docker-compose version`** :   
> 。설치된 `도커 컴포즈` 버전 확인
<br>
>- **`docker-compose up -d --build`**  
> 。`docker-compose 파일`에 정의된 모든 `서비스`, `볼륨`, `네트워크`를 생성 및 배포하여 실행
      <span>
。동일 디렉터리에 **`docker-compose.yaml` 파일 외 `Dockerfile`도 존재하는 상태에서 `docker-compose up` 수행 시 `이미지빌드`가 수행된 후 해당 `이미지`를 통한 `서비스 배포`를 동시 수행**
 ▶ 단 `docker-compose.yaml`에서 `이미지`를 `빌드`할 `서비스` 내부에 `build : .`가 명시되어야 한다. 
<span>
。`-d`로 `detached mode`로서 `백그라운드`로 실행가능
  <span>
 。`--build` 표기 시 `컨테이너 이미지`를 반드시 새롭게 `빌드`하라는 `명령어`
>>  **`--scale web=숫자`**  
>> 。`배포`될 `컨테이너`의 갯수를 확장 및 축소  
>> ex ) `web=3`인 경우 `docker-compose.yml`에 정의된 `web`에 해당하는 `서비스`를 3개로 설정하여 생성
 ![](/assets/images/velog/e7fa917feb7352aee99f6e10672f20e34cc349fc53062dd12fc7a2a59a848e91.png)
>- <br>
  <br>
>- **`docker-compose down`**  
> 。`docker-compose 파일`에 정의된 모든 `서비스`, `네트워크`를 중지 및 제거
  <span>
 。`-v` 옵션을 추가 시 정의된 `볼륨`도 함께 제거
    <br>
  >- **`docker-compose start`**  
  > 。`docker-compose 파일`에 정의된 모든 `서비스`, `볼륨`, `네트워크`를 시작
    <br>
 >- **`docker-compose stop`**  
 > 。`docker-compose.yaml`에 정의된 모든 `서비스`를 중지
    <br>
>- **`docker-compose config`**  
> 。`docker-compose 파일`에 정의된 `서비스`, `볼륨`, `네트워크`의 `유효성`을 검사 및 내용을 출력
    ![](/assets/images/velog/89ba7f58d491fbc76d99dc3d1c21713b4727046fcab6c35165ec62c80a5e8237.png)
  
    
    
    

    
    
 > **`도커 컴포즈` 설치**
    [도커컴포즈](https://github.com/docker/compose)
    。해당 `깃허브`에서 `릴리즈`된 버전의 `링크`를 복사하여 `wget`으로 파일 다운로드
![](/assets/images/velog/044aad605455490ca495aa107e566d550cd9950967275ed8555c019477187bdd.png)
 >```yaml
wget https://github.com/docker/compose/releases/download/v2.40.0/docker-compose-linux-x86_64
mv docker-compose-linux-x86_64 docker-compose
chmod 755 docker-compose # 폴더에 권한부여
cp docker-compose /usr/bin/docker-compose
 >```
。이후 `docker-compose version`을 통해 정상적으로 설치되었는지 확인
![](/assets/images/velog/e8e061f1884b8a1036c42d97934208567a8bf49f17a32d482d6e8c3d2c0f2b99.png)

    
    
    
 > **`도커 컴포즈` 실습**
 >- **`프로젝트 디렉터리` 구성**  
 > 。`도커 컴포즈`를 통해 `컨테이너` , `네트워크` , `볼륨`의 `배포`를 수행하는 경우 `디렉토리명`이 명칭에 포함되므로 `프로젝트 디렉토리`를 잘 구성하는게 좋다.  
 > ex ) `YAML 파일`을 `nginx-example` 디렉토리 내 저장 후 `배포`를 수행하는 경우 `nginx-example-서비스명`으로 배정됨
> ```yaml
> mkdir ~/nginx-example
> cd ~/nginx-example
> vim docker-compose.yml 
> ```
>
> ```yaml
> services:
>   web:
>     image: nginx:1.26.0
>     ports:
>       - "8080:80"
>   database:
>     image: mysql:latest
>     environment:
>       MYSQL_ROOT_PASSWORD: example
>       MYSQL_DATABASE: mydatabase
>     volumes:
>       - db_data:/var/lib/mysql
> volumes:
>   db_data:
> ```
。다음 `yaml 파일` 내에는 2개의 `서비스` ( `nginx` , `mysql` )와 1개의 `볼륨`으로 구성
▶ `vim`을 통해 `docker-compose.yml`에 다음 내용을 저장
    <br>
>- **`도커 컴포즈`를 통해 `서비스`, `볼륨` 배포**  
> 。`docker-compose.yml`이 동일한 `디렉토리`에 존재하는 상태에서 다음 명령어를 입력
    <span>
    **`docker-compose up -d`**
      ▶ `detached mode`로 배포 수행
      <span>
![](/assets/images/velog/625875ef55b727de6813f9141eb39322c93b0aec194c73a372b84681e11dcb20.png)
  ![](/assets/images/velog/b4fa79fb508bd8188af5678d0934b31b32667ac6757f4d8d90ab67c3c54b8187.png)
。 `도커 컴포즈`를 통해 정상적으로 배포되었음을 확인 가능
   ▶ `컨테이너` , `볼륨`의 명칭이 `YAML파일`이 저장된 `디렉터리`를 `접두사`로 명명되었음을 확인가능.
        