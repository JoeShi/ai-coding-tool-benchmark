# cursor-landing-page 与 kiro-landing-page 代码对比

## 1. 目录结构与组织

- **cursor-landing-page**：
  - 主要页面结构全部集中在 `src/App.js`，所有页面内容、布局、图片引用均在一个文件内实现。
  - 资源图片集中在 `src/assets/`，样式集中在 `App.css`。
  - 结构简单，适合小型项目或原型。

- **kiro-landing-page**：
  - 采用高度组件化设计，`src/App.js` 仅负责引入 `LandingPage` 组件。
  - `LandingPage` 组件下又拆分为 Navigation、Hero、FeatureCards、ContentSection、ContentCards、Testimonials、Footer 等多个子组件，每个组件单独维护。
  - 公共样式、工具函数、hooks、通用组件（如 Button、LazyImage）均有独立目录，结构更清晰，便于维护和扩展。

## 2. 代码实现风格

- **cursor**：
  - 采用函数式组件，所有页面结构直接写在一个大组件中。
  - 图片、文案、按钮等均为硬编码，缺乏数据驱动。
  - 交互逻辑极少，基本无可访问性增强。
  - 适合快速生成静态页面，但不利于后续维护和功能扩展。

- **kiro**：
  - 组件化、模块化程度高，页面数据集中管理，通过 props 传递给各子组件。
  - 组件内部实现了懒加载图片、按钮复用、可访问性（aria-label、tabIndex、skip-link）、滚动定位、事件分发等。
  - 代码更易读、易维护，便于团队协作和后续功能拓展。

## 3. 响应式与可访问性

- **cursor**：
  - 响应式布局主要依赖 CSS，未见明显可访问性增强措施。
  - 导航、按钮等无特殊处理。

- **kiro**：
  - 响应式布局基础良好，且对可访问性有专门优化，如 skip-link、aria-label、焦点管理等。
  - 组件如 Navigation、Footer 支持键盘导航和无障碍体验。

## 4. 资源与样式

- **cursor**：
  - 图片资源集中于 assets，直接 import 使用。
  - 样式全部在 App.css，未做模块化。

- **kiro**：
  - 图片资源集中于 public/images，通过路径引用，部分组件支持图片懒加载和格式优化。
  - 样式按组件拆分，支持 utilities 公共样式，结构更清晰。

## 5. 总结

- **cursor-landing-page** 适合快速生成静态页面，结构简单，适合个人或小型项目原型。
- **kiro-landing-page** 采用企业级前端最佳实践，组件化、可维护性、可访问性、扩展性均优于 cursor 版本，更适合生产环境和团队协作。

---

> 两者 prompt.md 完全一致，均基于同一 Figma 设计和提示词生成。