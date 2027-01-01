'use strict';
Object.assign(icons,{
 products:'<path d="m12 2 9 5v10l-9 5-9-5V7zM3 7l9 5 9-5m-9 5v10M7.5 4.5l9 5"/>',
 videos:'<rect x="2" y="4" width="20" height="16" rx="3"/><path d="M10 9l5 3-5 3z" fill="currentColor"/>',
 arrow:'<path d="M3 12h17m-7-7 7 7-7 7"/>',
 out:'<path d="M5 19 19 5M6 5h13v13"/>',
 copy:'<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M15 4V3H3v12h1"/>',
 qr:'<path d="M3 3h7v7H3zm11 0h7v7h-7zM3 14h7v7H3zM14 14h3v3h4m-7 3v1m7 0h-2m2-7h-.1"/>',
 bilibili:'<rect x="2" y="6" width="20" height="15" rx="4" stroke-width="2.3"/><path d="m7 2 4 4m6-4-4 4M8 12v3m8-3v3" stroke-width="2.5"/>',
 channels:'<path stroke-width="2.1" d="M12 12C8.8 6 7.1 3.3 5.1 3.3c-5.4 0-1.8 17.4 1.5 17.4 1.9 0 3.4-5.1 5.4-8.7S16.9 3.3 18.9 3.3c5.4 0 1.8 17.4-1.5 17.4-1.9 0-3.4-5.1-5.4-8.7Z"/>',
 douyin:'<path fill="currentColor" stroke="none" d="M13 2h3.5c.3 3 1.9 4.9 5.1 5.1v3.6a9.7 9.7 0 0 1-5.1-1.6v6.5A6.6 6.6 0 1 1 11 9.1v3.8a2.96 2.96 0 1 0 2 2.8Z"/>',
 xiaohongshu:'<text x="12" y="15" fill="currentColor" stroke="none" text-anchor="middle" font-size="8" font-weight="900" letter-spacing="-.4">小红书</text>'
});
const external='target="_blank" rel="noopener noreferrer"';
// 产品简介、直达链接和全站搜索共用同一份产品资料。
const productSearch=products.map(p=>({
 id:'products',type:'products',title:p.title+' · '+p.tag,tag:p.tag,
 intro:['产品展示',p.intro,p.detail,p.url,...p.categories.map(([label])=>label)].join(' ')
}));
function productLogo(p){
 return `<img class="product-logo" src="./${esc(p.icon)}" width="56" height="56" alt="">`;
}
function productLink(p){
 return `<a class="btn visit-product" href="${esc(p.url)}" ${external}>打开${esc(p.title)} ${ic('out',16)}</a>`;
}
function productSpotlight(){
 const p=products[0];
 if(!p)return '';
 return `<section class="wrap spotlight" aria-label="产品展示">
  <a class="spotlight-info" href="#/products">
   ${productLogo(p)}
   <div><h2>${esc(p.title)}<span>${esc(p.tag)}</span></h2><p>${esc(p.intro)}</p></div>
   <span class="more">产品详情 ${ic('arrow',17)}</span>
  </a>
  ${productLink(p)}
 </section>`;
}
function productPreview(p){
 const browse=esc(new URL('browse',p.url).href);
 return `<div class="product-preview">
  <div class="product-address"><i aria-hidden="true"></i>${esc(new URL(p.url).hostname)}</div>
  <div class="product-window">
   <img class="product-sky" src="./${esc(p.scene)}" width="520" height="170" alt="">
   <form action="${browse}" method="get" ${external} role="search" aria-label="在${esc(p.title)}搜索资源">
    ${ic('search',19)}
    <input type="search" name="q" required maxlength="100" autocomplete="off" placeholder="在${esc(p.title)}搜资源" aria-label="资源关键词">
    <button type="submit">搜索 ${ic('out',14)}</button>
   </form>
   <div class="product-categories">${p.categories.map(([label,id])=>`<a href="${browse}?category=${encodeURIComponent(id)}" ${external}>${esc(label)}</a>`).join('')}</div>
  </div>
 </div>`;
}
function productGallery(){
 return `<section class="wrap gallery product-gallery">
  <h1>产品展示<span class="cursor"></span></h1>
  ${products.map((p,i)=>`<article class="showcase">
   <div class="product-info">
    <div class="product-name">${productLogo(p)}<h2>${esc(p.title)}</h2></div>
    <p class="product-type">${esc(p.tag)}</p>
    <p class="product-detail">${esc(p.detail)}</p>
    <div class="product-actions">
     ${productLink(p)}
     <button class="more" data-copy-product="${i}" aria-label="复制${esc(p.title)}链接">${ic('copy',16)}复制链接</button>
    </div>
   </div>
   ${productPreview(p)}
  </article>`).join('')}
 </section>`;
}
function coverImage(v,index,kind){
 const priority=kind!=='related'&&index<featuredCount;
 const waitForScroll=kind==='gallery'&&!priority&&'IntersectionObserver' in window;
 const policy=priority?'loading="eager" fetchpriority="high"':'loading="lazy"';
 const attr=waitForScroll?'data-src':'src';
 return `<img width="672" height="378" ${policy} decoding="async" ${attr}="${coverURL(v)}" alt="">`
}
function videoTiles(items,kind){
 return items.map((v,i)=>`<div class="clip">
 <a class="clip-link" href="#/${v.id}" aria-label="播放《${esc(v.title)}》">
  <div class="clip-art">${coverImage(v,i,kind)}
   <span class="clip-play">${ic('play',14)}</span><span class="runtime">${v.duration}</span></div>
  <h3>${esc(v.title)}</h3>
 </a>
 <div class="clip-meta"><span>${esc(v.tag)}</span><time datetime="${v.date.replaceAll('.','-')}">${v.date}</time>${bookmark(v)}</div>
 </div>`).join('');
}
function videoShelf(){
 if(!videos.length)return '';
 return `<section class="wrap shelf"><div class="list-bar"><h2>${mark}最新视频</h2>
 <a class="more" href="#/videos">全部视频 ${ic('arrow',18)}</a></div>
 <div class="clip-grid">${videoTiles(videos.slice(0,featuredCount),'shelf')}</div></section>`
}
function videoGallery(){
 const tags=Array.from(new Set(videos.map(v=>v.tag)));
 return `<section class="wrap gallery">
 <div class="gallery-head"><h1>我的视频<span class="cursor"></span></h1>
 <a class="more" href="${biliSpace}/upload/video" ${external}>${ic('bilibili',19)} B 站全部投稿 ${ic('out',15)}</a></div>
 <div class="filters video-filters"><button data-filter="all">全部</button>${tags.map(t=>`<button data-filter="${esc(t)}">${esc(t)}</button>`).join('')}
 <button data-filter="saved" title="视频收藏" aria-label="视频收藏">${ic('saved',16)}<span>收藏</span></button></div>
 <div id="posts" aria-live="polite"></div></section>`
}
function updateGallery(){
 // 筛选时先取消上个列表的观察，离开本页时由路由调用同一个清理函数。
 cleanup();
 cleanup=()=>{};
 const items=videos.filter(v=>filter==='all'||(filter==='saved'?saved.has(v.id):v.tag===filter));
 $('#posts').innerHTML=items.length?`<div class="clip-grid">${videoTiles(items,'gallery')}</div>`:
 `<div class="empty">${ic('saved',27)}<h3>${filter==='saved'?'还没有收藏视频':'更多视频见 B 站'}</h3>
 ${filter==='saved'?'<p>点击视频下方的书签，留着下次看。</p>':''}</div>`;
 const pending=$$('#posts img[data-src]');
 if(!pending.length)return;
 const observer=new IntersectionObserver(entries=>{
  for(const entry of entries){
   const image=entry.target;
   if(!entry.isIntersecting||!image.isConnected)continue;
   observer.unobserve(image);
   image.src=image.dataset.src;
   image.removeAttribute('data-src');
  }
 },{rootMargin:'260px 0px'});
 pending.forEach(img=>observer.observe(img));
 cleanup=()=>observer.disconnect();
}
function watch(v){
 const original='https://www.bilibili.com/video/'+v.bv+'/';
 const player='https://player.bilibili.com/player.html?bvid='+v.bv+'&amp;autoplay=1&amp;danmaku=0&amp;poster=1';
 const others=videos.filter(x=>x!==v).sort((a,b)=>Number(b.tag===v.tag)-Number(a.tag===v.tag)).slice(0,3);
 return `<section class="wrap watch">
 <div class="reading-bar">${back('videos')}<a class="more" href="${original}" ${external}>去 B 站看 ${ic('out',16)}</a></div>
 <div class="screen"><iframe title="${esc(v.title)}" src="${player}" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div>
 <div class="watch-info"><h1>${esc(v.title)}</h1><div class="watch-details"><span>${esc(v.tag)}　${v.date}　${v.duration}</span>
 <div><button class="iconbtn" data-act="share-video" aria-label="复制视频链接" title="复制视频链接">${ic('link',19)}</button>${bookmark(v)}</div></div>
 <div class="creator"><a href="${biliSpace}" ${external}>${ic('bilibili',22)} 阿川Next ${ic('out',14)}</a>
 <a class="more" href="#/about">${sections.about} ${ic('arrow',16)}</a></div></div>
 ${others.length?`<h2>${mark}接着看</h2><div class="clip-grid">${videoTiles(others,'related')}</div>`:''}</section>`;
}
function accountCards(){
 return `<div class="accounts" role="group" aria-label="社交账号">${profiles.map((p,index)=>`<section class="account">
 <div class="account-top">
  <div class="account-info">
   <div class="account-brand"><div class="account-icon ${p.icon}">${ic(p.icon,28)}</div>
    <div><h2>${esc(p.name)}</h2><span>${esc(p.handle)}</span></div>
   </div>
   <p>${p.url?`<a href="${esc(p.url)}" ${external} aria-label="打开${esc(p.name)}主页">${esc(p.copyLabel)} ${esc(p.code)} ${ic('out',15)}</a>`:
    p.code===p.handle?`用${esc(p.app)}扫一扫`:`${esc(p.copyLabel)} ${esc(p.code)}`}</p>
  </div>
  <button class="qr-open" data-qr="${index}" title="放大二维码" aria-label="放大${esc(p.name)}二维码" aria-haspopup="dialog">
   <img class="${p.icon}" src="${esc(p.preview||p.qr)}" alt="" width="112" height="112" decoding="async">
  </button>
 </div>
 <div class="account-links">
  <button class="more scan" data-qr="${index}" aria-label="扫码关注${esc(p.name)}" aria-haspopup="dialog">${ic('qr',18)}扫码关注</button>
  <button class="more" data-copy-profile="${index}" title="${esc(p.code)}">${ic('copy',16)}复制${p.copyLabel==='UID'?' UID':esc(p.copyLabel)}</button>
 </div>
 </section>`).join('')}</div>`;
}
function showQR(p){
 openDialog(`<div class="qr-panel"><div>${ic(p.icon,25)}<strong>${esc(p.name)}</strong>${closeBtn}</div>
 <img class="${p.icon}" src="${esc(p.preview||p.qr)}" alt="${esc(p.handle)}的${esc(p.name)}主页二维码" width="288" height="288">
 <h3>${esc(p.handle)}</h3><p>用${esc(p.app)}扫一扫，或保存后从相册识别</p>
 <a class="btn primary" href="${esc(p.qr)}" download="${esc(p.handle)}-${esc(p.name)}.webp">${ic('download',18)}保存二维码</a>
 </div>`,'qr-modal',p.name+'二维码');
 // 先展示缓存中的预览，原图加载完整后再切换。关闭或切换弹窗时不影响下一张。
 if(p.preview){
  const shown=$('.qr-panel img',modal);
  const full=new Image();
  full.onload=()=>{if(shown.isConnected)shown.src=p.qr};
  full.src=p.qr;
 }
}
async function copyValue(value,what){
 try{await navigator.clipboard.writeText(value);notice(what+'已复制')}
 catch{openDialog(`<div class="copy-panel"><div>选择并复制${esc(what)}${closeBtn}</div><input aria-label="${esc(what)}" readonly value="${esc(value)}"></div>`,'copy-modal','手动复制');$('input',modal).select()}
}
document.addEventListener('click',event=>{
 const b=event.target.closest('button');if(!b)return;
 if(b.hasAttribute('data-copy-product'))copyValue(products[b.dataset.copyProduct].url,'链接');
 if(b.hasAttribute('data-qr'))showQR(profiles[b.dataset.qr]);
 if(b.hasAttribute('data-copy-profile')){
  const p=profiles[b.dataset.copyProfile];copyValue(p.code,p.copyLabel);
 }
 if(b.dataset.act==='share-video')copyValue(location.origin+location.pathname+location.hash,'链接');
});
