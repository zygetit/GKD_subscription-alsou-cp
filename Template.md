# GKD 精简订阅 · zygetit

基于 [AIsouler 原订阅 v406](https://github.com/AIsouler/GKD_subscription/tree/e523b0cabd8d691309e3939559e276e801723cba) 整理。默认只启用开屏广告，其他类别按需开启。

**v--VERSION--** · 订阅 ID `666406` · --APP_SIZE-- 个应用 · --GROUP_SIZE-- 个应用规则组 · --GLOBALGROUP_SIZE-- 个全局规则组

## 添加订阅

在 GKD 的订阅管理中添加远程订阅。以下地址提供同一份规则，**任选一个**即可。建议优先使用 GitHub 直连，访问不畅时可选用第三方地址，缓存可能导致更新稍有延迟。

### GitHub Raw 直连

```text
https://raw.githubusercontent.com/zygetit/GKD_subscription-alsou-cp/main/dist/zygetit_gkd.json5
```

### jsDelivr CDN

```text
https://cdn.jsdelivr.net/gh/zygetit/GKD_subscription-alsou-cp@main/dist/zygetit_gkd.json5
```

### raw.githack.com 代理

```text
https://raw.githack.com/zygetit/GKD_subscription-alsou-cp/main/dist/zygetit_gkd.json5
```

如果已安装原版（ID `666`），请先停用原版，再添加精简版。两份订阅独立生效，添加精简版不会关闭原版规则。后续在 GKD 中刷新订阅即可检查更新。

## 精简范围

首版从源码和发布文件中移除了 138 个规则组（198 条规则），包括以下操作。

- 点击支付、继续付款、自动抵扣和忽略支付风险提示
- 确认登录、解锁电脑客户端、授权第三方应用、授予敏感权限和文件夹访问权
- 接受远程协助、共享屏幕、自动接听通话和录音
- 自动安装应用、忽略安装或下载风险、跳过部分安全警告
- 自动发送接龙和红包口令、勾选云端删除、代替用户确认部分协议和身份声明

仍保留部分非广告功能，如翻译评论和展开内容。建议逐组启用。应用界面变化可能造成误点，遇到异常时请停用对应规则组。

[查看全部规则](dist/README.md) · [查看变更记录](dist/CHANGELOG.md) · [GKD 项目](https://github.com/gkd-kit/gkd)
