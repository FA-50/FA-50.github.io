---
title: Geoserver
date: 2025-01-04 00:23:28 +0900
categories:
- 기타 기술 정리
tags: []
permalink: /posts/web-gis-application---geoserver-b78930c5ae0b/
math: true
render_with_liquid: false
velog_id: aadabeee-be39-4e0b-af02-1a62ac128229
last_modified_at: 2026-12-16 11:00:26 +0900
image:
  path: /assets/images/velog/38468d74488bc5585154522f42833aaf44a9a9a42d1521fb815692ce0c745655.png
---

![](/assets/images/velog/a542b4ca122a926a773d03db724cd66e184e5e89674b722436c063b7640c2f8a.png)

> **GeoServer (Geo-spatial Gateway)** [geoserver.org](https://geoserver.org/) : `OSGeo`  
> 。Web상에서 GIS처럼 공간데이터를 공유 및 편집할 수 있는 **Java로 개발된 오픈소스 GIS Software Server**  
> ▶ Spring 처럼 Java 기반 Server이므로, 사전에 Java의 설치가 필요하다.
>
> 。`Map Server` : 사용자 브라우저에서 지도를 조작 시 일일이 Vector로 point, line, polygon을 Server-side에서 렌더링하여 사용자에게 이미지 형태로 가공하여 WMS, WTMS로서 지도데이터를 제공.
>
> 。**`Geoserver`에 `PostGIS`를 등록 시 `GeoServer`는 `PostGIS` 데이터를 "실시간으로" 조회하여 제공하므로, `PostGIS` 테이블이 변경되면 `GeoServer`에서도 즉시 반영**
>
> 。다양한 source (DB, shape file, raster data)등의 geospatial data를 다양한 `SRS`의 layer로 게시(publish) 및 웹 서비스를 통해 Web에서 접근하도록 하는 기능을 수행.  
> ▶ raw geospatial data와 지도시각화 또는 공간분석이 필요한 application 간 **다리 역할**을 수행.
>
> 。사용자 브라우저에서 지도를 조작 시 일일이 Vector로 point, line, polygon을 즉석에서 그리는 것을 **Server-side**에서 렌더링하여 사용자에게 이미지 형태로 제공.
>
> 。`PostGIS DB`의 Layer를 `GeoServer`로 발행하여 등록 후 data type( `Vector`, `Raster` )에 따라서 `WMS` , `WFS` , `WCS`등으로 서비스 할 수 있음.
>
> 。`Postgres`만 사용하지 않고, `GeoServer`를 함께 사용하는 이유는 `Postgres DB`는 `Vector` data만 전달이 가능하므로, 해당 data의 용량이 큰 경우 일일이 `DB`를 통해 Map을 표현하면 렉이 걸리므로, `GeoServer`에서 벡터데이터를 `WMS`로 이미지데이터로 렌더링하여 Server-Side-Rendering을 이용.
> >
> > > **GeoServer 주요기능**
> > >
> > > > **Data Publish** : [GIS 서비스 표준 종류](/posts/web-gis-application---openlayers-4c77141b17b0/)  
> > > > 。GeoServer는 geospatial data를 `WMS` ,  `WFS` ,  `WCS`, `WPS` 표준에 따라 Web 상에서 data publish service 및 geospatial data를 관리하는 Web Interface 제공.  
> > > > ▶ `JPEG` , `PNG` , `GeoTiff` , `JPEG2000` , `Erdas Imagine`등의 raster data format과 `Shapefile` , `GeoPackage` , `PostGIS` , `GML` 등의 Vector data format을 지원.
> > >
> > > > **상호운용성** : `OGC(Open Geospatial Consortium)` 표준을 준수하여 다양한 GIS application과 호환성을 보장.
> > >
> > > > **Custom Styling** :  
> > > > 。`SLD` , `CSS`를 사용하여 geospatial data의 styling을 지원.  
> > > > `SLD(Standard Layer Descriptor)` : geospatial data의 style을 `XML` 형식으로 표현.
> > >
> > > > **확장성** : GeoServer는 큰 용량의 dataset을 처리 할 수 있으며, `PostGIS` , `Oracle Spatial`등과 같은 Geospatial DB와 통합이 가능.
> >
> > > **데이터 : Data**
> > >
> > > ![](/assets/images/velog/01e23105c7d6cfbf5f2a6073cdd5d335d2ac2da684854dfcbc8b7a7552f77832.png)
> > >
> > > > **레이어 미리보기(Layer Preview)** :  
> > > > 。사용자가 GeoServer에 추가한 layer에 접근 및 `OpenLayers` , `KML` , `GML` 외 다양한 format으로 layer을 배포가 가능.
> > > >
> > > > ![](/assets/images/velog/3847da09c796245eee24ed56826ae9a561fe63d3620d88f0dbd573a30b7f091d.png)
> > > >
> > > > 。Geoserver의 Layer를 다음 다양한 Format들로 배포가 가능하다.
> > >
> > > > **작업공간(Workspace)**  
> > > > 。작업공간 정의 시, 새로운 Project를 시작 시 해당 Project에 관련된 레이어(layers), 저장소(stores), 스타일(styles)에 대한 정보를 담는 folder 역할을 수행.
> > > >
> > > > ![](/assets/images/velog/e07e3e2df05a8833ab7b2800a01432c637193d6091bb208b2ec640b521cabcaa.png)
> > > >
> > > > ![](/assets/images/velog/b9ce105809fcfe12540c4646b9f0ae18c577c793b9258fbb91ff215548ede5e3.png)
> > >
> > > > **저장소(stores)**  
> > > > 。GeoServer에 데이터를 제공하는 별개의 source를 가지는 저장소를 관리하는 역할을 수행.  
> > > > 。기존 저장소를 삭제하거나 새로운 저장소를 추가할 수 있으며 사전에 **작업공간이 필요**
> > > >
> > > > > **Shape file 저장소 생성**
> > > > >
> > > > > ![](/assets/images/velog/e3d57119f95411e41b6c1ec46a5a567d9252624d28c6b131f7eadf3874f3357c.png)
> > > > >
> > > > > ![](/assets/images/velog/1e555b684885a3d6798cc479b884be4a42037fca8d8d8d5d49f7a3e1a1b89f14.png)
> > > > >
> > > > > 。`Directory of spatial files (shapefiles)` 선택 시 `shapefile` 등을 포함하는 directory 위치로 설정.
> > > > >
> > > > > ![](/assets/images/velog/4568346bb88e59c48c2ad451abe39e9ca61580d5d78f6d32966ed86b0e9f3494.png)
> > > >
> > > > > **PostGIS 저장소 생성**  
> > > > > 。`PostGIS DB`의 Layer를 `GeoServer`로 발행하여 등록 후 data type( `Vector`, `Raster` )에 따라서 `WMS` , `WFS` , `WCS`등으로 서비스 할 수 있음.  
> > > > > 。`저장소`에서 `PostGIS`를 선택 후 `pgadmin4` 에서 정의된 DB 정보를 기입 후 DB 생성.
> > > > >
> > > > > ![](/assets/images/velog/3997b614feb6ac2e44030401189836d70292f1873f3e7afb4107ad507f874015.png)
> > > > >
> > > > > 。이후 DB내 정의 된 Layer들을 GeoServer의 Layer로서 발행하여 등록.  
> > > > > ▶ `pgadmin4` DB에 저장된 Layer를 `GeoServer` Layer로 발행하여 `레이어 미리보기`로 시각화 할 수 있다.
> > > > >
> > > > > ![](/assets/images/velog/4dcb5a1249aa198695d209f6f4cbca5c3614da3e0fcfe42f6dbef80b856d89cb.png)
> > >
> > > > **레이어(Layers)**  
> > > > 。GeoServer에서 발행한 layer를 관리.  
> > > > 。해당 Layer들은 GeoServer에서 정의된 stores에서 가져온다.  
> > > > 。배포된 Layer는 다른 이름의 Layer로 설정하여 다시 배포할 수 있다.
> > > >
> > > > ![](/assets/images/velog/5baa096962124b38159d1e8c5b1bd4e4873779fafe9cab5687439b1ccc02c012.png)
> > > >
> > > > 。 Layer를 생성 시 사전에 **해당 Layer를 저장할 저장소가 필요**로한다.  
> > > > ▶ `Workspace이름:stores이름`으로 표기됨.  
> > > > ▶ 이후 발행하기를 눌러서 새로운 layer를 추가.
> > > >
> > > > ![](/assets/images/velog/92815d47f2b9d2b83a87daf4468242507e5c76fb80b1fb0e44676dd0a9ad11b2.png)
> > > >
> > > > 。`데이터`탭에서 `레이어 기본정보`의 `이름` 설정 후 `공간 좌표 체계`에서 `데이터로부터 계산하기`와 `원본 영역으로부터 계산하기`를 누른 후 저장.  
> > > > ▶ 기존 `DB`에서 정의된 Layer의 `SRS(Spatial Reference System)`이 `EPSG:4326`이더라도 Layer를 `GeoServer`로 import 시 `정의한 좌표체계`에서 해당 `SRS`를 변경할 수 있다.
> > > >
> > > > 。`좌표체계 처리 방식` : **`원본을 정의한 좌표체계로 투영`**을 선택 시 레이어 생성 후 `레이어 미리보기`를 통해 데이터를 배포할 경우 `정의한 좌표체계`의 좌표계로 배포.  
> > > > ▶ `정의한 좌표체계 사용`을 선택 할 경우 데이터 배포 시 원본데이터의 좌표계로 배포됨.
> > > >
> > > > `원본 데이터 최소경계 영역(Native Bounding Box)` : `원본 데이터 좌표체계`인 `원본 SRS` 기준으로 최소경계를 계산.  
> > > > `위/경도영역(Lat/Log Bounding Box)` : `SRS` `EPSG:4326`에서 원본데이터의 위,경도 기준 경계영역을 계산.
> > > >
> > > > ![](/assets/images/velog/b8dad6c6d44d7b512a120d21f36d3e48a1a0773852175b4342c12a0441dba9d2.png)
> > > >
> > > > 。해당 과정에서 Layer의 Table 정보도 확인 가능.
> > > >
> > > > ![](/assets/images/velog/c798860d943f5e7ae9c7df0327234b062316a36f770d786092d1af79929bc559.png)
> > > >
> > > > `발행`탭의 `WMS 설정`에서 Layer의 `Styling`을 지정할 수 있다.
> > > >
> > > > ![](/assets/images/velog/0949530a05ea559353596f625fc88f76c14494e766a7cc1960253e3b305ef436.png)
> > > >
> > > > `유형` : 상단 5개 기준 `Polygon` , `point` , `Polygon` , `LineString` , `Image`  
> > > > `이름` : `Workspace이름:Layer이름`으로 표기.  
> > > > 。 이후 `레이어 미리보기` 에서 해당 layer를 조회할 수 있다.
> > >
> > > > **레이어 그룹(Layer Groups)**  
> > > > 。복수 이상의 Layer를 결합하여 하나의 layer로서 다루는 역할을 수행.
> > > >
> > > > ![](/assets/images/velog/90a2d6def642cb21a784f3642358f82841e8a855163e10b6c3c2b62459542c36.png)
> > > >
> > > > 。`레이어 그룹` 생성 시 `이름` 및 `개요`를 기재 및 `공간 좌표 체계`를 설정.
> > > >
> > > > ![](/assets/images/velog/299e1a8523aab44eb1dd643600a473713b1ae23e2d8758b60b1d6ad92f4e1f78.png)
> > > >
> > > > 。`레이어 목록`에서 `레이어 추가하기...`를 통해 레이어를 추가.  
> > > > ▶ `그리기 순서`에 따라 Map에 표현되므로, BaseMap Layer를 먼저 그리는게 좋다.  
> > > > ▶ 순서는 화살표를 통해 변경이 가능.
> > > >
> > > > 。이후 `영역`에서 `데이터 최소경계 영역 계산하기`를 누른 후 저장.
> > > >
> > > > ![](/assets/images/velog/319a144085d81dc7a22f33612b577f66f72c54d704eec679964ea32147b1f95c.png)
> > > >
> > > > 。생성된 `레이어 그룹`은 `레이어 미리보기`에서 조회가 가능.
> > >
> > > > **스타일(Styles)**  
> > > > 。Geoserver에서 발행하여 layer와 feature를 styling하기 위한 모든 styling 정보를 포함한 파일  
> > > > ▶ custom style을 생성하여 layer에 할당한 후 layer preview에 적용 가능.  
> > > > 。`SLD(Styled Layer Descriptor)`를 사용하여 data에 색상 및 label 등의 style을 지정 가능.  
> > > > ▶ 스타일 목록에서 Style의 `SLD`를 확인 및 수정이 가능.

    [GeoServer/SLD Cookbook](https://docs.geoserver.org/main/en/user/styling/sld/cookbook/index.html)
    ▶ `point` , `line` , `polygon` , `raster`에 대한 `SLD` 예제가 존재.

   **`Zoom-based-styling`** : `Zoom-based-point`, `Zoom-based-line`, `Zoom-based-Polygon`: 
    。 해당 SLD 코드를 이용하여 **특정 Zoom Level 조건**에서의 `point`,`line`,`polygon` 객체의 style을 표현가능.
    ▶ layer를 zoom-in 시 특정 객체들을 보이게하면서 label도 같이 표현하는 작용을 수행할 수 있다.

> > > > > **특정 레이어에 적용할 STYLE 변경**  
> > > > > 。`레이어` 탭에서 style을 수정할 레이어 선택.
> > > > >
> > > > > ![](/assets/images/velog/ab1f9abb0d7a3ac98990b0268d115b799026724c4992cec7b2cd754b864acce6.png)
> > > > >
> > > > > 。 `발행` 탭 중간에 WMS 설정에서 style을 지정.
> > > > >
> > > > > ![](/assets/images/velog/437e7978f544d547d5dabab3c65af11d52a8987c16ac78dd401e691a496d1b20.png)
> > > >
> > > > > **`SLD`를 설정하여 Style 생성하기.**
> > > > >
> > > > > ![](/assets/images/velog/83b062477bd2363f54803baaf1503b6cea43a4765a744a9ac939cacd9ce7712e.png)
> > > > >
> > > > > 。`스타일`에서 스타일 생성 시 `스타일 내용`에서 Styling할 객체 ( `point`, `Line`, `polygon`, `raster` )를 선택 후 `생성하기...`를 눌러서 `SLD`코드를 생성.  
> > > > > 。`기존 스타일로부터 복사합니다` 는 기존에 GeoServer에 존재하는 Style의 `SLD`코드를 가져와서 복사하는 역할을 수행.  
> > > > > 。생성된 `SLD`코드는 `XML` format을 가지며 `<Name>`는 생성할 `스타일 데이터`의 이름을 설정.
> > > > >
> > > > > ![](/assets/images/velog/348c9701b4c5344188d3171a7a1a6bc8c787d8caeb81fbba1f2d11b42c9e6a7d.png)
> > > > >
> > > > > 。[GeoServer/SLD Cookbook](https://docs.geoserver.org/main/en/user/styling/sld/cookbook/index.html) 해당 사이트에서 사용할 style의 `SLD` 코드를 가져온 후 위 생성된 `SLD`코드에서 `<FeatureTypeStyle>` 부분만 대체해서 붙여넣기하기.
> > > > >
> > > > > ![](/assets/images/velog/003b59157ba836a0d1df40dd9db176209fea365dac5b1cd2d9e66c38f46444be.png)
> > > > >
> > > > > 。이후 `범례`의 `범례 미리보기`를 통해 `SLD`에 의해 적용된 style을 확인 가능.
> > > > >
> > > > > ![](/assets/images/velog/3838a0565a71d5c4e90be0b2ecc452d8c36eabf2c88008fcce77b2bd64af5a98.png)
> > > > >
> > > > > 。저장할 경우 다음처럼 생성된 style을 확인할 수 있다.
> > > > >
> > > > > ![](/assets/images/velog/6e06251bd3f6260f3fc55cf3d512f1c26948c35cd1d31c565834a8ba151475a1.png)
> > > > >
> > > > > 。이후 `레이어`에서 styling할 Layer를 클릭 후 `발행` 탭의 `WMS 설정`에서 해당 생성된 style을 적용.  
> > > > > ▶ `기본 스타일` 하단에 범례를 미리보기할 수 있다.
> > > > >
> > > > > ![](/assets/images/velog/afecabdf00071a822d09c6c3640ca7d335575f55f5242162cc13305a00dc0666.png)
> > > > >
> > > > > 。styling 설정 후 `레이어 미리보기`를 통해 layer 확인 시 다음처럼 설정됨을 확인 가능.
> > > > >
> > > > > ![](/assets/images/velog/e121d13d11bb781a10c7f7d073fcfc69bf1613dd17fc0cd1d0f646d06f581924.png)
> > > > >
> > > > > ▶ Style 적용이 안되는 경우, Layer의 좌표계를 다시 설정하여 `공간 좌표 체계`에서 `데이터로부터 계산하기`와 `원본 영역으로부터 계산하기`를 재설정하기.
> > > >
> > > > > **SLD 코드 해석**
> > > > >
> > > > > ```xml
> > > > >       <FeatureTypeStyle>
> > > > >         <Rule>
> > > > >           <Title>&lt; 2M</Title>
> > > > >           <ogc:Filter>
> > > > >             <ogc:PropertyIsLessThan>
> > > > >              <ogc:PropertyName>PERSONS</ogc:PropertyName>
> > > > >              <ogc:Literal>2000000</ogc:Literal>
> > > > >             </ogc:PropertyIsLessThan>
> > > > >           </ogc:Filter>
> > > > >           <PolygonSymbolizer>
> > > > >              <Fill>
> > > > >                 <!-- CssParameters allowed are fill (the color) and fill-opacity -->
> > > > >                 <CssParameter name="fill">#4DFF4D</CssParameter>
> > > > >                 <CssParameter name="fill-opacity">0.7</CssParameter>
> > > > >              </Fill>     
> > > > >           </PolygonSymbolizer>
> > > > >         </Rule>
> > > > >         <Rule>
> > > > >           <Title>2M - 4M</Title>
> > > > >           <ogc:Filter>
> > > > >             <ogc:PropertyIsBetween>
> > > > >               <ogc:PropertyName>PERSONS</ogc:PropertyName>
> > > > >               <ogc:LowerBoundary>
> > > > >                 <ogc:Literal>2000000</ogc:Literal>
> > > > >               </ogc:LowerBoundary>
> > > > >               <ogc:UpperBoundary>
> > > > >                 <ogc:Literal>4000000</ogc:Literal>
> > > > >               </ogc:UpperBoundary>
> > > > >             </ogc:PropertyIsBetween>
> > > > >           </ogc:Filter>
> > > > >           <PolygonSymbolizer>
> > > > >              <Fill>
> > > > >                 <!-- CssParameters allowed are fill (the color) and fill-opacity -->
> > > > >                 <CssParameter name="fill">#FF4D4D</CssParameter>
> > > > >                 <CssParameter name="fill-opacity">0.7</CssParameter>
> > > > >              </Fill>     
> > > > >           </PolygonSymbolizer>
> > > > >         </Rule>
> > > > >         <Rule>
> > > > >           <Title>&gt; 4M</Title>
> > > > >           <!-- like a linesymbolizer but with a fill too -->
> > > > >           <ogc:Filter>
> > > > >             <ogc:PropertyIsGreaterThan>
> > > > >              <ogc:PropertyName>PERSONS</ogc:PropertyName>
> > > > >              <ogc:Literal>4000000</ogc:Literal>
> > > > >             </ogc:PropertyIsGreaterThan>
> > > > >           </ogc:Filter>
> > > > >           <PolygonSymbolizer>
> > > > >              <Fill>
> > > > >                 <!-- CssParameters allowed are fill (the color) and fill-opacity -->
> > > > >                 <CssParameter name="fill">#4D4DFF</CssParameter>
> > > > >                 <CssParameter name="fill-opacity">0.7</CssParameter>
> > > > >              </Fill>     
> > > > >           </PolygonSymbolizer>
> > > > >         </Rule>
> > > > >         <Rule>
> > > > >           <Title>Boundary</Title>
> > > > >           <LineSymbolizer>
> > > > >             <Stroke>
> > > > >               <CssParameter name="stroke-width">0.2</CssParameter>
> > > > >             </Stroke>
> > > > >           </LineSymbolizer>
> > > > >           <TextSymbolizer>
> > > > >             <Label>
> > > > >               <ogc:PropertyName>STATE_ABBR</ogc:PropertyName>
> > > > >             </Label>
> > > > >             <Font>
> > > > >               <CssParameter name="font-family">Times New Roman</CssParameter>
> > > > >               <CssParameter name="font-style">Normal</CssParameter>
> > > > >               <CssParameter name="font-size">14</CssParameter>
> > > > >             </Font>
> > > > >             <LabelPlacement>
> > > > >               <PointPlacement>
> > > > >                 <AnchorPoint>
> > > > >                   <AnchorPointX>0.5</AnchorPointX>
> > > > >                   <AnchorPointY>0.5</AnchorPointY>
> > > > >                 </AnchorPoint>
> > > > >               </PointPlacement>
> > > > >             </LabelPlacement>
> > > > >           </TextSymbolizer>
> > > > >         </Rule>
> > > > >      </FeatureTypeStyle>
> > > > > ```
> > > > >
> > > > > > **`<FeatureTypeStyle>`** :  
> > > > > > 。Style은 여러개의 `<Rule>`를 포함할 수 있다.
> > > > > >
> > > > > > ![](/assets/images/velog/5e5bb6030f4474a3c886d629e24baeaeb33258da36d0612d2354f83aa8890369.png)
> > > > > >
> > > > > > 。`<Rule>`를 여러개 정의 시 다음처럼 범례를 여러개 설정이 가능.
> > > > >
> > > > > > **`<Rule>`** :  
> > > > > > 。특정 type에 대한 style.  
> > > > > > 。`<Title>` : 범례에 표현될 문자열 또는 값을 표시.  
> > > > > > 。각 type에 따라서 `<PointSymbolizer>` , `<PolygonSymbolizer>` 등으로 구분됨.
> > > > > >
> > > > > > > **`<PolygonSymbolizer>`** : [PolygonSymbolizer](https://docs.geoserver.org/main/en/user/styling/sld/reference/polygonsymbolizer.html)
> > > > > > >
> > > > > > > ```xml
> > > > > > > <PolygonSymbolizer>
> > > > > > >             <Fill>
> > > > > > >               <CssParameter name="fill">#ffff00
> > > > > > >               </CssParameter>
> > > > > > >             </Fill>
> > > > > > >             <Stroke>
> > > > > > >               <CssParameter name="stroke">#000000</CssParameter>
> > > > > > >               <CssParameter name="stroke-width">0.5</CssParameter>
> > > > > > >             </Stroke>
> > > > > > > </PolygonSymbolizer>
> > > > > > > ```
> > > > > > >
> > > > > > > 。`<Fill>` : Polygon의 색상을 지정.  
> > > > > > > 。`<Stroke>` : Line의 색상 및 너비를 지정.  
> > > > > > > ▶ `<CssParameter>`를 이용하여 hexcode(ex.#0099cc)를 통해 Polygon의 색상을 지정.
> > > > > >
> > > > > > > **`<ogc:Filter>`** :  
> > > > > > > 。특정 조건에 따라서 Style을 부여하는 역할을 수행.  
> > > > > > > **`<ogc:PropertyName>`** : 값 범위를 설정할 특정 Field를 지정.
> > > > > > >
> > > > > > > 。**`<ogc:PropertyIsLessThan>`** : Field값이 특정 값 미만일때 해당 `<Rule>`의 style을 지정.
> > > > > > >
> > > > > > > ```xml
> > > > > > > <ogc:PropertyIsLessThan>
> > > > > > >              <ogc:PropertyName>PERSONS</ogc:PropertyName>
> > > > > > >              <ogc:Literal>2000000</ogc:Literal>
> > > > > > > </ogc:PropertyIsLessThan>
> > > > > > > ```
> > > > > > >
> > > > > > > 。**`<ogc:PropertyIsBetween>`** : Field값이 복수의 특정 값 사이일때 해당 `<Rule>`의 style을 지정.
> > > > > > >
> > > > > > > ```xml
> > > > > > > <ogc:PropertyIsBetween>
> > > > > > >               <ogc:PropertyName>PERSONS</ogc:PropertyName>
> > > > > > >               <ogc:LowerBoundary>
> > > > > > >                 <ogc:Literal>2000000</ogc:Literal>
> > > > > > >               </ogc:LowerBoundary>
> > > > > > >               <ogc:UpperBoundary>
> > > > > > >                 <ogc:Literal>4000000</ogc:Literal>
> > > > > > >               </ogc:UpperBoundary>
> > > > > > > </ogc:PropertyIsBetween>
> > > > > > > ```
> > > > > > >
> > > > > > > 。**`<ogc:PropertyIsGreaterThan>`** : Field값이 특정 값 이상일때 해당 `<Rule>`의 style을 지정.
> > > > > > >
> > > > > > > ```xml
> > > > > > > <ogc:PropertyIsGreaterThan>
> > > > > > >              <ogc:PropertyName>PERSONS</ogc:PropertyName>
> > > > > > >              <ogc:Literal>4000000</ogc:Literal>
> > > > > > > </ogc:PropertyIsGreaterThan>
> > > > > > > ```
> > > > > > >
> > > > > > > 。`<ogc:PropertyIsGreaterThanOrEqualTo>` : Field값이 특정 값과 같거나 이상일때 해당 `<Rule>`의 style을 지정.

> **geoserver 설치 및 서버구동**  
> 。[Geoserver.org](https://geoserver.org/)에서 Platform Independent Binary파일을 다운로드 및 C:/Program files/ 에 압축풀기 수행.  
> 。```geoserver2.26.1``` 기준 JAVA JDK 11 설치가 사전에 필요.  
> 。환경변수에서 다음의 환경변수를 정의.  
> JAVA_HOME : ```C:\Program Files\Java\jdk-11``` : 사용할 JAVA의 위치 정의.  
> GEOSERVER_HOME : ```C:\Program Files\GeoServer\geoserver-2.26.1-bin``` : GeoServer가 설치된 Jetty 또는 Tomcat 폴더  
> GEOSERVER_DATA_DIR : ```C:\Program Files\GeoServer\geoserver-2.26.1-bin\data_dir``` : GeoServer Data Directory 위치.  
> 이후 geoserver의 ```bin``` 폴더에서 ```startup.bat``` 파일을 관리자권한으로 실행 시 서버가 구동됨.
>
> ![](/assets/images/velog/f8539f3da8befcb32307bbe35b8215cb1a78994c909af9b27466521899f36e16.png)
>
> 。다음처럼 GeoServer가 자동으로 구동이 되는 경우 다음 url로 접속  
> http://localhost:8080/geoserver
>
> ![](/assets/images/velog/dbc29fc6464ad8df0845e71a3de045b93b90f9fd53916a76af007ab4b80af039.png)
>
> 。다음처럼 서버에 접속이 가능함을 확인 가능.  
> 。기본계정은 ID : `admin` / PW : ```geoserver```  
> ▶ **기본계정은 GeoServer의 모든 기능을 사용할 수 있다.**
>
> > **서버 종료하는 방법**  
> > 。```localhost:8080```의 url을 사용하므로, 다른 서버 (ex. spring)을 구동 시 해당 서버를 종료해야한다.  
> > 。cmd를 켠 후 다음 구문을 입력  
> > ```netstat -ano | find "8080"```  
> > 。이후 현재 이용 중인 server port들이 도출 시 맨 오른쪽의 PID 번호를 이용하여 해당 port의 process를 종료.  
> > ```taskkill -pid PID번호 /f```
> >
> > ![](/assets/images/velog/20bd197bf6ddcb6fbf8776062c4707cfa52dd62ebb6a90bc840c3f5c1d2b30dd.png)
> >
> > 。프로토콜종류 / Local Address (출발지주소 및 포트) / Foreign Address (목적지주소 및 포트) / State 포트 상태 표기 / PID  
> > 。```LISTENING``` : 연결 요구를 기다리는 상태로서 Port가 열린것을 의미.
> >
> > > **netstat (network statistics)**  
> > > 。네트워크 접속, 라우팅 테이블, 네트워크 인터페이스의 통계 정보를 지시하는 도구.

> **GeoServer 실습 - 보안**
>
> > **실습파일 준비하기**  
> > 。`Postgres DB`에서 실습에 활용할 DB를 생성 및 `Extension...`에서 `PostGIS`를 설치.
> >
> > ![](/assets/images/velog/75c00e85dcb2a4fce0f35e733e336d33430daf0421d291a1d569400c8971b17a.png)
> >
> > 。`QGIS`에서 `pgadmin4`의 DB와 연결 및 실습 shp파일을 import.
> >
> > ![](/assets/images/velog/204c5ea1c264a4fc2f4166197f94d99f3715b87f1bac1af5bf0a68e42b9d58e0.png)
> >
> > ![](/assets/images/velog/9b8874ea1c23f0287576d7e794b28e1a92622b09c347d713015be379ba1a7249.png)
> >
> > 。`GeoServer`에서 각각 2개의 `작업공간` 정의 후 `저장소`를 동일하게 `PostGIS`로 설정하여 생성
> >
> > ![](/assets/images/velog/f4c6d6e2744f0487a7fa1d83a5083393499cca3cfc8746c64292181c98074bd8.png)
> >
> > ![](/assets/images/velog/7952d31a70f25e5273ff192a89827a32d194bb9cc0070f93e3d4bf46dd1abcc4.png)
> >
> > ![](/assets/images/velog/0fbba4c0a8abbb872b54f6f16564d50b0bde01eb55f548732090f5169e4efc4c.png)
> >
> > ![](/assets/images/velog/15170ebb483ae360573b6dadc00f48db5106af0ec2ad534064d079cea721e7f5.png)
> >
> > 。이후 각각의 작업공간에 대해 `저장소`에서 Layer를 발행.
> >
> > ![](/assets/images/velog/e6923c1db213c0364cb44f276247f14a4bb337a219cc1659f9c16d2f46d317ab.png)
>
> > **GeoServer 상에서 User Role 설정하기.**  
> > `public user` : `public data`에 대해서만 조회, 작성 및 다운로드가 가능.  
> > `private user` : `private data`에 대해서 조회가 가능하지만, 다운로드는 불가능.  
> > `private edit` : `private data`와 `public data` 모두 조회, 작성 및 다운로드도 가능.
> >
> > > **`보안`의 `사용자, 그룹, 역할(Users, Groups and Roles)`에서 Role 생성**  
> > > 。`역할 서비스`의 `default`를 클릭 후 `역할` 탭에서 `새로운 역할 추가` 선택하여 다음 3개의 ROLE을 추가  
> > > `ROLE_COMPANY_EDIT` ▶ `public user`  
> > > `ROLE_TRANSPORTATION_VIEW` ▶ `private user`  
> > > `ROLE_TRANSPORTATION_EDIT` ▶ `private edit`
> > >
> > > ![](/assets/images/velog/6080781e04e2fac18d5deaaa4e35ada0bd1e231a018a28b89960fae6d8b1254b.png)
> > >
> > > ![](/assets/images/velog/4f7d22e188d74b46577bb8751908b47697e9813d74b296038b9d0d7357b2ae92.png)
> >
> > > **`보안`의 `사용자, 그룹, 역할(Users, Groups and Roles)`에서 Role을 부여한 계정 생성**  
> > > 。이후 `사용자 그룹 서비스`의 `default`를 클릭 후 `사용자` 탭에서 `새로운 사용자 추가`를 통해 사전에 정의한 Role을 부여한 계정을 각각 추가.  
> > > ▶ 해당 탭에서는 ID와 PW를 정의하여 로그인이 가능한 계정 생성이 가능.
> > >
> > > ![](/assets/images/velog/25dcced7ec8aa6aca28d15d7b7052cd699c088a2fff4909b6e47de791b9584be.png)
> > >
> > > ![](/assets/images/velog/1f4821f5e1d4fb6e477e2826f43d7681ff924b6c01d5c7b74aa8aa109da717ae.png)
> >
> > > **`보안`의 `데이터`에서 Role에 대해 데이터에 대한 권한 부여하기**  
> > > 。해당 기능에서 `새로운 룰 추가하기`를 통해 각 작업공간의 Layer에 대해 접근할 수 있는 Role을 설정 가능.  
> > > 。`액세스 모드(Access mode)` :  
> > > `읽기(Read)` :  `레이어 미리보기` 만 사용 가능  
> > > `관리자(Admin)` : `데이터`의 모든 기능 사용 가능 ( `레이어 미리보기`, `작업공간`, `레이어` .. etc )
> > >
> > > ![](/assets/images/velog/6579663a18a392eba765648dae3bddf0b8b95ce2a842e74eb54cf87a3d312e9f.png)
> > >
> > > ![](/assets/images/velog/46ccd2d1ca920cc17bde4835a31d684a9ab05c942a10f740d2c16ed11f514eb0.png)
> > >
> > > ![](/assets/images/velog/ef3dc16de5cf4bc56a8762447be8afc0feea2f68f9014e9025bebb661af7a0cd.png)
> > >
> > > ![](/assets/images/velog/42ba2a3ed3534c151df8a20de3f0e5683cbf70ff3df8f49a95e007da533a0ca1.png)
> > >
> > > 。 `transport_view_user` , `transport_edit_user`는 모든 작업공간에 대해 조회가 가능하므로, `*`으로 설정.  
> > > 。 `company_user`는 `public` 작업공간에 대해 조회가 가능하므로, `company`으로 설정.
> >
> > > **`보안`의 `서비스`에서 데이터에 대한 다운로드 권한 부여하기**  
> > > 。`새로운 룰 추가`에서 다음처럼 설정.  
> > > ▶ 해당 선택된 Role의 계정으로 Log-in 시`WFS` Service를 Access 할 수 있다.  
> > > ▶ `ROLE_TRANSPORTATION_VIEW`의 경우 해당 `WFS` Service를 사용할 수 없음.  
> > > ▶ 추가적으로 method에 관련해서도 제약을 할 수 있다.
> > >
> > > ![](/assets/images/velog/8edfd6d523c332b3f3c0cea5e2bd65d9842cc16a41b59c9dd758b37fea8df007.png)
> > >
> > > ![](/assets/images/velog/068a88e26f0b4a516e97a497e3e11b0999f0dceba044509f02cb4f693f828800.png)
> > >
> > > > **ID : `company_user`로 로그인 할 경우** :  
> > > > 。Access mode : `관리자`
> > > >
> > > > ![](/assets/images/velog/b5e29d52e5b8254dec58b9830ff80012ec4da2a730f81de65ac465505b1b75dd.png)
> > > >
> > > > ▶ `보안`의 `데이터`에 의해 작업공간 `company`의 layer에 대해 `데이터`의 모든 기능을 사용 가능하며 `서비스`에 의해 다운로드가 가능하지만 , 작업공간 `transport`의 layer은 access 할 수 없다.
> > >
> > > > **ID : `transport_view_user`로 로그인 할 경우**  
> > > > 。Access mode : `읽기`
> > > >
> > > > ![](/assets/images/velog/5d1175b1a2a29ceaeefd4f4f188549971f59bd1a0f224d72584db9a726bd7fb4.png)
> > > >
> > > > ▶ `보안`의 `데이터`에 의해 작업공간 `company`와 `transport`의 layer 모두 `레이어 미리보기`를 통해 조회만 가능하지만,  `서비스`에 의해 다운로드가 불가능.
> > > >
> > > > ![](/assets/images/velog/6120e1b49e309249d32ea828fd82c3daa8e5494d8862e79e9a49751b2a0652b9.png)
> > > >
> > > > 。`GeoJSON`형식으로 다운로드 시도 시 다음처럼 Ban.
> > >
> > > > **ID : `transport_edit_user`로 로그인 할 경우**  
> > > > 。Access mode : `읽기`, `쓰기`
> > > >
> > > > ![](/assets/images/velog/07d3f4b7847c2773387a58d0174b0bafaac49b16d87ce51fa5973ec284cd35fd.png)
> > > >
> > > > ![](/assets/images/velog/d6628a4518c4dd57a6a799578879cf5b3f0a0dc0cacc196a98730239ed4d10c3.png)
> > > >
> > > > ▶ `transport_view_user`와 동일하게 `보안`의 `데이터`에 의해 작업공간 `company`와 `transport`의 layer 모두 `레이어 미리보기`를 통해 조회만 가능하지만 `서비스`에 의해 `WFS` 서비스 설정을 통해 다운로드가 가능.

> **`OpenLayers`에 `WMS Server`에서 생성한 `WMS` 활용**
>
> > **GeoServer를 통해 제공된 WMS Map Layer를 `OpenLayers`를 통해 표현하기**
> >
> > > **`GeoServer`의 `레이어 미리보기`에서 레이어를 `OpenLayers` 포맷으로 추출 후 URL을 추출.**
> > >
> > > ```url
> > >           http://localhost:8080/geoserver/company/wms?
> > >           service=WMS&version=1.1.0&request=GetMap&layers=company%3AIndian_States&
> > >           bbox=68.18624899229724%2C6.755952899606655%2C97.41529266802229%2C37.078268059623326&
> > >           width=740&height=768&srs=EPSG%3A4326&styles=&format=application/openlayers
> > > ```
> > >
> > > 。 다음처럼 URL에서 해당 WMS의 정보를 확인할 수 있다.  
> > > `%3A` : `:`를 의미 . ▶ `company:Indian_States`  
> > > `%2F` : `/`를 의미.
> >
> > > **WMS Layer를 `TileWMS` source로 받아서 Tile layer 생성** (**```TileWMS```**)  
> > > 。WMS Layer를 TileWMS source로 생성.
> > >
> > > ```javascript
> > > var tileSource = new ol.source.TileWMS({
> > >   url:'http://localhost:8080/geoserver/company/wms',
> > >   params:{
> > >     'FORMAT': 'image/png',   
> > >     'LAYERS':'company:Indian_States',
> > >     'VERSION': '1.1.0'
> > >   },
> > >   serverType:'geoserver',
> > > })
> > > ```
> > >
> > > 。이후 Tile Layer를 생성하여 map에 표현
> > >
> > > ```javascript
> > > var tileLayer = new ol.layer.Tile({
> > >   source:tileSource,
> > >   zIndex:2,
> > > })
> > > map1.addLayer(tileLayer)
> > > ```
> > >
> > > ![](/assets/images/velog/2b3a803345d16d1465a432dbe4c69b89587e5f2ad7a5d4e69ad2af59c97f40b3.png)
> > >
> > > 。`WMS` 사용 시 브라우저의 `Map` 상에서 이동 및 scale 조정 시 그에 맞게 일일이 `WMS Server`에서 Tile을 생성하여 return.  
> > > 。`WFS`를 이용하여 추가도 가능하지만, data의 큰 용량 때문에 좋지 않은 방법임.  
> > > ▶ 큰 용량의 Tile Map은 `WMS`를 사용하는게 좋다.
> >
> > > **WMS Layer를 `ImageWMS` source로 받아서 Image layer 생성** (**```ImageWMS```**)
> > >
> > > ```javascript
> > > var imageSource = new ol.source.ImageWMS({
> > >   url : 'http://localhost:8080/geoserver/company/wms',
> > >   params : { 'LAYERS':'company:Indian_States' },
> > >   serverType : 'geoserver'
> > > })
> > > var imageLayer = new ol.layer.Image({
> > >   source : imageSource,
> > >   zIndex : 2,
> > > })
> > > map1.addLayer(imageLayer)
> > > ```
> > >
> > > ![](/assets/images/velog/1300bd9815d3c215fea691a8e29487d6c9a42fc789bb6f5436ed44e673f84eb6.png)
> > >
> > > ▶ `TileWMS`에 비해 Image를 하나의 파일로 제공하므로 부하가 크기에 오래 걸린다.
> > >
> > > > **CORS 관련 오류 해결**  
> > > > 。특정 작업공간의 Layer를 `OpenLayers`로 접근 시 `Chrome`의 **`CORB Block` 오류**  또는 서버 콘솔에서 **`geoserver warn [servlet.pagenotfound] - no mapping for get /geoserver/company/wms`** 오류 발생 시 `작업공간`에서 접근할 WMS Layer의 작업공간( ex : compnay )을 선택 후 `Security` 탭에서 `ROLE_ANONYMOUS`의 `읽기`에 대해서 액세스 권한을 부여.
> > > >
> > > > ![](/assets/images/velog/09dad654549bb6456dfa232b89ffb54aa9570ce717ecc7fe14dd537cc8d88b5a.png)
>
> > **WMS Map Layer의 속성정보 표현하기.**
> >
> > ![](/assets/images/velog/3c23b17d802ee57e127c1c5fe4210c67a0329ad5db54ee016ca7bb7625d5bd80.png)
> >
> > 。다음처럼 `GeoServer`의 Layer는 속성정보를 포함하며 특정 지점을 클릭 시 해당 좌표지점의 속성정보를 도출.  
> > ▶ `OpenLayers`에서 **event를 생성하여 Client가 Map상에서 특정 지점을 클릭 시 `GeoServer`를 통해 해당 지점의 속성정보를 도출하는 기능 구현**하기.
> >
> > > **`getFeatureInfoUrl(coordinate, resolution, projection, params)`**  : [ol/source/ImageWMS](https://openlayers.org/en/latest/apidoc/module-ol_source_ImageWMS-ImageWMS.html#getFeatureInfoUrl)  
> > > 。**`TileWMS` , `ImageWMS`의 메소드**  
> > > ▶`ImageWMS객체.getFeatureInfoUrl(coordinate, resolution, projection, params)`
> > >
> > > 。WMS Request를 통해 특정 지점의 속성정보를 가져오는 함수.  
> > > ▶ 해당 함수는 사용자가 브라우저의 Map에서 특정 지점을 클릭 시 해당 지점의 좌표, Map의 View의 `zoom level` 등을 기반으로 **`GetFeatureInfo Request URL`을 생성**한다.  
> > > ▶ 생성한 URL은 서버에 전송하여 WMS Server는 특정좌표의 속성정보를  `JSON`, `XML`등의 format으로 return.
> > >
> > > 。`WMS Server`가 Client에 제공한 `WMS Map Layer`은 `Image Layer`로서 속성정보를 포함하고 있지 않지만, 해당 Image Layer의 특정 좌표를 `WMS Server`에 전송하면서 해당 좌표의 속성정보를 받아오는 방식임.
> > >
> > > > **`coordinate`** : 사용자가 click한 지점의 좌표
> > >
> > > > **`resolution`** : Map의 해상도.  
> > > > ▶ 보통 `map객체.getView().getResolution()`을 통해 현재 map 해상도를 가져옴.
> > >
> > > > **`projection`** : `SRS`를 정의.  
> > > > ▶ 보통 `WMS Layer`와 동일한 `EPSG` 코드를 지정.
> > >
> > > > **`params`** : WMS Request에 관련된 Parameter.
> > > >
> > > > > **`INFO_FORMAT`** : 서버에서 지원하는 Response format으로 주로 `JSON`, `XML`을 정의.  
> > > > > ▶ `'application/json'` , `'text/xml'`
> > > >
> > > > > **`QUERY_LAYERS`** :  
> > > > > 。WMS Map Layer의 이름을 지정.
> >
> > > **`map객체.on('fire옵션',트리거 함수)`를 이용하여 `GetFeatureInfo Request URL`을 생성하는 Map interaction 생성하기.**
> > >
> > > ```javascript
> > > map1.on('click',function(evt){
> > >   var ViewResolution = View.getResolution();
> > >   // map1의 View 객체의 해상도를 return.
> > >   var ClickedCoordinates = evt.coordinate;
> > >   // Map 상의 click한 지점의 좌표를 return.
> > >   var projection = 'EPSG:4326';
> > >   var params = {'INFO_FORMAT':'application/json','QUERY_LAYERS':'company:Indian_States'}
> > >   var url = imageSource.getFeatureInfoUrl(ClickedCoordinates,ViewResolution,projection,params);
> > >   console.log(url);
> > > })
> > > ```
> > >
> > > `imageSource` : WMS Layer(`company:Indian_States`)를 `imageWMS`로 생성한 Layer 객체.
> > >
> > > ![](/assets/images/velog/8f8479407cbc0e5fc6c40a959e0617b761582294c5b0f446c5ff15c0d7b157d4.png)
> > >
> > > 。`Map` 상에 특정 지점을 click 시 해당 지점의 `GetFeatureInfo Request URL`를 생성하여 출력.
> > >
> > > ![](/assets/images/velog/bfe4224638f43f060a0b393333d5c4c218437b6867193a02f1e53bb8d77e8f05.png)
> > >
> > > 。해당 `URL`을 클릭 할 경우 다음처럼 `GeoJSON` 형식으로 지점에 관한 metadata가 기입된 상태로 return.
> >
> > > **생성한 `GetFeatureInfo Request URL`을 통해 `GeoJSON`을 얻은 후 Vector Layer 생성하기.**  
> > > 。`ol.source.Vector({format:ol.format.GeoJSON(), url:url})`을 통해 URL을 통해 얻은 GeoJSON으로 Vector source를 생성한다.
> > >
> > > ```javascript
> > > map1.on('click',function(evt){
> > >   var ViewResolution = View.getResolution();
> > >   // map1의 View 객체의 해상도를 return.
> > >   var ClickedCoordinates = evt.coordinate;
> > >   // Map 상의 click한 지점의 좌표를 return.
> > >   var projection = 'EPSG:4326';
> > >   var params = {'INFO_FORMAT':'application/json','QUERY_LAYERS':'company:Indian_States'}
> > >   var url = imageSource.getFeatureInfoUrl(ClickedCoordinates,ViewResolution,projection,params);
> > >   var vectorSource = new ol.source.Vector({
> > >     format: new ol.format.GeoJSON(),
> > >     url:url,
> > >   })
> > >   var vectorLayer = new ol.layer.Vector({
> > >     source:vectorSource,
> > >     style: new ol.style.Style({
> > >       fill:new ol.style.Fill({
> > >         color:'##ff0000'
> > >       })
> > >     }),
> > >     zIndex:3
> > >   })
> > >   map1.addLayer(vectorLayer)
> > > })
> > > ```
> > >
> > > ![](/assets/images/velog/38468d74488bc5585154522f42833aaf44a9a9a42d1521fb815692ce0c745655.png)
> >
> > > **`Jquery`를 이용해 `GetFeatureInfo Request URL`의 속성정보(`Properties`) 표현하기**  
> > > **`jquery cdn`** : html header에 다음 코드를 기입.
> > >
> > > ```html
> > > <script
> > >   src="https://code.jquery.com/jquery-3.7.1.js"
> > >   integrity="sha256-eKhayi8LEQwp4NKxN+CfCh+3qOVUtJn3QNZ0TciWLP4="
> > >   crossorigin="anonymous"></script>`
> > > ```
> > >
> > > 。이후 `Jquery`의 `$.getJSON()`메소드를 이용하여 다음 코드를 작성.
> > >
> > > ```javascript
> > > $.getJSON(url,function(data){
> > >     var arrofFeatures = data.features;
> > >     // data : JSON 객체
> > >     // arrofFeatures : data에서 Features 객체를 배열로 추출
> > >     if (arrofFeatures.length > 0){
> > >       var propertiesObj = arrofFeatures[0].properties;
> > >     // propertiesObj :  Feature객체에서 properties 객체를 배열로 추출.
> > >     console.log('state_name : ' + propertiesObj['st_nm'])
> > >     // properties 객체는 dictionary 형식이므로, key를 통해 value를 참조.
> > >     } else {
> > >       console.log('click on map')
> > >     }
> > >   })
> > > ```
> > >
> > > ![](/assets/images/velog/0fdfc72b65f4ee6b8a0faf3bb7353b99f16437162954a28fce2428a68633625e.png)
> > >
> > > 。`Map`의 특정 지역을 click 시 `GetFeatureInfo Request URL`을 통해 반환된 해당 지역의 `GeoJSON`에서 다음처럼 `properties` 정보를 추출하여 콘솔에 표기.  
> > > **`$.getJSON( url , callback함수 )`** [jQuery.getJSON](https://api.jquery.com/jQuery.getJSON/)  
> > > 。`url`을 통해 비동기 HTTP GET Request를 수행하여 서버에서 `JSON`을 받는 역할을 수행
> > >
> > > > `url` : resource의 url ( `GeoJSON`을 return )
> > >
> > > > `callback함수` : Request가 성공 시 실행되는 callback함수
> > >
> > > > **`getJSON`의 `callback함수`의 매개변수**
> > > >
> > > > > **`data`** : Server에서 반환된 `JSON` 데이터
> > > >
> > > > > **`textStatus`** : 요청 상태를 설명하는 문자열

> **OpenLayers에 WMS Server에서 `WFS`로 생성한 Vector Data 활용**  
> 。`GeoServer`에서 `레이어 미리보기`를 통해 Layer를 `GeoJSON` format으로 배포 후 URL을 복사할 경우,

              다음처럼 URL이 `WFS` 형식으로 지정됨. 
  ![](/assets/images/velog/914ea6ed9c1307d1211db39b6ed69df5c57012a26846f6d95d499d1ba8ea981a.png)

```url
http://localhost:8080/geoserver/company/ows?
service=WFS&version=1.0.0&request=GetFeature&typeName=company%3AIndian_States
&maxFeatures=50&outputFormat=application%2Fjson
```

 。 이때, `GeoServer`에서 Layer를 `WFS`로 배포하는 경우 `feature`의 수가 많아 application의 원활한 작동을 위해 `maxFeatures=50`으로 `feature`의 수를 제한.
     ▶ `Feature`의 수를 제한할 필요가 없는 경우 해당 구문을 url에서 삭제한다.

  。해당 `WFS` 표준의 url을 `OpenLayers`로 활용 시 `ol.source.Vector()` , `ol.layer.Vector()`을 활용.

```javascript
var WFSSource = new ol.source.Vector({
  format: new ol.format.GeoJSON(),
  url: 'http://localhost:8080/geoserver/company/ows?service=WFS&version=1.0.0&request=GetFeature&typeName=company%3Adistrict&outputFormat=application%2Fjson'
})
var WFSLayer = new ol.layer.Vector({
  source:WFSSource,
  zIndex:3,
})
map1.addLayer(WFSLayer)
```

![](/assets/images/velog/8344cbceab3f6e4d795f66c5b22b87e49edf8d6d75fe65c37799e8a4f0e3044f.png)
                ▶ 해당 `WFS` layer의 `feature`수가 상당히 많아 Map에서 zoom-in 등의 작용을 할 때 버벅임이 발생한다.

> > **`WFS`를 활용 시 버벅임을 줄이는 방법**
> >
> > > **`ol.loadingstrategy`** [ol/loadingstrategy](https://openlayers.org/en/latest/apidoc/module-ol_loadingstrategy.html)  
> > > 。`GeoServer`는 `WFS`를 통해 layer를 `GET` 또는 `FETCH`할 경우, 항상 layer의 전체 범위의 `Feature`를 포함한 `GeoJSON`을 전달.  
> > > ▶ `zoomlevel`을 높여서 **`Map`의 `Viewport` 내부에서 표현되는 범위에서의 `Feature`만을 포함**한 GeoJSON을 `GET` 또는 `FETCH`하면서 loading 속도를 높인다.
> > >
> > > ```javascript
> > > url: function(extent){
> > >     console.log(extent);
> > >     return 'http://localhost:8080/geoserver/company/ows?service=WFS&version=1.0.0&request=GetFeature&typeName=company%3Adistrict&srsname=EPSG:4326
> > >     &bbox=' + extent.join(",") + ',EPSG:4326&outputFormat=application%2Fjson';
> > > }
> > > ```
> > >
> > > 。다음처럼 `url` 부분에 `function(extent)`를 정의한 후 `WFS` layer의 `url`에 다음 구문을 추가  
> > > `&srsname=EPSG:4326&bbox=' + extent.join(",") + ',EPSG:4326`  
> > > ▶ `extent`는 해당 html element (`viewport`)의 `[minX, minY, maxX, maxY]`를 반환.  
> > > ▶ 좌표계 기준 `EPSG:4326` 및 `bbox`로 정의된 해당 영역에 대해서만 `WFS` url을 통해 GeoJSON을 전달받음.
> > >
> > > ```javascript
> > > var WFSSource = new ol.source.Vector({
> > >   format: new ol.format.GeoJSON(),
> > >   url: function(extent){
> > >     console.log(extent);
> > >     return 'http://localhost:8080/geoserver/company/ows?service=WFS&version=1.0.0&request=GetFeature&typeName=company%3Adistrict&srsname=EPSG:4326&bbox=' + extent.join(",") + ',EPSG:4326&outputFormat=application%2Fjson';
> > >    },
> > >    strategy : ol.loadingstrategy.bbox
> > > })
> > > ```
> > >
> > > 。해당 함수를 이용해 정의할 경우 `ol.source.Vector()`의 생성자에 `strategy:ol.loading.strategy.bbox`를 추가 정의.  
> > > ▶ `strategy`는 `ol.loadingstrategy.all`을 통해 전체범위의 GeoJSON를 `FETCH`하는 방식이 default이지만, 최적화를 위해 `bbox`를 정의하여 `strategy`를 `ol.loadingstrategy.bbox`로 정의하여 해당 `viewport` 범위에 대해서만 GeoJSON을 `FETCH`.
> > >
> > > ![](/assets/images/velog/aa7d3e1d5880333ac0f0d430338f3e26e7c19af841403deede6a441f8d98454a.png)
> > >
> > > 。높은 `zoomlevel`에서의 `viewport` 내부범위만 정의한 URL을 `GeoServer`에 전달하여 받은 `GeoJSON`의 상대적으로 적은 수의 `Feature`에 대해서만 `Vector Source`를 통해 `Vector Layer`가 생성되어 표현되므로 **버벅임이 상대적으로 많이 사라졌다**.  
> > > ▶ 반면 낮은 `zoomlevel`에서 `viewport`내 표현되는 `Feature` 수가 많아지므로 버벅임이 증가한다.
> > >
> > > > **`CORS`오류가 발생하는 경우**  
> > > > 。크롬브라우저에 `CORS Unblock`을 설치.
