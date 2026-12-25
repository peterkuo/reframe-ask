# reframe-ask 專案交接

## 目標與使用情境
- 專案名稱與路徑：`C:\projects\webApp\reframe-ask`（「換個問法」／Reframe Ask，首版 `v001 · Beta`）
- 情境：當使用者陷入內耗、反芻、決策焦慮、關係邊界拉扯、創作卡關或失去時間尺度時，打開單張極簡索引卡抽一則鋒利提問，不給答案與說教；需要深挖背後方法論時一鍵「Google 深挖 ↗」，並支援 `#id` 直達分享與本機書籤。
- 裝置優先：全裝置（行動裝置單手直握優先，桌面保留完整鍵盤快捷鍵與置中留白比例）。

## 使用者已確認的偏好、專案例外及原因
- 由總控對話傳達全權授權自主建立、驗收、本機提交、發布 GitHub Pages、送入公開目錄投遞箱並完成標準收尾。
- 沿用 `world-words` 極簡紙卡母版架構與微互動手感；專屬換裝為冷棉麻索引卡（`#eef1f4` / `#254b62` / `#a6563b`）、厚卡紙切牌音效與 110 則原創提問子彈庫。
- R053 分享按鈕歸類：帶參數互動卡片型工具，分享鍵置於主頁底部操作列。
- 語料雙語（`zh-TW` / `en`）、外殼 18 語系（沿用 `world-words` 母版設計）。

## 檔案分工、資料保存、版本與快取機制
- `index.html`、`style.css`、`app.js`、`prompts.js`、`locales.js`、`version.js`、`manifest.webmanifest`、`sw.js`、`site.js`、`download.js`、`versions.js`、`offline.html`
- `localStorage` 鍵名：`reframe-ask:state:v1`（含 `schemaVersion: 1`，全程 `try/catch` 安全讀寫，記錄語言偏好、音效、雙語對照、抽牌範圍、洗牌順序、游標與本機書籤）。
- `sw.js` 隔離 `browser` 與 `manual`（安裝版手動更新）快取；`offline.html` 固定版本不自動更新。

## 單檔離線版產生與驗收、授權和素材來源
- `node tools/offline.mjs` 產生完全自包含的 `offline.html`（內嵌 CSS、JS、LICENSE 與版本號，保留 `feedback`、`otherApps` 白名單連結）。
- 授權：`MIT License`（`LICENSE`，© 2026 TaiOne）。詳見 [RIGHTS.md](RIGHTS.md)。

## 本次更新的通用偏好與範本同步狀態
- 2026-12-25：開工前已讀取 `webApp/AGENTS.md`、`webapp-kit/AGENTS.md`、`webapp-kit/START.md`、`webapp-kit/docs/TASTE.md`、`design.md`、`languages.md`、`legal.md`、`publishing.md` 並對齊母版 `world-words`。

## 共用 webApps.html 與 GitHub 公開 webApps 目錄各自的登記及驗收狀態
- 待發布與投遞更新。

## 本機預覽、測試、建置及發布指令
```powershell
node tools/icons.mjs
node tools/offline.mjs
node --test tools/verify.mjs
node tools/preview.mjs
node ../webapp-kit/tools/stability-lint.mjs reframe-ask
node ../webapp-kit/tools/stability-smoke.mjs reframe-ask
```

## GitHub 儲存庫、分支、Pages 來源、正式網址
- 儲存庫：`https://github.com/peterkuo/reframe-ask`（待建立推送）
- 分支：`main`（Pages 來源：`main` 根目錄）
- 正式網址：`https://peterkuo.github.io/reframe-ask/`

## 如何查核線上版本與本機待發布內容
- 正式站建置完成後查核 `index.html`、`version.js`、`offline.html` 與 `git ls-remote origin refs/heads/main`。

## 統計、搜尋驗證及索引狀態
- GoatCounter 端點已設定為固定路徑 `/reframe-ask/`（排除參數、`#id`、本機預覽與離線單檔）。尚未驗證線上入帳與 Google Search Console。

## 已測項目與結果、實機待測項目
- 待執行本輪自動化測試與無頭煙霧測試。
- 實機待測：iPhone Safari / Android Chrome 主畫面安裝、實體觸控手感、翻卡音效音量與系統分享面板。

## 已知限制與下一步
- 提問內文採 `zh-TW` 與 `en` 雙語精撰；其餘 16 語系顯示英文提問並完整在地化所有系統控制與說明。
- 後續若要移除 `Beta` 轉正，須先通過 5 角色黑盒假人驗貨（Persona QA）。
