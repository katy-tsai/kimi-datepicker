
# Kimi-datepicker

## 專案概述

一個功能完整、可擴展的 React DatePicker 元件，支援單選、範圍選擇、時間選擇等多種模式。

## 技術棧

框架: React 18+ with TypeScript
樣式: SCSS Modules
日期工具: dayjs
狀態管理: React Hooks (useState, useReducer)
表單整合: React Hook Form
無障礙: ARIA 標準、鍵盤導航

## 關鍵文檔參考

- **檔案結構**: `/docs/檔案結構.md`
- **專案架構**: `/docs/專案架構.md`

## 開發注意事項

### 效能優化

- 使用 React.memo 避免不必要的 DateCell 重渲染
- 日期計算使用 useMemo 快取
- 虛擬滾動（年份選擇器）

### 測試重點

- 邊界日期測試（月初/月底）
- 閏年處理
- 跨時區問題
- 鍵盤導航完整性
- 螢幕閱讀器相容性

### SCSS 變數管理

- 直接採用CSS Variables變數即可
- 在scss 的 styles.scss 引用所有用到的scss
- 各components的scss 放在對應的components scss中
- 全域的scss及變數放在 core 的資料夾中
- 用 @use引用 scss

## 開發指南

### 命名規範

- 元件: PascalCase (e.g., Button, UserProfile)
- 檔案: PascalCase for components, camelCase for utils
- 變數/函數: camelCase (e.g., getUserData, isLoading)
- 常數: UPPER_SNAKE_CASE (e.g., API_BASE_URL)
- 型別/介面: PascalCase (e.g., User, ApiResponse)
- CSS Classes: BEM 命名法 (e.g., button__icon--active)

### Git Commit 規範

使用 Conventional Commits:

- feat: 新增使用者登入功能
- fix: 修復購物車數量計算錯誤
- docs: 更新 API 文件
- style: 調整按鈕樣式
- refactor: 重構商品列表元件
- test: 新增 Button 元件測試
- chore: 更新依賴套件

### 程式碼審查要點

- TypeScript 型別定義完整
- 無 console.log 殘留
- 元件有適當的 props 驗證
- 有處理錯誤情況
- 有適當的 loading 狀態
- 無障礙性（a11y）考量
- 響應式設計實作
- 效能最佳化（useMemo, useCallback）

### 效能最佳化建議

- 程式碼分割: 使用 React.lazy 和 Suspense
- 圖片最佳化: 使用 WebP 格式、lazy loading
- 快取策略: 使用 React Query 的快取機制
- 避免不必要的重渲染: 使用 React.memo、useMemo、useCallback
- Bundle 分析: 定期使用 vite-bundle-visualizer 分析
