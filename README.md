# Pocket Evo 站点导入插件

一个用于 Pocket Evo App 快速添加站点的 Chrome 扩展。它可以从已登录的站点读取导入所需的配置，并生成供 Pocket Evo 手机端扫码导入的二维码。

## 1.6.3

支持戏台之上（StageAbove）。在 [官方种子](https://www.stageabove.top/torrents/official) 页面登录后，读取站点数据。默认提供「官方」「转载」「全部」三个入口，按需勾选后使用 Pocket Evo 3.0.4 或更高版本扫码。二维码包含登录 Cookie，请勿转发。无需填写 API Key 或 Passkey。

## 开发

需要 Node.js 24 或兼容版本。

```bash
npm install
npm test
npm run build
```

构建产物位于 `dist/` 目录。

维护者发布新版本时请参阅[插件发布流程](RELEASE.md)。

## 安装

1. 运行 `npm run build`；
2. 在 Chrome 中打开 `chrome://extensions`；
3. 开启“开发者模式”；
4. 点击“加载已解压的扩展程序”；
5. 选择构建后的 `dist/` 目录。

插件需要 Chrome 132 或更高版本。打开 PT 站页面后，点击插件图标即可在侧边栏中读取和编辑配置。

## 隐私与安全

- 插件不会把站点配置或凭据发送到网络；
- 配置和凭据在侧边栏内存中处理；全屏二维码通过浏览器会话存储一次性传递，读取后删除，未读取的数据五分钟后失效并由后续浏览器事件清理；
- Cookie、Token、UID 和 Passkey 默认遮挡；
- 二维码包含站点登录凭据，请勿截图或分享；
- 二维码的压缩编码不是加密。

为完成核心功能，插件需要读取当前 HTTP/HTTPS 站点的页面和 Cookie 数据。

## License

本项目使用 [MIT License](LICENSE) 开源。
