# 浪潮式发售互动学习网站 (PLF Learning Site)

这是一个基于《浪潮式发售》（Product Launch Formula）核心概念构建的单页互动学习网站。

## 技术栈
- **框架**: React + TypeScript + Vite
- **系统样式**: Tailwind CSS (使用 #7C3AED 富老板紫 和 #FFD700 金色作为强调色，黑暗模式美学)
- **动画与交互**: Framer Motion
- **图标**: Lucide React

## 运行指南

由于安全沙箱网络限制，此项目文件已全部生成完成，请在您本机的终端（Terminal）执行以下命令：

```bash
# 进入项目目录
cd ~/Documents/NotebookLM/plf-learning

# 安装依赖项
npm install

# 启动本地开发服务器
npm run dev
```

启动后，访问终端提示的地址（通常为 `http://localhost:5173`）即可体验您独属的“浪潮式发售”互动学习网站。

## 文件结构简介
- `src/App.tsx` - 主页面结构
- `src/components/Hero.tsx` - 顶端视觉引流区
- `src/components/CoreConcepts.tsx` - 核心模型解释（W型曲线等）
- `src/components/LaunchStages.tsx` - 四大核心发售阶段互动教学面板
- `tailwind.config.js` - 配置了核心品牌色彩
