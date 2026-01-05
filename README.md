# Neo-brutalism 个人作品集

一个采用 Neo-brutalism 设计风格的响应式单页个人作品集网站，使用 React 和 Tailwind CSS 构建。

## 设计特点

- **高对比度配色**：背景色 #f0f0f0，强调色包括粉红 (#FF6B6B)、蓝色 (#4ECDC4) 和黄色 (#FFE66D)
- **粗黑边框**：所有容器、按钮和图片都有 3px 黑色边框
- **硬阴影效果**：使用 `box-shadow: 4px 4px 0px 0px #000` 创建硬阴影
- **粗体字体**：使用 Space Grotesk 字体，大号标题
- **按钮按压效果**：悬停和点击时有位移动画

## 技术栈

- React 18
- Vite
- Tailwind CSS
- Lucide React (图标库)

## 安装和运行

1. 安装依赖：
```bash
npm install
```

2. 启动开发服务器：
```bash
npm run dev
```

3. 构建生产版本：
```bash
npm run build
```

4. 预览生产版本：
```bash
npm run preview
```

## 项目结构

```
neo-brutalism-portfolio/
├── src/
│   ├── components/
│   │   ├── Header.jsx      # 顶部导航栏
│   │   ├── Hero.jsx        # 英雄区域
│   │   ├── About.jsx       # 关于我部分
│   │   ├── Experience.jsx  # 工作经历
│   │   ├── Hobbies.jsx     # 兴趣爱好
│   │   ├── SocialLinks.jsx # 社交媒体链接
│   │   └── Footer.jsx      # 页脚
│   ├── App.jsx             # 主应用组件
│   ├── main.jsx            # 入口文件
│   └── index.css           # 全局样式
├── index.html
├── package.json
├── tailwind.config.js
├── vite.config.js
└── README.md
```

## 自定义内容

在相应的组件文件中修改以下内容：
- **Hero.jsx**: 修改姓名和介绍文字
- **About.jsx**: 更新个人介绍
- **Experience.jsx**: 更新工作经历
- **Hobbies.jsx**: 修改兴趣爱好
- **SocialLinks.jsx**: 更新社交媒体链接

## 浏览器支持

支持所有现代浏览器（Chrome、Firefox、Safari、Edge）。

## 许可证

MIT License

