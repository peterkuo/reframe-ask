# reframe-ask 專案交接

## 目標與使用情境
- 專案名稱與路徑：`C:\projects\webApp\reframe-ask`（「換個問法」／Reframe Ask，現行版本 `v003 · Beta`）
- 情境：當使用者陷入內耗、反芻、決策焦慮、關係邊界拉扯、創作卡關、失去時間尺度、工作優先級混亂、身體過載、金錢焦慮或關係遺憾時，打開單張極簡索引卡抽一則鋒利提問，不給答案與說教；需要深挖背後方法論時一鍵「Google 深挖 ↗」，並支援 `#id` 直達分享與本機書籤。
- 裝置優先：全裝置（行動裝置單手直握優先，桌面保留完整鍵盤快捷鍵與置中留白比例）。

## 使用者已確認的偏好、專案例外及原因
- 使用者授權升級目標：「一鍵短句／訊息子彈，都只有一百多句太少了。至少一千句吧」「8 案全部直接開工」，全程自主升級、驗收、提交、推送與收尾。
- 沿用 `world-words` 極簡紙卡母版架構與微互動手感；專屬冷棉麻索引卡（`#eef1f4` / `#254b62` / `#a6563b`）、厚卡紙切牌音效與 **1,000 則原創提問子彈庫**（10 大類各 100 則）。
- 保留首版全部 110 則原 ID 與原順序（索引 `0..109`），確保既有分享連結 `#id` 不跑位。
- R053 分享按鈕歸類：帶參數互動卡片型工具，分享鍵置於主頁底部操作列。
- 語料雙語（`zh-TW` / `en`）、外殼 18 語系（沿用 `world-words` 母版設計）。

## 檔案分工、資料保存、版本與快取機制
- `index.html`、`style.css`、`app.js`、`prompts.js`（1,000 則，約 540 KB 純文字）、`locales.js`（18 語系含 10 大分類）、`version.js`（`v003`）、`manifest.webmanifest`、`sw.js`、`site.js`、`download.js`、`versions.js`、`offline.html`
- `localStorage` 鍵名：`reframe-ask:state:v1`（含 `schemaVersion: 1`，全程 `try/catch` 安全讀寫；既有書籤與偏好完全相容，舊 `deck` 若長度從 110 變更為 1000 會自動安全重洗新牌組不報錯）。
- 編號顯示採 4 位數等寬 `tabular-nums`（`0001 / 1000`、`0042 / 1000`、`0001 / 0100`），`.card-index` 鎖定 `flex-shrink: 0; white-space: nowrap;`，`.card-tag` 限寬截斷避免手機窄螢幕換行或抖動。
- `sw.js` 隔離 `browser` 與 `manual`（安裝版手動更新）快取，偵測 `version.js` 升版至 `v003` 後自動刷新；`offline.html` 固定版本不自動更新。

## 單檔離線版產生與驗收、授權和素材來源
- `node tools/offline.mjs` 產生完全自包含的 `offline.html`（內嵌 CSS、JS、1,000 則語料、LICENSE 與版本號 `v003`）。
- 授權：`MIT License`（`LICENSE`，© 2026 TaiOne）。詳見 [RIGHTS.md](RIGHTS.md)。

## 本次更新的通用偏好與範本同步狀態
- 2026-12-26：依 `docs/REVIEW.md` 完成 `v002 → v003 · Beta` 手感與傳播修繕：
  1. **補上回看「上一張」歷史堆疊**：新增 `historyStack`（上限 200 筆）與 `drawPrev()`，支援跨輪重洗與書籤跳轉後回溯，並於 `.card-head` 左側補上 44×44px 低調 `#prevBtn`（含 RTL 鏡像）與鍵盤 `←` / `P`。
  2. **打通 10 大主題切換閉環**：將 `#cardTag` 改為可點擊按鈕（單一分類篩選時顯示「篩選中」狀態），點擊直接開啟 `？` 並聚焦 `#deckFilter`；將 `#helpDialog` 內的「偏好設定」移至「本機書籤收藏」上方並替 `#bookmarkList` 加上捲動上限（`220px`）；`switchCategory()` 切換後自動關閉彈窗並顯示 Toast 提示。
  3. **桌面分享引文與雙語框架**：剪貼簿分享改為結構化引文（提問＋框架＋`#id` 連結）；雙語模式開啟時於 `#frameName` 一併淡色顯示對照語系框架名。
  4. **關鍵細節收斂**：清空 `index.html` 寫死的預設英文卡片避免首幀閃爍；全域錯誤攔截過濾瀏覽器擴充套件雜訊；`#toast` 補上 `popover="manual"`（R098）；18 語系同步補齊新鍵值並重建 `offline.html`。
- 2026-12-25：完成 `v001 → v002 · Beta` 升級；對齊 `webApp/AGENTS.md`、`webapp-kit/AGENTS.md`、`webapp-kit/START.md` 與 `TASTE.md`。本案尚未登記 `webapp-kit` audit/dispatch baseline，採人工核對規範原文。

## 共用 webApps.html 與 GitHub 公開 webApps 目錄各自的登記及驗收狀態
- 發布後執行 `node C:\projects\webApp\webapp-kit\tools\publish-app.mjs reframe-ask --publish --auto-queue` 送入公開目錄投遞箱。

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
- 儲存庫：`https://github.com/peterkuo/reframe-ask`
- 分支：`main`（Pages 來源：`main` 根目錄）
- 正式網址：`https://peterkuo.github.io/reframe-ask/`

## 如何查核線上版本與本機待發布內容
- 正式站建置完成後查核 `index.html`、`version.js`（`v002`）、`offline.html` 與 `git ls-remote origin refs/heads/main`。

## 統計、搜尋驗證及索引狀態
- GoatCounter 端點為固定路徑 `/reframe-ask/`（排除參數、`#id`、本機預覽與離線單檔）。

## 已測項目與結果、實機待測項目
- 自動化測試全數通過（2026-12-26，`v003 · Beta`）：
  - `node tools/offline.mjs`：重建 `offline.html` 成功。
  - `node --test tools/verify.mjs`：16/16 PASS。
  - `node ../webapp-kit/tools/stability-lint.mjs reframe-ask`：0 error(s), 0 warn(s)。
  - `node ../webapp-kit/tools/stability-smoke.mjs reframe-ask`：5/5 gates PASS。
- 自動化測試全數通過（2026-12-25，`v002 · Beta`）：
  - `node --test tools/verify.mjs`：15/15 PASS（含 1,000 則唯一性、10 大類各 100 則、1,000 個框架名零重複、索引 `0..109` 舊錨點、簡繁與雞湯掃描、18 語系完整度、`offline.html` 一致性、`sw.js` 離線快取）。
  - `node ../webapp-kit/tools/stability-lint.mjs reframe-ask`：0 error(s), 0 warn(s)。
  - `node ../webapp-kit/tools/stability-smoke.mjs reframe-ask`：5/5 gates PASS。
  - 無頭 Edge CDP 檢查（`1280x800` 與 `390x844` × `zh-TW`/`de`/`ar` RTL）：4 位數編號 `0001 / 1000 → 0042 / 1000` 固定寬度 `87.2px`、零換行、零位移（Δx/Δw ≤ 0.1px）、零水平溢位、零與標籤重疊；篩選 `regret` 顯示 `0001 / 0100`；舊 `#ten-ten-ten` 與新 `#reg-first-step-today` 分享連結精準命中且自動切回全部 1,000 則；舊 110 則 `localStorage` 牌組自動安全重洗至 1,000 則並保留舊書籤；`file:// offline.html` 正常啟動（`v002 · Beta`、`0001 / 1000 → 0002 / 1000`）。
- 實機待測：iPhone Safari / Android Chrome 主畫面安裝、實體觸控手感、翻卡音效音量與系統分享面板。

## 已知限制與下一步
- 提問內文採 `zh-TW` 與 `en` 雙語精撰；其餘 16 語系顯示英文提問並完整在地化所有系統控制與 10 大分類。
- 後續若要移除 `Beta` 轉正，須先通過 5 角色黑盒假人驗貨（Persona QA）。

- 2026-12-27 (v004): 依 R105/R154 補齊 `[hidden] { display: none !important; }` / `#toast:not(:popover-open):not(.show)` 防護，`stability-lint` 0 錯誤與 `stability-smoke` 8/8 通過。
