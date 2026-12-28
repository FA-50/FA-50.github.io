'use strict'
// Read the version while this deferred script is executing.
const buildVersion=new URL(document.currentScript.src).searchParams.get('v')
const versionQuery=buildVersion?'?v='+encodeURIComponent(buildVersion):''
const $=s=>document.getElementById(s), $$=s=>Array.from(document.querySelectorAll(s)),page=$('page')
const icon=n=>'<svg aria-hidden="true"><use href="/assets/ink/icons.svg'+versionQuery+'#'+n+'"/></svg>'
const esc=t=>String(t??'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')
const params=new URLSearchParams(location.search),enc=encodeURIComponent

const storage={get(k,def){try{return JSON.parse(localStorage.getItem('ink3.'+k))??def}catch{return def}},put(k,v){try{localStorage.setItem('ink3.'+k,JSON.stringify(v))}catch{}}}
const files={}
function dataFile(key){
 return files[key]??=fetch('/assets/ink/'+key+'.json'+versionQuery).then(r=>{if(!r.ok)throw Error();return r.json()}).catch(err=>{delete files[key];throw err})
}
const liked=new Set(storage.get('liked',[]))
let posts=[],series=new Map(),font=storage.get('font',18),nt
function note(s){clearTimeout(nt);$('notice').textContent=s;$('notice').hidden=false;nt=setTimeout(()=>$('notice').hidden=true,2700)}
function theme(light){
 document.documentElement.classList.toggle('light',light);$('theme').innerHTML=icon(light?'Moon':'Sun');try{localStorage.setItem('fa50.light',String(light))}catch{}
}
theme(document.documentElement.classList.contains('light'));$('theme').onclick=()=>theme(!document.documentElement.classList.contains('light'))
$$('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon))
$('menu').onclick=()=>{$('more').hidden=!$('more').hidden;$('menu').setAttribute('aria-expanded',String(!$('more').hidden))}
document.addEventListener('click',e=>{if(!e.target.closest('#menu')){$('more').hidden=true;$('menu').setAttribute('aria-expanded','false')}})
function decode(s){try{return decodeURIComponent(s)}catch{return s}}
function date(t){return t.slice(0,10).replace(/^(\d+)-0?(\d+)-0?(\d+)$/,'$1년 $2월 $3일')}
function indexRow(p){
 p.name=p.url
 p.seriesName=p.categories.at(-1)||''
 p.search=[p.title,p.url,...p.categories,p.body].join(' ').toLowerCase()
 if(!p.cover.startsWith('/assets/')&&!p.cover.startsWith('https://'))p.cover=''
 return p
}
function cover(url){
 return url?'<img class="cover" loading="lazy" alt="" src="'+esc(url)+'">':''
}
function seriesBadge(p){
 return p.seriesName?'<div class="tagrow"><a class="pill" href="/?series='+enc(p.seriesName)+'">'+esc(p.seriesName)+'</a></div>':''
}
function card(p){
 return '<article class="entry"><a href="'+esc(p.url)+'">'+cover(p.cover)+'<h2>'+esc(p.title)+'</h2><p>'+esc(p.body)+'</p></a>'+seriesBadge(p)+'<div class="row">'+date(p.date)+'<span>·</span><button class="heart '+(liked.has(p.name)?'liked':'')+'" data-like="'+esc(p.name)+'" aria-label="좋아요" aria-pressed="'+liked.has(p.name)+'">'+icon('Heart')+' '+Number(liked.has(p.name))+'</button></div></article>'
}
function feed(){
 if(params.has('tag')){
  const old=params.get('tag')
  params.delete('tag')
  if(!params.has('series')){
   if(series.has(old)){params.set('series',old);params.delete('tab')}
   else params.set('tab','series')
  }
  history.replaceState(null,'','/?'+params.toString())
 }
 const cat=params.get('series'),tab=(cat!==null&&params.get('tab')==='series')?'posts':params.get('tab')||'posts'
 const all=tab==='liked'?posts.filter(p=>liked.has(p.name)):posts
 const groups=new Map()
 all.forEach(p=>groups.set(p.seriesName,(groups.get(p.seriesName)||0)+1))
 const filters=[[null,all.length],...[...groups.entries()].sort(([a,n],[b,m])=>!a?1:!b?-1:m-n||a.localeCompare(b,'ko'))]
 const filterName=t=>t===null?'전체보기':t||'시리즈 없음'
 const profile=page.querySelector('.hangar').outerHTML
 const tabs='<nav>'+[['posts','최근 글'],['series','시리즈'],['liked','좋아한 글']].map(([k,v])=>'<a class="'+(tab===k?'active':'')+'" href="/?tab='+k+'">'+v+'</a>').join('')+'</nav>'
 const buttons=filters.map(([t,n],i)=>'<button data-filter="'+i+'" class="'+((cat===t)?'active':'')+'">'+esc(filterName(t))+'<small>('+n+')</small></button>').join('')
 page.innerHTML=profile+tabs+'<div class="archive">'+(tab!=='series'?'<aside class="filters"><h3>시리즈 목록</h3>'+buttons+'</aside>':'')+'<div class="bar">'+(tab!=='series'?'<select aria-label="시리즈" id="mobileFilter">'+filters.map(([t,n],i)=>'<option value="'+i+'" '+(cat===t?'selected':'')+'>'+esc(filterName(t))+' ('+n+')</option>').join('')+'</select>':'')+'<label class="search">'+icon('Search')+'<input id="q" aria-label="검색" placeholder="'+(tab==='series'?'시리즈 검색':'이 블로그의 전체 글 검색')+'"></label></div><div id="results"></div><button id="load" class="load" hidden>더 보기</button></div>'
 const filter=i=>{
  const url=new URL(location.href)
  url.searchParams.delete('series')
  if(+i)url.searchParams.set('series',filters[i][0])
  url.searchParams.delete('q')
  if(tab==='posts')url.searchParams.delete('tab')
  location.assign(url.href)
 }
 $$('[data-filter]').forEach(b=>b.onclick=()=>filter(b.dataset.filter))
 if($('mobileFilter'))$('mobileFilter').onchange=e=>filter(e.target.value)
 const q=$('q'),results=$('results')
 q.value=params.get('q')||''
 let searching=null
 function expandSearch(){
  if(!searching)searching=dataFile('search').then(rows=>{
   const texts=new Map(rows)
   for(const p of posts)p.search+=' '+(texts.get(p.url)||'')
   update()
  }).catch(()=>{note('본문 검색 색인을 불러오지 못해 제목과 요약에서 검색해요.')})
 }
 let limit=Number(history.state?.limit||15)
 function update(){
  if(q.value.trim())expandSearch()
  const words=q.value.trim().toLowerCase().split(/\s+/)
  let rows,html
  if(tab==='series'){
   rows=[...series].reverse().filter(([name])=>words.every(w=>name.toLowerCase().includes(w)))
   html='<div class="shelf">'+rows.slice(0,limit).map(([s,group])=>'<a href="/?series='+enc(s)+'"><div class="tile">'+icon('BookOpen')+cover(group.find(p=>p.cover)?.cover)+'</div><h2>'+esc(s)+'</h2><small>'+group.length+'개의 글 · '+date(group.map(p=>p.date).sort().at(-1))+'</small></a>').join('')+'</div>'
  }else{
   rows=all.filter(p=>(cat===null||p.seriesName===cat)&&words.every(w=>p.search.includes(w)))
   if(cat && rows.some(p=>p.rank))rows.sort((a,b)=>(a.rank||Infinity)-(b.rank||Infinity))
   html=(cat!==null?'<h2><a href="/">←</a> '+esc(filterName(cat))+' ('+rows.length+')</h2>':'')+rows.slice(0,limit).map(card).join('')
  }
  results.innerHTML=rows.length?html:'<div class="empty">'+(tab==='liked'&&!q.value?'하트를 누른 글이 여기에 표시돼요.':'검색 결과가 없어요.')+'</div>'
  $('load').hidden=limit>=rows.length
  const u=new URL(location.href)
  if(q.value)u.searchParams.set('q',q.value);else u.searchParams.delete('q')
  history.replaceState({limit},'',u)
 }
 let timer
 q.oninput=()=>{clearTimeout(timer);timer=setTimeout(()=>{limit=15;update()},140)}
 $('load').onclick=()=>{limit+=15;update()};update()
 if(params.has('search'))openSearch()
 document.addEventListener('liked',()=>{if(tab==='liked')update()})
}
function size(v){font=Math.min(25,Math.max(16,v));document.documentElement.style.setProperty('--size',font+'px');storage.put('font',font)}
function sizes(){return '<div class="sizes"><button data-size="-1" title="작게">가−</button><button data-size="1" title="크게">가+</button></div>'}
async function copy(text){try{await navigator.clipboard.writeText(text);note('복사했어요.')}catch{note('클립보드 접근을 허용해 주세요.')}}
function prepareBody(box){
 for(const img of box.querySelectorAll('img')){
  img.loading='lazy';img.referrerPolicy='no-referrer'
  img.onclick=e=>{e.preventDefault();const d=$('zoom');let z=d.querySelector('img');if(!z){z=new Image();d.append(z)}z.alt=img.alt;z.src=img.currentSrc||img.src;d.showModal()}
 }
 for(const outer of box.querySelectorAll('table.rouge-table')){
  const code=outer.querySelector('td.rouge-code pre,td.code pre')
  if(code)outer.replaceWith(...code.childNodes)
 }
 for(const pre of [...box.querySelectorAll('pre')]){
  if(pre.parentElement.closest('pre'))continue
  const wrap=document.createElement('div'),btn=document.createElement('button')
  wrap.className='codewrap';btn.className='copy';btn.title='코드 복사';btn.setAttribute('aria-label',btn.title);btn.innerHTML=icon('Copy')
  btn.onclick=()=>copy(pre.textContent);pre.before(wrap);wrap.append(pre,btn)
 }
}
function article(){
 const p={name:document.querySelector('article[data-url]').dataset.url}
 
 size(font)
 const like=()=>'<button data-like="'+esc(p.name)+'" aria-label="좋아요" aria-pressed="'+liked.has(p.name)+'" class="heart '+(liked.has(p.name)?'liked':'')+'">'+icon('Heart')+'</button><small data-total>'+Number(liked.has(p.name))+'</small><button class="share" title="공개 글 주소 복사">'+icon('Share2')+'</button>'
 const publicLink=location.origin+p.name
 $('railTools').innerHTML=like()+'<button data-up title="맨 위로">'+icon('ArrowUp')+'</button>'
 $('sizing').innerHTML=sizes()
 $('smallTools').innerHTML=like()+sizes()
 const box=$('content')
 prepareBody(box)
 if($('toggle'))$('toggle').onclick=()=>{const list=$('chapters');list.hidden=!list.hidden;$('toggle').innerHTML=icon(list.hidden?'ChevronDown':'ChevronUp')+(list.hidden?'목록 보기':'목록 접기');$('toggle').setAttribute('aria-expanded',String(!list.hidden));if(!list.hidden)list.scrollTop=Math.max(0,(list.querySelector('.active')?.offsetTop||0)-200)}
 let headings=[...box.querySelectorAll('h1,h2,h3,h4')].filter(e=>e.textContent.trim())
 if(!headings.length){
  headings=[...box.querySelectorAll(':scope>blockquote>p:first-child>strong:first-child,:scope>p>strong:first-child')].filter(e=>!e.previousSibling?.textContent.trim()&&e.textContent.trim().length>1&&e.textContent.length<90)
  headings.forEach(e=>e.style.scrollMarginTop='24px')
 }
 if(headings.length){
  const rank=e=>Number(e.tagName[1])||1,level=Math.min(...headings.map(rank))
  const toc=headings.map((h,i)=>'<button data-jump="'+i+'" style="--indent:'+((rank(h)-level)*13)+'px">'+esc(h.textContent)+'</button>').join('')
  $('sideTOC').innerHTML='<strong>'+icon('List')+'목차</strong>'+toc
  const mobile=document.querySelector('.mobileToc');mobile.hidden=false;mobile.querySelector('div').innerHTML=toc
  $$('[data-jump]').forEach(b=>b.onclick=()=>{mobile.open=false;headings[b.dataset.jump].scrollIntoView({behavior:'smooth'})})
  const tocButtons=$$('#sideTOC button');let last=-1
  function track(){let active=0;for(let j=0;j<headings.length&&headings[j].getBoundingClientRect().top<135;j++)active=j
   if(active!==last){tocButtons[last]?.classList.remove('active');tocButtons[active].classList.add('active');last=active}}
  window.addEventListener('scroll',track,{passive:true});track()
 }
 $$('[data-size]').forEach(b=>b.onclick=()=>size(font+Number(b.dataset.size)))
 $$('.share').forEach(b=>b.onclick=()=>copy(publicLink))
 $$('[data-up]').forEach(b=>b.onclick=()=>window.scrollTo({top:0,behavior:'smooth'}))
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-like]');if(!b)return
 const name=b.dataset.like
 if(liked.has(name))liked.delete(name);else liked.add(name)
 storage.put('liked',[...liked])
 $$('[data-like]').filter(z=>z.dataset.like===name).forEach(z=>{
  z.classList.toggle('liked',liked.has(name));z.setAttribute('aria-pressed',String(liked.has(name)))
  if(z.closest('.entry'))z.innerHTML=icon('Heart')+' '+Number(liked.has(name))
 })
 $$('[data-total]').forEach(z=>z.textContent=Number(liked.has(name)))
 document.dispatchEvent(new Event('liked'))
})
document.addEventListener('error',e=>{const img=e.target;if(img.tagName==='IMG'&&img.classList.contains('cover'))img.remove()},true)
$('zoom').onclick=()=>$('zoom').close()
if(document.querySelector('article[data-url]'))article()
else if(location.pathname==='/'||location.pathname==='/index.html'){
 dataFile('catalog').then(items=>{
  posts=items.map(indexRow)
  for(const p of posts){
   if(!p.seriesName)continue
   if(!series.has(p.seriesName))series.set(p.seriesName,[])
   series.get(p.seriesName).push(p)
  }
  for(const group of series.values())group.reverse().sort((a,b)=>(a.rank||Infinity)-(b.rank||Infinity))
  feed()
 }).catch(()=>note('기본 글 목록을 표시합니다. 새로고침하면 검색을 다시 불러옵니다.'))
}

const finder=$('finder'),keywords=$('keywords'),matches=$('matches')
let generation=0,delaySearch
function openSearch(){
 if(!finder.open)finder.showModal()
 keywords.focus();keywords.select();lookup()
}
$('find').onclick=openSearch
$('dismiss').onclick=()=>finder.close()
finder.onclick=e=>{if(e.target===finder)finder.close()}
document.addEventListener('keydown',e=>{
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'&&!$('zoom').open){e.preventDefault();openSearch()}
})
keywords.oninput=()=>{generation++;clearTimeout(delaySearch);delaySearch=setTimeout(lookup,135)}
finder.onkeydown=e=>{
 if(e.isComposing)return
 const links=[...matches.querySelectorAll('a')],i=links.indexOf(document.activeElement)
 if(e.key==='Enter'&&e.target===keywords){e.preventDefault();links[0]?.click()}
 if(e.key==='ArrowDown'||e.key==='ArrowUp'){
  e.preventDefault()
  const j=i+(e.key==='ArrowDown'?1:-1)
  ;(j<0?keywords:links[j]||links.at(-1)||keywords).focus()
 }
}
async function lookup(){
 const id=++generation,q=keywords.value.trim().toLowerCase(),words=q.split(/\s+/)
 matches.replaceChildren();$('total').textContent='글을 찾는 중…'
 try{
  const items=await dataFile('catalog')
  if(id!==generation)return
  function display(map,loading){
   if(id!==generation)return
   const found=[]
   for(const p of items){
    const title=p.title.toLowerCase(),meta=[title,...p.categories,p.body].join(' ').toLowerCase(),full=map?.get(p.url)||''
    if(words.every(w=>meta.includes(w)||full.includes(w)))found.push({p,score:title.includes(q)?2:words.every(w=>meta.includes(w))?1:0,full})
   }
   found.sort((a,b)=>b.score-a.score)
   $('total').textContent=q?(loading?'본문까지 검색 중…':found.length?'검색 결과 '+found.length+'개':'검색 결과가 없습니다.'):'최근 글'
   const active=document.activeElement?.getAttribute('href')
   matches.innerHTML=''
   let pos=0
   function next(){
    for(const {p,score,full} of found.slice(pos,pos+(q?25:6))){
     let part=p.body
     if(!score){const i=words.map(w=>full.indexOf(w)).find(n=>n>=0);part=(i>34?'…':'')+full.slice(Math.max(0,i-34),i+95)}
     const link=document.createElement('a');link.href=p.url
     link.innerHTML='<strong>'+esc(p.title)+'</strong><small>'+esc(p.date)+' &nbsp; '+esc(p.categories.at(-1))+'</small><span>'+esc(part)+'</span>'
     matches.append(link)
    }
    pos+=q?25:6
    if(q&&pos<found.length){const b=document.createElement('button');b.textContent='결과 더 보기';b.onclick=()=>{b.remove();next()};matches.append(b)}
   }
   next()
   if(active)[...matches.querySelectorAll('a')].find(a=>a.getAttribute('href')===active)?.focus()
   else matches.scrollTop=0
  }
  display(null,!!q)
  if(q)display(new Map(await dataFile('search')),false)
 }catch{if(id===generation)$('total').textContent='색인을 불러오지 못했어요. 검색어를 다시 입력하세요.'}
}
