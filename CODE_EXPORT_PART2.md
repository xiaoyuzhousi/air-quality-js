# 完整代码导出 (第2部分) - 其他页面

## 📦 src/app/pages/SearchPage.tsx

查看 `/src/app/pages/SearchPage.tsx` 文件

## 📦 src/app/pages/FavoritesPage.tsx

查看 `/src/app/pages/FavoritesPage.tsx` 文件

## 📦 src/app/pages/SettingsPage.tsx

查看 `/src/app/pages/SettingsPage.tsx` 文件

## 📦 src/app/pages/CompareLocationsPage.tsx

查看 `/src/app/pages/CompareLocationsPage.tsx` 文件

## 📦 src/app/pages/LocationDetailPage.tsx

查看 `/src/app/pages/LocationDetailPage.tsx` 文件

---

## 🚀 在 Cursor 中使用的快速指南

### 步骤 1: 创建新项目

```bash
npm create vite@latest air-quality-dashboard -- --template react-ts
cd air-quality-dashboard
```

### 步骤 2: 安装依赖

```bash
npm install react-router lucide-react
npm install -D tailwindcss @tailwindcss/vite @vitejs/plugin-react vite
```

### 步骤 3: 创建文件结构

```
src/
├── main.tsx
├── app/
│   ├── App.tsx
│   ├── routes.tsx
│   ├── components/
│   │   └── Layout.tsx
│   ├── data/
│   │   └── locations.ts
│   └── pages/
│       ├── HomePage.tsx
│       ├── SearchPage.tsx
│       ├── FavoritesPage.tsx
│       ├── SettingsPage.tsx
│       ├── CompareLocationsPage.tsx
│       └── LocationDetailPage.tsx
└── styles/
    ├── index.css
    ├── tailwind.css
    ├── theme.css
    └── fonts.css
```

### 步骤 4: 复制所有文件内容

从导出文件中复制所有代码到对应的文件中。

### 步骤 5: 运行项目

```bash
npm run dev
```

访问 http://localhost:5173

---

## ✨ 核心功能说明

### 1. 实时定位功能
- 使用浏览器原生 Geolocation API
- 获取用户当前GPS坐标（纬度、经度）
- 精确到小数点后6位
- 完整的错误处理和状态反馈

### 2. 路由系统
- 使用 React Router v7
- 多页面应用架构
- 动态路由参数（城市详情页）

### 3. 数据管理
- 8个马来西亚城市的AQI数据
- 实时状态显示
- 颜色编码系统

### 4. UI 组件
- 响应式设计
- Tailwind CSS v4
- Lucide React 图标库

---

## 📝 注意事项

1. **必须使用 `react-router` 而不是 `react-router-dom`**
2. **Node.js 版本需要 >= 18**
3. **实时定位需要 HTTPS 或 localhost**
4. **浏览器需要授权位置权限**

---

## 🔧 自定义配置

### 添加更多城市

编辑 `src/app/data/locations.ts`:

```typescript
{
  id: "9",
  name: "Your City",
  lat: 0.000,
  lng: 0.000,
  aqi: 50.0,
  status: "good",
  description: "Custom description",
}
```

### 修改主题颜色

编辑 `src/styles/theme.css`:

```css
:root {
  --color-primary: #your-color;
}
```

---

## 📱 移动端支持

应用已完全响应式设计，支持：
- 桌面 (1024px+)
- 平板 (768px - 1023px)
- 手机 (< 768px)

---

## 🌐 浏览器支持

- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+

---

**导出时间**: 2026-03-11
**版本**: 1.0.0
**作者**: Figma Make Assistant
