# qixiu-admin-vue-vben

## 星光云全景系统源码

系统简介CSDN：https://blog.csdn.net/qq_34523482/article/details/140058675

星光云全景V2系统体验地址：https://vr.ailemon.cc/manager

账号：18175760278

密码：12345678

获取源码联系微信：2549789059


## 项目说明
基于[Vue Vben Admin](https://github.com/anncwb/vue-vben-admin/) 改造适配的后台管理前端模板，开箱即用

自 `1.6.0` 版本起，可跟随源项目 `main` 分支更新

[源项目官方文档](https://doc.vvbin.cn/)
[相较于源项目的变更](CHANGELOG_HELIO.md)


## 如何使用

1. 从 GitHub 或 Gitee 克隆项目源码，到自己的电脑上
2. 自行安装 `Node.js`18.12.0 或以上版本（建议通过 [nvm](https://www.runoob.com/w3cnote/nvm-manager-node-versions.html) 进行）
    > 对应 nvm 安装命令：`nvm install 18.12.0 && nvm use 18.12.0`
    > 笔者版本：node@18.16.0 pnpm@8.15.3
3. 找到根目录下的`.env.development`，根据后端程序的类型（单体版or微服务版），修改:
    - `VITE_GLOB_API_URL`（全局API_BASE_URL）
    - `VITE_GLOB_UPLOAD_URL`（全局通用文件上传接口）
    - `VITE_GLOB_API_URL_PREFIX`（全局API路由前缀）
4. 在根目录依次执行命令行命令：
    ```
    npm install -g pnpm
    pnpm install
    npm run dev
    ```
5. 浏览器访问http://127.0.0.1:5173 ，就能看到后台管理页面了，默认账户密码`admin 12345678`


## 演示效果图
![](.readme_static/1.jpg)
![](.readme_static/2.jpg)
![](.readme_static/3.jpg)
![](.readme_static/4.jpg)

## 微信
<img src=".readme_static/wechat.jpg" width="250" 
style="display:inline-block;margin-right:10px;">

## 微信公众号
<img src=".readme_static/qrcode.jpg" width="250" 
style="display:inline-block;margin-right:10px;">

## 捐助
如果觉得本项目对你有帮助，请作者喝杯咖啡吧~
</br>
<img src=".readme_static/wechatpay.jpg" width="250" style="display:inline-block;margin-right:10px;">
<img src=".readme_static/alipay.jpg" width="250" style="display:inline-block;">

## License
[MIT](./LICENSE)

## 邮箱

邮箱: 2549789059@qq.com