

# qiankun-demo

基于 qiankun 的微前端示例项目，主应用采用 Vue 3，子应用采用 React。

## 项目简介

本项目是一个微前端架构演示应用，采用 [qiankun](https://qiankun.umijs.org/) 框架实现。主应用（主容器）使用 Vue 3 + Vite 构建，子应用使用 React + Vite 构建，展示了如何在主应用中加载和管理多个子应用。

## 项目结构

```
qiankun-demo/
├── main-app/          # 主应用（Vue 3 容器）
│   └── src/
│       ├── views/
│       │   └── ReactApp.vue   # 加载 React 子应用的视图
│       └── ...
└── app-react/         # 子应用（React 微应用）
    └── src/
        └── ...
```

## 技术栈

- **主应用**: Vue 3 + Vite
- **子应用**: React + Vite
- **微前端框架**: qiankun

## 快速开始

### 安装依赖

```bash
# 安装主应用依赖
cd main-app
npm install
# 或使用 pnpm
pnpm install

# 安装子应用依赖
cd ../app-react
npm install
# 或使用 pnpm
pnpm install
```

### 启动应用

1. 启动子应用（React）：
   ```bash
   cd app-react
   npm run dev
   ```
   子应用默认运行在 `http://localhost:5174`

2. 启动主应用（Vue）：
   ```bash
   cd main-app
   npm run dev
   ```
   主应用默认运行在 `http://localhost:5173`

### 访问应用

启动完成后，访问主应用 `http://localhost:5173`，点击导航栏中的「React 子应用」即可加载 React 子应用。

## 主应用配置说明

主应用通过 `ReactApp.vue` 组件使用 qiankun 的 `loadMicroApp` 方法加载 React 子应用。子应用需要导出生命周期钩子函数供主应用调用。

## 子应用导出配置

子应用（React）需要配置以下导出以兼容 qiankun：

```javascript
// 子应用需要导出生命周期钩子
let root
function render(props) {
  // 渲染应用
}
export async function bootstrap() {}
export async function mount(props) {
  render(props)
}
export async function unmount() {}
```

## 许可证

MIT License