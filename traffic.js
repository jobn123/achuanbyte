'use strict';
// 在路由完成首次渲染后执行。使用百度统计的手动 PV 模式，后台不要再启用自动 SPA 统计。
(()=>{
 const source=document.currentScript?.dataset.baiduSrc||document.querySelector('script[data-baidu-src]')?.dataset.baiduSrc;
 if(!/^https:\/\/hm\.baidu\.com\/hm\.js\?[a-f0-9]{32}$/i.test(source)||!['achuanbyte.cn','www.achuanbyte.cn'].includes(location.hostname))return;

 const panel=$('#analytics-choice');
 const pref='analytics';
 let consent=storage.read(pref,null),started=false,previous='';
 function send(...args){
  if(consent!==true||!started)return;
  try{window._hmt.push(args)}catch{/* 统计服务不可用时不打断浏览 */}
 }
 function page(){
  const settings=$('[data-stats-settings]');
  if(settings){
   settings.closest('p').hidden=false;
   settings.textContent=consent===true?'已允许，修改设置':consent===false?'已拒绝，修改设置':'选择是否允许';
  }
  // 只对已解析的本站内容计数，不拼接查询参数、原始哈希或表单内容。
  if(!lastPath||!started||consent!==true||lastPath===previous)return;
  previous=lastPath;
  send('_trackPageview',lastPath==='home'?'/':'/'+lastPath);
 }
 function start(){
  if(started||consent!==true)return;
  window._hmt=window._hmt||[];
  started=true;
  send('_setAutoPageview',false);
  page();
  const hm=document.createElement('script');
  hm.async=true;
  hm.src=source;
  hm.onerror=()=>{
   started=false;
   console.warn('百度统计脚本加载失败，本站功能不受影响。');
  };
  hm.onload=()=>{
   // 仅输出初始化状态，方便站长排查第三方脚本被拦截或未生效的问题。
   if(window._hmt?.push===Array.prototype.push)console.warn('百度统计脚本未接管事件队列。');
   else console.debug('百度统计脚本已初始化。');
  };
  document.head.append(hm);
 }
 function choose(next,save){
  if(save)storage.save(pref,next);
  consent=next;
  panel.hidden=true;
  if(next)start();
  else if(started){
   // 让已运行的第三方脚本随文档卸载；本机选择保留到下次修改。
   started=false;
   location.reload();
   return;
  }
  page();
 }
 panel.hidden=consent!==null;
 panel.addEventListener('click',event=>{
  const button=event.target.closest('[data-allow-stats]');
  if(button)choose(button.dataset.allowStats==='yes',true);
 });
 window.addEventListener('storage',event=>{
  if(event.key==='achuan-next.'+pref||event.key===null){
   const value=storage.read(pref,null);
   if(value!==consent){choose(value,false);panel.hidden=value!==null}
  }
 });
 window.addEventListener('hashchange',page);
 document.addEventListener('click',event=>{
  const el=event.target.closest('button,a');
  if(!el)return;
  if(el.hasAttribute('data-stats-settings')){
   panel.hidden=false;
   $('button',panel).focus({preventScroll:true});
   return;
  }
  if(!started||consent!==true)return;
  if(el.hasAttribute('data-qr')){
   const account=profiles[el.dataset.qr];
   if(account)send('_trackEvent','社交账号','查看二维码',account.name);
   return;
  }
  if(!el.matches('a[href]'))return;
  const product=products.find(p=>el.href===p.url||el.href.startsWith(p.url+'browse?category='));
  if(product){
   send('_trackEvent','产品',el.href===product.url?'打开主页':'打开分类',product.title);
   return;
  }
  const tool=entries.find(item=>item.type==='tools'&&(item.url?item.url===el.href:pathFor(item.id)===el.getAttribute('href')));
  if(tool)send('_trackEvent','工具箱','打开工具',tool.title);
 },true);
 document.addEventListener('submit',event=>{
  if(!started||consent!==true||!event.target.matches('.product-window form'))return;
  const product=products.find(p=>new URL('browse',p.url).href===event.target.action);
  if(product)send('_trackEvent','产品','搜索资源',product.title);
 });
 start();
 page();
})();
