# 阿川NEXT

[首页](https://achuanbyte.cn/) · [我的视频](https://achuanbyte.cn/#/videos) · [产品展示](https://achuanbyte.cn/#/products) · [关于我](https://achuanbyte.cn/#/about)

站点由 GitHub Pages 直接发布。文章与工具介绍在 [data.js](data.js)，视频和公开账号在 [channels.js](channels.js)。

## 更新产品

修改 `data.js` 中的 `products`。首个产品同时展示在首页，产品页和全站搜索共用这组资料。拾云的搜索和分类链接使用其公开的 `/browse` 页面，搜索按关键词 `q` 跳转，分类按 `category` 编号跳转。

## 更新视频

视频由站主挑选，不会自动同步整个空间。发布前可用 B 站的「新访客」视角核对可见性。

1. 把公开投稿的横版封面保存为 `covers/<BV号>.webp`。
2. 在 `videos` 数组里按日期从新到旧添加一行。字段依次是 BV 号、日期（YYYY.MM.DD）、时长、分类、标题和可选的搜索词。
3. 封面和数据一起提交。首页取前三条，视频分类、站内搜索和收藏共用这份列表。进入单条视频页才会载入 B 站播放器。

## 更新社交账号

「关于我」页面和站内搜索共用 `channels.js` 中的 `profiles`。按展示顺序填写平台、扫码应用、昵称、复制按钮的标签和对应内容。二维码放在 `qr/` 下，保留码图四周的空白并去除照片元数据。若有已核实的主页地址，可填写 `url`。较大的二维码可另配轻量的预览图 `preview`。更换账号时请同步更新原图和预览图。
