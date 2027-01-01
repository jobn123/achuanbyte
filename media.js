'use strict';
Object.assign(icons,{
 videos:'<rect x="2" y="4" width="20" height="16" rx="3"/><path d="M10 9l5 3-5 3z" fill="currentColor"/>',
 follow:'<circle cx="9" cy="8" r="4"/><path d="M2 21a7 7 0 0 1 14 0m3-14v6m-3-3h6"/>',
 arrow:'<path d="M3 12h17m-7-7 7 7-7 7"/>',
 out:'<path d="M5 19 19 5M6 5h13v13"/>',
 copy:'<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M15 4V3H3v12h1"/>',
 qr:'<path d="M3 3h7v7H3zm11 0h7v7h-7zM3 14h7v7H3zM14 14h3v3h4m-7 3v1m7 0h-2m2-7h-.1"/>',
 bilibili:'<rect x="2" y="6" width="20" height="15" rx="4" stroke-width="2.3"/><path d="m7 2 4 4m6-4-4 4M8 12v3m8-3v3" stroke-width="2.5"/>',
 github:'<path d="M9 22v-4c-4 1-4-2-6-2m12 6v-3c0-1-.3-2-1-2.5 3.5-.6 6-2 6-6 0-1.5-.5-2.6-1.5-3.6.3-1.4.4-2.5 0-3.9-1.6 0-3.4 1.1-4.2 1.6a12 12 0 0 0-4.6 0C8.9 4.1 7.1 3 5.5 3c-.4 1.4-.3 2.5 0 3.9C4.5 7.9 4 9 4 10.5c0 4 2.5 5.4 6 6-.7.5-1 1.5-1 2.5"/>'
});
const external='target="_blank" rel="noopener noreferrer"';
const followSearch={id:'follow',type:'follow',title:'关注我',intro:profiles.map(p=>p.name+' '+p.handle+' '+p.code).join(' ')+' B站 bilibili'};
function videoTiles(items){
 return items.map(v=>`<div class="clip">
 <a class="clip-link" href="#/${v.id}" aria-label="播放《${esc(v.title)}》">
  <div class="clip-art"><img width="672" height="378" loading="lazy" decoding="async" src="./covers/${v.bv}.webp" alt="">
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
 <div class="clip-grid">${videoTiles(videos.slice(0,3))}</div></section>`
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
 const items=videos.filter(v=>filter==='all'||(filter==='saved'?saved.has(v.id):v.tag===filter));
 $('#posts').innerHTML=items.length?`<div class="clip-grid">${videoTiles(items)}</div>`:
 `<div class="empty">${ic('saved',27)}<h3>${filter==='saved'?'还没有收藏视频':'更多视频见 B 站'}</h3>
 ${filter==='saved'?'<p>点击视频下方的书签，留着下次看。</p>':''}</div>`;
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
 <a class="more" href="#/follow">关注我 ${ic('arrow',16)}</a></div></div>
 ${others.length?`<h2>${mark}接着看</h2><div class="clip-grid">${videoTiles(others)}</div>`:''}</section>`;
}
function followPage(){
 return `<section class="wrap follow-page">
 <div class="follow-head"><div><h1>关注我<span class="cursor"></span></h1>
 <p>在你常用的平台，看看我最近在做什么。</p></div>
 <div class="signal" aria-hidden="true"><i></i><img src="./alien.svg" alt="" width="65" height="55"><i></i></div></div>
 <div class="accounts">${profiles.map((p,index)=>`<section class="account">
 <div class="account-top"><div class="account-icon ${p.icon}">${ic(p.icon,28)}</div>
 <div><h2>${esc(p.name)}</h2><span>${esc(p.handle)}</span></div>
 ${p.qr?`<button class="qr-open" data-qr="${index}" title="放大二维码" aria-label="放大${esc(p.name)}二维码"><img src="${esc(p.qr)}" alt="" width="86" height="86"></button>`:''}</div>
 <p>${esc(p.description)}</p>
 <div class="account-links">${p.url?`<a class="btn primary" href="${esc(p.url)}" ${external}>打开主页 ${ic('out',16)}</a>`:''}
 ${p.qr?`<button class="more" data-qr="${index}">${ic('qr',17)}扫码关注</button>`:''}
 <button class="more" data-copy-profile="${index}" title="${esc(p.detail)}">${ic('copy',16)}复制${p.icon==='bilibili'?' UID':'账号'}</button></div>
 </section>`).join('')}</div>
 <div class="next-links"><a class="more" href="#/videos">${ic('videos')} 看我的视频 ${ic('arrow',16)}</a>
 <a class="more" href="#/about">关于本站 ${ic('arrow',16)}</a></div></section>`;
}
function showQR(p){
 openDialog(`<div class="qr-panel"><div>${ic(p.icon,23)}<strong>${esc(p.name)}</strong>${closeBtn}</div>
 <img src="${esc(p.qr)}" alt="${esc(p.name)}主页二维码" width="256" height="256">
 <h3>${esc(p.handle)}</h3><p>${p.icon==='bilibili'?esc(p.detail)+' · ':''}用手机扫码打开主页</p></div>`,'qr-modal',p.name+'二维码');
}
async function copyValue(value,what){
 try{await navigator.clipboard.writeText(value);notice(what+'已复制')}
 catch{openDialog(`<div class="copy-panel"><div>选择并复制${esc(what)}${closeBtn}</div><input aria-label="${esc(what)}" readonly value="${esc(value)}"></div>`,'copy-modal','手动复制');$('input',modal).select()}
}
document.addEventListener('click',event=>{
 const b=event.target.closest('button');if(!b)return;
 if(b.hasAttribute('data-qr'))showQR(profiles[b.dataset.qr]);
 if(b.hasAttribute('data-copy-profile')){
  const p=profiles[b.dataset.copyProfile];copyValue(p.code,p.icon==='bilibili'?'UID':'账号');
 }
 if(b.dataset.act==='share-video')copyValue(location.origin+location.pathname+location.hash,'链接');
});
