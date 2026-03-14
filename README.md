# SIR 网络传播仿真软件网页

这是一个部署到 GitHub Pages 的纯静态站点，包含：

- `index.html`：个人主页 / 项目展示页
- `article.html`：完整说明书网页
- `SIR(传染病模型) 网络传播仿真软件.md`：Markdown 源文档
- `SIR(传染病模型) 网络传播仿真软件-formatted.html`：适合单独分发的 HTML 导出版

## 本地预览

```bash
cd /Users/lily/Desktop/wangzhan
python3 -m http.server 4173
```

然后访问：

- `http://127.0.0.1:4173/`
- `http://127.0.0.1:4173/article.html`

## 部署方式

默认面向 GitHub Pages 项目页部署，预期地址为：

`https://putixiaozi.github.io/wangzhan/`
