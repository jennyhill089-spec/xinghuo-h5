# 星火数字名片与私享邀约 H5

移动端 H5 页面集合，包含两个独立作品，通过入口页聚合：

- **数字名片 H5**（`card/index.html`）：个人数字名片，含品牌入口、园区展示、科普文章、名片在线编辑、中英双语切换等。
- **星火铸梦 · 私享邀约 H5**（`invite/index.html`）：深色邀请函式多页面 H5，含封面目录、星火雅宴、茶社雅约、定席、思想沙龙、邀请函尾页，支持页内滚动与页间跳转。

## 本地预览

直接双击 `index.html` 用浏览器打开即可，无需构建、无需服务器。

## 部署到 GitHub Pages

本目录为纯静态站点，可直接作为 GitHub Pages 站点发布：

1. 在本目录初始化 Git 仓库并推送到 GitHub（仓库名任意，例如 `xinghuo-h5`）。
2. 进入 GitHub 仓库 → **Settings** → **Pages**。
3. Source 选择 **Deploy from a branch**，分支选 `main`（或 `master`），目录选 `/ (root)`，保存。
4. 等待部署完成后，访问 `https://<用户名>.github.io/<仓库名>/`。

入口页使用相对路径互相跳转，无需修改代码。

> 如果希望使用自定义域名，在仓库根目录添加 `CNAME` 文件（内容为域名），并在 Pages 设置中填写同一域名。

## 目录结构

```
.
├── index.html          # 入口聚合页
├── card/               # 数字名片 H5
│   ├── index.html
│   └── *.webp / *.png  # 图片素材
└── invite/             # 星火铸梦私享邀约 H5
    ├── index.html
    └── *.png           # 实景素材
```
