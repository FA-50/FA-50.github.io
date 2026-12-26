---
title: Docker - WordPress 및 인프라 구성 실습
date: 2025-10-09 18:26:13 +0900
categories:
- 도커
tags: []
permalink: /posts/docker-wordpress-f2dc7d44504d/
math: true
render_with_liquid: false
velog_id: a1194d99-8aeb-4c9c-958b-4d13137696cc
last_modified_at: 2026-06-14 14:41:01 +0900
image:
  path: /assets/images/velog/0592f4438ae35b5f3e2829974ce2846da7be972c5b0af7792c877e083b50b19e.png
---

> **`WordPress`**  
> 。`웹사이트` , `블로그`를 쉽고 편리하게 제작하고 관리할 수 있는 `오픈소스 콘텐츠 관리 시스템`  
> ▶ `Web Server`  + `WAS`
>
> 。`PHP` 기반으로 `웹서비스` 구현

> **`워드프레스` 구축 연습문제**  
> 。기존 `XAMPP`를 이용하는 방식이 아닌, `워드프레스 컨테이너`와 `MySQL 컨테이너` 2개를 단일 `브릿지 네트워크`에서 서로 통신 및 `도커볼륨`을 통해 데이터를 백업하면서 `배포`
>
> ![](/assets/images/velog/1d087473349a3526622aa0cd9e43afa4b1a7cb5d72f7be7b5cc533c39084d6f8.png)
>
> 。`Host`와 `wordpress`와 `포트포워딩` 수행  
> ▶ `mysql`의 경우 `wordpress`와 동일 `네트워크`에 존재하도록 설정하여 서로 통신
>
> ![](/assets/images/velog/01143bccf78f9e5baa296101bf5554e33ebf6eb214b320e38b8bf4bc4fa8ebbd.png)
>
> [도커허브-MySQL](https://hub.docker.com/_/mysql)  
> ▶ `-v /my/own/datadir:/var/lib/mysql`를 확인  
> ▶ `MySQL`의 `ExposedPort : 3306`  
> [도커허브-워드프레스](https://hub.docker.com/_/wordpress)  
> ▶ `:/var/www/html`
>
> ![](/assets/images/velog/12aeede2fce9e28c0f48332a196b650782046ba19f42ea2779edfcd4333af05e.png)
>
> ▶ `Wordpress 환경변수`는 `mysql 컨테이너`에서 설정한 `컨테이너명`과 `환경변수`와 동일하게 설정
>
> > **`도커컨테이너`를 직접 생성하여 `인프라` 구축하기**
> >
> > ```yaml
> > # wp 네트워크를 생성한다. 
> > docker network create wp -d bridge
> > # mysql data를 저장할 볼륨을 생성한다. 
> > docker volume create mysql_data
> > # mysql 데이터베이스를 wp 네트워크에 구성한다. 
> > # MYSQL_DATABASE 옵션은 DB를 생성하는 옵션 
> > # MYSQL_ROOT_PASSWORD 옵션 root에 대한 패스워드 옵션
> > # `-v mysql_data:/var/lib/mysql`은 데이터를 저장하는 경로다.
> > # 네트워크는 wp에 구성한다. 
> > docker run -d --name mysql_db \
> >             -e MYSQL_DATABASE=wordpress \
> >             -e MYSQL_ROOT_PASSWORD=test1234 \
> >             -v mysql_data:/var/lib/mysql \
> >             --network wp \
> >             --cpus="1.0" \
> >             --memory="1g" \
> >               mysql:latest
> > # wordpress를 wp 네트워크에 구성한다. 
> > # WORDPRESS_DB_NAME 옵션은 사용할 DB 이름을 명시
> > # WORDPRESS_DB_HOST 옵션은 사용할 mysql 서버에 대한 도메인을 명시
> > # WORDPRESS_DB_USER: DB 접속에 사용할 유저
> > # WORDPRESS_DB_PASSWORD: DB 접속에 사용할 패스워드 
> > # 호스트의 $(pwd)/wordpress 경로와 컨테이너의 /var/www/html 경로를 연결한다. 
> > # 네트워크는 wp에 배치한다.
> > docker run -d -p 80:80 \
> >              --name wp \
> >              -e WORDPRESS_DB_NAME=wordpress \
> >              -e WORDPRESS_DB_HOST=mysql_db \
> >              -e WORDPRESS_DB_USER=root \
> >              -e WORDPRESS_DB_PASSWORD=test1234 \
> >              -v $(pwd)/wordpress:/var/www/html \
> >              --network wp \
> >              --cpus="1.0" \
> >              --memory="1g" \
> >              wordpress:latest
> > ```
> >
> > ![](/assets/images/velog/b83fba8d07500efcf8d45ff598898825b6ee914e784a80c8e418f7018a13cb02.png)
> >
> > ▶ `도커 네트워크`에 연결된 두 `컨테이너`
> >
> > 。`도커볼륨`을 통해 `컨테이너`를 삭제 후 다시 재설치하더라도 기존 데이터는 그대로 유지
> >
> > ```yaml
> > # 컨테이너가 삭제되어도 우리의 데이터는 보존된다. 
> > docker stop $(docker ps -a -q) 
> > docker rm $(docker ps -a -q)
> > # mysql 데이터베이스를 wp 네트워크에 구성한다. 
> > # MYSQL_DATABASE 옵션은 DB를 생성하는 옵션 
> > # MYSQL_ROOT_PASSWORD 옵션 root에 대한 패스워드 옵션
> > # `-v mysql_data:/var/lib/mysql`은 데이터를 저장하는 경로다.
> > # 네트워크는 wp에 구성한다. 
> > docker run -d --name mysql_db \
> >             -e MYSQL_DATABASE=wordpress \
> >             -e MYSQL_ROOT_PASSWORD=test1234 \
> >             -v mysql_data:/var/lib/mysql \
> >             --network wp \
> >               mysql:latest
> > # wordpress를 wp 네트워크에 구성한다. 
> > # WORDPRESS_DB_NAME 옵션은 사용할 DB 이름을 명시
> > # WORDPRESS_DB_HOST 옵션은 사용할 mysql 서버에 대한 도메인을 명시
> > # WORDPRESS_DB_USER: DB 접속에 사용할 유저
> > # WORDPRESS_DB_PASSWORD: DB 접속에 사용할 패스워드 
> > # 호스트의 $(pwd)/wordpress 경로와 컨테이너의 /var/www/html 경로를 연결한다. 
> > # 네트워크는 wp에 배치한다.
> > docker run -d -p 80:80 \
> >              --name wp \
> >              -e WORDPRESS_DB_NAME=wordpress \
> >              -e WORDPRESS_DB_HOST=mysql_db \
> >              -e WORDPRESS_DB_USER=root \
> >              -e WORDPRESS_DB_PASSWORD=test1234 \
> >              -v $(pwd)/wordpress:/var/www/html \
> >              --network wp \
> >              wordpress:latest
> > ```

> > **`도커 컴포즈`를 활용하여 `인프라`를 구축하기**  
> > 。`프로젝트 디렉터리 구성` 및 `docker-compose.yaml` 파일 작성
> >
> > ```
> > mkdir wordpressprj
> > cd wordpressprj
> > vim docker-compose.yaml
> > ```
> >
> > ```yaml
> > services:
> >   wordpress:
> >     image: wordpress:latest
> >     ports:
> >       - 80:80 # VM 포트번호에 맞게 수정
> >     environment:
> >       WORDPRESS_DB_HOST: mysql_db
> >       WORDPRESS_DB_USER: root
> >       WORDPRESS_DB_PASSWORD: test1234
> >       WORDPRESS_DB_NAME: wordpress
> >     volumes:
> >       - ./wordpress:/var/www/html
> >     networks:
> >       - wp
> >     deploy:
> >       resources:
> >         limits:
> >           cpus: '1'
> >           memory: 1g
> >   mysql_db:
> >     image: mysql:latest
> >     environment:
> >       MYSQL_DATABASE: wordpress
> >       MYSQL_ROOT_PASSWORD: test1234
> >     volumes:
> >       - mysql_data:/var/lib/mysql
> >     networks:
> >       - wp
> >     deploy:
> >       resources:
> >         limits:
> >           cpus: '1'
> >           memory: 1g
> > volumes:
> >   mysql_data: 
> > networks:
> >   wp:
> >     driver: bridge
> > ```
> >
> > 。`docker-compose up -d`를 통해 `빌드` 수행
> >
> > ![](/assets/images/velog/d09f32504effc80856494ee6f74728bdea2f637fd140d77c36574ae2fa017dce.png)
>
> > **`단일 컨테이너`로 `WordPress` 구축 및 `이미지 빌드`**  
> > 。`도커`에서 제공하는 `워드프레스`와 `MySQL`은 별개 `컨테이너`로 존재하므로 **하나의 `컨테이너`에서 `워드프레스`와 `MySQL`이 동작하도록 구현**  
> > ▶ `워드프레스` ( `Web Server` + `WAS` )와 `DBMS`를 한 `컨테이너`로 동작하게 설정
> >
> > 。`XAMPP 컨테이너`에 `워드프레스 파일`을 넣어서 `컨테이너`를 생성 후 `도커이미지화`
> >
> > **`XAMPP` ( Cross-flatform, Apache, MariaDB, PHP, Perl )** :  
> > 。`Web Application`을 구축하기 위한 `Web Server` (`Apache`) , `Server-Side 언어` (`PHP`) , `DBMS` ( `MySQL` )을 쉽게 설치하도록 만들어진 `패키지`
>
> > **`도커허브`에서 `XAMPP` 설치 및 `컨테이너` 생성**
> >
> > [도커허브 - XAMPP](https://hub.docker.com/r/tomsik68/xampp)

```
docker pull tomsik68/xampp:latest
docker inspect tomsik68/xampp:latest # Exposed Port 조회
docker run -d -p 80:80 --name wp tomsik68/xampp:latest
```

> > **`워드프레스` 파일 다운로드 및 압축풀기**
> >
> > ```
> > wget https://ko.wordpress.org/latest-ko_KR.zip
> > apt install unzip -y 
> > unzip latest-ko_KR.zip
> > ls wordpress # 이 디렉토리가 있어야 함 
> > ```

> > **`Host`의 `워드프레스` 파일을 `컨테이너`에 복사 및 `컨테이너` 재시작**
> >
> > ```
> > sudo docker cp wordpress wp:/opt/lampp/htdocs
> > sudo docker exec -it wp bash
> > mv /opt/lampp/htdocs/wordpress/* /opt/lampp/htdocs/ # 해당 폴더내 모든 데이터를 이동
> > exit
> > sudo docker restart wp
> > ```
> >
> > ![](/assets/images/velog/0592f4438ae35b5f3e2829974ce2846da7be972c5b0af7792c877e083b50b19e.png)
> >
> > 。이후 `docker exec -it wp bash`로 `컨테이너` 내부로 `원격`으로 진입 후 `ls /opt/lampp/htdocs/`를 실행해 `파일`이 정상적으로 이동했는지 확인
>
> > **`127.0.0.1` 접속 후 `워드프레스` 실행**  
> > 。http://127.0.0.1:8080/phpmyadmin로 진입하여 `DB`를 생성  
> > 。http://127.0.0.1:8080/ 에서 해당 `DB`를 입력하여 블로그 개설
> >
> > ![](/assets/images/velog/c7e3687dc7253ee1d5671a1cfda5f786075490c0952a50fafbb1a3efa6252bfc.png)
> >
> > 。http://127.0.0.1:8080/wp-admin 에서 관리페이지로 접근 가능
> >
> > ![](/assets/images/velog/f357aa9eb77c0c61356fb72f1256fcbf8235fe0970964f02881641d787a116ac.png)
>
> > **`도커 컨테이너`를 `도커이미지`로 `빌드`**
> >
> > ```
> > docker stop wp
> > docker commit wp docker.io/topofthehead/mywordpress:latest
> > ```

> > **`docker commit 컨테이너명 도커이미지명`**  
> > 。현재 실행중단된 `도커 컨테이너`를 `도커이미지`로 `빌드`  
> > ▶ `docker build`와 동일한 역할을 수행.
> >
> > 。`Dockerfile`을 이용한 `docker build`와 달리 `docker commit`을 통해 현재 `도커컨테이너`를 바로 `도커이미지`로 구축가능.
> >
> > ![](/assets/images/velog/e59114d54245b97b20f51c025e384510f788d5780dcb4d831f8478316935ad44.png)
> >
> > ▶ `워드프레스`를 포함한 `XAMPP 컨테이너`가 `도커이미지`로 `빌드`
>
> > **`도커 허브`로 업로드**  
> > `docker push docker.io/topofthehead/mywordpress:latest`
> >
> > ![](/assets/images/velog/8b6c926e5b41b2a5ee3fb6383ee3cfeddafe0bdc03e287cc706b6921620bf26a.png)