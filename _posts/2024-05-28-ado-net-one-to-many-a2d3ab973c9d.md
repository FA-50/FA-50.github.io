---
title: 'ADO.NET : One-To-Many'
date: 2024-05-28 11:19:52 +0900
categories:
- 시립대-C# , .NET
tags:
- 공간데이터베이스
permalink: /posts/ado-net-one-to-many-a2d3ab973c9d/
math: true
render_with_liquid: false
velog_id: 88299f9e-79ef-47e5-bd4a-589c71759ae3
last_modified_at: 2025-06-21 20:29:57 +0900
fa50_velog: true
---
ADO.NET의 One-To-Many
-
- ADO.NET의 Disconnected 방식을 이용해서 DB로부터 여러 Table을 호출하고 이들 테이블 간의 관계 설정 시 **DataRelation 객체** 이용.
- **DataSet 개체**는 **DataTable의 Container** 역할 뿐만 아니라 , DataTable 간 One-To-Many 관계를 규명한 **DataRelation List**도 포함.

>**DataBinding** :
-
- 윈도우 컨트롤과 데이터 사이에서 연결을 통해 데이터를 읽고 쓰는 기법
- **DataTable(Source)와 Control(Target) 사이에 Binding Object를 생성해서 이루어진다.**
=> update는 다음 3가지 방향으로 수행됨.
。One way to Source : Target이 Update 시 Source 프로퍼티가 자동 업데이트
。One way to Target : Source가 Update 시 Target 프로퍼티가 자동 업데이트
。Two way : 양방향 업데이트
- **Simple Binding** : 개체의 단일 프로퍼티와 컨트롤 프로퍼티를 연결. => ex) textBox
**Complex Binding** : 개체의 리스트 값과 폼의 컨트롤을 연결.

>- **BindingSource** : 
。Binding Object 중 하나
。Disconnected Layer 방식으로 DB와 Control을 연결 시 BindingSource의 DataSource는 DataSet의 Table을 할당.
。자동으로 ListChanged 이벤트가 발생하므로 Control을 refresh한다.
**Master-Details 간 연동 관계**
부모 BindingSource.DataSource = dataSet개체.Tables["부모테이블"]
자식 BindingSource.DataSource = 부모 BindingSource
자식 BindingSource.DataMember = "dataSet에서의 부모-자식 관계명" 
。BindingSource의 **DataSource** 프로퍼티 : control에 연결할 table 또는 List를 의미
。BindingSource의 **DataMember** 프로퍼티 : control에서 표현할 데이터목록 또는 column. -> DataSet의 Relation에서 정의된 관계명이 설정됨.
=> 관계를 할당 시 해당 관계로 인해 필터링되는 데이터만 control에서 표현가능.


>- **DataRelation** : DataSet class 안에 포함된 객체.
-DataTable 사이 부모-자식 관계를 지시.
-DataSet은 여러개의 DataRelation을 포함할 수 있도록 DataRelationCollection을 가지며 dataset.Relation.Add() 메소드로 추가한다.
```cs
DataRelation gu_dong = new DataRelation("관계 이름", "부모테이블의 Primary Key" , "자식테이블의 Foreign Key");
ds.Relations.Add(gu_dong);
```
=> 관계명은 BindingSource의 자식 BindingSource의 DataMember를 설정시 활용된다.

실습 #1
-

> **주제 : DataRelation , BindingSource , DataGridView를 활용**
 - **DataGridView**는 Table 형태 데이터를 가시화하기 적합한 윈도우 컨트롤.
 -**AutoSizeColumnsMode** : 각 Column의 너비를 자동으로 설정하는 방법을 정이. -> 보통 AllCells로 설정.

```cs
 using Npgsql;

namespace Ex5_MD1
{
    public partial class Form1 : Form
    {
        NpgsqlConnection conn;
        NpgsqlCommand cmd;
        NpgsqlDataAdapter adp;

        DataSet ds;
        DataTable tblGu;
        DataTable tblDong;

        // DataTable , Control 간 Bridge 역할을 수행하는 BindingSource 선언.
        BindingSource bsGu;
        BindingSource bsDong;

        public Form1()
        {
            InitializeComponent();
        }

        private void Form1_Load(object sender, EventArgs e)
        {
            // DB와의 연결 개체 초기화
            string strConn = "Host=localhost; port=5432; Username=postgres;" +
                "Password=wjd747; Database = geodb2";
            conn = new NpgsqlConnection(strConn);

            cmd = new NpgsqlCommand();
            cmd.Connection = conn;

            // Adapter 및 DataSet 초기화
            adp = new NpgsqlDataAdapter();
            adp.SelectCommand = cmd;
            ds = new DataSet();

            // 명령 전달 및 테이블 생성.
            cmd.CommandText = "select gu_id, sigungu_nm from seoul_gu";
            adp.Fill(ds, "Gu");
            tblGu = ds.Tables["Gu"];
            cmd.CommandText = "select dong_id, adm_dr_nm, gu_id, area from seoul_dong";
            adp.Fill(ds, "Dong");
            tblDong = ds.Tables["Dong"];

            // Relation 생성 및 dataSet에 추가
            DataRelation gu_dong = new DataRelation("gu_dong", tblGu.Columns["gu_id"], tblDong.Columns["gu_id"]);
            ds.Relations.Add(gu_dong);

            //BindingSource 개체 생성 및 Control과 연결 및 연동관계 설정
            bsGu = new BindingSource();
            bsGu.DataSource = tblGu; 
            // 부모 BindingSource.DataSource = 부모 Table;
            bsDong = new BindingSource();
            bsDong.DataSource = bsGu;
            // 자식 BindingSource.DataSource = 부모 BindingSource
            bsDong.DataMember = "gu_dong";
            // 자식 BindingSource.DataMember = DataRelation에서 정의한 관계명

            // GridView Control에 각각 BindingSource를 할당.
            dgvGu.DataSource = bsGu;
            dgvDong.DataSource = bsDong;
        }
    }
}
```
실습 #2
-
>**주제 : DataBinding 및 Expression Column 활용**
- **Expression 을 통한 Column 추가** : 
。다른 열들의 값들을 이용해서 계산된 값을 표현
。부모 , 자식으로부터 정보를 얻어와서 Column에 추가
```c
DataColumn dongCount = new DataColumn();
dongCount.ColumnName = "count_dong";
dongCount.DataType = typeof(int);
dongCount.Expression = "Count(Child(gu_dong).dong_id)";
tblGu.Columns.Add(dongCount);
```
- **Expression property** : table의 Column들을 조합하여 값을 삽입하거나 Master-Details(부모-자식) 관계를 이용하여 집계 연산을 수행.
。Master-Details 관계의 경우 부모 또는 자식 table에 있는 Column 내용을 표현 가능
```c
Parent(관계이름).부모테이블_컬럼
Child(관계이름).자식테이블_컬럼
```
이때 Parent 또는 Child 관계에 있는 table이 유일할 경우 관계이름을 생략해도 된다.
```c
Parent.부모테이블_컬럼
```

```cs
using Npgsql;

namespace Ex6_MD2
{
    public partial class MainForm : Form
    {
        NpgsqlConnection conn;
        NpgsqlCommand cmd;
        NpgsqlDataAdapter adp;

        DataSet ds;
        DataTable tblGu;
        DataTable tblDong;
        DataTable tblBicycle;

        BindingSource bsGu;
        BindingSource bsDong;
        BindingSource bsBicycle;

        public MainForm()
        {
            InitializeComponent();
        }

        private void MainForm_Load(object sender, EventArgs e)
        {
            string strConn = "Host=localhost; port=5432; Username=postgres;" +
                "Password=wjd747; Database = geodb2";
            conn = new NpgsqlConnection(strConn);
            cmd = new NpgsqlCommand();
            cmd.Connection = conn;
            adp = new NpgsqlDataAdapter();
            adp.SelectCommand = cmd;
            ds = new DataSet();

            // tbl 생성
            cmd.CommandText = "select gu_id , sigungu_nm from seoul_gu;";
            adp.Fill(ds, "Gu");
            tblGu = ds.Tables["Gu"];
            cmd.CommandText = "select dong_id , adm_dr_nm , gu_id , area from seoul_dong;";
            adp.Fill(ds, "Dong");
            tblDong = ds.Tables["Dong"];
            cmd.CommandText = "select id,name,address,capa,dong_id from dong_bicycle;";
            adp.Fill(ds, "Bicycle");
            tblBicycle = ds.Tables["Bicycle"];

            // DataRelation 생성
            DataRelation gu_dong = new DataRelation("gu_dong", tblGu.Columns["gu_id"], tblDong.Columns["gu_id"]);
            ds.Relations.Add(gu_dong);
            DataRelation dong_bicycle = new DataRelation("dong_bicycle", tblDong.Columns["dong_id"], tblBicycle.Columns["dong_id"]);
            ds.Relations.Add(dong_bicycle);

            // Expression Column 추가. 관계 기반 집계함수 활용.
            // 구 테이블에 해당 구의 동의 갯수를 표현하는 열 추가.
            DataColumn dongCount = new DataColumn();
            dongCount.ColumnName = "count_dong";
            dongCount.DataType = typeof(int);
            dongCount.Expression = "Count(Child(gu_dong).dong_id)";
            tblGu.Columns.Add(dongCount);

            // 구 테이블에 해당 구의 동들의 면적 합을 표현하는 열 추가
            DataColumn guArea = new DataColumn();
            guArea.ColumnName = "area_gu";
            guArea.DataType = typeof(double);
            guArea.Expression = "Sum(Child(gu_dong).area)";
            tblGu.Columns.Add(guArea);

            // 동 테이블에 해당 동의 자전거 대여소들의 개수를 표현하는 열 추가
            DataColumn bicycleCount = new DataColumn();
            bicycleCount.ColumnName = "count_bicycle";
            bicycleCount.DataType = typeof(int);
            bicycleCount.Expression = "Count(Child(dong_bicycle).id)";
            tblDong.Columns.Add(bicycleCount);

            // 동 테이블에 해당 동의 자전거 대여소의 자전거 대수의 합을 표현하는 열 추가
            DataColumn bicycleCapa = new DataColumn();
            bicycleCapa.ColumnName = "sum_capa";
            bicycleCapa.DataType = typeof(double);
            bicycleCapa.Expression = "Sum(Child(dong_bicycle).capa)";
            tblDong.Columns.Add(bicycleCapa);

            // BindingSource 설정 ( one-to-many )
            bsGu = new BindingSource();
            bsGu.DataSource = tblGu;
            bsDong = new BindingSource();
            bsDong.DataSource = bsGu;
            bsDong.DataMember = "gu_dong";
            bsBicycle = new BindingSource();
            bsBicycle.DataSource = bsDong;
            bsBicycle.DataMember = "dong_bicycle";

            // control과 data binding 수행
            // control에 연결할 table
            cbGu.DataSource = bsGu;
            // control에서 표현될 column 설정
            cbGu.DisplayMember = "sigungu_nm";

            dgvDong.DataSource = bsDong;
            dgvBicycle.DataSource = bsBicycle;

            tbCountDong.DataBindings.Add("Text", bsGu, "count_dong");
            tbSumArea.DataBindings.Add("Text", bsGu, "area_gu");
            tbCountBicycle.DataBindings.Add("Text", bsDong, "count_bicycle");
            tbSumCapa.DataBindings.Add("Text", bsDong, "sum_capa");
        }
    }
}


```


Simple Binding
-
- Form Control에 단일 값을 연결.
> - **Control의 Property , Data Source , data source의 data member**를 정의해야함.
컨트롤.DataBindings.Add("property",DataSource,"data member")
>- ex) **TextBox DataBinding 설정하기.**
textbox개체.DataBindings.Add(참조될 프로퍼티명 , DataSource 개체 ,"참조할 Column명")
>```cs
tbCountDong.DataBindings.Add("Text", bsGu, "count_dong");
// ComboBox에 DataTable의 "Name" Column을 Binding
ComboBox.DataSource = DataTable;
ComboBox.DisplayMember = "Name";
```