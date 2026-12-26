---
title: Thymeleaf - Axios API를 적용하여 REST API 적용하기
date: 2026-05-06 11:30:47 +0900
categories:
- Thymeleaf
tags: []
permalink: /posts/thymeleaf-axios-api----rest-api-1b835e521e1f/
math: true
render_with_liquid: false
velog_id: 2a949bec-8ee0-4b3e-a3af-d42abbf38e97
last_modified_at: 2026-12-11 16:26:44 +0900
---

> **`디렉토리 구조`**  
> 。`js 파일` : `src/main/resources/static/js`  
> ▶ `Spring Boot`는 `js 파일` 참조 시 `src/main/resources/static`을 기준으로 참조
>
> 。`템플릿 파일` : `src/main/resources/templates`
>
> > **기본 `HTML 페이지` 구현**
> >
> > ```javascript
> > <!DOCTYPE html>
> > <html xmlns:th="http://www.thymeleaf.org">
> > <head>
> >     <meta charset="UTF-8">
> >     <title>게시글 작성</title>
> > </head>
> > <body>
> > <h1>게시글 작성</h1>
> > <form id="postForm">
> >     <div>
> >         <label for="title">제목</label>
> >         <input type="text" id="title" name="title">
> >     </div>
> >     <div>
> >         <label for="content">내용</label>
> >         <textarea id="content" name="content"></textarea>
> >     </div>
> >     <div>
> >         <label for="visibility">공개 여부</label>
> >         <select id="visibility" name="visibility">
> >             <option value="PUBLIC">공개</option>
> >             <option value="PRIVATE">비공개</option>
> >         </select>
> >     </div>
> >     <button type="submit">작성</button>
> > </form>
> > <a th:href="@{/posts}">목록으로</a>
> > </body>
> > <script src="https://cdn.jsdelivr.net/npm/axios/dist/axios.min.js"></script>
> > <script type="module" th:src="@{/js/postForm.js}"></script>
> > </html>
> > ```
> >
> > ```javascript
> > <script src="https://cdn.jsdelivr.net/npm/axios/dist/axios.min.js"></script>
> > <script type="module" th:src="@{/js/postForm.js}"></script>
> > ```
> >
> > ▶ `Axios API`를 사용 시 필요한 `CDN`과 `JS코드`를 포함한 `JS파일`에 대한 경로를 지정
>
> > **`JS파일` 정의**  
> > 。`DOM 객체`를 활용해서 `태그 ID`에 해당하는 `form 태그`의 `이벤트` 발생을 감지 후 `콜백함수`로서 해당 `데이터`들을 활용하여 `Axios API`로 `요청`  
> > ▶ `if (e.target.id !== "<form>태그 ID명") return;` 을 통해 해당 `태그`에서 발생한 `이벤트`가 아니면 거절
> >
> > 。`Axios API` 는 `서버`로부터 `데이터`를 `JSON`으로 가져온다.  
> > ▶ 이후 `Thymeleaf`에서 `HTML 템플릿`을 `렌더링`해서 반환 시 해당 `HTML 태그`들을 `JSON` 형식으로 `Response Body`에 포함하여 수신
> >
> > 。`Thymeleaf`에서 수신한 `JSON`에 포함된 `HTML 데이터`를 `document.Body.innerHTML`로 설정
> >
> > ```javascript
> > import {commentPost} from "/js/axiosApi.js";
> > // form 기본 제출 방지
> > document.addEventListener(
> >     "submit",
> >     async (e) => {
> > //      <form id="postForm"> 에서 온 이벤트가 아니면 거절 
> >         if (e.target.id !== "postForm") return;
> > //
> >         e.preventDefault()
> > //
> >         let postId = window.postId
> > //
> >         const requestBody = {
> >             content : document.getElementById('content').value
> >         };
> > //
> >         let url = '/comments/' + postId + '/create'
> > //
> >         try{
> >             const result = await commentPost(url,requestBody);
> >             document.body.innerHTML = result.data;
> >         } catch(error){
> >             console.log(error);
> >         } finally {
> >             console.log("작업 끝");
> >         }
> >     }
> > );
> > ```
> >
> > ▶ `document.addEventListener('이벤트', callback 함수)`를 통해 발생하는 `submit 이벤트`를 감지 후 `if (e.target.id !== "postForm") return;`를 통해 `<form id = "postForm">`의 `이벤트` 발생을 식별 시 정의된 `콜백함수`를 `비동기`로 실행
>
> > **`Axios API JS 파일` 정의**
> >
> > ```javascript
> > const apiClient = axios.create({
> >     baseURL: "http://localhost:8080",  // 기본 URL
> >     timeout: 5000,                     // 요청 제한 시간 (5초)
> >     headers: {                         // 기본 Header 설정
> >         "Content-Type": "application/json"
> >     }
> > });
> > export const post = (path, createRequest) => apiClient.post(path,createRequest)
> > ```

> **`HTML 파일`에서 `JS파일`로 `모델객체 Value`를 `window객체`로 주입하여 전달하기**  
> 。`JS 파일`로 `데이터`를 전달하는 경우, [th:inline](/posts/thymeleaf-3c23c483d743/)을 활용하면서 `Java`로부터 전달된 데이터를 `window 객체`를 통해 `JS파일`로 `변수값` 전달
>
> ```html
>  <script th:inline="javascript">window.postId = /*[[${post.postId}]]*/ 0</script>
>   <script type="module"  th:src="@{/js/postDetail.js}"></script>
> ```
>
> 。`HTML 파일`에 다음을 선언  
> ▶ `모델객체` 내 `Value`에 해당하는 `객체`의 `postId 필드 데이터`를 `window.postId`에 할당
>
> ```javascript
>   let postId = window.postId
> ```
>
> ▶ 이후 `/js/postDetail.js`에 해당하는 `JS파일`에서 다음처럼 데이터를 가져올 수 있음.

> **`이벤트객체.preventDefault()`**  
> 。`이벤트`에 대해 `브라우저`의 기본 동작을 막는 `함수`  
> ▶ `axios`를 사용 시 주로 사용
>
> 。`브라우저`는 기본적으로 `<button>`을 누르는 경우, `페이지 새로고침 -> <form action="URL"> -> 서버 동기 요청`하는 기본동작이 정의  
> ▶ `Axios`는 `AJAX`를 통해 `서버`에 `비동기요청`을 수행하므로, `form submit`을 차단하고 `Axios`를 통해서만 `데이터` 전송하기 위해 `이벤트객체.preventDefault()`를 사용
>
> 。이를 설정하지 않는 경우, `axios`와 동시에 `브라우저`가 기본 `form submit`을 추가로 수행
