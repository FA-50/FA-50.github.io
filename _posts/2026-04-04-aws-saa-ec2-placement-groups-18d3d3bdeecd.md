---
title: AWS SAA - EC2 ( Placement Groups )
date: 2026-04-04 14:38:28 +0900
categories:
- 클라우드 / AWS
tags: []
permalink: /posts/aws-saa-ec2-placement-groups-18d3d3bdeecd/
math: true
render_with_liquid: false
velog_id: 41401082-3f21-4bbc-a59e-fe1f521802f1
last_modified_at: 2026-12-11 16:30:44 +0900
---

> **`배치 그룹` ( Placement Group )**  
> 。`EC2 인스턴스`가 **`물리적`으로 `AWS 인프라`에서 배치되는 방식을 제어**하여 `성능`이나 `가용성`을 최적화하는 기능
>
> 。`AWS`는 기본적으로 사용자가 점유한 `인스턴스`를 자동으로 배치하지만, `사용자`의 `배치그룹 전략`에 따라 `짧은 지연속도` , `장애 분산` 등이 추가적으로 확보할 수 있음.  
> ▶ `배치 그룹`을 통해 직접 물리적인 `AWS 인프라` 내에서 `인스턴스`를 선택 후 점유하여 확보

> **`Placement Group` 전략**  
> 。`Cluster`, `Spread`, `Partition`
>
> > **`클러스터` : `Cluster Placement Group`**
> >
> > ![](/assets/images/velog/9ab6134c123595ef22b2bb11516e7cf333000e67af5303a37a34d0983931a9ba.png)
> >
> > 。동일 `AZ` 되도록 동일한 `서버랙`에서 `인스턴스` 단위로 점유하도록 하여 `물리적인 근접성`을 통한 **`짧은 지연속도`를 확보하여 `네트워크 성능` 극대화**  
> > ▶ `EC2 인스턴스`들이 서로 소통하면서도 가장 높은 수준의 네트워킹 성능을 요구하는 경우 사용
> >
> > 。`높은 성능`을 보장하지만, `서버 장애` 발생 시 `장애 전파`로 인해 `낮은 안정성`이 존재
> >
> > 。`데이터분석`, `HPC` 등의 용도로 사용
>
> > **`분산` : `Spread Placement Group`**
> >
> > ![](/assets/images/velog/02c00fd74ab77aa0b11d53cbded9270f25597eeb2c62743b3a7de116bd630d73.png)
> >
> > 。 `인스턴스` 단위로 서로 다른 `HW`에 **`분산 배치`하여 점유함으로써 `고가용성`을 확보**  
> > ▶ 각 `AZ` 별로 `분산`된 `배치그룹`은  `최대 7개 인스턴스`만 가질 수 있음.
> >
> > 。`높은 안정성`을 가지므로 장시간의 `서버 구동` 시 사용
>
> > **`파티션` : `Partition Placement Group`**
> >
> > ![](/assets/images/velog/dbfbd2b23c1015c32a319bf255d670a8469e272194dfdaeaa277aa027dedcbe7.png)
> >
> > 。`인스턴스집합`을 여러 물리적 `파티션`(= `서버랙`)으로 `분할`하여 점유하는 방식  
> > ▶ 동일 `리전`에서 각 `AZ` 별로 `최대 7개 파티션`을 가질 수 있음.
> >
> > 。`파티션` 내부의 `인스턴스`는 물리적으로 가까워서 **`짧은 지연속도`를 확보**하면서, `파티션` 간에는 물리적으로 격리되어 `장애 격리`를 통해 **`고가용성` 확보**
> >
> > 。주로 `분산 시스템` ( ex `Hadoop` 등 )에서 사용

> **`배치 그룹` 생성**
>
> > **`AWS 웹콘솔 - EC2 - Placement Group`에서 `Placement Group` 생성**
> >
> > ![](/assets/images/velog/476fe5bffdab30b7136583ca676e7a98878d4f1bf91fc3076d6fd409821ea7a0.png)
> >
> > 。생성 시 `배치그룹 전략`도 함께 선택하여 생성
>
> > **`EC2 인스턴스` 생성 및 `Placement Group` 설정**
> >
> > ![](/assets/images/velog/5d321cedb9168ae57edb90fd4524fb9e9b3cab49e54074a7a2d364406ed327de.png)
> >
> > 。`인스턴스` 생성 시 `고급 세부 정보`에서 `배치 그룹`을 설정 후 생성
