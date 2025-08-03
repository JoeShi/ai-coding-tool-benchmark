# Cursor 和 Kiro 生成的 Landing Page 代码比较

## 提示词

两个项目使用了相同的提示词：根据指定的 Figma 设计生成支持响应式布局的 Landing Page，代码样式与设计一致，从 Figma 下载图片，不生成子页面，并在交流中使用中文。Figma 链接相同。

## 项目结构

- **Cursor (cursor-landing-page)**:
  - 基于 Create React App。
  - 主要代码集中在 `src/App.js` 和 `src/App.css`。
  - `App.js` 包含所有页面组件和逻辑，直接渲染导航、英雄区、特性卡片等。
  - 资产文件放在 `src/assets/`。
  - 结构简单，适合快速原型，但不模块化。

- **Kiro (kiro-landing-page)**:
  - 同样基于 Create React App。
  - 采用模块化结构，`src/components/` 下有多个子文件夹，如 Navigation、Hero、FeatureCards 等，每个组件有自己的 JS 和 CSS 文件。
  - `App.js` 仅导入 `LandingPage.js`，后者组装所有组件。
  - 包含 hooks（如 useImageOptimization）、styles 和 utils 文件夹。
  - 结构更组织化，便于维护和扩展。

## 依赖关系

两个项目的 `package.json` 几乎相同，包括 React 19.1.1、react-scripts 5.0.1 等测试库。无显著差异。

## 代码实现

- **组件和逻辑**:
  - Cursor: 所有组件内联在 App.js 中，使用硬编码的数据和导入的图片。逻辑简单，直接使用 JSX 构建页面。
  - Kiro: 组件分离，例如 Hero.js、FeatureCards.js 等。使用 pageData 对象集中数据，便于管理。引入了图像优化 hook。

- **样式和响应式**:
  - Cursor: 所有样式在 App.css 中，包含媒体查询支持响应式（如调整 padding、grid）。
  - Kiro: 样式分散在组件 CSS 文件中（如 LandingPage.css），同样支持响应式。App.css 最小化。

- **图片处理**:
  - 两者都从 Figma 下载图片，放在 public/images/ 或 src/assets/。
  - Kiro 额外使用了 LazyImage 组件和优化 hook，支持 WebP 等。

## 优缺点

- **Cursor**: 快速生成，代码简单易懂，但维护性差（单一文件过长）。适合小型项目。
- **Kiro**: 模块化更好，包含测试文件和优化，适合更大项目。但生成的文件更多，初始设置复杂。

两者都忠实于 Figma 设计，支持响应式布局。