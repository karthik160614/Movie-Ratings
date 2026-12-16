(()=>{
const root=document.currentScript.src.replace(/app\.js.*$/,'')
const list=window.CATALOG||[]
const KEY='er-favs'
const read=()=>{try{return JSON.parse(localStorage.getItem(KEY))||[]}catch{return[]}}
const esc=s=>String(s).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt(0)+';')
const src=i=>/^https?:/.test(i)?i:root+i
const idOf=href=>(list.find(x=>new URL(root+x.u).href===href.split(/[?#]/)[0])||{}).u
const here=location.href.split(/[?#]/)[0]
let user=''
try{user=localStorage.getItem('er-user')||''}catch{}
let head=document.querySelector('header')
if(!head){head=document.createElement('header');document.body.prepend(head)}
head.className='er-nav'
const tabs=[['index.html','Home'],['components/Movies.html','Movies'],['components/web-series.html','Web Series'],['components/Anime.html','Anime'],['#','TV'],['favorites.html','★ Favorites']]
head.innerHTML=`<img src="${root}assests/logo.jpg" alt="E-Ratings"><nav>${tabs.map(([u,n])=>`<a href="${u==='#'?'#':root+u}"${here.endsWith('/'+u)?' aria-current="page"':''}>${n}${u==='favorites.html'?' <b id="er-count"></b>':''}</a>`).join('')}</nav><button id="er-open">Search</button><a href="${root}components/login.html">${user?esc(user):'Log in'}</a>`
const box=document.createElement('dialog')
box.id='er-search'
box.innerHTML=`<input type="search" placeholder="Title, actor, director or genre" aria-label="Search"><div id="er-types">${['All','Movie','Series','Anime'].map(k=>`<button data-k="${k}">${k}</button>`).join('')}</div><div id="er-results"></div><button id="er-close">Close</button>`
document.body.append(box)
const input=box.querySelector('input'),results=box.querySelector('#er-results')
let kind='All',pick=0
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[^a-z0-9 ]+/g,' ')
const near=(a,b)=>{
if(Math.abs(a.length-b.length)>1)return false
let i=0
while(i<a.length&&a[i]===b[i])i++
return a.slice(i+1)===b.slice(i+1)||a.slice(i)===b.slice(i+1)||a.slice(i+1)===b.slice(i)||(a[i]===b[i+1]&&a[i+1]===b[i]&&a.slice(i+2)===b.slice(i+2))
}
const score=(x,words)=>{
const title=norm(x.t),all=norm([x.t,x.y,x.k,x.m].join(' ')),tokens=all.split(' ')
let total=0
for(const w of words){
if(title.replace(/ /g,'').includes(w))total+=title.startsWith(w)?10:6
else if(all.includes(w))total+=2
else if(w.length>3&&tokens.some(t=>near(w,t)))total+=1
else return -1
}
return total
}
const card=x=>`<div class="er-card"><a href="${root+x.u}"><img src="${esc(src(x.i))}" alt=""><span>${esc(x.t)}<small>${x.k} ${x.y}</small></span></a><button class="er-fav" data-id="${x.u}"></button></div>`
const paint=()=>{
const favs=read()
document.querySelectorAll('.er-fav').forEach(b=>{
const on=favs.includes(b.dataset.id)
b.textContent=(on?'★':'☆')+(b.dataset.long?(on?' In favorites':' Add to favorites'):'')
b.classList.toggle('on',on)
b.setAttribute('aria-pressed',on)
b.setAttribute('aria-label',on?'Remove from favorites':'Add to favorites')
})
document.getElementById('er-count').textContent=favs.length||''
}
const mine=()=>{
const el=document.getElementById('er-favorites')
if(!el)return
const items=read().map(id=>list.find(x=>x.u===id)).filter(Boolean)
el.innerHTML=items.length?items.map(card).join(''):'<p>No favorites yet. Select the ☆ on any title to save it here.</p>'
}
const search=()=>{
const words=norm(input.value).split(' ').filter(Boolean)
const found=list.filter(x=>kind==='All'||x.k===kind).map(x=>[score(x,words),x]).filter(r=>r[0]>=0).sort((a,b)=>b[0]-a[0]||a[1].t.localeCompare(b[1].t))
pick=0
results.innerHTML=found.length?found.map(r=>card(r[1])).join(''):'<p>No matches. Try a shorter word or choose All.</p>'
box.querySelectorAll('[data-k]').forEach(b=>b.classList.toggle('on',b.dataset.k===kind))
mark();paint()
}
const mark=()=>[...results.querySelectorAll('.er-card')].forEach((c,i)=>{c.classList.toggle('pick',i===pick);if(i===pick)c.scrollIntoView({block:'nearest'})})
const open=()=>{box.showModal();search();input.focus()}
document.getElementById('er-open').onclick=open
box.querySelector('#er-close').onclick=()=>box.close()
input.oninput=search
input.onkeydown=e=>{
const n=results.querySelectorAll('.er-card').length
if(n&&(e.key==='ArrowDown'||e.key==='ArrowUp')){e.preventDefault();pick=(pick+(e.key==='ArrowDown'?1:n-1))%n;mark()}
if(n&&e.key==='Enter')results.querySelectorAll('.er-card a')[pick].click()
}
document.addEventListener('keydown',e=>{if(e.key==='/'&&!box.open&&!/INPUT|TEXTAREA/.test(e.target.tagName)){e.preventDefault();open()}})
document.querySelectorAll('.box').forEach(el=>{
const a=el.querySelector('a'),id=a&&idOf(a.href)
if(!id)return
el.querySelector('.fav')?.remove()
el.insertAdjacentHTML('beforeend',`<button class="er-fav" data-id="${id}"></button>`)
})
const own=idOf(here)
if(own)document.querySelector('.hero-cont')?.insertAdjacentHTML('afterbegin',`<button class="er-fav er-long" data-id="${own}" data-long="1"></button>`)
document.addEventListener('click',e=>{
const t=e.target.closest('button')
if(!t)return
if(t.dataset.k){kind=t.dataset.k;search()}
if(t.classList.contains('er-fav')){
e.preventDefault()
const favs=read(),id=t.dataset.id
try{localStorage.setItem(KEY,JSON.stringify(favs.includes(id)?favs.filter(f=>f!==id):[...favs,id]))}catch{}
if(!box.contains(t))mine()
paint()
}
})
addEventListener('storage',()=>{mine();paint()})
mine();paint()
})()
