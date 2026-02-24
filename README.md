# React 组件封装为 Web Component 并在 Vue 中使用

本示例演示如何将 React 组件封装成标准 Web Component（自定义元素），并在 Vue 3 项目中直接使用。

## 项目结构

```
react-vue-webcomponent-demo/
├── react-wc/          # React 计数器组件 + 封装为 Web Component
│   ├── src/
│   │   ├── Counter.tsx   # React 组件
│   │   └── index.ts      # 注册自定义元素 <react-counter>
│   └── dist/             # 构建产物（npm run build 后生成）
├── vue-app/          # Vue 3 项目，引用并展示 Web Component
│   └── src/
│       ├── App.vue       # 使用 <react-counter> 标签
│       └── main.js       # 引入 react-counter-wc 以注册组件
└── README.md
```

## 技术要点

### 1. React → Web Component

- 使用 [react-to-webcomponent](https://github.com/bitovi/react-to-webcomponent) 将 React 组件转为 Custom Element。
- 自定义元素名：`react-counter`，支持属性：`initial-count`、`step`、`title`。
- React 侧用 Vite 打包为库（ES + UMD），供任意框架或原生 HTML 使用。

### 2. Vue 中使用

- Vue 会把未知标签当自定义组件处理，需在 Vite 的 Vue 插件里把 `react-counter` 标记为自定义元素：
  - `compilerOptions.isCustomElement: (tag) => tag === 'react-counter'`
- 在 `main.js` 中 `import 'react-counter-wc'`，执行后即可在任意模板里使用 `<react-counter>`。
- 通过属性传参，例如：`:initial-count="10"`、`:step="2"`、`:title="title"`。

## 快速开始

### 1. 安装依赖并构建 React Web Component

```bash
cd react-wc
npm install
npm run build
```

### 2. 安装依赖并启动 Vue 项目

```bash
cd ../vue-app
npm install
npm run dev
```

浏览器访问控制台输出的本地地址（如 http://localhost:5173），即可看到 Vue 页面中渲染的 React 计数器（Web Component）。

## 使用方式

在 Vue 模板中直接使用自定义元素：

```vue
<template>
  <react-counter
    :initial-count="10"
    :step="2"
    title="我的计数器"
  />
</template>
```

| 属性 (attribute) | 类型   | 说明           |
|------------------|--------|----------------|
| `initial-count`  | number | 初始计数值     |
| `step`           | number | 每次加减的步长 |
| `title`          | string | 标题文案       |

## 扩展

- 在 `react-wc/src/Counter.tsx` 中修改或新增 React 组件，在 `index.ts` 中注册新的 Custom Element。
- 同一方式产出的 Web Component 也可在 Angular、Svelte 或纯 HTML 中使用。
