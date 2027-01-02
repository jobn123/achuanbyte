'use strict';
const clamp=(n,min,max)=>Math.max(min,Math.min(max,n));
function miniTool(){
 return `<div class="panel mini"><div class="panel-head"><span>${ic('speaker',22)}试一试</span><a class="iconbtn" href="#/prompter" aria-label="进入完整提词器">${ic('expand')}</a></div><div class="mini-lines"></div>
 <div class="controlbar"><button class="round" id="try" aria-label="播放示例">${ic('play')}</button><input id="seek" type="range" min="0" max="100" value="0" aria-label="进度"><button id="speed" title="切换语速">1.0×</button><button id="font" aria-label="切换字号">Aa</button></div></div>`
}
function mountMini(){
 const lines=demoText.split('\n'),area=$('.mini-lines'),play=$('#try'),seek=$('#seek');
 let pos=1,run=false,speed=1,last,raf,large=false;
 seek.max=lines.length-1;
 function update(){
  area.innerHTML=[-1,0,1].map(d=>`<div class="${d===0?'spoken':''}">${d===0?ic('play',19):''}${lines[pos+d]||''}</div>`).join('');
  seek.value=pos;seek.style.setProperty('--pct',pos/+seek.max*100+'%');
 }
 const pause=()=>{run=false;play.innerHTML=ic('play');play.setAttribute('aria-label','播放示例');cancelAnimationFrame(raf)};
 function step(t){
  if(t-last>2100/speed){
   last=t;
   if(pos===+seek.max){pause();return}
   pos++;update()
  }
  raf=requestAnimationFrame(step)
 }
 play.onclick=()=>{if(run){pause();return}if(pos===+seek.max){pos=0;update()}run=true;last=performance.now();play.innerHTML=ic('pause');play.setAttribute('aria-label','暂停');raf=requestAnimationFrame(step)};
 seek.oninput=()=>{pos=+seek.value;last=performance.now();update()};
 $('#speed').onclick=e=>{speed=speed===2?.5:speed+.5;e.currentTarget.textContent=speed.toFixed(1)+'×'};
 $('#font').onclick=()=>{large=!large;area.classList.toggle('large',large)};
 update();cleanup=pause;
}
function labCalc(){
 return `<div class="panel calc"><div class="panel-head"><span>${ic('time')} 一条视频要花多久？</span><button class="iconbtn" id="resetCalc" aria-label="重置示例">${ic('reset')}</button></div>
 <div class="calc-inner">${['选题','写稿','拍摄','剪辑'].map((v,i)=>`<label>${v}<input type="range" min="0" max="180" step="5" value="${[10,30,20,60][i]}"><output></output></label>`).join('')}</div>
 <div class="calc-tail"><span>可调整的时间示例</span><strong id="total"></strong></div></div>`
}
function mountCalc(){
 const ranges=$$('.calc input');
 function update(){
  let sum=0;
  ranges.forEach(el=>{sum+=+el.value;el.style.setProperty('--pct',el.value/1.8+'%');el.nextElementSibling.textContent=el.value+' 分钟'});
  $('#total').textContent=(sum>=60?Math.floor(sum/60)+' 小时 ':'')+((sum%60)||!sum?sum%60+' 分钟':'')
 }
 ranges.forEach(el=>el.oninput=update);
 $('#resetCalc').onclick=()=>{ranges.forEach(el=>el.value=el.defaultValue);update()};update()
}
const draft=()=>storage.read('speech',demoText);
const chars=s=>(s.match(/[A-Za-z0-9]+(?:['’-][A-Za-z0-9]+)*|[\p{L}\p{N}]/gu)||[]).length;
function toolPage(e){
 return `<section class="wrap tool"><div class="reading-bar">${back('tools')}${bookmark(e)}</div><h1>${e.title}</h1><p class="summary">${e.intro}</p>
 <div id="desk"></div><div class="inline tool-other">${entries.filter(v=>v.type==='tools'&&v.id!==e.id).map(v=>`<a ${entryLink(v)}>${entryName(v)}</a>`).join('')}</div></section>`;
}
function mountTool(e){
 if(e.id==='cover')return cropper();
 const speak=e.id==='prompter';
 $('#desk').innerHTML=`<div class="workarea"><div class="panel editor"><div class="panel-head"><span>${ic('notes')}口播稿</span><button class="clear" id="clearDraft">清空</button></div><textarea id="speech" aria-label="口播稿" placeholder="在这里输入或粘贴稿子…" spellcheck="false"></textarea><div class="hint" id="draftStatus"></div></div>
 ${speak?promptScreen():durationPanel()}</div>`;
 const input=$('#speech');input.value=draft();
 const sync=speak?mountPrompt(input):mountDuration(input);
 let last='';
 function change(){
  const ok=storage.save('speech',input.value);
  $('#draftStatus').textContent=chars(input.value)+' 字 · '+(ok?'稿件保存在此浏览器，两款口播工具共用':'浏览器无法保存稿件');
  $('#clearDraft').textContent=input.value?'清空':last?'撤销清空':'示例稿';sync()
 }
 $('#clearDraft').onclick=()=>{if(input.value){last=input.value;input.value=''}else{input.value=last||demoText;last=''}change();input.focus()};
 input.oninput=change;change();
}
function promptScreen(){
 return `<div class="panel prompt"><div class="panel-head"><span>${ic('speaker')}跟读</span><div class="inline"><button id="mirror" class="iconbtn" title="水平镜像" aria-label="水平镜像" aria-pressed="false">${ic('mirror',19)}</button><button class="iconbtn" id="zoom" title="全屏" aria-label="全屏">${ic('expand')}</button></div></div>
 <div class="screen"><div class="script" tabindex="0" aria-label="滚动提词"></div></div>
 <div class="controlbar"><button class="round" id="run" aria-label="开始">${ic('play')}</button><button class="iconbtn" id="rewind" aria-label="回到开头" title="重来">${ic('reset')}</button>
 <label>速度<select id="rate">${[.5,.75,1,1.25,1.5,2,2.5,3].map(n=>`<option value="${n}" ${n===1?'selected':''}>${n}×</option>`).join('')}</select></label>
 <label>字号<select id="size">${[20,24,28,32,36,42,48,56,64,80].map(n=>`<option ${n===32?'selected':''}>${n}</option>`).join('')}</select></label></div></div>`
}
function mountPrompt(input){
 let frame,playing=false,last=0,fraction=0;
 const card=$('.prompt'),display=$('.script'),btn=$('#run'),size=$('#size'),rate=$('#rate'),zoom=$('#zoom'),mirror=$('#mirror');
 const max=()=>display.scrollHeight-display.clientHeight;
 function pause(){cancelAnimationFrame(frame);playing=false;btn.innerHTML=ic('play');btn.setAttribute('aria-label','开始')}
 function step(t){
  if(document.hidden||modal.open){pause();return}
  const dt=clamp(t-last,0,100)/1000;last=t;fraction+=dt*+rate.value*+size.value*.84;
  if(fraction>=1){display.scrollTop+=Math.floor(fraction);fraction%=1}
  if(display.scrollTop>=max()-1){pause();return}
  frame=requestAnimationFrame(step)
 }
 function toggle(){
  if(!input.value.trim())return;
  if(playing){pause();return}
  if(display.scrollTop>=max()-1)display.scrollTop=0;
  playing=true;last=performance.now();btn.innerHTML=ic('pause');btn.setAttribute('aria-label','暂停');frame=requestAnimationFrame(step)
 }
 btn.onclick=toggle;
 $('#rewind').onclick=()=>{pause();display.scrollTop=0;fraction=0};
 mirror.onclick=()=>{const flag=display.classList.toggle('mirror');mirror.setAttribute('aria-pressed',flag)};
 function reflow(){
  const ratio=display.scrollTop/Math.max(max(),1);
  display.style.fontSize=size.value+'px';
  const pad=Math.max(0,(display.clientHeight-size.value*1.6)/2);
  display.style.paddingBlock=pad+'px';
  display.scrollTop=ratio*max()
 }
 size.onchange=reflow;
 const observer=new ResizeObserver(()=>reflow());observer.observe(display);
 function wide(){
  const open=card.classList.toggle('wide');document.body.classList.toggle('full',open);
  zoom.innerHTML=ic(open?'contract':'expand');zoom.title=open?'退出全屏':'全屏';zoom.setAttribute('aria-label',zoom.title);
  for(const node of $$('header,footer,.tool>.reading-bar,.tool-other,.editor'))node.inert=open;
  reflow()
 }
 zoom.onclick=wide;
 function keys(ev){
  if(modal.open)return;
  if(ev.key==='Escape'&&card.classList.contains('wide'))wide();
  if(ev.code==='Space'&&!ev.repeat&&!ev.target.closest('input,textarea,select,button,a')){ev.preventDefault();toggle()}
 }
 window.addEventListener('keydown',keys);
 cleanup=()=>{observer.disconnect();window.removeEventListener('keydown',keys);pause();if(card.classList.contains('wide'))wide()};
 return ()=>{pause();display.textContent=input.value.trim()||'请先输入口播稿';display.scrollTop=0;btn.disabled=!input.value.trim();reflow()}
}
function durationPanel(){
 return `<div class="panel estimate"><h2>${ic('time')}预计口播时长</h2><strong id="minutes"></strong>
 <label>每分钟语速 <output id="paceNum"></output></label><input type="range" id="pace" min="100" max="400" step="10" value="240" aria-label="每分钟字数">
 <label>目标时长<select id="target">${[30,60,90,120,180,300].map(n=>`<option value="${n}" ${n===60?'selected':''}>${n} 秒</option>`).join('')}</select></label>
 <p id="budget"></p><p class="hint">中文按字计，连续的英文或数字算一个词。实际时长会受停顿影响。</p><a class="btn primary" href="#/prompter">${ic('speaker')}去提词器试读</a></div>`
}
function mountDuration(input){
 const pace=$('#pace'),target=$('#target');
 function update(){
  const count=chars(input.value),seconds=Math.ceil(count*60/pace.value),diff=Math.floor(pace.value*target.value/60)-count;
  $('#minutes').textContent=Math.floor(seconds/60)+' 分 '+String(seconds%60).padStart(2,'0')+' 秒';
  $('#budget').textContent=diff===0?'刚好达到目标时长':diff>0?'大约还能写 '+diff+' 字':'建议精简约 '+-diff+' 字';
  $('#paceNum').textContent=pace.value+' 字';pace.style.setProperty('--pct',(pace.value-100)/3+'%');
 }
 pace.oninput=target.onchange=update;return update;
}
const formats=[['横版',1920,1080],['竖版',1080,1920],['图文',1080,1440],['方形',1200,1200],['宽图',1880,800],['横图',1440,1080]];
function cropper(){
 const desk=$('#desk');
 desk.innerHTML=`<div class="panel crop">
 <input type="file" accept="image/jpeg,image/webp,image/png" id="imageSelect" hidden>
 <button id="drop" class="drop">${ic('upload',34)}<b>选择照片，或拖到这里</b><span>JPG / PNG / WebP · 图片只在本机处理</span></button>
 <div id="cropArea" hidden><div id="canvasBox"><canvas id="photo" aria-label="拖动调整裁切位置" tabindex="0"></canvas></div>
 <div class="cropBar"><button id="replace" class="btn">更换照片</button><label>缩放<input aria-label="缩放" id="factor" type="range" min="1" max="4" step=".01" value="1"></label><button id="redo" class="iconbtn" aria-label="重置构图" title="重置构图">${ic('reset')}</button><button id="export" class="btn primary">${ic('download')}保存 JPG</button></div>
 <div class="thumbnails">${formats.map(([label,w,h],i)=>`<button data-format="${i}"><canvas aria-hidden="true"></canvas><span>${label}</span><small>${w} × ${h}</small></button>`).join('')}</div>
 <p class="hint">选择下方尺寸，拖动大图或用方向键调整构图。每个尺寸单独保存位置。</p></div></div>`;
 const drop=$('#drop'),selector=$('#imageSelect'),photo=$('#photo'),thumbs=$$('[data-format]'),zoom=$('#factor');
 let pic=null,k=0,positions=[],drag=null,path,version=0;
 drop.onclick=$('#replace').onclick=()=>selector.click();
 function renderCanvas(node,i,thumb){
  const [,w,h]=formats[i],state=positions[i];
  if(node.width!==(thumb?144:w)){node.width=thumb?144:w}
  const tall=thumb?Math.round(144*h/w):h;if(node.height!==tall)node.height=tall;
  const scale=Math.max(w/pic.width,h/pic.height)*state.z;
  const sw=w/scale,sh=h/scale;
  state.x=clamp(state.x,sw/2,pic.width-sw/2);state.y=clamp(state.y,sh/2,pic.height-sh/2);
  const ctx=node.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,node.width,node.height);ctx.imageSmoothingQuality='high';
  ctx.drawImage(pic,state.x-sw/2,state.y-sh/2,sw,sh,0,0,node.width,node.height)
 }
 function paint(){
  renderCanvas(photo,k,false);renderCanvas($('canvas',thumbs[k]),k,true);
  zoom.value=positions[k].z;zoom.style.setProperty('--pct',(zoom.value-1)/3*100+'%');
  thumbs.forEach((t,i)=>t.setAttribute('aria-pressed',i===k));
  $('#export').textContent='保存 JPG · '+formats[k][1]+' × '+formats[k][2]
 }
 function center(){return {x:pic.width/2,y:pic.height/2,z:1}}
 async function load(file){
  if(!file)return;
  if(!/^image\/(jpeg|png|webp)$/.test(file.type)){notice('请选择 JPG、PNG 或 WebP 图片');return}
  const src=URL.createObjectURL(file),n=++version;
  try{
   const im=new Image();im.src=src;await im.decode();if(version!==n)return;pic=im;
   if(path)URL.revokeObjectURL(path);path=src;
   positions=formats.map(center);drop.hidden=true;$('#cropArea').hidden=false;
   thumbs.forEach((t,i)=>renderCanvas($('canvas',t),i,true));paint()
  }catch{notice('没能读取这张图片，请更换文件')}
  finally{if(path!==src)URL.revokeObjectURL(src);selector.value=''}
 }
 selector.onchange=()=>load(selector.files[0]);
 desk.ondragover=ev=>ev.preventDefault();desk.ondrop=ev=>{ev.preventDefault();load(ev.dataTransfer.files[0])};
 thumbs.forEach((t,i)=>t.onclick=()=>{k=i;paint()});
 zoom.oninput=()=>{positions[k].z=+zoom.value;paint()};
 $('#redo').onclick=()=>{positions[k]=center();paint()};
 photo.onpointerdown=ev=>{drag={x:ev.clientX,y:ev.clientY};photo.setPointerCapture(ev.pointerId)};
 function move(dx,dy){
  const z=positions[k].z*Math.max(photo.clientWidth/pic.width,photo.clientHeight/pic.height);
  positions[k].x-=dx/z;positions[k].y-=dy/z;paint()
 }
 photo.onpointermove=ev=>{if(!drag)return;move(ev.clientX-drag.x,ev.clientY-drag.y);drag={x:ev.clientX,y:ev.clientY}};
 photo.onlostpointercapture=()=>drag=null;
 photo.onkeydown=ev=>{const xy={ArrowLeft:[-8,0],ArrowRight:[8,0],ArrowUp:[0,-8],ArrowDown:[0,8]}[ev.key];if(xy){ev.preventDefault();move(...xy)}};
 $('#export').onclick=()=>{
  const name='cover-'+photo.width+'x'+photo.height+'.jpg';
  photo.toBlob(blob=>{
   if(!blob)return notice('导出失败，请重试');
   const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),30000)
  },'image/jpeg',.96)
 };
 cleanup=()=>{version++;if(path)URL.revokeObjectURL(path)}
}

// A short optional arcade interaction. Motion begins only on explicit start.
function openGame(){
 const best=Number(storage.read('best',0))||0;
 openDialog(`<div class="panel-head"><span>${ic('joystick',24)}接住灵感</span>${closeBtn}</div><div class="game">
 <div class="scores"><span>时间 <b id="secs">20</b></span><span>得分 <b id="points">0</b></span><span>最佳 <b id="best">${best}</b></span></div>
 <canvas width="480" height="300" aria-label="移动小怪兽接星星"></canvas>
 <div class="gameCover"><img width="56" src="./alien.svg" alt=""><h2>接住落下的星星</h2><button class="btn primary" id="go">开始游戏</button></div></div><div class="gameInfo">左右方向键、鼠标或手指滑动控制小怪兽</div>`,'arcade','接住灵感');
 const canvas=$('.game canvas'),ctx=canvas.getContext('2d'),cover=$('.gameCover'),start=$('#go'),alien=$('.gameCover img');
 let left=false,right=false,x=240,score=0,raf,run=false,prev,elapsed,items=[],particles=[],delay;
 const dust=Array.from({length:65},()=>[Math.random()*480,Math.random()*295,Math.random()>.7?2:1]);
 const shape=['0001000','0011100','1111111','0111110','0011100','0110110','0100010'];
 function draw(dt=0){
  ctx.fillStyle='#0a0b0e';ctx.fillRect(0,0,480,300);ctx.fillStyle='#797d86';for(const [a,b,r] of dust)ctx.fillRect(a,b,r,r);
  if(!run)return;
  elapsed+=dt;
  if(left||right)x=clamp(x+((right?1:0)-(left?1:0))*dt*345,21,459);
  delay-=dt;if(delay<=0){items.push({x:20+Math.random()*440,y:-10,v:118+elapsed*4+Math.random()*42});delay=.73-elapsed*.014}
  for(const obj of items){
   const before=obj.y;obj.y+=dt*obj.v;
   if(before<282&&obj.y>=251&&Math.abs(x-obj.x)<29){
    obj.got=true;score++;$('#points').textContent=score;
    for(let j=0;j<12;j++)particles.push({x:obj.x,y:obj.y,vx:Math.random()*175-85,vy:-Math.random()*170,life:.42})
   }
   ctx.fillStyle='#d5ff78';shape.forEach((line,row)=>[...line].forEach((v,col)=>{if(+v)ctx.fillRect(Math.round(obj.x)+(col-3)*3,Math.round(obj.y)+(row-3)*3,3,3)}))
  }
  items=items.filter(o=>!o.got&&o.y<314);
  for(const p of particles){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=dt*360;p.life-=dt;ctx.fillStyle=p.life<.2?'#709432':'#c0ff4a';ctx.fillRect(p.x,p.y,3,3)}
  particles=particles.filter(p=>p.life>0);if(alien.complete&&alien.naturalWidth)ctx.drawImage(alien,Math.round(x)-20,255,40,34);
  $('#secs').textContent=Math.max(0,20-Math.floor(elapsed));
  if(elapsed>=20){
   run=false;cover.hidden=false;$('#best').textContent=Math.max(+$('#best').textContent,score);storage.save('best',+$('#best').textContent);
   $('h2',cover).textContent='接住了 '+score+' 颗星星';start.textContent='再来一次';start.focus()
  }
 }
 function frame(t){const dt=Math.min(.06,(t-prev)/1000);prev=t;draw(dt);if(run)raf=requestAnimationFrame(frame)}
 start.onclick=()=>{if(run)return;run=true;cover.hidden=true;x=240;elapsed=delay=score=0;items=[];particles=[];$('#points').textContent='0';prev=performance.now();raf=requestAnimationFrame(frame)};
 canvas.onpointerdown=canvas.onpointermove=ev=>{if(!run)return;const rect=canvas.getBoundingClientRect();x=clamp((ev.clientX-rect.left)/rect.width*480,21,459)};
 const key=ev=>{if(ev.key==='ArrowLeft')left=ev.type==='keydown';if(ev.key==='ArrowRight')right=ev.type==='keydown'};
 window.addEventListener('keydown',key);window.addEventListener('keyup',key);
 modalCleanup=()=>{run=false;cancelAnimationFrame(raf);window.removeEventListener('keydown',key);window.removeEventListener('keyup',key)};
 draw();start.focus()
}
render();
