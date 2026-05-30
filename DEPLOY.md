# GitHub Pages 部署说明

## 站点类型与地址

仓库名 **`zxuerui72-ctrl.github.io`** 属于 GitHub **用户/组织主页**（User site），不是 Project site。

上线后根地址为（无仓库名路径后缀）：

**https://zxuerui72-ctrl.github.io/**

## 在 GitHub 上开启 Pages（仅需一次）

1. 打开：https://github.com/zxuerui72-ctrl/zxuerui72-ctrl.github.io/settings/pages  
2. **Build and deployment** → **Source** → **Deploy from a branch**  
3. **Branch**：`main`，**Folder**：`/docs`  
4. **Save**，等待 1–3 分钟  

参考：[Configuring a publishing source](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## 本地构建 `docs`

```bash
npm run build:pages
```

输出到 `docs/`，并生成 `.nojekyll`。

## 推送

```bash
git add -A
git commit -m "Update GitHub Pages build"
git push origin main
```

## 配置说明

| 项 | 值 |
|----|-----|
| 仓库 | `zxuerui72-ctrl/zxuerui72-ctrl.github.io` |
| `vite.config.js` `base` | `/`（用户主页） |
| 发布目录 | `docs/` |
| 入口 | `docs/index.html` |

本地开发：`npm run dev`
