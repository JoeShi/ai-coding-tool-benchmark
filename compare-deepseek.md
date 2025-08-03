# cursor-landing-page 与 kiro-landing-page 深度代码对比

## 主要差异

1. **代码结构**
   - cursor项目：所有组件直接写在App.js中，采用单一文件结构
   - kiro项目：采用高度组件化架构，通过LandingPage组件整合所有子组件

2. **数据管理**
   - cursor项目：数据直接硬编码在组件中
   - kiro项目：使用集中式的pageData对象管理所有页面数据

3. **图片处理**
   - cursor项目：直接导入图片资源
   - kiro项目：使用useImageOptimization hook进行图片优化

4. **测试覆盖**
   - cursor项目：无测试文件
   - kiro项目：为每个组件提供了测试文件

## 结论

kiro生成的代码结构更清晰、更易于维护，采用了现代React最佳实践；而cursor生成的代码更适合快速原型开发。两者都实现了相同的Figma设计，但架构方式差异显著。