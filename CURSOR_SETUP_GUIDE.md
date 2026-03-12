# 在 Cursor 中设置空气质量监控仪表板

## 🎯 快速开始指南

### 方法 1: 使用命令行（推荐）

```bash
# 1. 创建项目
npm create vite@latest air-quality-dashboard -- --template react-ts
cd air-quality-dashboard

# 2. 安装依赖
npm install react-router lucide-react
npm install -D tailwindcss @tailwindcss/vite @vitejs/plugin-react

# 3. 在 Cursor 中打开项目
code .  # 或者在 Cursor 中 File -> Open Folder
```

### 方法 2: 手动创建

1. 在 Cursor 中创建新文件夹 `air-quality-dashboard`
2. 打开终端运行上述命令
3. 使用本导出文档创建所有文件

---

## 📁 完整文件结构

```
air-quality-dashboard/
├── package.json
├── vite.config.ts
├── tsconfig.json
├── tsconfig.node.json
├── postcss.config.mjs
├── index.html
├── src/
│   ├── main.tsx
│   ├── app/
│   │   ├── App.tsx
│   │   ├── routes.tsx
│   │   ├── components/
│   │   │   └── Layout.tsx
│   │   ├── data/
│   │   │   └── locations.ts
│   │   └── pages/
│   │       ├── HomePage.tsx
│   │       ├── SearchPage.tsx
│   │       ├── FavoritesPage.tsx
│   │       ├── SettingsPage.tsx
│   │       ├── CompareLocationsPage.tsx
│   │       └── LocationDetailPage.tsx
│   └── styles/
│       ├── index.css
│       ├── tailwind.css
│       ├── theme.css
│       └── fonts.css
└── README.md
```

---

## 📄 逐个创建文件

### 1. package.json

```json
{
  "name": "air-quality-dashboard",
  "private": true,
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "lucide-react": "^0.487.0",
    "react": "^18.3.1",
    "react-dom": "^18.3.1",
    "react-router": "^7.13.0"
  },
  "devDependencies": {
    "@tailwindcss/vite": "^4.1.12",
    "@types/react": "^18.3.1",
    "@types/react-dom": "^18.3.1",
    "@vitejs/plugin-react": "^4.7.0",
    "tailwindcss": "^4.1.12",
    "typescript": "^5.7.2",
    "vite": "^6.3.5"
  }
}
```

保存后运行: `npm install`

### 2. vite.config.ts

```typescript
import { defineConfig } from 'vite'
import path from 'path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  assetsInclude: ['**/*.svg', '**/*.csv'],
})
```

### 3. tsconfig.json

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "useDefineForClassFields": true,
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true,
    "jsx": "react-jsx",
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true,
    "baseUrl": ".",
    "paths": {
      "@/*": ["./src/*"]
    }
  },
  "include": ["src"],
  "references": [{ "path": "./tsconfig.node.json" }]
}
```

### 4. tsconfig.node.json

```json
{
  "compilerOptions": {
    "composite": true,
    "skipLibCheck": true,
    "module": "ESNext",
    "moduleResolution": "bundler",
    "allowSyntheticDefaultImports": true
  },
  "include": ["vite.config.ts"]
}
```

### 5. postcss.config.mjs

```javascript
export default {
  plugins: {
    '@tailwindcss/postcss': {},
  },
}
```

### 6. index.html

```html
<!doctype html>
<html lang="zh-CN">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/vite.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Air Quality Dashboard | 空气质量监控仪表板</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

### 7. src/main.tsx

```typescript
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './app/App'
import './styles/index.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
```

### 8. 样式文件

**src/styles/index.css**
```css
@import './fonts.css';
@import './tailwind.css';
@import './theme.css';
```

**src/styles/tailwind.css**
```css
@import "tailwindcss";
```

**src/styles/theme.css**
```css
:root {
  --color-primary: #3b82f6;
  --color-secondary: #8b5cf6;
  --color-success: #10b981;
  --color-warning: #f59e0b;
  --color-danger: #ef4444;
}

* {
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen',
    'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue',
    sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}
```

**src/styles/fonts.css**
```css
/* 可选: 添加自定义字体 */
```

---

## 🔥 复制代码文件

接下来，从以下文档复制代码到对应文件：

### 核心文件（必需）

1. **src/app/App.tsx** - 见 EXPORT_README.md
2. **src/app/routes.tsx** - 见 EXPORT_README.md  
3. **src/app/data/locations.ts** - 见 CODE_EXPORT.md
4. **src/app/components/Layout.tsx** - 见 CODE_EXPORT.md

### 页面文件（必需）

从项目中复制以下文件：
- src/app/pages/HomePage.tsx
- src/app/pages/SearchPage.tsx
- src/app/pages/FavoritesPage.tsx
- src/app/pages/SettingsPage.tsx
- src/app/pages/CompareLocationsPage.tsx
- src/app/pages/LocationDetailPage.tsx

---

## ⚡ 运行项目

```bash
# 开发模式
npm run dev

# 构建生产版本
npm run build

# 预览构建
npm run preview
```

访问: http://localhost:5173

---

## 🐛 常见问题

### Q: 出现 "react-router-dom" 错误
**A**: 确保使用 `react-router` 而不是 `react-router-dom`

### Q: Tailwind 样式不生效
**A**: 检查 vite.config.ts 中是否正确引入 @tailwindcss/vite 插件

### Q: 实时定位不工作
**A**: 
1. 确保在 HTTPS 或 localhost 环境下
2. 浏览器需要授权位置权限
3. 检查浏览器控制台是否有错误

### Q: TypeScript 报错
**A**: 运行 `npm install` 确保所有依赖已安装

---

## 📚 下一步

1. ✅ 测试所有页面导航
2. ✅ 点击"Get My Location"按钮测试定位
3. ✅ 点击城市卡片查看详情
4. ✅ 尝试搜索功能
5. ✅ 自定义城市数据

---

## 💡 提示

- 使用 Cursor 的 AI 功能帮助调试
- Cmd/Ctrl + K 使用 Cursor 命令
- 可以要求 Cursor AI 添加新功能
- 建议使用 Git 进行版本控制

---

**祝您使用愉快！** 🎉

如有问题，请查看完整的导出文档。
