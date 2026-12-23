# 杨家辉的博客 · 源码与本地构建

[博客首页](https://jhyang.net/) · [关于我](https://jhyang.net/about) · [返回仓库首页](./README.md)

这个仓库是我个人博客的源码。博客使用 [Astro](https://astro.build/) 和 [Astro Theme Pure](https://github.com/cworld1/astro-theme-pure) 搭建，部署在 Vercel。

## 从哪里读起

- [首页](./src/pages/index.astro)和[关于](./src/pages/about/index.astro)分别放着简短的自我介绍和完整的自述。
- [文章](./src/content/blog)包含论文笔记、课程记录、书信、阅读和小说。[系列目录](./src/data/series.ts)定义系列名称，[排序逻辑](./src/utils/blog-order.ts)控制文章的展示顺序。
- [项目与相册](./src/pages/projects)收录项目演示和照片。[相册清单](./src/data/food.ts)记录照片的排列顺序和说明。
- [背景组件](./src/components/JourneyBackdrop.astro)根据屏幕宽度选择[横版原图](./public/images/backgrounds/abstract-impasto.webp)或[手机版](./public/images/backgrounds/abstract-impasto-mobile.webp)，阅读时随着页面滚动逐渐淡化画面。
- [站点配置](./src/site.config.ts)包含域名、个人资料、导航和主题设置。

## 在本地构建

使用 [Node.js 24](./package.json) 和 npm。在仓库根目录安装依赖并构建站点。

```sh
npm ci
npm run build
```

单独检查类型可以运行 `npm run check`。本地开发服务的启动和停止方式见 [AGENTS.md](./AGENTS.md#development)。

[首页计数器](./src/utils/site-visits.ts)只在正式域名下发起计数请求。本地预览不会增加全站访问次数。
