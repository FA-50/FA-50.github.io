---
title: Ubuntu 환경에서 Docker 설치
date: 2026-06-15 17:01:36 +0900
categories:
- 도커
tags: []
permalink: /posts/ubuntu---docker-d346cfecc791/
math: true
render_with_liquid: false
velog_id: 0cb003be-4b43-4d19-b16b-f0e03d092c22
last_modified_at: 2026-12-04 14:28:44 +0900
image:
  path: /assets/images/velog/38c11208b68701ff7b214d569bde84a1fda036930ca03380d29b6431b789d05c.png
---

> **`Ubuntu 환경`에서 `도커 설치`**  
> 。`패키지 매니저` : `apt` 최신화 후 진행  
> [Docker Docs](https://docs.docker.com/engine/install/ubuntu/)  
> ex ) `EC2 인스턴스`에서 `도커`를 설치하는 경우
>
> ```
> sudo apt update -y && sudo apt upgrade -y
> sudo apt update
> sudo apt install ca-certificates curl
> sudo install -m 0755 -d /etc/apt/keyrings
> sudo curl -fsSL https://download.docker.com/linux/ubuntu/gpg -o /etc/apt/keyrings/docker.asc
> sudo chmod a+r /etc/apt/keyrings/docker.asc
> sudo tee /etc/apt/sources.list.d/docker.sources <<EOF
> Types: deb
> URIs: https://download.docker.com/linux/ubuntu
> Suites: $(. /etc/os-release && echo "${UBUNTU_CODENAME:-$VERSION_CODENAME}")
> Components: stable
> Architectures: $(dpkg --print-architecture)
> Signed-By: /etc/apt/keyrings/docker.asc
> EOF
> sudo apt update
> sudo apt install docker-ce docker-ce-cli containerd.io docker-buildx-plugin docker-compose-plugin
> ```
>
> ![](/assets/images/velog/38c11208b68701ff7b214d569bde84a1fda036930ca03380d29b6431b789d05c.png)
>
> ▶ 이후 `Docker`와 `Docker Compose`가 함께 설치됨.

> **`EC2 UserData` 전용**  
> 。`#!/bin/bash`를 통해 `shell script` 선언
>
> ```
> #!/bin/bash
> apt-get update -y
> apt-get install -y ca-certificates curl
> install -m 0755 -d /etc/apt/keyrings
> curl -fsSL https://download.docker.com/linux/ubuntu/gpg \
>   -o /etc/apt/keyrings/docker.asc
> chmod a+r /etc/apt/keyrings/docker.asc
> cat > /etc/apt/sources.list.d/docker.sources <<EOF
> Types: deb
> URIs: https://download.docker.com/linux/ubuntu
> Suites: $(. /etc/os-release && echo "${UBUNTU_CODENAME:-$VERSION_CODENAME}")
> Components: stable
> Architectures: $(dpkg --print-architecture)
> Signed-By: /etc/apt/keyrings/docker.asc
> EOF
> apt-get update -y
> apt-get install -y \
>   docker-ce \
>   docker-ce-cli \
>   containerd.io \
>   docker-buildx-plugin \
>   docker-compose-plugin
> systemctl enable --now docker
> usermod -aG docker ubuntu
> ```