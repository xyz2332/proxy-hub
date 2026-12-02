# proxy-hub

个人维护的 [Stash](https://stash.wiki/) 覆写（`.stoverride`）、[Egern](https://egernapp.com/) 模块（`.yaml`）与共用脚本仓库。

> `overrides/*.stoverride` 为单一维护源；推送到 `main` 分支后，GitHub Actions 会自动生成并同步 `egern/*.yaml`，两套配置共用 `scripts/*.js`。

## 模块清单

| 名称 | 说明 | Stash | Egern |
| :--- | :--- | :--- | :--- |
| **YouTube AdBlock & Enhance (iOS App)** | 去除广告，支持后台播放与画中画、隐藏 Shorts 与上传按钮 | [Raw](https://raw.githubusercontent.com/xyz2332/proxy-hub/main/overrides/youtube-adblock.stoverride) [![安装到 Stash](https://img.shields.io/badge/安装到-Stash-007AFF?style=flat-square)](https://link.stash.ws/install-override/raw.githubusercontent.com/xyz2332/proxy-hub/main/overrides/youtube-adblock.stoverride) | [Raw](https://raw.githubusercontent.com/xyz2332/proxy-hub/main/egern/youtube-adblock.yaml) [![安装到 Egern](https://img.shields.io/badge/安装到-Egern-34C759?style=flat-square)](https://egernapp.com/modules/new?name=YouTube%20AdBlock%20%26%20Enhance&url=https%3A%2F%2Fraw.githubusercontent.com%2Fxyz2332%2Fproxy-hub%2Fmain%2Fegern%2Fyoutube-adblock.yaml) |
| **Bilibili AdBlock (iOS App)** | 去除广告，支持空降助手跳过/标注恰饭广告、精简界面入口 | [Raw](https://raw.githubusercontent.com/xyz2332/proxy-hub/main/overrides/bilibili-adblock.stoverride) [![安装到 Stash](https://img.shields.io/badge/安装到-Stash-007AFF?style=flat-square)](https://link.stash.ws/install-override/raw.githubusercontent.com/xyz2332/proxy-hub/main/overrides/bilibili-adblock.stoverride) | [Raw](https://raw.githubusercontent.com/xyz2332/proxy-hub/main/egern/bilibili-adblock.yaml) [![安装到 Egern](https://img.shields.io/badge/安装到-Egern-34C759?style=flat-square)](https://egernapp.com/modules/new?name=Bilibili%20AdBlock&url=https%3A%2F%2Fraw.githubusercontent.com%2Fxyz2332%2Fproxy-hub%2Fmain%2Fegern%2Fbilibili-adblock.yaml) |
| **QQ Music AdBlock (iOS App)** | 去除开屏、横幅、搜索、信息流与弹窗广告，拦截广告域名与上报 | [Raw](https://raw.githubusercontent.com/xyz2332/proxy-hub/main/overrides/qqmusic-adblock.stoverride) [![安装到 Stash](https://img.shields.io/badge/安装到-Stash-007AFF?style=flat-square)](https://link.stash.ws/install-override/raw.githubusercontent.com/xyz2332/proxy-hub/main/overrides/qqmusic-adblock.stoverride) | [Raw](https://raw.githubusercontent.com/xyz2332/proxy-hub/main/egern/qqmusic-adblock.yaml) [![安装到 Egern](https://img.shields.io/badge/安装到-Egern-34C759?style=flat-square)](https://egernapp.com/modules/new?name=QQ%20Music%20AdBlock&url=https%3A%2F%2Fraw.githubusercontent.com%2Fxyz2332%2Fproxy-hub%2Fmain%2Fegern%2Fqqmusic-adblock.yaml) |
| **Baidu Netdisk AdBlock (iOS App)** | 去除开屏、弹窗、激励视频与相册推广广告，精简游戏中心、金币气泡与冗余入口 | [Raw](https://raw.githubusercontent.com/xyz2332/proxy-hub/main/overrides/baidupan-adblock.stoverride) [![安装到 Stash](https://img.shields.io/badge/安装到-Stash-007AFF?style=flat-square)](https://link.stash.ws/install-override/raw.githubusercontent.com/xyz2332/proxy-hub/main/overrides/baidupan-adblock.stoverride) | [Raw](https://raw.githubusercontent.com/xyz2332/proxy-hub/main/egern/baidupan-adblock.yaml) [![安装到 Egern](https://img.shields.io/badge/安装到-Egern-34C759?style=flat-square)](https://egernapp.com/modules/new?name=Baidu%20Netdisk%20AdBlock&url=https%3A%2F%2Fraw.githubusercontent.com%2Fxyz2332%2Fproxy-hub%2Fmain%2Fegern%2Fbaidupan-adblock.yaml) |
| **Kugou Concept AdBlock (iOS App)** | 去除开屏、弹窗、首页/乐库横幅、播放页挂件与搜索推广广告，拦截广告域名与上报 | [Raw](https://raw.githubusercontent.com/xyz2332/proxy-hub/main/overrides/kugou-concept-adblock.stoverride) [![安装到 Stash](https://img.shields.io/badge/安装到-Stash-007AFF?style=flat-square)](https://link.stash.ws/install-override/raw.githubusercontent.com/xyz2332/proxy-hub/main/overrides/kugou-concept-adblock.stoverride) | [Raw](https://raw.githubusercontent.com/xyz2332/proxy-hub/main/egern/kugou-concept-adblock.yaml) [![安装到 Egern](https://img.shields.io/badge/安装到-Egern-34C759?style=flat-square)](https://egernapp.com/modules/new?name=Kugou%20Concept%20AdBlock&url=https%3A%2F%2Fraw.githubusercontent.com%2Fxyz2332%2Fproxy-hub%2Fmain%2Fegern%2Fkugou-concept-adblock.yaml) |
| **iOS Push Fix (APNs)** | 修复中国大陆 IP 下国外 App（Telegram、X、Discord、WhatsApp、Gmail 等）收不到推送的问题：将 APNs 域名与 5223/2197 端口及网段走海外代理（支持自定义 `policy` 参数） | [Raw](https://raw.githubusercontent.com/xyz2332/proxy-hub/main/overrides/ios-apns-push-fix.stoverride) [![安装到 Stash](https://img.shields.io/badge/安装到-Stash-007AFF?style=flat-square)](https://link.stash.ws/install-override/raw.githubusercontent.com/xyz2332/proxy-hub/main/overrides/ios-apns-push-fix.stoverride) | [Raw](https://raw.githubusercontent.com/xyz2332/proxy-hub/main/egern/ios-apns-push-fix.yaml) [![安装到 Egern](https://img.shields.io/badge/安装到-Egern-34C759?style=flat-square)](https://egernapp.com/modules/new?name=iOS%20Push%20Fix%20(APNs)&url=https%3A%2F%2Fraw.githubusercontent.com%2Fxyz2332%2Fproxy-hub%2Fmain%2Fegern%2Fios-apns-push-fix.yaml) |

## 目录结构

```text
proxy-hub/
├── overrides/               # Stash 覆写文件（.stoverride，主维护源）
├── egern/                   # Egern 模块文件（.yaml，自动生成）
├── scripts/                 # Stash 与 Egern 共用的 JS 脚本
├── tools/
│   └── build_egern.py       # .stoverride -> egern/*.yaml 转换脚本
├── .github/workflows/
│   ├── lint.yml             # 校验 JS / Python / YAML 语法
│   └── sync-egern.yml       # 推送 main 时自动生成并同步 egern/*.yaml
└── README.md
```

## 使用说明

### Stash
1. 确保已开启 **MitM**（并信任 CA 证书）、**重写** 与 **脚本** 总开关。
2. 点击上方「安装到 Stash」，或在 Stash 的「覆写 → 从链接下载」中填入对应 Raw 地址。
3. 更新规则或脚本后推送至 `main` 分支，在 Stash 中点击「更新外部资源」即可拉取最新版本。

### Egern
1. 确保已开启 **MITM** 并安装信任 Egern CA 证书。
2. 点击上方「安装到 Egern」，或在 Egern 的「工具 → 模块 → 添加模块」中填入对应 Raw 地址。
3. 模块参数可通过 Egern 模块的 `compat_arguments` 按需覆写。

## 本地维护

平时只需编辑 `overrides/*.stoverride` 和 `scripts/*.js`。推送到 `main` 后 GitHub Actions 会自动同步 `egern/*.yaml`；如需本地预览或检查同步状态：

```bash
uv run tools/build_egern.py          # 本地生成 egern/*.yaml
uv run tools/build_egern.py --check  # 检查是否与 overrides/ 同步
```
