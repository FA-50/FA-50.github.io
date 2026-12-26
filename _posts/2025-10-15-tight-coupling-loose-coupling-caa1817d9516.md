---
title: Tight Coupling / Loose Coupling
date: 2025-10-15 22:23:07 +0900
categories:
- Spring
tags: []
permalink: /posts/tight-coupling-loose-coupling-caa1817d9516/
math: true
render_with_liquid: false
velog_id: 0b721f43-029b-4f74-8393-441261c87127
last_modified_at: 2026-11-09 05:48:00 +0900
---

> **`강한결합` / `느슨한결합` ( Tight Coupling / Loose Coupling )**  
> 。특정 `클래스`가 `인터페이스` 의존 시 class 간 `Loose Coupling`이 발생했다고 간주.
>
> 。되도록 코드는 `의존성`이 낮도록 작성하여 `결합도`를 최소화해야한다.
>
> > **`Tight Coupling` 예시**
> >
> > ```java
> > public class GameRunner {
> >     MarioGame game;
> >     public GameRunner(MarioGame game){
> >         this.game = game;
> >     }
> >     public void run(){
> >         System.out.printf("Running game:%s",game);
> >         game.up();
> >         game.down();
> >         game.left();
> >         game.right();
> >     }
> > }
> > public class MarioGame {
> >     public void up(){
> >         System.out.println("jump");
> >     }
> >     public void down(){
> >         System.out.println("go into a hole");
> >     }
> >     public void left(){
> >         System.out.println("go back");
> >     }
> >     public void right(){
> >         System.out.println("go forward");
> >     }
> > }
> > public class AppGamingBasicJava {
> >     public static void main(String[] args) {
> >         var marioGame = new MarioGame();
> >         var gameRunner = new GameRunner(marioGame);
> >         gameRunner.run();
> >     }
> > }
> > ```
> >
> > 。`GameRunner 클래스`에서 특정 `MarioGame 클래스`에 `의존`하여 `강한 결합`을 하고있음  
> > ▶ `고수준 모듈`이 `저수준 모듈`에 `의존`하고있으므로 `DIP` 위반
>
> > **`Loose Coupling` 예시**
> >
> > ![](/assets/images/velog/ba71fdf0585dea135c1d3ea00b57eba3fac80b04b9a5b78382469bee54189e2f.png)
> >
> > ```java
> > public interface GamingConsole {
> >     public void up();
> >     public void down();
> >     public void left();
> >     public void right();
> > }
> > public class MarioGame implements GamingConsole {
> >     public void up(){
> >         System.out.println("jump");
> >     }
> >     public void down(){
> >         System.out.println("go into a hole");
> >     }
> >     public void left(){
> >         System.out.println("go back");
> >     }
> >     public void right(){
> >         System.out.println("go forward");
> >     }
> > }
> > public class GameRunner {
> >     GamingConsole game;
> >     public GameRunner(GamingConsole game){
> >         this.game = game;
> >     }
> >     public void run(){
> >         System.out.printf("Running game:%s",game);
> >         game.up();
> >         game.down();
> >         game.left();
> >         game.right();
> >     }
> > }
> > public class AppGamingBasicJava {
> >     public static void main(String[] args) {
> >         var marioGame = new MarioGame();
> >         var scg = new SuperContraGame();
> >         var gameRunner1 = new GameRunner(scg);
> >         var gameRunner2 = new GameRunner(marioGame);
> >         gameRunner1.run();
> >         gameRunner2.run();
> >     }
> > }
> > ```
> >
> > 。`GameRunner 클래스`에서 `GamingConsole Interface`를 의존하여 `MarioGame 클래스`와 `느슨한 결합`을 유지  
> > ▶ `저수준모듈`에서 `고수준모듈`로 `의존성 역전`
>
> > **`결합` ( `Coupling` )** :  
> > 。`소스코드`를 변경 시 추가적인 `소스코드` 변경 작업이 연관되어있는지에 대한 측도.  
> > ▶ `결합`이 작을수록 좋다.