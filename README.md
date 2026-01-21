# SoulPalette | 本地运行指南

由于本项目基于 **React + Vite + Tailwind CSS** 开发，直接通过浏览器双击 `index.html` 会因为 CORS 策略及语法转换问题导致页面空白。请按照以下步骤启动：

### 1. 准备环境
确保你的电脑已安装 [Node.js](https://nodejs.org/) (建议 v18 或以上版本)。

### 2. 安装依赖
在项目根目录下打开终端（Terminal/Command Prompt），运行：
```bash
npm install
```

### 3. 启动开发服务器
运行以下命令启动本地预览：
```bash
npm run dev
```

### 4. 访问项目
终端会显示一个地址（通常是 `http://localhost:5173`），点击该链接即可在浏览器中看到完整的应用。

### 5. 生成生产版本
如果你想发布到线上，运行：
```bash
npm run build
```
这会生成一个 `dist` 文件夹，里面的内容可以部署到任何静态网页服务器上。