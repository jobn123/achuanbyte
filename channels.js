'use strict';
// 公开展示的账号。二维码为随站点发布的静态图片。
const biliUID='30105207';
const biliSpace='https://space.bilibili.com/'+biliUID;
const profiles=[
 {icon:'channels',name:'视频号',app:'微信',handle:'阿川Next',copyLabel:'昵称',code:'阿川Next',qr:'./qr/channels.webp',preview:'./qr/channels-small.webp'},
 {icon:'douyin',name:'抖音',app:'抖音',handle:'阿川Next',copyLabel:'抖音号',code:'69579169967',qr:'./qr/douyin.webp',preview:'./qr/douyin-small.webp'},
 {icon:'xiaohongshu',name:'小红书',app:'小红书',handle:'阿川Next',copyLabel:'小红书号',code:'3684971953',qr:'./qr/xiaohongshu.webp'},
 {icon:'bilibili',name:'哔哩哔哩',app:'哔哩哔哩',handle:'阿川Next',copyLabel:'UID',code:biliUID,qr:'./qr/bilibili.webp',preview:'./qr/bilibili-small.webp',url:biliSpace}
];
// 按发布时间从近到远排列。只选访客可见的投稿，封面保存在 covers/<BV号>.webp。
const featuredCount=3;
const coverURL=v=>'./covers/'+v.bv+'.webp';
const videos=[
 ['BV1amm3zdECL','2027.01.02','01:08','AI 教程','AI时代，人人都应该有自己的网站。','个人网站 建站'],
 ['BV1ZHmUzTEX4','2026.12.16','01:30','AI 教程','想做副业小工具不会搭？工作台一键做出能跑的页面','豆包工作台'],
 ['BV18mCjz4EtG','2026.12.10','02:17','AI 教程','怕需求总变卦？交给豆包工作台','拆解需求清单'],
 ['BV1Ym1kzgEcT','2026.12.02','02:27','AI 教程','副业报价算不清白干？豆包工作台一键算保本价','Agent'],
 ['BV1yAyUz6EXw','2026.11.26','01:37','AI 教程','接外包方案被说看不懂？豆包一键出图解方案'],
 ['BV1UdymzLE9D','2026.11.26','03:06','AI 教程','豆包工作从零到一教程'],
 ['BV1FW411D7ZA','2018.08.24','00:43','数码','简单设置，用 Apple Watch 解锁 Mac'],
 ['BV1Es411g7WH','2018.08.07','04:40','数码','你可能不知道的 AirPods 使用小技巧','Tips'],
 ['BV1os411N7Ds','2018.07.21','04:45','数码','小度智能音箱使用体验'],
 ['BV1ds411577y','2018.07.01','03:31','剪辑','Final Cut Pro X 的 Glitch 标题插件','FinalCutProX'],
 ['BV1wp411f7dA','2018.05.18','04:19','剪辑','使用 Motion 制作手写标题动画']
].map(([bv,date,duration,tag,title,keywords=''])=>({
 id:'video/'+bv,bv,date,duration,tag,title,type:'videos',intro:'哔哩哔哩 B站 '+bv+' '+keywords
}));

// 在页面脚本渲染卡片之前发起首排请求。顺序和文件名都跟随投稿列表。
if(['', '#/', '#/home', '#/videos'].includes(location.hash)){
 for(const v of videos.slice(0,featuredCount)){
  const link=document.createElement('link');
  link.rel='preload';
  link.as='image';
  link.href=coverURL(v);
  link.setAttribute('fetchpriority','high');
  document.head.append(link);
 }
}
