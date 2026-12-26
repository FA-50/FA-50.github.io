---
title: Linux - Swap Memory 사용
date: 2026-06-16 18:22:07 +0900
categories:
- 리눅스
tags: []
permalink: /posts/linux-swap-memory-4095ddf7d404/
math: true
render_with_liquid: false
velog_id: 8c007d61-44f6-4cd8-a716-0f7b711ed670
last_modified_at: 2026-12-13 15:19:38 +0900
image:
  path: /assets/images/velog/dd9e4661d6784a05aeb46fef9696d35807815a28765021f3e402e8a866678958.png
---

> **`스왑 메모리` ( Swap Memory )**  [가상메모리](/posts/velog-96c6ee17d80b/)  
> 。`디스크 저장공간` 일부를 `메모리`처럼 활용하는 기법  
> ▶ `프로세스 메모리 레이아웃`의 `필수 구획`만 `RAM`으로 올리고 나머지는 `디스크`에 저장하면서 `동적`으로 필요한 `데이터`를 `SWAP`해서 활용
>
> 。`스왑메모리`는 보통 `RAM 용량`의 `2 ~ 4배` 정도로 설정  
> ex ) `RAM : 1GB`인 경우, `SWAP 메모리 : 4GB`로 설정하여 총 `5GB`를 확보
>
> 。`인스턴스`가 종료된 이후 `재실행` 시 `swapon 설정`은 유지되지 않음.  
> ▶ `sudo vim /etc/fstab`에서 `스왑파일`을 등록하여 유지하도록 설정
>
> > **`AWS`의 `EC2 인스턴스` 활용 시 `스왑 메모리`를 사용 시 `안정성` 증대**  
> > 。`EC2 인스턴스`에 `RAM 용량`을 많이 `할당`하는 경우, `모델 성능`이 매우 비싸므로, `Swap Memory`를 사용하는게 좋을 수 있음.  
> > ▶ 비록 성능이 좋지 않더라도, `비용`이 적게들고, `안정성`이 향상
> >
> > 。`EBS Block`은 `SSD`를 사용하므로, `HDD`보다 `스왑 메모리`로서 활용성이 뛰어남.  
> > ▶ `메모리`가 부족한 경우, 즉시 `인스턴스`가 정지되기 때문에, `속도` 보다 `안정성`을 고려하기 위해 `스왑 메모리`를 활용하는게 좋음

> **`df -h`를 통해 `Host Machine`의 `디스크 용량` 확인**
>
> > **`df -h`** ( `disk filesystem` `human readable` )  
> > 。 `df` : `디스크 사용량` 확인 명령어  
> > ▶ `-h` : 사람이 읽기 쉬운 `단위`( `KB / MB / GB` )로 표기
> >
> > ![](/assets/images/velog/4208a2d2d09b3c8e219e378322e9d00d8e52e0eaaeceac3bf04317c1cdf40da7.png)
> >
> > 。 `Filesystem` : `디스크 장치` ( `파티션` 또는 `장치명` )
> >
> > 。 `Use%` : `저장용량` 대비 사용가능한 `정도`  
> > ▶ `Use% = Used / Size`
> >
> > 。`Mounted on` : 해당 `파티션`이 연동된 `디렉토리`

> **`free` / `free -h`**
>
> ![](/assets/images/velog/58436d14285937028530b14207e4bd71f05a2a47b2bdb8e86ce1e135f277fbc9.png)
>
> 。현재 `인스턴스`의 `메모리 상태`를 확인하는 `명령어`
>
> `total` : `시스템의 전체 RAM 용량`  
> `used` : 현재 `시스템`이 사용중인 `RAM 용량`  
> `free` : `메모리 유휴용량`  
> `shared` : `프로세스 간 공유자원 용량`  
> `buff/cache` : `성능향상`을 위한 `버퍼 / 캐시 용량`  
> `available` : 실질적으로 사용가능한 `메모리 용량`  
> ▶ 해제 가능한 `buff/cache` + `free`

> **`Swap Memory` 설정**
>
> > **`Swap File` ( Swap File ) 생성**
> >
> > **`sudo fallocate -l 용량GB ./스왑파일`**  
> > 。`fallocate` : `지정 용량`의 `파일`을 빠르게 생성하는 `리눅스 명령어`
> >
> > ex ) `sudo fallocate -l 3GB ./swapfile`
![](/assets/images/velog/4bc75dc13971bf39a135308a65b1e89e2723f67475fe25ebef1ff5b6c40042bf.png)

> > **해당 `Swap File`을 다른 `사용자`가 `읽지` 못하도록 `권한 설정`**
> >
> > **`sudo chmod 600 ./swapfile`**
> >
> > ![](/assets/images/velog/f27b3f05c12a31cc4e52bcee1867c9dd72609c157ff840f65ccbebb3c30048b2.png)
>
> > **`Swap File`을 사용하여 `Swap Memory 공간`을 점유하도록 초기화**
> >
> > **`sudo mkswap ./swapfile`**  
> > 。`mkswap` : `Linux`에서 `디스크 공간 일부`를 `RAM`처럼 사용하도록 `Swap Memory 영역`을 초기화하는 `명령어`
> >
> > ▶ 아직 `Swap Memory`가 사용되는 상태는 아니며, `swapon`을 통해 활성화시켜야한다.
> >
> > ![](/assets/images/velog/443633a5eb75560815965959bc6db073b54c5bb619b5e7b1d6992818bfe813d7.png)
>
> > **`Swap Memory`를 사용하도록 설정**
> >
> > **`sudo swapon ./swapfile`**  
> > 。`swapon` : 준비된 `Swap Memory 영역`을 `활성화`하는 `명령어`  
> > ▶ 선언 시 `swapfile`을 실제로 활성화
> >
> > 。이후 `free -h`를 실행 시 `Swap Memory`가 설정되었음을 확인 가능
> >
> > ![](/assets/images/velog/90971294c10fef53750ad2822ef754b28e6447afc7b872143acaf565b6429516.png)
>
> > **`Swap Memory`를 유지하도록 `/etc/fstab` 설정 수행**  
> > 。`EC2 인스턴스`를 종료 후 다시 재실행 시 `swapon`이 해제되어 `SWAP MEMORY`는 적용되지 않는다.
> >
> > 。**`sudo vim /etc/fstab`**을 실행 및 다음 구문을 통해 `Swapfile`을 추가 정의
> >
> > **`/home/ubuntu/swapfile swap swap defaults 0 0`**
> >
> > ![](/assets/images/velog/d279bec4176f727cc8a8c25254cb76d751359117c604b77ceb797473059186de.png)
> >
> > ▶ `인스턴스`를 재실행해도 `스왑메모리`는 계속 반영됨