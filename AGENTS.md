# reframe-ask (`換個問法` / Reframe Ask)

- 本專案為獨立純靜態 Web App，資料夾、GitHub 儲存庫與 GitHub Pages 路徑同名：`reframe-ask`。
- 通用工程、美學、隱私、離線與發布規範以同層 `../webapp-kit/AGENTS.md` 與 `../webapp-kit/docs/TASTE.md` 為準。
- 介面母版沿用同層 `world-words` 的極簡紙卡架構，換上本主題專屬的冷棉麻索引卡配色、字體氣質、厚卡紙切牌音效與 1,000 則原創核實提問子彈庫（10 大分類各 100 則）。

## 產品邊界與不可妥協原則

- **不給答案、不說教、無廉價心靈雞湯**：每張卡片僅呈現一則能瞬間切斷內耗或讓大腦轉彎的提問，以及背後對應的真實心理學／哲學／經濟學／決策框架名稱與出處。
- **零上傳隱私**：所有書籤、洗牌順序、篩選類別、語言與偏好僅保存於瀏覽器 `localStorage`；零帳號、零後端、零外部執行期 CDN。
- **單手拇指友善與 80/20**：主畫面維持極簡留白與三顆底部動作鍵（`抽下一問`、`Google 深挖 ↗`、`分享這一問`），類別篩選（全部 1,000／自我抽離／決策焦慮／關係邊界／創作卡關／時間視角／焦慮拆解／工作優先級／身體與休息／金錢與價值觀／關係與遺憾）、本機書籤管理、雙語對照與音效開關收進 `？`。
- **R053 分享歸類**：屬帶參數互動卡片型工具（`#prompt-id` 直達同一張問句卡），分享按鈕置於主頁底部動作列；既有 110 則 ID 永久鎖定於索引 `0..109` 不變。

## 常用指令

```powershell
node tools/icons.mjs
node tools/offline.mjs
node --test tools/verify.mjs
node tools/preview.mjs
node ../webapp-kit/tools/stability-lint.mjs reframe-ask
node ../webapp-kit/tools/stability-smoke.mjs reframe-ask
```
