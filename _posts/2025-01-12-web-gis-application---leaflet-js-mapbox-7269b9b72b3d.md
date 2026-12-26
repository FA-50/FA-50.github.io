---
title: Leaflet.js , Mapbox
date: 2025-01-12 19:51:36 +0900
categories:
- 기타 기술 정리
tags: []
permalink: /posts/web-gis-application---leaflet-js-mapbox-7269b9b72b3d/
math: true
render_with_liquid: false
velog_id: d660a678-75e1-4b7a-bef9-0720bff05cae
last_modified_at: 2026-12-21 03:40:53 +0900
image:
  path: /assets/images/velog/c809c3e86b2ad872d2844c8bd3a3104c72122dfaef1ddb8670ad70216690b220.png
---

> **Leaflet** [Leaflet](https://leafletjs.com/)  
> 。`OpenLayers`처럼 공간데이터에 접근 가능한 OpenSource Javascript library이며,  Web-client GIS Engine  
> 。**Mobile 친화적 반응형 지도** 기능을 제공.  
> ▶ library의 크기가 작으므로 `Desktop` 뿐만 아닌, `Mobile` platform Browser에도 적용이 수월함.
>
> ![](/assets/images/velog/c809c3e86b2ad872d2844c8bd3a3104c72122dfaef1ddb8670ad70216690b220.png)
>
> 。`OpenLayers`와 다르게 구성요소가 icon image와 `js`, `css` 파일등만 가지므로 파일 용량 자체가 작다.
>
> ▶ library의 크기 자체가 작으므로 기본적인 기능만 포함하며 빠르게 로딩되며 필요에 따라 다양한 플러그인으로 기능 확장이 가능.  
> ▶ `Heatmap` , `clustering` , 다양한 공간데이터 format 등의 기능을 추가 가능.
>
> > **Leaflet 관련 플러그인** [Leaflet 플러그인](https://leafletjs.com/plugins.html)  
> > -
>
> > **Leaflet 관련 코드**
> >
> > > **leaflet.map** [leaflet/map](https://leafletjs.com/reference.html#map-factory)
>
> > **`leafletJS파일명.map('HTML ElementID')`**  
> > 。특정 HTML Element의 `Leaflet Map` 객체 생성.
> > >
> > > > **Map 관련 Method**
> > > >
> > > > > **`map객체.setView(center 좌표, zoom level);`**  
> > > > > 。`Map` 객체의 `View`를 설정.  
> > > > > 。 `Leaflet`은 기본적으로 `EPSG:4326`이므로, 위경도 기준 좌표데이터`[위도,경도]`를 제공해야함.  
> > > > > ▶ `OpenLayers`의 경우 `[경도,위도]`  
> > > > > ▶ google map의 좌표체계와 동일.  
> > > > > [get lat long](https://getlatlong.net/) 해당 사이트에서 특정지점의 위경도 좌표를 획득 가능.
> > > >
> > > > > **`map객체.getBounds()`**  
> > > > > 。map 객체의 viewport의 경계좌표를 JSON형식으로 return.
> > > > >
> > > > > ![](/assets/images/velog/ae1106924b6647d859cc2d946206a74a2730da4bb5518e4be8fdb6f685989a7e.png)
> > > >
> > > > > **`map객체.fitBounds(경계 JSON format좌표)`**  
> > > > > 。`map객체.getBounds()`로 획득한 객체의 경계좌표로 viewport를 Zooming하는 역할을 수행
> > > >
> > > > > **`map객체.getCenter()`**  
> > > > > 。현재 Map객체의 viewport의 Center 좌표정보를 return.
> > > > >
> > > > > ![](/assets/images/velog/aaca98cd2757fa454b42e7109b9fdb67794ada600833d244ddcb768cd6b7a18d.png)
> > > >
> > > > > **`map객체.getZoom()`**  
> > > > > 。현재 Map객체의 viewport의 Zoom level 정보를 return.
> > > > >
> > > > > ▶ `getCenter()`, `getZoom()`의 경우 `OpenLayers`에서는 `View` 객체를 통해 획득했다면, `Leaflet`의 경우 `Map객체`를 통해 획득.
> >
> > > **Layer**  
> > > 。[Basemap](https://leaflet-extras.github.io/leaflet-providers/preview/) : Leaflet 코드로 추가적으로 제공하는 Custom Basemap layer
> > >
> > > **`Layer객체.addTo(Map객체)`**  
> > > 。해당 생성된 Layer 객체를 Map 객체로 추가.
> >
> > > **Layer 종류**
> > >
> > > > **`leafletJS파일명.tileLayer('tile data url', { option })`** [leaflet/tilelayer](https://leafletjs.com/reference.html#tilelayer)  
> > > > 。URL형태로 제공되는 tile layer data를 BaseMap Layer로서 사용되는 Layer 객체를 생성.  
> > > > `tile data url` :  
> > > > 。{x}, {y}, {z}의 placeholder를 반드시 포함해야한다.  
> > > > ▶ ex : `'https://tile.openstreetmap.org/{z}/{x}/{y}.png'`
> > >
> > > > **tile Layer 생성자 Option**
> > > >
> > > > > **`minZoom`** :  
> > > > > 。조절가능한 최소 Zoom level을 설정.
> > > >
> > > > > **`maxZoom`** :  
> > > > > 。조절가능한 최대 Zoom level을 설정.
> > > >
> > > > > **`attribution`** :  
> > > > > 。우측 하단의 부연설명을 명기하는 역할 수행.  
> > > > > 。html tag 형식으로 표기.  
> > > > > ex : `attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors; Created by <a href="https://velog.io/@wjdtn747/posts">Wjdtn의 Velog</a>'`
> > > > >
> > > > > ![](/assets/images/velog/dd557dd17bbe1b4dc842e0a9439adb48673110ad492c68aca35dfd102f6ca46d.png)
> > >
> > > > **`leafletJS파일명.geoJSON(geojson데이터, { option })`** [leaflet/geoJSON](https://leafletjs.com/reference.html#geojson)  
> > > > 。`GeoJSON` 객체 또는 `GeoJSON` 객체 배열을 Layer로서 표현하여 Map상에 표현하는 역할을 수행.
> > >
> > > > **geoJSON Layer 생성자 Option**
> > > >
> > > > > **`style`** :  
> > > > > 。GeoJSON 데이터 추가 시 `GeoJSON` format의 line, Polygon 객체를 styling하는 목적으로 callback 함수가 사용됨.
> > > > >
> > > > > ex : 

```javascript
style: function (feature) {
        return {color: feature.properties.color};
    }
```

  。`GeoJSON` data의 Feature이 callback 함수의 매개변수로 input되고 해당 feature의 style로 map상에서 정의됨.

> > > **Vector**  
> > > 。 **`VectorData객체.addTo(Map객체)`** : 해당 생성된 Geom 객체를 Map 객체로 추가.
> > >
> > > 。좌표배열 예시 : ` var latlngs = [[37, -109.05],[41, -109.03],[41, -102.05],[37, -102.04]]`
> >
> > > **Vector data 객체 종류**
> > >
> > > > **`leaflet파일명.polyline(위경도좌표배열, {option})`** [leaflet/polyline](https://leafletjs.com/reference.html#polyline)  
> > > > 。polyline 객체 생성.
> > >
> > > > **`leaflet파일명.polygon(위경도좌표배열, {option} )`** [leaflet/polygon](https://leafletjs.com/reference.html#polygon)  
> > > > 。polygon 객체 생성.
> > > >
> > > > > **Polygon 관련 생성자 Option**
> > > > >
> > > > > > **`color`** : `default : '#3388ff'`  
> > > > > > 。색상 설정.
> > > > >
> > > > > > **`fillColor`** : `default : '#3388ff'`  
> > > > > > 。`polygon`의 내부 색상 설정.
> > > > >
> > > > > > **`smoothFactor`** : `default : 1.0`  
> > > > > > 。각각의 zoom level에서 `polyline`을 단순화하는 역할을 수행.  
> > > > > > 。값이 클수록 높은 performance로 단순하게 표현, 값이 작을수록 낮은 performance로 정확하게 표현.
> > > > >
> > > > > > **`noClip`** : `default : false`  
> > > > > > 。`polyline`의 clipping이 Disable됨.
> > > >
> > > > > **Polygon 관련 Method**
> > > > >
> > > > > > **`Polygon객체.getBounds()`** :  
> > > > > > 。해당 Polygon 객체의 위도, 경도 기준 경계를 JSON format 객체로 return.
> > > > > >
> > > > > > ![](/assets/images/velog/a1cc76a98e2e268e3d3886871f3946e5522e9367ed1b796c6c81247c250648f3.png)
> > > > > >
> > > > > > 활용례 : `map객체.fitBounds(polygon객체.getBounds())`

> > > **leaflet.marker** [leaflet/marker](https://leafletjs.com/reference.html#marker)  
> > > **`leaflet.marker(위경도 좌표, {option})`**  
> > > 。Layer를 상속하여 Map상의 click 또는 drag가 가능한 icon을 표현 가능.
> > >
> > > **`Marker객체.addTo(map객체)`** :  
> > > 。Map객체에 해당 marker 객체를 추가.
> > >
> > > > **Marker 관련 생성자 Option**
> > > >
> > > > > **`title`** :  
> > > > > 。Map 상의 marker 위로 마우스를 hover 시 `tooltip`으로서 지시되는 문자열.
> > > > >
> > > > > ![](/assets/images/velog/9adcdb4cd91f843ccd6f863c5a5a08a3957d474e2b4ca7af108bc0ad46b0188b.png)
> > > >
> > > > > **`draggable`** : `default : false`  
> > > > > 。`marker`를 마우스 또는 터치식으로 drag 가능여부를 설정.
> > > >
> > > > > **`icon`** :  
> > > > > 。marker를 map상에 rendering시 사용하는 icon을 정의.  
> > > > > ▶ `leaflet.icon`을 통해 생성가능.  
> > > > > 。marker의 default icon은 `leaflet.css`에서 설정됨.
> > > > >
> > > > > ![](/assets/images/velog/ed3157002482c0ef1de2bc34f94d9415e794402f20966adf3e7bd35d3befc4fe.png)
> > >
> > > > **Marker 관련 Method**
> > > >
> > > > > **`Marker객체.getLatLng()`**  
> > > > > 。Marker의 현재 위치를 반환.  
> > > > > ▶ Marker객체가 drag를 통해 이동 시 이동한 위치를 반환.
> > > > >
> > > > > ![](/assets/images/velog/c1fa8523b1a9b3d2f7a59a5f0339f668897ef1d8e89b75d0cd9ba7e790ddb412.png)
> > > >
> > > > > **`Marker객체.getIcon()`**  
> > > > > 。현재 `marker` 객체에 이용중인 `icon` 객체를 반환.
> > > >
> > > > > **`Marker객체.setIcon(Icon객체)`**  
> > > > > 。현재 `Marker` 객체에 이용중인 `icon` 객체를 교체.
> > > >
> > > > > **`Marker객체.toGeoJSON()`**  
> > > > > 。`Marker` 객체를 `GeoJSON` Format으로 변환
> > > > >
> > > > > ![](/assets/images/velog/26aa733bac7ce61bd982ce1008702a543366834bfa7a2010a94820cc3ab97dbe.png)
> > >
> > > > **Marker 관련 Event**  
> > > > 。**`Marker객체.on('fire',callback함수)`** 를 통해 `Openlayers`의 Fire 처럼 설정.  
> > > > ▶ Marker 생성자의 option에서 `draggable:true`가 설정되어야한다.
> > > >
> > > > ```javascript
> > > >       Marker객체.on('dragstart',function(evt){
> > > >       	console.log(evt)
> > > >       })
> > > > ```

> > > > **fire**
> > > >
> > > > > **`dragstart`** :  
> > > > > 。marker의 dragging을 시작할 경우 이벤트 발생
> > > >
> > > > > **`movestart`**  
> > > > > 。marker를 dragging 하는동안 움직임을 시작할 경우 이벤트 발생
> > > >
> > > > > **`drag`**  
> > > > > 。marker를 dragging하는동안 연속적으로 이벤트 발생
> > > >
> > > > > **`dragend`**  
> > > > > 。marker의 dragging이 멈출 경우 이벤트 발생  
> > > > > 。이벤트에서는 시작지점으로부터의 거리 정보를 포함.
> > > > >
> > > > > ![](/assets/images/velog/f437d1d523c7d892cff1759c07dc78f47bb9ac7f62cf22bb13cf8abe88ede19d.png)
> > > >
> > > > > **`moveend`**  
> > > > > 。marker를 dragging 하는 동안 움직임이 멈출때 이벤트 발생
> >
> > > **leaflet.icon** [leaflet/Icon](https://leafletjs.com/reference.html#icon)  
> > > **`leaflet.icon({option})`**  
> > > 。`marker` 객체 생성시 사용되는 Icon 객체
> >
> > > **icon 생성자 Option**
> > >
> > > > **`iconUrl`** `(required)`  
> > > > 。icon Image의 절대경로 OR 상대경로의 URL을 적용.
> > >
> > > > **`iconSize`**  
> > > > 。pixel 단위 기준 icon image의 size를 설정
> > >
> > > > **`iconAnchor`**  
> > > > 。icon의 `tip`의 좌표를 지정.  
> > > > ▶ map상에 표현할 icon의 위치를 설정.  
> > > > ▶ 보통 icon image의 상단 좌측 모퉁이로 tip이 설정됨.
> > > >
> > > > ![](/assets/images/velog/1958f7a00506f1fc13d1f0b8f5d7902b562c5d15b1ee23a66278d0bbdbde8e95.png)
> > >
> > > > **`popupAnchor`**  
> > > > 。Icon 위치를 기준으로 pop-up이 표현될 point 좌표를 정의.
> > >
> > > > **`tooltipAnchor`**  
> > > > 。Icon 위치를 기준으로 `tooltip`이 표현될 point 좌표를 정의.
> > >
> > > > **`shadowUrl`**  
> > > > 。icon Shadow Image의 절대경로 OR 상대경로의 URL을 적용.  
> > > > ▶ 정의가 안된경우, 그냥 icon image만 표현.
> > >
> > > > **`shadowSize`**  
> > > > 。pixel 단위 기준 shadow image의 size를 설정
> > >
> > > > **`shadowAnchor`**  
> > > > 。shadow의 `tip`의 좌표를 지정.
> >
> > > **leaflet.popup** [leaflet/popup](https://leafletjs.com/reference.html#popup)  
> > > 。Map에서 특정 위치에 pop-up을 open하는 역할을 수행.  
> > > 。`pop-up`에서 정의되는 content는 html 코드가 적용 가능.
> > >
> > > ex : `dragMarker.addTo(map).bindPopup('<h1>title</h1><br><p>content</p>').openPopup()`
![](/assets/images/velog/aaa5370f77aaed88e3c1f2e8e2f8e8da2ac300242339c3f77d63db29930fa86c.png)

   **`popup객체.openOn(map객체)`**
   。map상에 해당 `pop-up`객체를 표현.

> > > > **map 상에 pop up 표현법**
> >
> > > **`Marker객체.addTo(map).bindPopup('content').openPopup()`** :  
> > > 。Map상에 표현되는 Marker에 pop-up으로 content를 지시.  
> > > ▶ Marker의 Icon을 클릭하여 open.
> > >
> > > ![](/assets/images/velog/509524580fccfb27fe3c2516e271354ce560e8cb3ab79ba6ded13cda5ca9f9a6.png)
> >
> > > **`leaflet.popup(위경도좌표, {content : 'content'}).openOn(map객체)`**  
> > > 。초기값으로 생성자를 설정하여 `pop-up` 객체 정의
> > >
> > > **`leaflet.popup().setLatLng(위경도좌표).setContent('content').openOn(map)`**  
> > > 。빈 `pop-up` 객체 생성 후 정보를 추가하여 객체를 정의.
> > >
> > > > **popup 디자인 수정하기**  
> > > > 。 pop-up 디자인을 수정해야하는 경우, `leaflet.css`에서 `.leaflet-popup-content-wrapper{}` class의 내용을 수정해야한다.
> > > >
> > > > ![](/assets/images/velog/bd3396ec87071fd8d14ced600e62be328e76691e5cfc7bba6b446cbffbf3231b.png)
> > > >
> > > > ▶ 원본(`leaflet.css`)의 `.leaflet-popup-content-wrapper` css 코드
> > > >
> > > > 。추가적으로 다음 css코드를 추가하여 기존의 `leaflet.css`에서 정의된 코드를 수정.
> > > >
> > > > ```css
> > > > .leaflet-popup-content-wrapper{
> > > >       color:blue;
> > > >       background-color : coral;
> > > >     }
> > > > ```
> > > >
> > > > ![](/assets/images/velog/ccad1e80e0a329007b2a5a79a7667bfb83881f172b3d1aa3b203d0064eb2c823.png)
> > > >
> > > > 。다음처럼 디자인이 수정됨.
> > >
> > > > **popup 내용에 image 표현하기**  
> > > > 。content에 `<img>`태그를 정의하여 표현.  
> > > > `dragMarker.addTo(map).bindPopup('<img src="./kuh.png" width=200/>').openPopup()`
> > > >
> > > > ![](/assets/images/velog/8455e8ebce0c01d526b0d0dcc9d042c690088ff277cf3bdbd2dfd0b012f70057.png)
> >
> > > **leaflet.tooltip** [leaflet/tooltip](https://leafletjs.com/reference.html#tooltip)  
> > > 。Map에서 text를 표현하는 기능을 수행.
> > >
> > > > **map 상에 pop up 표현법**  
> > > > **`marker객체.addTo(map객체).bindTooltip("content").openTooltip()`**  
> > > > 。Map상에 표현되는 Marker에 tooltip으로 content를 지시.  
> > > > ▶ Marker의 Icon에 마우스를 hover시 open.
> > > >
> > > > ![](/assets/images/velog/1e06aba9b48ecf7ae14fbaedf361ec6d0a0a3683dd6d3fd9d0830f1e3da3d7cf.png)

> **`Leaflet js` 실습**
>
> > **기본 기능 실습**
> >
> > > **파일 다운로드**  
> > > [다운로드](https://leafletjs.com/download.html)  
> > > 。다운로드 후 html 파일에 import.
> >
> > > **html 설정**
> > >
> > > ```html
> > > <!DOCTYPE html>
> > > <html lang="ko">
> > > <head>
> > >   <link rel="stylesheet" href="./leaflet/leaflet.css">
> > >   <script src="./leaflet/leaflet.js"></script>
> > >   <style>
> > >     #map{
> > >       width : 100%;
> > >       height : 90vh;
> > >     }
> > >   </style>
> > >   <meta charset="UTF-8">
> > >   <meta name="viewport" content="width=device-width, initial-scale=1.0">
> > >   <title>Leaflet</title>
> > > </head>
> > > <body>
> > >   <div id="map"></div>
> > >   <script src="index.js"></script>
> > > </body>
> > > </html>
> > > ```
> > >
> > > 。leaflet의 `js` , `css` 파일을 HTML의 header로 포함.
> >
> > > **JS 설정**
> > >
> > > ```javascript
> > > var map = leaflet.map('map').setView([37, 127], 10);
> > > leaflet.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
> > >     attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
> > > }).addTo(map);
> > > var dragMarker = leaflet.marker([37, 127],{
> > >   title:"this is marker",
> > >   draggable : true,
> > > })
> > > dragMarker.addTo(map).bindPopup('A pretty CSS popup.<br> Easily customizable.').openPopup()
> > > ```
> > >
> > > ![](/assets/images/velog/479b41aced8ac597b93f11fe20bbdc945f01de08d27d87c3a5fdf5a89265452b.png)
> > >
> > > ▶ `js`의 간단한 코드로도 다음처럼 `Map`과 `Pop up marker`를 불러올 수 있다.
>
> > **Geometry 추가하기**  
> > 。`leaflet`의 `Map`상에 polygon을 overlay하는 역할을 수행
> >
> > > **Polygon 추가** : [Polygon](https://leafletjs.com/reference.html#polygon)
> > >
> > > ```javascript
> > > var latlngs = [[37, -109.05],[41, -109.03],[41, -102.05],[37, -102.04]];
> > > var polygon = leaflet.polygon(latlngs, {color: 'red',fillColor:'yellow'}).addTo(map);
> > > map.fitBounds(polygon.getBounds());
> > > ```
> > >
> > > ![](/assets/images/velog/f82bb4389867c286dbdd9ab622db5b916e823c2b5a4b59e3850a97641af73fcd.png)
>
> > **Marker 추가하기**
> >
> > > **Custom Icon 객체 정의**
> > >
> > > ```javascript
> > > var custIcon = leaflet.icon({
> > >   iconUrl: './kuh.png',
> > >   iconSize: [38, 95],
> > >   iconAnchor: [22, 94],
> > >   popupAnchor: [-3, -76]
> > > });
> > > ```
> > >
> > > ▶ 해당 Icon 객체는 Marker객체의 생성자옵션 `icon`에 설정.
> >
> > > **Marker 객체 생성 및 Map에 추가**
> > >
> > > ```javascript
> > > var dragMarker = leaflet.marker([37, 127],{
> > >   title:"this is marker",
> > >   draggable : true,
> > >   icon : custIcon,
> > > })
> > > dragMarker.addTo(map).bindPopup('텍스트').openPopup()
> > > ```
> > >
> > > 。dragging이 되는 marker 객체를 생성 및 pop up 표시가 가능
> > >
> > > ![](/assets/images/velog/18cb74b0ac5e9ab3a5351eecf0c7fc15810814b9f3414c8a128fa225d30cb5d8.png)
> >
> > > **Marker event 추가**
> > >
> > > ```javascript
> > > dragMarker.on('dragstart',function(evt){
> > >   console.log('drag start')
> > >   console.log(evt)
> > > })
> > > dragMarker.on('dragend',function(evt){
> > >   console.log('drag end')
> > >   console.log(evt)
> > > })
> > > ```
> > >
> > > 。사전에 Marker의 생성자 option에서 `draggable:true`가 설정되어야한다.
> > >
> > > ![](/assets/images/velog/dae45382884bdde4bbdcf05fde9685265fef4050da8fb48db18e46d663655100.png)
> > >
> > > ▶ `dragend` fire의 event에서는 시작지점으로부터의 거리 정보를 포함.
> > >
> > > ![](/assets/images/velog/4423272f33a04a3f30ca1b57c33dd57ee38d3144c372924b9b72f5aed00c469a.png)
> > >
> > > 。`Marker객체.getLatLng()`를 통해 현재 Marker의 위치를 알 수 있음.
>
> > **GeoJSON Format 데이터를 이용해 Vector data 추가**
> >
> > > **예제데이터 생성**

             [geojson.io](https://geojson.io/#map=2/0/20)
   。해당 사이트에서 예제데이터 생성
![](/assets/images/velog/04ff33c160f64914ed298ddf08415b309ff5946c2251f2e7e36bc1a7ce5e818d.png)
。 다음처럼 `GeoJSON` 객체 내 `properties`에 다음 property를 정의 가능.
▶ `name` property만 가지는 3개의 GeoJSON Feature를 생성

```javascript
var geoJSONdata = {
  "type": "FeatureCollection",
  "features": [
    {
      "type": "Feature",
      "properties": {
        "name": "lee"
      },
      "geometry": {
        "coordinates": [
          127.33931133817612,
          37.2121868127352
        ],
        "type": "Point"
      },
      "id": 0
    },
    {
      "type": "Feature",
      "properties": {
        "name": "kim"
      },
      "geometry": {
        "coordinates": [
          127.40811926203054,
          37.25268902971301
        ],
        "type": "Point"
      }
    },
    {
      "type": "Feature",
      "properties": { 
        "name": "min"
      },
      "geometry": {
        "coordinates": [
          127.40632756177246,
          37.18594297613052
        ],
        "type": "Point"
      }
    }
  ]
}
```

 .

> > > **geoJSON 데이터를 Layer로서 추가하기**
> > >
> > > ```javascript
> > > leaflet.geoJSON(geoJSONdata,{}).addTo(map)
> > > ```
> > >
> > > ![](/assets/images/velog/d119ad8c390f2ebcc5e6e00328e797f8090f6801bf4905d82276f4bfb86a9658.png)
> > >
> > > ▶ `geoJson` 객체를 배열로 전달해도 인식하여 layer로 생성이 가능.

> **Mapbox** [Mapbox](https://www.mapbox.com/)  
> 。3D Map Rendering 기능을 제공할 수 있는 Mapping Javascript Library이자 Web-client GIS Engine.  
> ▶ Facebook, 포르쉐, 테슬라, CNN 등의 Web application의 지도기능을 제공.
>
> > **`Mapbox Studio`**