---
title: '컴퓨터네트워크 - Application Layer : Socket Programming '
date: 2025-08-13 20:12:31 +0900
categories:
- 컴퓨터네트워크
tags: []
permalink: /posts/application-layer-socket-programming-bd38b21cb23b/
math: true
render_with_liquid: false
velog_id: ce1f7f82-56ae-46a3-8200-75b908c9b501
last_modified_at: 2026-12-20 07:12:37 +0900
image:
  path: /assets/images/velog/5512a67ba66683a34b08bfe48239df53e61e44a8b9ec861e13106d461d74874e.png
fa50_velog: true
fa50_links: {"운영체제-프로세스간-통신": "/posts/velog-225aea5fa8e2/"}
---
 > **네트워크 상에서 `프로세스간 통신` : `IPC`**
        <SPAN>
> **`소켓` ( Sockets )** [OS - 소켓](https://velog.io/@wjdtn747/%EC%9A%B4%EC%98%81%EC%B2%B4%EC%A0%9C-%ED%94%84%EB%A1%9C%EC%84%B8%EC%8A%A4%EA%B0%84-%ED%86%B5%EC%8B%A0)
![](../images/c89fd7afd671d7a6783b9c3b51bc1504050c94f449f68a178a62db16c91d0fd5.jpg)
   。`네트워크` 상에서 연결된 두 컴퓨터의 `프로세스` 간 `IPC`를 위한 **`Endpoint`**
   ▶ `IPC`를 수행할 `네트워크` 상 `컴퓨터`의 `프로세스`는 `소켓번호`로 식별
         <SPAN>
 。**`Client Socket`과 `Server Socket`으로 구분**되어 `소켓`을 연결하여 두 `프로세스` 간 네트워크 통신을 가능하게함.
           <SPAN>
 。`프로토콜 계층` 상에서 `어플리케이션 계층`의 `프로세스`와 `트랜스포트 계층`의 `프로토콜` 간 `Message`를 전달하는 `Interface` 역할을 수행
![](../images/87c75de8e00524137ba743e5892d0d2e703ab6feb93b932e884accc4a5cc4a2b.png)
。`프로토콜 계층` 中 `어플리케이션 계층`에서 `어플리케이션`에서 생성한 `Message`를 다른 `Host`의 `어플리케이션`으로 전달하기위해 **`소켓`을 통해 `트랜스포트 계층`으로 `Message`를 송수신**
▶ `어플리케이션 계층`의 `프로세스`는 개발자에 의해 제어되고, 그 이하 `계층`의 `프로세스` `OS`에 의해 제어됨
                        <BR>
        >- **네트워크 상 `소켓` 식별**
    。네트워크 통신을 수행할 **각 `프로세스`는 하나의 `소켓`**을 가진다.
                            ▶ `소켓`을 생성하는 경우 `Port Number`가 식별자로서 각각의 `소켓`에 할당됨
    ![](../images/be9a261f64aa6ed3101bdc957e4519b6072f8e68bca54e70c424c35d267609c2.png)
  。**`Socket` = `IP Address` + `Port`**
   ▶ **`32bit`의 `IP Address` 번호**와 각 `Host`의 `프로세스`를 연결하는 `파이프` 용도의 **`Port`의 번호**를 조합하여 `네트워크`로 연결된 `Host`를 식별 후 `IPC`를 수행
             <span>
    ex) `www.google.com:8080`의 경우 `도메인 주소`로 변환한 `IP Addrss`의 `서버컴퓨터`에서 `Port`를 통해 데이터를 요청 
             
               
   
        
> **`UDP` 소켓 프로그래밍 흐름**
 。`UDP Server Socket`은 상시 실행
 。`UDP Client Socket`은 송수신하는 동안 실행
![](../images/5512a67ba66683a34b08bfe48239df53e61e44a8b9ec861e13106d461d74874e.png)
1. `UDP Server Socket` 및 `UDP Client Socket` 생성
     。`Server Socket` 생성 시 `포트번호`는 개발자에 의해 명시적으로 지정
             <span>
  2. `Segment`와 함께 `Server Host`의 `IP Address`와 `Server Socket`의 `포트번호`를 포함하여 **`Datagram`**을 생성 후 `UDP Client Socket`을 통해 전송
   ▶ `Datagram` 송신 시 `Client Host`의 `IP주소`와 `Client Socket`의 `포트번호`가 자동으로 포함
            <span>
3.  `UDP Server Socket`에서 해당 `Datagram`을 수신 및 `Client`의 `IP 주소`와 `포트번호`를 추출
         <span>
4. 작업 후 `Server Socket`을 통해 `Client IP주소`와 `포트번호`를 포함하여 `Datagram` 생성 후 해당하는 `Client Socket`으로 응답
    <span>
 5. `ClientSocket`에서 `ServerSocket`으로부터 `Datagram` 수신 및 `ClientSocket` 종료
         
> **`JAVA` - `UDP 소켓 구현`**
<BR>
 >- **`UDP Client Socket`**
  。`Class`의 생성자로 `Logic`을 구현 후 `main 메서드`에서 객체를 생성하여 `UDP Client`의 송수신을 실행
>```java
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.net.DatagramPacket;
import java.net.DatagramSocket;
import java.net.InetAddress;
public class UDPClient {
    private String str;
    private BufferedReader file;
    private static int SERVERPORT = 12000;
    public UDPClient(String hostname,int port) {
        try{
            InetAddress ia = InetAddress.getByName(hostname);
            DatagramSocket ds = new DatagramSocket(port);
            file = new BufferedReader(new InputStreamReader(System.in));
            str = file.readLine();
            byte buffer[] = str.getBytes();
            DatagramPacket dp = new DatagramPacket(
                    buffer, buffer.length, ia, SERVERPORT);
            ds.send(dp);
            buffer = new byte[1024];
            dp = new DatagramPacket(buffer, buffer.length);
            ds.receive(dp);
            System.out.println("server ip : "+dp.getAddress() + " , server port : "+dp.getPort());
            System.out.println("수신된 데이터 : "+ new String(dp.getData()).trim());
        }catch(IOException ioe){
            ioe.printStackTrace();
        }
    }
    public static void main(String[] args) throws Exception {
        new UDPClient("localhost",2000);
    }
}
>```
。 `Server Host`의 `IP Address`와 `ServerSocket`의 `Port번호 : 12000`와 송신할 데이터를 통해 `DatagramPacket` ( = `Datagram` 역할 )생성
▶ `Server Host`의 `IP Address`는 `Hostname`를 `IP Address`로 `DNS`하는 `InetAddress`에 의해 도출
  <span>
   。`UDP`는 `TCP`와 달리 `비연결성 프로토콜`이므로 데이터에 목적지 소켓의 `IP Address`와 `포트번호`를 추가해야하므로 `DatagramPacket`을 통해 `Datagram`을 구현
  <SPAN>
。이후 `포트번호 : 2000`의 `Client Socket`에 의해 ``DatagramPacket``을  `네트워크`로 전송
<br>
>- **`UDP Server Socket`**
    。`Class`의 생성자로 `Logic`을 구현 후 `main 메서드`에서 객체를 생성하여 `UDP Server Socket`의 송수신을 실행
>```java
import java.io.IOException;
import java.net.DatagramPacket;
import java.net.DatagramSocket;
import java.net.InetAddress;
public class UDPServer {
    public UDPServer(int port){
        try {
            DatagramSocket ds = new DatagramSocket(port);
            while (true) {
                byte buffer[] = new byte[512];
                DatagramPacket dp = new DatagramPacket(buffer,buffer.length);
                System.out.println("ready");
                ds.receive(dp);
                String str = new String(dp.getData());
                System.out.println("수신된 데이터 : " + str);
                InetAddress ia = dp.getAddress();
                port = dp.getPort();
                System.out.println("client ip : " + ia + " , client port : " + port);
                dp = new DatagramPacket(dp.getData(),dp.getData().length, ia,port);
                ds.send(dp);
            }
        } catch (IOException ioe) {
            ioe.printStackTrace();
        }
    }
    public static void main(String[] args) throws Exception {
        new UDPServer(12000);
    }
}
>```
 。`DatagramSocket`에 의해 `UDP Client Socket`에 의해 전송된 `DatagramPacket`을 수신 시 해당 `DatagramPacket`에 포함된 `Client Host`의 `IP Address`와 `Client Socket 포트번호`를 추출 후 응답.

          

           
              
 > **`TCP` 소켓 프로그래밍 흐름**
 。`TCP Server Socket`은 상시 실행
 。`TCP Client Socket`은 `TCP Connection` 연결 및 송수신 후 연결종료
![](../images/bda145922b68563de171bc1ceb6f11f4294b6941620a7b262881b2c6ee3208f5.png)
1. **`TCP Server Socket` 생성 및 `TCP Client Socket`으로부터의 `TCP Connection` 요청을 대기**
      。`Server Socket` 생성 시 `포트번호`는 개발자에 의해 명시적으로 지정
             <span>
  2. **`TCP Client Socket` 생성 및 `TCP Connection` 수행**
            <span>
3.  **`TCP Connection`이 된 경우 `TCP Client Socket`을 통해 `TCP Server Socket`으로 Request 전송**
         <span>
4. **`TCP Server Socket`에서 `Request` 수신 후 응답하여 `TCP Client Socket`로 전송 및 해당 `TCP Connection` 종료 및 연결재대기**
    <span>
 5. **응답을 수신한 경우 `TCP Client Socket` 종료**
              
              
              
> **JAVA - TCP 소켓 구현**
        。`Socket` 클래스와 **`ServerSocket` 클래스**의 객체를 생성하여 `Server Socket`과 `Client Socket`로서 활용
               <br>
 >- **Server Socket**
  。`Server-Side`로서 `TCP 서버` 역할을 수행할 특정 `포트번호`로 바인딩된 `ServerSocket Class`의 객체 생성
 ▶ `서버소켓객체`는 바인딩된 `포트번호`로 `Client Socket`부터의 연결요청을 상시대기
               <SPAN>
。`Client Socket`로부터 연결이 된 경우 **`서버소켓객체.accept()`**를 통해 `Client Socket`의 `Socket 객체`를 반환
    ▶ `Client Socket`의 `Socket Class객체`가 반환된 경우 두 `프로세스` 간 연결이 정상적으로 되었으며 반환된 `Socket 객체`를 통해 통신을 수행
                 <span>
 。통신이 전부 수행된 경우 **`서버소켓객체.close()`** 를 통해 `프로세스` 간 연결종료
>```java
import java.io.*;
import java.net.*;
public class DateServer {
    public static void main(String[] args) throws Exception {
        // 포트 8080의 TCP 서버소켓 생성
        ServerSocket server = new ServerSocket(8080);
        while ( true ){
            // 포트:8080으로 Client Socket으로부터의 연결요청 대기
            System.out.println("연결대기중");
            // 연결요청 수신 및 Client Socket의 Socket 객체 반환
            Socket client = server.accept();
            PrintWriter pout = new PrintWriter(client.getOutputStream(),true);
            System.out.println("새로운 클라이언트 소켓 연결됨");
            pout.println(new java.util.Date().toString());
            // 소켓 종료 및 연결요청 재대기
            client.close();
        }
    }
}
>```
.
   >- **Client Socket**
  。연결을 수행할 특정 `ServerSocket`의 컴퓨터의 `IP주소`, `포트번호`를 생성자로 전달하여 연결될 `Client Socket` 역할의 `Socket 객체`를 생성
  ▶ 해당 `Socket 객체`를 통해 데이터의 송수신을 수행 
>```java
 import java.io.*;
import java.net.*;
public class DateClient {
    public static void main(String[] args) throws Exception {
        Socket socket = new Socket("127.0.0.1", 8080);
        InputStream in = socket.getInputStream();
        BufferedReader br = new BufferedReader(new InputStreamReader(in));
        String line = null;
        // 소켓으로부터 Date 를 Read
        while ((line = br.readLine()) != null ) System.out.println(line);
        // 소켓 연결 종료
        socket.close();
    }
}
>```
     
