# 个人网站 · GitHub Pages 部署说明

## 📁 目录结构

```
site/
├── index.html              # 首页：实习故事时间线
├── resume.html             # 简历页：4 份 PDF 可下载
├── blog.html               # 博客列表页
├── blog/
│   └── rag-pitfalls.html   # 博客文章（RAG 踩坑 5 则）
└── assets/
    ├── css/style.css       # 统一样式
    └── resume/             # 4 份简历 PDF
        ├── 简历_AI应用后端_核心版.pdf
        ├── 简历_AI解决方案_核心版.pdf
        ├── 简历_Java后端_保底版.pdf
        └── 简历_AI产品_保底版.pdf
```

## 🚀 GitHub Pages 部署步骤（约 10 分钟）

### 1. 创建 GitHub 仓库

1. 打开 https://github.com/new
2. 仓库名建议：`[你的用户名].github.io`（这样直接用顶级域名），或者 `personal-site` 都行
3. Public 仓库，**不要** 勾选 "Add a README file"
4. 点 Create repository

### 2. 上传代码

**方式 A：用 GitHub Desktop（最简单，不用命令行）**

1. 下载 GitHub Desktop：https://desktop.github.com/
2. File → Add Local Repository → 选 `C:\Users\zjx26\Desktop\jl\site`
3. 选刚创建的远程仓库，点 Publish repository

**方式 B：用 Git 命令行**

```powershell
cd C:\Users\zjx26\Desktop\jl\site
git init
git add .
git commit -m "init: personal site"
git branch -M main
git remote add origin https://github.com/你的用户名/仓库名.git
git push -u origin main
```

### 3. 开启 GitHub Pages

1. 打开仓库页面 → Settings → Pages
2. Source 选 `Deploy from a branch`
3. Branch 选 `main`，文件夹选 `/ (root)`
4. Save，等 1~2 分钟
5. 页面上会显示你的网站地址：`https://你的用户名.github.io/仓库名/`

### 4. （可选）绑定自定义域名

如果想让地址更专业，比如 `jiaxin.dev`：

1. 去阿里云 / 腾讯云买个域名（`.com` 约 50 元/年）
2. GitHub Pages → Custom domain 填你的域名
3. DNS 解析里加一条 CNAME 记录：`www → 你的用户名.github.io`
4. 等生效（最多 48 小时）

## ✏️ 后续更新

### 加新简历

1. 把新 PDF 放到 `assets/resume/` 目录
2. 修改 `resume.html` 里的下载链接（文件名要对得上）
3. `git add . && git commit -m "update resume" && git push`
4. GitHub Pages 会自动重新部署，1~2 分钟后生效

### 加新博客文章

1. 在 `blog/` 目录下新建 `新文章.html`
2. 复制 `blog/rag-pitfalls.html` 的结构，改标题和正文
3. 在 `blog.html` 里加一个新的 `<article>` 卡片指向它
4. push 代码，自动部署

### 更新简历内容

简历 PDF 是从 `C:\Users\zjx26\Desktop\jl\` 里的 `.docx` 导出的。改完 docx 重新导出 PDF，复制到 `site/assets/resume/` 就行。

## 🔗 建议放在简历头部

```
个人网站：https://你的用户名.github.io/仓库名/
GitHub：https://github.com/你的用户名/rag-qas
邮箱：你的邮箱
```

面试官能直接点开网站看你的实习故事和简历，比纯 PDF 简历多了一份存在感。
