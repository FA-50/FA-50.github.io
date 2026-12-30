---
title: AWS - Terraform 개요 및 설정
date: 2026-02-04 12:51:48 +0900
categories:
- 클라우드 / AWS
tags: []
permalink: /posts/aws-terraform-ce4fee47c1da/
math: true
render_with_liquid: false
velog_id: 9d0987ad-3cd9-4ed2-a9b7-e9d6c734564e
last_modified_at: 2026-02-04 17:08:55 +0900
image:
  path: /assets/images/velog/42f3cd72f851183890942973305284d48cadfb63a29bc1fe4cb040a260ab0908.png
fa50_velog: true
fa50_links: {"AWS-계정-생성-시-초기설정-IAM-사용자-생성-등": "/posts/aws---------iam-552341f9cca0/", "AWS-프로그래밍-액세스-방식-Access-Key": "/posts/aws-------access-key-aa37f7531bd8/", "Encoding-Hashing-Encryption-대칭키암호화-AES-비대칭키암호화-RSA": "/posts/encoding-hashing-encryption---aes---rsa-8d293588b763/", "클라우드-모니터링-실습": "/posts/velog-eeeacfd8038b/"}
---
> **`테라폼` ( Terraform )**
![](../images/42f3cd72f851183890942973305284d48cadfb63a29bc1fe4cb040a260ab0908.png)
。`EC2 인스턴스`, `VPC`, `Subnet`, `RDS`, `IAM`, `CloudWatch` ... 등으로 구성된 `AWS 인프라`를 `코드`로 자동 `배포`할 수 있는 `IaC` 역할의 도구
▶ `개발자`가 일일이 복잡한 설정을 수행하지 않아도 `동일 설정`의 `AWS 인프라`를 간편하게 구축
<SPAN>
  。`IaC` ( Infra as a code ) : `코드`로 `인프라`를 구성하는 기능
  
  
  > **`명령어`**
  >- **`terraform init`**
  。`프로젝트 경로`에서 `Terraform` 초기 실행 시 필요한 `플러그인` 및 설정을 다운로드하여 해당 `프로젝트`를 `terraform`에 의해 `IaC`로서 관리되도록 설정
  <br>
  >- **`terraform apply`**
  。`프로젝트` 내 `main.tf`에 정의된 `AWS 인프라`의 `인스턴스`들을 배포
  <br>
  >- **`terraform destroy`**
  。`프로젝트` 내 `main.tf`에 정의된 `AWS 인프라`의 `인스턴스`들을 종료
  
  
  
  > **[기본 프로젝트](https://velog.io/@wjdtn747/%ED%81%B4%EB%9D%BC%EC%9A%B0%EB%93%9C-%EB%AA%A8%EB%8B%88%ED%84%B0%EB%A7%81-%EC%8B%A4%EC%8A%B5)**
  > **[Terraform 다운로드](https://developer.hashicorp.com/terraform/install#windows) 후 `실행파일`을 `시스템 환경 변수`에 추가**
  。`압축 해제` 후 `terraform.exe`을 `시스템환경변수 -> Path변수`에 추가 
  ![](../images/e435745304b0d41cc9d3df6a6d802d10b7512204dd159f07aa9d2a81bed54c04.png)
![](../images/6d003a41874cffcdc0072e79101ca37f0b01cdb4991d5bced549b9bf30efa180.png)
▶ 설치가 정상적으로 된것을 확인
<br>
 >-  **`정책 생성` 후 [IAM User 계정 생성](https://velog.io/@wjdtn747/AWS-%EA%B3%84%EC%A0%95-%EC%83%9D%EC%84%B1-%EC%8B%9C-%EC%B4%88%EA%B8%B0%EC%84%A4%EC%A0%95-IAM-%EC%82%AC%EC%9A%A9%EC%9E%90-%EC%83%9D%EC%84%B1-%EB%93%B1)**
  。`IAM -> 정책 -> 정책 생성`에서 `JSON`을 설정 후 다음을 설정
  ![](../images/c6b7c7bcdb61d5c6877ef7086c909f9726543bff32872adafb1dba9f4c123f84.png)
  >```
{
    "Version": "2012-10-17",
    "Statement": [
        {
            "Effect": "Allow",
            "Action": [
                "ec2:*",
                "elasticloadbalancing:*",
                "ecr:*",
                "ssm:*",
                "rds:*",
                "iam:*",
                "cloudwatch:*"
            ],
            "Resource": "*"
        },
        {
            "Effect": "Allow",
            "Action": [
                "iam:CreateServiceLinkedRole"
            ],
            "Resource": "*",
            "Condition": {
                "StringEquals": {
                    "iam:AWSServiceName": [
                        "elasticloadbalancing.amazonaws.com"
                    ]
                }
            }
        }
    ]
}
  >```
  ![](../images/c509653644e4d51b28fabefa31963b5f4f5cd1eded7d0c4376910695f545a65a.png)
  ▶ `정책`에 다음 `서비스`에 `접근 권한`을 부여 
  ![](../images/7106191f73632a911cec8e0adb5ad6471cf2ba75e8a72e15d70465f173f0e170.png)
▶ 이후 다음처럼 `계정 생성` 및 `권한 설정`이 되있음을 확인
  <br>
  >- **`IAM User 계정`의 [액세스키 발급](https://velog.io/@wjdtn747/AWS-%ED%94%84%EB%A1%9C%EA%B7%B8%EB%9E%98%EB%B0%8D-%EC%95%A1%EC%84%B8%EC%8A%A4-%EB%B0%A9%EC%8B%9D-Access-Key)**
  。`사용사례 : Command Line Interface ( CLI )`
  
  
  
> **`AWS CLI` 설치**
  [해당 방법에 따라서 설치](https://docs.aws.amazon.com/cli/latest/userguide/getting-started-version.html)
  ![](../images/61151638042e277a7c4360045ff7a94ed67500d3d21abe121d37409262cd69a4.png)

  
  > **`AWS CLI`를 통해 `Terraform` 실행**
  >- **`Powershell`에서 다음 `명령어`를 실행 후 `IAM User`의 `액세스키` 입력**
  `aws configure`
  ▶ `리전` 등은 그냥 skip
  ![](../images/007e4c21e6f55a6ae5923cea149518a18a5c3ef6be392f65dc1e4b88d64e0dc0.png)
<BR>
  >- **`Terraform`을 통해 생성 및 실행될 `EC2 인스턴스`에 `SSH 접속`을 위한 `SSH 키` 생성**
  。`프로젝트 경로`에서 다음 `코드`를 실행해서 `SSH 키` 용도의 `키`를 [비대칭 암호화](https://velog.io/@wjdtn747/Encoding-Hashing-Encryption-%EB%8C%80%EC%B9%AD%ED%82%A4%EC%95%94%ED%98%B8%ED%99%94-AES-%EB%B9%84%EB%8C%80%EC%B9%AD%ED%82%A4%EC%95%94%ED%98%B8%ED%99%94-RSA) 방식의 `RSA` 방식으로 생성
>```
ssh-keygen -t rsa -b 4096 -f portfolio-key
# 이 명령어는 다음 두 파일을 생성합니다:
# - portfolio-key (프라이빗 키)
# - portfolio-key.pub (퍼블릭 키)
chmod 600 portfolio-key
# 프라이빗 키의 권한을 600으로 변경 (보안을 위해 필수)
cp portfolio-key portfolio-key.pem
chmod 600 portfolio-key.pem
# .pem 확장자로 복사 및 권한 부여 (AWS와의 호환성을 위해)
>```
  ![](../images/2eaaed226d901fdb1d36ce9a40fd5304d87903b9da5113568c031bf9378a1d29.png)
▶ 이후 `프로젝트 경로` 내 다음 `파일`들이 생성됨을 확인가능
  。`portfolio-key` : `비밀키`
  。`portfolio-key.pub` : `공개키`
  <span>
  。`chmod 600 portfolio-key` : 
    ▶ `AWS`에서 `SSH키 파일`이 안전하게 보호되어야 하므로 `비밀키`는 본인만 `write, read`가 가능하도록 `권한`을 설정.
  <span>
`cp portfolio-key portfolio-key.pem`
  ▶ `AWS`에서 `SSH 키`를 사용 시 `.pem 확장자 파일`이 필요하므로 `비밀키`를 `.pem 확장자`로 변환 
<BR>
  >- **`Terraform`을 통해 생성할 `AWS RDS 인스턴스`의 `루트 비밀번호`를 `환경변수 파일`로 저장해서 관리**
。`환경변수 파일` 역할의 `terraform.tfvars 파일` 생성 후 다음 `DB 비밀번호`를 작성
  <span>
。`terraform.tfvars`는 노출이 안되는 값으로 구성되어 `Git`에 `업로드`되면 안되므로 `.gitignore`에 설정되어있음.
  >```
db_password = "your-actual-password"
>```
![](../images/9bac7ab75b7671e7637550240936abacb2f6a4e288aafff4e902c59c015294d4.png)
  。 해당 **`terraform.tfvars`에 작성된 `db_password`는 이후 `main.tf` 내에서 `MySQL`의 `RDS 비밀번호`로 설정되어 `terraform`에 의해 생성될 `RDS 비밀번호`로 설정**
![](../images/b68c5138c5bed44883e46ca5dcb8acff7552e23b0b1b3067d6fdeafabc22e436.png)
▶ `var.db_password`로서 `terraform.tfvars`에 작성된 `db_password`를 참조
<BR>
  >- **`프로젝트 경로`에서 `terraform 초기화`를 수행**
  。`Terraform`을 초기 실행 시 필요한 `플러그인` 및 `설정`을 다운로드하는 과정
  ▶ `Terraform`이 필요한 `AWS 플러그인`을 자동으로 다운로드.
  >```
  terraform init
  >```
▶ `git init`처럼 이후 해당 `프로젝트`를 `terraform`에 의해 `IaC`로서 관리되도록 설정
  ![](../images/5d5e1d4462a038a80ee5906c26c801de106a140beccce55ad6a436d9dcd3a640.png)
<br>
  >- **`Terraform`을 통해 `main.tf`에 정의된 각 `AWS 인프라`에 대한 `배포`를 수행**
  >```
  terraform apply
  >```
  。다음 명령어를 입력하여 `프로젝트` 내 `main.tf`에 정의된 `AWS 인프라`의 `인스턴스`들을 `배포`
▶ **`VPC, 서브넷, 보안 그룹 생성, EC2 인스턴스 및 SSH 키 등록, RDS(MySQL) 데이터베이스 생성 및 비밀번호 적용, CloudWatch 설정 및 모니터링 활성화`**에 대한 내용이 정의됨
  <span>
 。`yes`를 입력 후 `배포` 수행
    ▶ `main.tf`에 정의된 내용대로 간단하게 ` AWS 인프라`의 배포가 가능.
  ![](../images/ce1198b228df0f8ad391edc6b4ae538ab21728c01aede826308a2977a35541c6.png)
    ![](../images/56d64439083a35489f61f07c265c19ff7611aba295f56b112bb1c440ef2f8358.png)
▶ 정상적으로 `AWS 인프라`들이 배포되있음을 확인가능.
    ![](../images/dd99e3f127ad7726d2fdc85744e46e8ef3c5f2e8bd379434a2e374165b3a8c57.png)
。`DataGrip`을 통해 `RDS`의 `MySQL`상에도 정상적으로 접속이 가능.
    ▶ 단. 해당 경우에는 `RDS`가 `Public Subnet`으로 설정되어 외부에서 접근이 가능한 경우.
    <br>
   >- **`Terraform`을 통해 설치된 `AWS 인프라` 종료하기**
    >```
    terraform destroy
    >```