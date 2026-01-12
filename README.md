# 比优科技官网 (BiYouTech Website)

这是比优科技的官方网站，基于 Next.js 和 React 构建。

## 技术栈

- **Next.js 14** - React 框架
- **React 18** - UI 库
- **TypeScript** - 类型安全
- **Tailwind CSS** - 样式框架

## 开始使用

### 安装依赖

```bash
npm install
```

### 开发模式

运行开发服务器：

```bash
npm run dev
```

在浏览器中打开 [http://localhost:3000](http://localhost:3000) 查看网站。

### 构建生产版本

```bash
npm run build
```

### 启动生产服务器

```bash
npm start
```

## 项目结构

```
biutech/
├── app/                  # Next.js App Router
│   ├── layout.tsx       # 根布局
│   ├── page.tsx         # 首页
│   └── globals.css      # 全局样式
├── public/              # 静态资源
├── package.json         # 项目配置
└── tailwind.config.js   # Tailwind 配置
```

## 注意事项

- 图片资源目前使用 Figma API 提供的临时 URL（7天有效期）
- 建议将图片下载到本地 `public` 目录以提高性能和可用性
- 确保安装所有依赖后再运行项目

## 开发说明

页面包含以下主要部分：
- 导航栏 (Navbar)
- 英雄区域 (Hero Section)
- 关于我们 (About Us)
- 业务理念 (Business Philosophy)
- 主要业务 (Main Business)
- 集团业务分布 (Work Location)
- 页脚 (Footer)
