---
title: Docker Compose - 도커 컴포즈를 통한 배포 실습
date: 2025-10-10 15:35:36 +0900
categories:
- 도커
tags: []
permalink: /posts/docker-compose-c874190eea8b/
math: true
render_with_liquid: false
velog_id: dc8cac74-6aef-464a-99b5-02446fa4282f
last_modified_at: 2026-06-29 15:21:41 +0900
image:
  path: /assets/images/velog/c304a33d042b75912b71e1fa4065b9a77fa87a0c79c76296b145c9b9beeaed49.png
---

> **`도커컴포즈`를 활용해 `OperSearch 클러스터` 배포**  
> [OpenSearch](https://opensearch.org/docs/latest/install-and-configure/install-opensearch/docker/#deploy-an-opensearch-cluster-using-docker-compose)  
> 。기술적으로 `도커컨테이너`를 일일이 생성하여 `OpenSearch 클러스터`를 구축할 수 있으나, `YAML 파일`에 환경을 정의하여 `Docker Compose`를 통해 관리하는것이 더 간편.
>
> 。보통 복잡한 `인프라`를 가진 `어플리케이션`은 공식 홈페이지에서 `yaml 양식`을 제공
>
> > **`OpenSearch` 구동에 적합한 환경을 구축하기위해 `VM Size` 조정**  
> > 。`Vagrantfile` 수정 후 `vagrant reload` 수행
> >
> > ```
> > Vagrant.configure("2") do |config|
> >   config.vm.box = "bento/ubuntu-24.04"
> >   config.vm.network "forwarded_port", guest: 80, host: 8080
> >   config.vm.provider "virtualbox" do |vb|
> >     vb.cpus = "4"
> >     vb.memory = "8192"
> >   end
> >   config.vm.provision "shell", inline: <<-SHELL
> >     apt-get update
> >     apt-get install -y apache2
> >   SHELL
> >   config.vm.boot_timeout = 20000
> > end
> > ```
> >
> > ![](/assets/images/velog/475607860482f20f48ee7d7217a3161606676901895808e0e3ed6c15fb8e4123.png)
> >
> > 。이후 `커널`의 `메모리맵 영역`의 최대갯수를 늘리기 위해 다음 명령어를 실행  
> > ▶  `sudo sysctl -w vm.max_map_count=262144`  
> > ▶ 영구적으로 적용 시 `/etc/sysctl.conf 파일`에 `vm.max_map_count=262144`를 추가
>
> > **`프로젝트 디렉터리` 구성 및 `환경변수`로 `사용자 지정 관리자 비밀번호` 설정**  
> > 。`OpenSearch 2.12` 부터 `보안구성`을 설정하기위해 사전에 `사용자지정 관리자 비밀번호`가 필요.  
> > ▶ `비밀번호`를 `대문자`, `특수문자`를 포함하여 어렵게 설정해야함. ex ) `TeSt432!23$#`
> >
> > ```
> > sudo -i
> > export OPENSEARCH_INITIAL_ADMIN_PASSWORD='TeSt432!23$#'
> > echo $OPENSEARCH_INITIAL_ADMIN_PASSWORD
> > ```
> >
> > 。또는 `docker-compose.yml 파일`과 동일 `디렉터리` 내 `OPENSEARCH_INITIAL_ADMIN_PASSWORD=비밀번호`를 포함하는 `.env 파일` 생성하는 방법도 존재
> >
> > ```
> > cd ~
> > mkdir opensearch-stack
> > ```
> >
> > ▶ `프로젝트 디렉터리` 구성
>
> > **`docker-compose.yaml` 생성**
> >
> > ```yaml
> > vim docker-compose.yml
> > -----------------------------------
> > services:
> >   opensearch-node1: # 이는 Docker 네트워크 내에서 컨테이너의 호스트 이름이기도 합니다 (예: https://opensearch-node1/)
> >     # https://hub.docker.com/r/opensearchproject/opensearch
> >     image: opensearchproject/opensearch:latest # 사용 가능한 최신 이미지를 지정합니다 - 특정 버전을 원하면 수정하세요
> >     container_name: opensearch-node1
> >     environment:
> >       - cluster.name=opensearch-cluster # 클러스터의 이름을 지정합니다
> >       - node.name=opensearch-node1 # 이 컨테이너에서 실행될 노드의 이름을 지정합니다
> >       - discovery.seed_hosts=opensearch-node1,opensearch-node2,opensearch-node3 # 클러스터를 발견할 때 찾을 노드들
> >       - cluster.initial_cluster_manager_nodes=opensearch-node1,opensearch-node2,opensearch-node3 # 클러스터 관리자 역할을 할 수 있는 노드들
> >       - bootstrap.memory_lock=true # JVM 힙 메모리 스와핑을 비활성화합니다
> >       - "OPENSEARCH_JAVA_OPTS=-Xms512m -Xmx512m" # JVM 힙 최소 및 최대 크기를 시스템 RAM의 최소 50%로 설정합니다
> >       - OPENSEARCH_INITIAL_ADMIN_PASSWORD=${OPENSEARCH_INITIAL_ADMIN_PASSWORD}    # 데모 구성을 사용할 때 데모 관리자 사용자 비밀번호를 설정합니다. OpenSearch 2.12 이상에서 필요합니다
> >       - node.roles=data,cluster_manager
> >       - node.attr.temp=cold
> >     ulimits:
> >       memlock:
> >         soft: -1 # memlock을 무제한으로 설정합니다 (소프트 또는 하드 제한 없음)
> >         hard: -1
> >       nofile:
> >         soft: 65536 # opensearch 사용자의 최대 열린 파일 수 - 최소 65536으로 설정
> >         hard: 65536
> >     volumes:
> >       - opensearch-data1:/usr/share/opensearch/data # opensearch-data1이라는 볼륨을 생성하고 컨테이너에 마운트합니다
> >     ports:
> >       - 9200:9200 # REST API
> >       - 9600:9600 # 성능 분석기
> >     networks:
> >       - opensearch-net # 모든 컨테이너가 동일한 Docker 브리지 네트워크에 참여합니다
> >   opensearch-node2:
> >     image: opensearchproject/opensearch:latest # 문제를 피하기 위해 opensearch-node1과 동일한 이미지를 사용해야 합니다
> >     container_name: opensearch-node2
> >     environment:
> >       - cluster.name=opensearch-cluster
> >       - node.name=opensearch-node2
> >       - discovery.seed_hosts=opensearch-node1,opensearch-node2,opensearch-node3
> >       - cluster.initial_cluster_manager_nodes=opensearch-node1,opensearch-node2,opensearch-node3
> >       - bootstrap.memory_lock=true
> >       - "OPENSEARCH_JAVA_OPTS=-Xms512m -Xmx512m"
> >       - OPENSEARCH_INITIAL_ADMIN_PASSWORD=${OPENSEARCH_INITIAL_ADMIN_PASSWORD}
> >       - node.roles=data,cluster_manager
> >       - node.attr.temp=warm
> >     ulimits:
> >       memlock:
> >         soft: -1
> >         hard: -1
> >       nofile:
> >         soft: 65536
> >         hard: 65536
> >     volumes:
> >       - opensearch-data2:/usr/share/opensearch/data
> >     networks:
> >       - opensearch-net
> >   opensearch-node3:
> >     image: opensearchproject/opensearch:latest # 문제를 피하기 위해 opensearch-node1과 동일한 이미지를 사용해야 합니다
> >     container_name: opensearch-node3
> >     environment:
> >       - cluster.name=opensearch-cluster
> >       - node.name=opensearch-node3
> >       - discovery.seed_hosts=opensearch-node1,opensearch-node2,opensearch-node3
> >       - cluster.initial_cluster_manager_nodes=opensearch-node1,opensearch-node2,opensearch-node3
> >       - bootstrap.memory_lock=true
> >       - "OPENSEARCH_JAVA_OPTS=-Xms512m -Xmx512m"
> >       - OPENSEARCH_INITIAL_ADMIN_PASSWORD=${OPENSEARCH_INITIAL_ADMIN_PASSWORD}
> >       - node.roles=data,cluster_manager
> >       - node.attr.temp=hot
> >     ulimits:
> >       memlock:
> >         soft: -1
> >         hard: -1
> >       nofile:
> >         soft: 65536
> >         hard: 65536
> >     volumes:
> >       - opensearch-data3:/usr/share/opensearch/data
> >     networks:
> >       - opensearch-net
> >   opensearch-dashboards:
> >     image: opensearchproject/opensearch-dashboards:latest # opensearch-dashboards의 버전이 다른 노드에 설치된 opensearch의 버전과 일치하는지 확인하세요
> >     container_name: opensearch-dashboards
> >     ports:
> >       - 80:5601 # 호스트 포트 5601을 컨테이너 포트 5601에 매핑합니다
> >     expose:
> >       - "5601" # OpenSearch Dashboards에 대한 웹 액세스를 위해 포트 5601을 노출합니다
> >     environment:
> >       OPENSEARCH_HOSTS: '["https://opensearch-node1:9200","https://opensearch-node2:9200","https://opensearch-node3:9200"]' # OpenSearch Dashboards가 쿼리할 OpenSearch 노드를 정의합니다
> >     networks:
> >       - opensearch-net
> > volumes:
> >   opensearch-data1:
> >   opensearch-data2:
> >   opensearch-data3:
> > networks:
> >   opensearch-net:
> > ```
> >
> > `도커 컨테이너` 구성  
> > 。`Opensearch 노드` 갯수 : 3개  
> > 。`opensearch-dashboards` : `NoSQL DB` ▶ `데이터`를 조회 및 분석을 수행하는 역할을 수행
> >
> > 。`OPENSEARCH_INITIAL_ADMIN_PASSWORD=${OPENSEARCH_INITIAL_ADMIN_PASSWORD}`  
> > ▶ `환경변수`로 지정된 `비밀번호`가 설정
>
> > **`docker-compose up -d` 수행하여 `컨테이너 빌드` 수행**
> >
> > ![](/assets/images/velog/edec262e5046e4e1568962635234b79c4a1b2ec19af5955592ad2b23f28741d6.png)
> >
> > ![](/assets/images/velog/0cb0b5e08421e2db19101095f8ef6522830f93dedbc2c89b207aa1d78b7abc50.png)
> >
> > 。이후 `127.0.0.1:8080` 접속 시 `OpenSearch` 도출  
> > ▶ `id : admin` / 환경변수에서 정의한 `password = TeSt432!23$#` 입력
> >
> > ![](/assets/images/velog/f9041e625020090e2b1cb5676e0a8c94aec26bafc6fa95b7a409cc4dc4246b54.png)
> >
> > > **`ElasticSearch`**  
> > > 。검색 / 분석에 특화된 `NOSQL DB`  
> > > ▶ `검색엔진`이지만, `NoSQL 데이터`를 저장 및 검색하므로 `NoSQL DB`의 특성이 존재
> >
> > > **`OpenSearch`**  
> > > 。`AWS`에서 `ElasticSearch`를 `fork`한 `NoSQL DB`

> **실습 : `Load Balancer` 서비스를 포함하는 `인프라` 구성하기**  
> 。 앞단에서 `호스트`에서 `로드밸런서` 역할의 `nginx 컨테이너`의 `포트`로 연결  
> 。`nginx 컨테이너`에서 각 `웹서버` 역할의 `컨테이너`로 `로드밸런싱`을 통해 분산하여 연결을 수행
>
> > **`Load Balancer 서비스` 구성**  
> > 。 `image` : `nginx 도커 공식 이미지`를 사용  
> > 。 `ports` : `외부 포트 80`을 `컨테이너 내부의 포트 80`에 매핑  
> > 。 `volumes` : `로드 밸런서`를 설정하기 위해 `호스트`의 `nginx.conf 파일`을 컨테이너 내부의 `/etc/nginx/nginx.conf 파일`로 연결  
> > 。 `depends_on` : `loadbalancer` 서비스가 웹 서버 서비스인 `web1`과 `web2` 명시하여 의존하도록 구성
> >
> > 。`vim nginx.conf`
> >
> > ```
> > events {}
> > http {
> >     upstream backend {
> >         server web1:8080;
> >         server web2:8080;
> >     }
> >     server {
> >         listen 80;
> >         location / {
> >             proxy_pass http://backend;
> >         }
> >     }
> > }
> > ```

> > **`web1 서비스` 구성**  
> > 。 `image`: `gasbugs/http-go 이미지`를 사용  
> > 。 `environment`: 웹 서버 이름 구성을 위해 `SERVER_NAME 환경 변수`를 `web1`으로 설정  
> > 。 `expose`: 웹 서버가 `포트 8080`을 사용하므로 `노출 포트 정보`를 입력  
> > ▶ 해당 `포트`는 동일 `도커네트워크` 내 `컨테이너` 끼리 통신 시 활용되며 `Host`에는 노출되지않음.
>
> > **`web2 서비스` 구성**  
> > 。 `image`: `gasbugs/http-go 이미지`를 사용  
> > 。 `environment`: 웹 서버 이름 구성을 위해 `SERVER_NAME 환경 변수`를 `web2`으로 설정  
> > 。 `expose`: 웹 서버가 `포트 8080`을 사용하므로 `노출 포트 정보`를 입력
> >
> > 。`vim docker-compose.yaml`
> >
> > ```
> > services:
> >   loadbalancer:
> >     image: nginx:latest
> >     ports:
> >       - 80:80
> >     volumes:
> >       - ./nginx.conf:/etc/nginx/nginx.conf
> >     depends_on:
> >       - web1
> >       - web2
> >     networks:
> >       - lb_net
> >   web1:
> >     image: gasbugs/http-go:latest
> >     hostname: web1
> >     environment:
> >       SERVER_NAME: web1
> >     networks:
> >       - lb_net
> >     expose: 
> >       - "8080"
> >   web2:
> >     image: gasbugs/http-go:latest
> >     hostname: web2
> >     environment:
> >       SERVER_NAME: web2
> >     networks:
> >       - lb_net
> >     expose: 
> >       - "8080"
> > networks:
> >    lb_net:
> >       driver: bridge
> > ```
> >
> > ![](/assets/images/velog/c304a33d042b75912b71e1fa4065b9a77fa87a0c79c76296b145c9b9beeaed49.png)
> >
> > ![](/assets/images/velog/bacd2a99a8bcf5fba4f8cf5c3746ed062cb49cffadbc8ce398ba0a4d06da2ef9.png)
> >
> > 。이후 `curl 127.0.0.1` 입력 시 각각 `nginx 컨테이너`에 의해 `로드밸런싱`되어 각 `웹서버`로 유도
> >
> > ![](/assets/images/velog/24cfbcb4ab1701e5d35967612097a68fc37bf110588fda71f0ee3d61d6995d2d.png)
