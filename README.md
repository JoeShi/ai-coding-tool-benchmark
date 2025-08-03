# 落地页比较

该项目包含两个落地页实现，用于比较目的：

- `cursor-landing-page`：一个使用标准 React 设置构建的落地页。
- `kiro-landing-page`：另一个落地页实现，可能使用不同的库或结构。

## Prompt
```
根据 Figma 的设计生成一个 Landing Page, 要求如下：

- 支持响应式布局
- 生成的代码样式与 Figma 中的设计保持一致
- Figma 设计中包含图片，你通过 Figma MCP 自行下载
- 不要生成子页面的代码
- 在和我交流的过程中使用中文

Figma Frame Link: https://www.figma.com/design/DPM51P7GVGd9ieSG9TvGQq/figma_to_code?node-id=1-902&t=njuTRPg0Wa81q2V1-4
```


## 目的

该仓库的主要目标是比较构建简单落地页的不同方法。这可以包括比较：

- 代码结构和组织
- 组件设计
- 样式化方法（例如，CSS，CSS-in-JS）
- 状态管理
- 构建配置和性能

## 开始

要运行任一项目，请导航到相应的目录并安装依赖项：

```bash
cd cursor-landing-page
npm install
npm start
```

或者对于另一个项目：

```bash
cd kiro-landing-page
npm install
npm start
```