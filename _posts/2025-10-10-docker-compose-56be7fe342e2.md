---
title: Docker Compose - 도커 컴포즈를 통한 빌드 실습
date: 2025-10-10 00:15:21 +0900
categories:
- 도커
tags: []
permalink: /posts/docker-compose-56be7fe342e2/
math: true
render_with_liquid: false
velog_id: 6fc83bf3-daf6-4170-8652-4e2b4a7e118a
last_modified_at: 2026-08-06 16:47:45 +0900
image:
  path: /assets/images/velog/6d2ba432b0157428c5408b8029f6deeb04dc4577ed4ed98f4b728bec0a696e53.png
---

> **`도커 컴포즈`로 `이미지 빌드`**
>
> > **`프로젝트 디렉터리` 설정**
> >
> > ```
> > cd ~
> > mkdir composetest
> > cd composetest
> > ```

> > **`빌드`를 수행하기위해 `파일` 생성**
> >
> > ![](/assets/images/velog/6d2ba432b0157428c5408b8029f6deeb04dc4577ed4ed98f4b728bec0a696e53.png)
> >
> > 。`빌드`할 파일 및 `docker-compose.yaml` , `Dockerfile`을 추가로 필요로한다.  
> > ▶ 추가적으로 `docker-compose.yaml`에 ``build: .``를 정의.
> >
> > 。`빌드`할 `파이썬 파일` 생성
> >
> > ```python
> > vim app.py
> > -------------------------
> > import time
> > import redis
> > from flask import Flask
> > app = Flask(__name__)
> > cache = redis.Redis(host='redis', port=6379)
> > def get_hit_count():
> >     retries = 5
> >     while True:
> >         try:
> >             return cache.incr('hits')
> >         except redis.exceptions.ConnectionError as exc:
> >             if retries == 0:
> >                 raise exc
> >             retries -= 1
> >             time.sleep(0.5)
> > @app.route('/')
> > def hello():
> >     count = get_hit_count()
> >     return 'Hello World! I have been seen {} times.\n'.format(count)
> > ```
> >
> > 。`requirements.txt` 생성하기  
> > ▶ `의존성 파일` 설치 용도
> >
> > ```
> > cat <<EOF > requirements.txt
> >   flask
> >   redis
> > EOF
> > ```
> >
> > 。`Dockerfile` 생성하기
> >
> > ```
> > vim Dockerfile
> > -------------
> > FROM python:3.10-alpine
> > WORKDIR /code
> > ENV FLASK_APP=app.py
> > ENV FLASK_RUN_HOST=0.0.0.0
> > RUN apk add --no-cache gcc musl-dev linux-headers
> > COPY requirements.txt requirements.txt
> > RUN pip install -r requirements.txt
> > EXPOSE 5000
> > COPY . .
> > CMD ["flask", "run", "--debug"]
> > ```
> >
> > 。`docker-compose.yaml` 생성
> >
> > ```yaml
> > services:
> >   web:
> >     build: .  # compose 실행 시점에 빌드를 수행해서 이미지를 사용하겠다.
> >     ports:
> >       - "8000:5000"
> >   redis:
> >     image: "redis:alpine"
> > ```
> >
> > 。 **`서비스` 내부에 반드시 `build: .` 를 정의**  
> > ▶ `현재 디렉토리`에서 `docker-compose.yaml`의 `런타임`에서 `빌드`를 수행
>
> > **`docker-compose up`을 통해 `이미지 빌드` 및 `서비스 배포`**  
> > 。동일 디렉터리에 `docker-compose.yaml` 파일 외 `Dockerfile`도 존재하는 상태에서 `docker-compose up` 수행 시 `이미지빌드`가 수행된 후 해당 `이미지`를 통한 `서비스 배포`를 동시 수행
> >
> > ![](/assets/images/velog/9cc92a06d0618c4197277100016f59a53531de400b524b2c69ac91b6f095e654.png)
> >
> > ![](/assets/images/velog/d409ad3884fb5354dacc8bc544f373ec573c7793258ea63095d78e3c818edcf6.png)
> >
> > ▶ `도커 컨테이너`와 `이미지`가 `빌드`되었음을 확인가능

> **`도커 컴포즈`에 의해 변경사항을 감시하면서 지속적으로 `배포`를 수행하도록 설정하기**  
> 。`docker-compose.yaml`에 다음 `내용`을 추가로 정의 후 `docker-compose up`을 통해 `빌드` 수행
>
> ```yaml
> services:
>   web:
>     build: .
>     ports:
>       - "8000:5000"
>     develop:
>       watch:
>         - action: sync
>           path: .
>           target: /code
>   redis:
>     image: "redis:alpine"
> ```
>
> ▶ `develop` 부분에 `watch`를 추가 정의
>
> 。**`docker-compose watch`** 명령어를 실행하여 `도커 컴포즈`에 의해 변경사항이 `감시` 되도록 설정
>
> ![](/assets/images/velog/ed794e3d5199b757b7300acb188d25f007059378f9e482b9d7a508c4b66d51e1.png)
>
> 。이후 해당 `shell`은 유지한 채로 새로운 `shell`을 실행 후 `빌드` 된 `파일` ( ex. `app.py` )을 수정
>
> ```
> vim app.py
> ------------------
> import time
> import redis
> from flask import Flask
> app = Flask(__name__)
> cache = redis.Redis(host='redis', port=6379)
> def get_hit_count():
>     retries = 5
>     while True:
>         try:
>             return cache.incr('hits')
>         except redis.exceptions.ConnectionError as exc:
>             if retries == 0:
>                 raise exc
>             retries -= 1
>             time.sleep(0.5)
> @app.route('/')
> def hello():
>     count = get_hit_count()
>     return 'Hello from Docker! I have been seen {} times.\n'.format(count)
> ```
>
> ![](/assets/images/velog/7725e3ee7fb7f156e4fe9c17d2d1e7aa933458f5bc390c2195391966a7ba2378.png)
>
> `도커 컴포즈`에 의해 자동으로 변경사항이 식별됨.
>
> ![](/assets/images/velog/c2ee8db612ef44eef7f17bd5b15700197b3c71616424891ff9fc4b66e1bee0e8.png)
>
> ▶ 변경된 내용으로 새롭게 `배포`됨을 확인 가능.

> **`어플리케이션`을 `Docker Compose`로 `컨테이너화` 시 주의사항**  
> 。이미 `Dockerfile`을 통해 예전에 `빌드`한 `도커이미지`가 존재하는 상태에서 다음 `DockerCompose`를 `docker compose up` 시 새로 `이미지`를 `빌드`하지 않고 `캐싱`을 통해 이미 `빌드`된 `이미지`를 활용  
> ▶ `docker compose up --build`를 적용 시 `로컬`의 `JAR파일`을 기반으로 `이미지 재빌드` 후 `컨테이너화`
>
> ```yml
>   app:
>     build: .
>     container_name: spring-app
>     ports:
>       - "8080:8080"
>     environment:
>       SPRING_DATASOURCE_URL: jdbc:mysql://db:3306/portfolio?allowPublicKeyRetrieval=true&useSSL=false&rewriteBatchedStatements=true
>       JAVA_OPTS: "-Xms256m -Xmx512m"  # JVM 힙 메모리 제한
>     deploy:
>       resources:
>         limits:
>           cpus: '2'    # CPU 2코어로 제한
>           memory: 1G   # 전체 메모리 1GB로 제한
>         reservations:
>           cpus: '0.5'
>           memory: 512M
>     depends_on:
>       db:
>         condition: service_healthy  # MySQL의 health check가 성공할 때까지 대기
>       redis:
>         condition: service_started  # Redis가 시작되면 바로 시작
>     networks:
>       - monitoring
> ```
