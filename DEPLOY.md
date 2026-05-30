# GitHub Pages 部署说明

## 站点地址

本项目为 **Project site**（仓库名 `zxuerui72-ctrl.riahello.github.io`），上线后访问：

**https://zxuerui72-ctrl.github.io/zxuerui72-ctrl.riahello.github.io/**

## 在 GitHub 上开启 Pages（仅需一次）

1. 打开仓库：https://github.com/zxuerui72-ctrl/zxuerui72-ctrl.riahello.github.io  
2. **Settings** → **Pages**  
3. **Build and deployment** → **Source** 选 **Deploy from a branch**  
4. **Branch** 选 `main`，**Folder** 选 **`/docs`**  
5. 点击 **Save**  
6. 等待 1–3 分钟，页面顶部会显示站点 URL  

参考：[Configuring a publishing source](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## 本地构建并更新 `docs`

```bash
npm run build:pages
```

会将 Vite 产物输出到 `docs/`，并写入 `.nojekyll`（避免 Jekyll 处理失败）。

## 推送到 GitHub

```bash
git add -A
git commit -m "Update GitHub Pages build"
git push origin main
```

推送后 GitHub 会自动用 `main` 分支下的 `docs/` 目录发布。

## 配置说明

| 项 | 值 |
|----|-----|
| `vite.config.js` `base` | `/zxuerui72-ctrl.riahello.github.io/`（生产构建） |
| 构建输出目录 | `docs/` |
| 入口文件 | `docs/index.html` |

本地开发仍使用 `npm run dev`（`base` 为 `/`）。
