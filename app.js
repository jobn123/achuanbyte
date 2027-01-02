'use strict';
const $ = (s,el=document)=>el.querySelector(s);
const $$ = (s,el=document)=>Array.from(el.querySelectorAll(s));
const main=$('main'), modal=$('#overlay');
const catalog=[...entries,...videos];
const mapID=Object.fromEntries(catalog.map(e=>[e.id,e]));
const icons={
 search:'<circle cx="10.6" cy="10.6" r="7.4"/><path d="m16 16 5.5 5.5"/>',
 joystick:'<path d="M9 6h6l2-1a4 4 0 0 1 4 3.5l1.6 8a2.7 2.7 0 0 1-4.5 2.3L15 16H9l-3.1 2.8a2.7 2.7 0 0 1-4.5-2.3l1.6-8A4 4 0 0 1 7 5zM6 11h4m-2-2v4m7.1-1h.3m2.2-2h.3"/>',
 menu:'<path d="M3 6h18M3 12h18M3 18h18"/>',close:'<path d="m5 5 14 14M5 19 19 5"/>',
 dice:'<g transform="rotate(-13 12 12)"><rect x="4" y="4" width="16" height="16" rx="3"/><path stroke-width="3" d="M8 8h.1m3.9 4h.1m3.9 4h.1M8 16h.1M16 8h.1"/></g>',
 notes:'<path d="M18 10V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h7M7 8h6m-6 4h3m3 5 7-7 2 2-7 7-3 1z"/>',
 lab:'<path d="M8 3h8M10 3v6L3.7 19A1.5 1.5 0 0 0 5 21h14a1.5 1.5 0 0 0 1.3-2L14 9V3M7 14h10M12 17h.1"/>',
 tools:'<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M2 12h20M7 11v3m10-3v3"/>',
 about:'<circle cx="12" cy="7.5" r="4"/><path d="M4 21a8 7 0 0 1 16 0"/>',
 saved:'<path d="M6 3h12a1 1 0 0 1 1 1v17l-7-4-7 4V4a1 1 0 0 1 1-1Z"/>',
 top:'<path d="m6 14 6-6 6 6"/>',
 play:'<path d="m7 4 12 8L7 20Z" fill="currentColor"/>', pause:'<path d="M8 5v14m8-14v14" stroke-width="4"/>',
 expand:'<path d="M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6"/>',contract:'<path d="M9 3v6H3m12-6v6h6M9 21v-6H3m12 0v-6h6"/>',
 back:'<path d="m15 5-7 7 7 7"/>', reset:'<path d="M3 11a9 9 0 1 1 2 7M3 4v7h7"/>',
 download:'<path d="M12 3v12m-5-5 5 5 5-5M3 16v5h18v-5"/>',
 upload:'<path d="M12 15V3m-5 5 5-5 5 5M3 16v5h18v-5"/>',mirror:'<path d="M12 2v20M8 5v14H2L8 5zm8 0v14h6L16 5Z"/>',
 time:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',link:'<path d="m8 8 3-3a6 6 0 0 1 8 8l-3 3m0 0-3 3a6 6 0 0 1-8-8l3-3m0 8 8-8"/>',
 sparkle:'<path d="M12 1v22M1 12h22M4.3 4.3l15.4 15.4m0-15.4L4.3 19.7" stroke-width="3.6" stroke-linecap="butt"/>',
 speaker:'<path d="M5 5h14v12H5zM8 9h8m-8 4h4m0 4v4m-4 0h8"/>'
};
const ic=(name,size=20)=>`<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" fill="none">${icons[name]||''}</svg>`;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
// 中文用本机黑体，NEXT 沿用原来的像素风格。
const siteName='阿川NEXT';
function wordmark(){
 const font={
  N:['1100011','1110011','1110011','1101011','1100111','1100111','1100011'],
  E:['111111','110000','110000','111110','110000','110000','111111'],
  X:['1100011','1100011','0110110','0011100','0110110','1100011','1100011'],
  T:['1111111','1111111','0011100','0011100','0011100','0011100','0011100']
 };
 let x=0,path='';
 for(const letter of 'NEXT'){
  font[letter].forEach((row,y)=>row.split('').forEach((v,i)=>{if(+v)path+='M'+(x+i)+' '+y+'h1v1h-1Z'}));
  x+=font[letter][0].length+1;
 }
 return '<span class="nameplate">阿川<span class="pixeltext">NEXT</span><svg class="word" aria-hidden="true" viewBox="0 0 '+(x-1)+' 7" fill="currentColor"><path d="'+path+'"/></svg></span>';
}
const brand=`<a href="#/" class="brand" aria-label="阿川NEXT 首页"><img src="./alien.svg" width="35" height="30" alt="">${wordmark()}<i></i></a>`;
const shortcut=/Mac|iPhone|iPad/i.test(navigator.platform)?'⌘ K':'Ctrl K';
const pathFor=id=>id==='home'?'#/':'#/'+id;
const nav=Object.entries(sections).map(([id,name])=>`<a href="${pathFor(id)}" data-nav="${id}">${name}</a>`).join('');
$('header').innerHTML=`<div class="wrap bar">${brand}<nav aria-label="主导航" id="nav">${nav}</nav>
<div class="actions"><button data-act="search" class="search" aria-label="全站搜索">${ic('search',18)}<span>搜索</span><kbd>${shortcut}</kbd></button><button class="iconbtn game-link" data-act="game" aria-label="玩个小游戏" title="玩个小游戏">${ic('joystick',24)}</button><button class="iconbtn menu-link" data-act="menu" aria-controls="nav" aria-label="导航" aria-expanded="false">${ic('menu',24)}</button></div></div>`;
$('footer').innerHTML=`<div class="wrap foot"><span><img alt="" width="23" height="20" src="./alien.svg"> © 2027 阿川NEXT</span><span>写代码，也写生活。</span><a href="#/about" class="foot-about">${sections.about}</a><button class="small" data-act="top">回到顶部 ${ic('top',17)}</button></div>`;
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
// 保留原始存储键，以便在同一来源继续使用已存的收藏、稿件和游戏纪录。
const storage={
 read(key,d){try{return JSON.parse(localStorage.getItem('achuan-next.'+key))??d}catch{return d}},
 save(key,val){try{localStorage.setItem('achuan-next.'+key,JSON.stringify(val));return true}catch{return false}}
};
const saved=new Set(storage.read('bookmarks',[]));
let current='home', filter='all',cleanup=()=>{},modalCleanup=()=>{},timeout,randomPrev,menuOpen=false;
function notice(msg){const t=$('#toast'); t.textContent=msg; t.classList.add('open');clearTimeout(timeout);timeout=setTimeout(()=>t.classList.remove('open'),2400)}
function toggleMenu(open){
 menuOpen=open; $('#nav').classList.toggle('open',open);$('.menu-link').setAttribute('aria-expanded',open);$('.menu-link').innerHTML=ic(open?'close':'menu',24)
}
const mark=ic('sparkle',24);
const locationTime=`<div class="where"><span class="pulse"></span>北京时间<span class="slash">/</span><time data-clock></time></div>`;
const clock=new Intl.DateTimeFormat('en-GB',{hour:'2-digit',minute:'2-digit',second:'2-digit',timeZone:'Asia/Shanghai'});
function tick(){let el=$('[data-clock]');if(el)el.textContent=clock.format(new Date())}
setInterval(tick,1000);
const sky=`<div class="city"><picture><source media="(max-width:760px)" type="image/webp" srcset="./rooftop-768.webp"><source type="image/webp" srcset="./rooftop-1536.webp"><img class="roof" src="./rooftop.png" width="1536" height="1024" decoding="async" alt="像素画，一名程序员和猫坐在屋顶，望着北京的夜景。"></picture><div class="stars"></div>
<button class="hotspot cat" data-act="cat" title="摸摸猫" aria-label="摸摸猫"></button><button class="hotspot moon" data-act="moon" title="许个愿" aria-label="召唤流星雨"></button><span class="meow" role="status"></span></div>`;
function buildHero(id){
 let content='', art=sky;
 if(id==='home')content=`${locationTime}
 <h1 class="hello">欢迎来到<span class="handle">${wordmark()}<i></i></span></h1>
 <p>写下${sections.notes}，做些副业实验。<br>分享 AI 实操视频，也做些顺手的小工具。</p>
 <div class="buttons"><button class="btn primary" data-act="random">${ic('dice',21)}随便逛逛</button><a class="btn" href="#/tools">${ic('tools',19)}打开工具箱</a></div>`;
 if(id==='notes')content=`<div class="where">${ic('notes')} 精选${sections.notes}</div><h1>好用的小工具，<br><em>为什么都很安静？</em></h1><p>用完就能关掉，下次反而更容易想起。</p><div class="buttons"><a class="btn primary" href="#/quiet">读读这个${sections.notes}</a><button class="textbtn" data-act="random">${ic('dice')} 随机读一条</button></div>`;
 if(id==='tools'){
  content=`<div class="where"><span class="pulse"></span>推荐工具</div><h1>打开就能用的<br><em>口播提词器</em></h1><p>把稿子放在镜头旁，按自己的节奏读。</p><div class="buttons"><a href="#/prompter" class="btn primary">${ic('speaker')}打开工具</a><a href="#/read-aloud" class="textbtn">口播练习</a></div>`;
  art=miniTool();
 }
 if(id==='lab'){
  content=`<div class="where">${ic('lab')} 副业实验</div><h1>一分钟的视频，<br><em>两小时够用吗？</em></h1><p>从一条口播开始，算算时间这笔账。</p><div class="buttons"><a class="btn primary" href="#/creator">读实验记录</a></div>`;
  art=labCalc();
 }
 return `<section class="hero ${id}"><div class="wrap hero-inner"><div class="intro">${content}</div>${art}</div></section>`;
}
function mountSky(){
 const city=$('.city');if(!city)return;
 const s=$('.stars');let html='',count=0,timer;
 for(let i=0;i<32;i++)html+=`<i style="left:${Math.random()*95}%;top:${Math.random()*42}%;animation-delay:-${Math.random()*6}s"></i>`;
 s.innerHTML=html;
 function shoot(x,y){
  if(reduced.matches||document.hidden)return;
  const star=document.createElement('b');star.style.left=x+'%';star.style.top=y+'%';s.append(star);setTimeout(()=>star.remove(),1700)
 }
 const met=setInterval(()=>shoot(33+Math.random()*62,Math.random()*21),5200);
 $('.moon').onclick=()=>{for(let i=0;i<10;i++)setTimeout(()=>shoot(34+Math.random()*65,5+Math.random()*25),i*105);speak('许个愿吧 ✦')};
 const lines=['喵～ 你也在写代码吗？','今天早点下班。','试试点一下月亮！','休息一下，摸摸鱼。','喵 ฅ^•ﻌ•^ฅ'];
 function speak(msg){clearTimeout(timer);let bubble=$('.meow',city);bubble.textContent=msg;bubble.classList.add('visible');timer=setTimeout(()=>bubble.classList.remove('visible'),2600)}
 $('.cat').onclick=()=>speak(lines[count++%lines.length]);
 cleanup=()=>{clearInterval(met);clearTimeout(timer)}
}
function bookmark(e){
 const yes=saved.has(e.id);
 return `<button type="button" class="iconbtn bookmark" data-save="${e.id}" aria-label="${yes?'取消收藏':'收藏'}《${esc(e.title)}》" title="${yes?'取消收藏':'收藏'}" aria-pressed="${yes}">${ic('saved',18)}</button>`
}
function entryLink(e){
 return e.url?'href="'+esc(e.url)+'" '+external+' title="在新标签页打开"':'href="#/'+esc(e.id)+'"';
}
function entryName(e){
 return esc(e.title)+(e.url?'<span class="out-icon">'+ic('out',15)+'<span class="pixeltext">（在新标签页打开）</span></span>':'');
}
function rows(items,home){
 return items.map(e=>`<div class="row"><a class="entry" ${e.type==='tools'?'id="tool-'+esc(e.id)+'" ':''}${entryLink(e)}><time>${e.date}</time>
 <span class="category">${ic(e.type,18)}${sections[e.type]}</span><span class="entry-title">${entryName(e)}</span><span class="row-tag">${!home&&e.type==='lab'?e.status:e.tag}</span></a>${bookmark(e)}</div>`).join('')||`<div class="empty">${ic('saved',28)}<h3>还没有收藏</h3><p>点击内容右侧的书签，就能在这台设备上找到它。</p></div>`
}
function renderList(){
 const home=current==='home';
 if(current==='videos')updateGallery();
 else{
 const source=home&&filter==='saved'?catalog:entries;
 // 首页默认只列站内更新，切到工具箱或收藏后也能打开外部工具。
 const list=source.filter(e=>!(home&&filter==='all'&&e.url)&&(home||e.type===current)&&(filter==='all'||(filter==='saved'?saved.has(e.id):e.type===filter)));
 $('#posts').innerHTML=rows(list,home);
 }
 $$('[data-filter]').forEach(x=>x.setAttribute('aria-pressed',filter===x.dataset.filter));
}
function archive(id){
 const tabs=id==='home'?{all:'全部',notes:sections.notes,lab:'副业实验',tools:'工具箱'}:{all:'全部'};
 const names={home:'最近更新',lab:'实验记录',notes:'全部'+sections.notes,tools:'全部工具'};
 return `<section class="wrap archive"><div class="list-bar"><h2>${mark}${names[id]}</h2>
 <div class="filters">${Object.entries(tabs).map(([k,v])=>`<button data-filter="${k}">${v}</button>`).join('')}<button aria-label="我的收藏" title="我的收藏" data-filter="saved">${ic('saved',17)}<span>收藏</span></button></div></div>
 <div id="posts" aria-live="polite"></div></section>`
}
function back(id){return `<a class="back" href="${pathFor(id)}" data-back="${id}">${ic('back',18)}${sections[id]}</a>`}
function related(e){
 const next=mapID[e.next];
 return `<aside class="related"><span>${mark}${next.type==='tools'?'试试相关工具':'接着读'}</span><a ${entryLink(next)}><strong>${entryName(next)}</strong>${next.intro}</a></aside>`
}
function article(e){
 return `<section class="reading wrap"><div class="read-progress"></div><div class="reading-bar">${back(e.type)}${bookmark(e)}</div>
 <article><div class="where">${ic(e.type)} ${e.status||e.tag} <span class="slash">/</span><time>${e.date}</time></div>
 <h1>${e.title}</h1>${e.body.map(s=>s.startsWith('##')?`<h2>${s.slice(2)}</h2>`:s[0]==='>'?`<blockquote>${s.slice(1)}</blockquote>`:`<p>${s}</p>`).join('')}</article>${related(e)}</section>`
}
const aboutSearch={
 id:'about',type:'about',title:sections.about,
 intro:'关于本站 关注我 社交账号 二维码 扫码 使用说明 B站 微信视频号 '+profiles.map(p=>[p.name,p.handle,p.copyLabel,p.code,p.app,p.icon].join(' ')).join(' ')
};
function about(){
 return `<section class="wrap about-page">
 <div class="about-head">
  <div><h1>${sections.about}<span class="cursor"></span></h1>
  <p>你好，我是阿川。平时写代码，也录 AI 教程。<br>这里有我的${sections.notes}、副业实验，还有我参与开发的<a href="#/products">产品</a>和小工具。</p></div>
  <div class="signal" aria-hidden="true"><i></i><img src="./alien.svg" alt="" width="65" height="55"><i></i></div>
 </div>
 ${accountCards()}
 <div class="bio">
  <h2>${mark}从哪开始</h2>
  <div>
   <p>第一次来，可以翻翻我的<a href="#/notes">${sections.notes}</a>，或是看一期<a href="#/videos">视频</a>。如果你也想录口播，可以先看看<a href="#/lab">副业实验</a>里的时间安排，再去<a href="#/tools">工具箱</a>估算稿子时长、打开提词器。</p>
   <p>想歇一会儿，回<a href="#/">首页</a>摸摸屋顶上的小猫，或者点开右上角的手柄，接住几颗星星。</p>
  </div>
  <h2>${mark}使用说明</h2>
  <div>
   <p><b>快速搜索</b>点右上角的放大镜，或按 Command + K / Ctrl + K，就能搜索文章、产品、工具、视频和社交账号。</p>
   <p><b>本机保存</b>收藏、稿子和游戏最高分保存在当前浏览器里，不会自动同步。清理浏览器数据前，请另存重要稿件。</p>
   <p><b>图片处理</b>照片在浏览器内裁切和导出，不会上传到服务器。</p>
   <p hidden><b>访问统计</b>经你允许，本站会使用百度统计了解访问来源、热门页面和功能点击情况。拒绝不影响使用。<button data-stats-settings>修改统计设置</button></p>
  </div>
 </div></section>`
}
let lastPath='',pos={},backPath=null;
if('scrollRestoration' in history)history.scrollRestoration='manual';
function render(){
 // 旧收藏和分享链接直接定位到合并后的页面，不增加返回记录。
 if(location.hash==='#/follow')history.replaceState(history.state,'','#/about');
 if(mapID[location.hash.slice(2)]?.url)history.replaceState(history.state,'','#/tools');
 const id=location.hash.slice(2)||'home';
 if(!Object.hasOwn(mapID,id)&&!Object.hasOwn(sections,id)){location.replace('#/');return}
 if(modal.open)hideDialog();toggleMenu(false);
 pos[current]=window.scrollY;
 cleanup();cleanup=()=>{};
 const e=mapID[id], section=e?.type||id;
 const from=current;
 if(e&&!mapID[current])backPath=current;
 const returning=mapID[from]&&backPath===id;
 if(!e&&!returning)filter='all';
 current=id;
 $$('[data-nav]').forEach(a=>{if(a.dataset.nav===section)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
 document.title=(id==='home'?siteName:(e?.title||sections[id])+' · '+siteName);
 if(e){
  main.innerHTML=e.type==='videos'?watch(e):e.type==='tools'?toolPage(e):article(e);
  if(e.type==='tools')mountTool(e);
  else if(e.type!=='videos'){let progress=$('.read-progress');const move=()=>progress.style.transform='scaleX('+Math.min(1,scrollY/Math.max(1,$('article').getBoundingClientRect().height-200))+')';window.addEventListener('scroll',move);cleanup=()=>window.removeEventListener('scroll',move)}
 }else if(id==='about'){main.innerHTML=about()}
 else if(id==='products'){main.innerHTML=productGallery()}
 else if(id==='videos'){main.innerHTML=videoGallery();renderList()}
 else{
  main.innerHTML=buildHero(id)+(id==='home'?videoShelf():'')+archive(id);
  renderList();mountSky();if(id==='tools')mountMini();if(id==='lab')mountCalc();
 }
 if(e&&backPath&&(e.type!=='videos'||['home','videos'].includes(backPath))){let a=$('[data-back]');if(a){a.href=pathFor(backPath);a.innerHTML=ic('back',18)+sections[backPath]}}
 tick();window.scrollTo({top:returning?pos[id]||0:0,behavior:'instant'});
 if(lastPath)main.focus({preventScroll:true});
 lastPath=id;
}
window.addEventListener('hashchange',render);
function topOfPage(){window.scrollTo({top:0,behavior:reduced.matches?'instant':'smooth'})}
document.addEventListener('click',ev=>{
 const b=ev.target.closest('button,a');
 if(menuOpen&&!ev.target.closest('.menu-link'))toggleMenu(false);
 if(!b)return;
 if(b.matches('a[href^="#/"]')){if(modal.open)hideDialog();if(b.hash===location.hash||(!location.hash&&b.hash==='#/')){ev.preventDefault();topOfPage()}return}
 if(b.dataset.filter){filter=b.dataset.filter;renderList()}
 if(b.dataset.save){
  const id=b.dataset.save;if(saved.has(id))saved.delete(id);else saved.add(id);
  const ok=storage.save('bookmarks',[...saved]);
  const holder=b.parentElement;
  if(filter==='saved'&&$('#posts'))renderList();
  $$('[data-save]').filter(node=>node.dataset.save===id).forEach(node=>node.outerHTML=bookmark(mapID[id]));
  if(holder.isConnected)$('.bookmark',holder)?.focus({preventScroll:true});
  notice(!ok?'仅在本次浏览中保存':saved.has(id)?'已收藏到这台设备':'已取消收藏');
 }
 switch(b.dataset.act){
  case 'search':openSearch();break;
  case 'menu':toggleMenu(!menuOpen);break;
  case 'game':openGame();break;
  case 'close':hideDialog();break;
  case 'top':topOfPage();break;
  case 'random':{
   const pool=entries.filter(e=>!e.url&&(current==='home'||e.type==='notes')&&e.id!==randomPrev);
   randomPrev=pool[Math.floor(Math.random()*pool.length)].id; location.hash='/'+randomPrev;break;
  }
 }
});
function hideDialog(){
 modalCleanup();modalCleanup=()=>{};modal.close();modal.innerHTML='';document.body.classList.remove('locked')
}
function openDialog(inner,kind,label){
 if(modal.open)hideDialog();
 toggleMenu(false);modal.className=kind;modal.setAttribute('aria-label',label);modal.innerHTML=inner;modal.showModal();document.body.classList.add('locked');
}
modal.addEventListener('cancel',e=>{e.preventDefault();hideDialog()});
modal.addEventListener('click',e=>{if(e.target===modal&&!(e.clientX>modal.getBoundingClientRect().left&&e.clientX<modal.getBoundingClientRect().right&&e.clientY>modal.getBoundingClientRect().top&&e.clientY<modal.getBoundingClientRect().bottom))hideDialog()});
const closeBtn=`<button class="iconbtn" data-act="close" aria-label="关闭">${ic('close')}</button>`;
function openSearch(){
 openDialog(`<div class="query">${ic('search',23)}<input id="query" placeholder="搜索视频、${sections.notes}、实验、产品和工具…" aria-label="搜索关键词" autocomplete="off" autofocus>${closeBtn}</div><div id="hits"></div><div class="tips">上下键选择　 Enter 打开　 Esc 关闭</div>`,'palette','全站搜索');
 const input=$('#query');let index=0, links=[];
 function select(i){
  if(!links.length)return;
  index=(i+links.length)%links.length;
  links.forEach((a,j)=>a.classList.toggle('picked',j===index));links[index].scrollIntoView({block:'nearest'})
 }
 function find(){
  const q=input.value.toLowerCase().trim().split(/\s+/);
  const candidates=q[0]?[...productSearch,aboutSearch,...catalog]:[...catalog,...productSearch,aboutSearch];
  const results=candidates.filter(e=>q.every(w=>[e.title,e.tag,e.tag?.replaceAll(' ',''),sections[e.type],e.intro,...(e.body||[])].join(' ').toLowerCase().includes(w)));
  $('#hits').innerHTML=results.map(e=>`<a ${entryLink(e)}>${ic(e.type)}<span>${entryName(e)}</span><small>${e.type==='about'?'个人介绍与账号':sections[e.type]}</small></a>`).join('')||'<div class="empty">没有匹配的内容，换个词试试。</div>';
  links=$$('#hits a');select(0)
 }
 input.oninput=find;input.onkeydown=ev=>{if(ev.isComposing)return;if(ev.key==='ArrowUp'||ev.key==='ArrowDown'){ev.preventDefault();select(index+(ev.key==='ArrowUp'?-1:1))}if(ev.key==='Enter')links[index]?.click()};
 find();input.focus()
}
window.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&menuOpen)toggleMenu(false);
 if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();if(modal.open)hideDialog();else openSearch()}
});

