# 空气质量监控仪表板 - 代码导出

这是一个完整的空气质量监控仪表板应用，使用 React、TypeScript 和 Tailwind CSS 构建。

## 📁 项目结构

```
air-quality-dashboard/
├── package.json
├── vite.config.ts
├── postcss.config.mjs
├── tsconfig.json
├── index.html
├── src/
│   ├── main.tsx
│   ├── app/
│   │   ├── App.tsx
│   │   ├── routes.tsx
│   │   ├── components/
│   │   │   └── Layout.tsx
│   │   ├── pages/
│   │   │   ├── HomePage.tsx
│   │   │   ├── SearchPage.tsx
│   │   │   ├── FavoritesPage.tsx
│   │   │   ├── SettingsPage.tsx
│   │   │   ├── CompareLocationsPage.tsx
│   │   │   └── LocationDetailPage.tsx
│   │   └── data/
│   │       └── locations.ts
│   └── styles/
│       ├── index.css
│       ├── tailwind.css
│       ├── theme.css
│       └── fonts.css
```

## 🚀 快速开始

### 1. 创建项目

```bash
# 使用 Vite 创建 React + TypeScript 项目
npm create vite@latest air-quality-dashboard -- --template react-ts
cd air-quality-dashboard
```

### 2. 安装依赖

```bash
# 安装所有必需的依赖
npm install react-router lucide-react tailwindcss @tailwindcss/vite @vitejs/plugin-react vite
```

### 3. 配置文件

复制以下文件内容到对应的文件中。

## 📄 核心文件内容

### package.json

```json
{
  "name": "air-quality-dashboard",
  "private": true,
  "version": "0.0.1",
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
    "@vitejs/plugin-react": "^4.7.0",
    "tailwindcss": "^4.1.12",
    "typescript": "^5.7.2",
    "vite": "^6.3.5"
  }
}
```

### vite.config.ts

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

### tsconfig.json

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

### tsconfig.node.json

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

### index.html

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/vite.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Air Quality Dashboard</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

### src/main.tsx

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

### src/app/App.tsx

```typescript
import { RouterProvider } from 'react-router';
import { router } from './routes';

export default function App() {
  return <RouterProvider router={router} />;
}
```

### src/app/routes.tsx

```typescript
import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import { HomePage } from "./pages/HomePage";
import { SearchPage } from "./pages/SearchPage";
import { FavoritesPage } from "./pages/FavoritesPage";
import { SettingsPage } from "./pages/SettingsPage";
import { CompareLocationsPage } from "./pages/CompareLocationsPage";
import { LocationDetailPage } from "./pages/LocationDetailPage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: HomePage },
      { path: "search", Component: SearchPage },
      { path: "favorites", Component: FavoritesPage },
      { path: "settings", Component: SettingsPage },
      { path: "compare", Component: CompareLocationsPage },
      { path: "location/:cityName", Component: LocationDetailPage },
    ],
  },
]);
```

### src/styles/index.css

```css
@import './fonts.css';
@import './tailwind.css';
@import './theme.css';
```

### src/styles/tailwind.css

```css
@import "tailwindcss";
```

### src/styles/theme.css

```css
/* 默认主题样式 */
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

### src/styles/fonts.css

```css
/* 字体导入文件（如需要可以添加自定义字体） */
```

## ✨ 主要功能

1. **实时定位** - 获取用户GPS坐标
2. **多页面路由** - 使用 React Router 实现页面导航
3. **空气质量监控** - 显示多个城市的AQI数据
4. **搜索功能** - 搜索和过滤城市
5. **响应式设计** - 适配桌面和移动设备

## 🎯 运行项目

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build

# 预览生产构建
npm run preview
```

## 📝 注意事项

1. 确保 Node.js 版本 >= 18
2. 使用 `react-router` 而不是 `react-router-dom`
3. Tailwind CSS v4 已集成
4. 实时定位需要浏览器支持 Geolocation API

## 🌐 浏览器兼容性

- Chrome (推荐)
- Firefox
- Safari
- Edge

需要启用位置权限才能使用实时定位功能。

---

**创建日期**: 2026-03-11
**版本**: 1.0.0
