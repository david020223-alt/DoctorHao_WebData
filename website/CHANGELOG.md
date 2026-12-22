# 外觀版本紀錄（Design Changelog）

版本規則見 `docs/06-design-versions.md`。每個版本對應 git tag `design-vX.Y.Z`。

## design-v1.9.0（預覽）

新增衛教影音索引、短片播放器、研究數據圖表與粉專導流。影片草稿只在開發模式或 MEDIA_PREVIEW=1 顯示。

## design-v1.8.0 — 2026-10-13

- 新增 Cloudflare 私人閱讀統計：每頁瀏覽、前景有效停留、正文閱讀深度、來源分類及門診／延伸閱讀點擊。
- 每次載入的隨機識別碼僅供去重，不追蹤跨頁身分；短期快照與每日彙總分開保存，原有累計計數器保持獨立。
- 頁尾新增閱讀統計說明及停用設定；本機閱讀報表使用獨立金鑰讀取，不公開報表或金鑰。

## design-v1.7.0 — 2026-10-07

- 補齊 10 篇文章的專屬 2D 主題縮圖：高壓氧系列 6 篇、血糖、脂肪肝、登山與重訓。
- 各圖包含主題文字及簡短附註，沿用網站青綠色系；文章列表、文章頁首與社群分享圖共用最佳化圖片。
- 原始向量繪圖程式位於 `scripts/article-thumbnails.mjs`，可重建 1200 × 630 WebP 素材。

## design-v1.6.0 — 2026-09-16

- 52 篇文章的互動 3D 區塊改為白底 2D 向量示意，圖下直接顯示三項文字附註，並提供附註版 SVG 下載。
- 圖解索引改用 2D 縮圖與下載；停用舊版立體封面備援。
- 六張內文示意圖改為平面風格；自動檢查流程改驗證 2D 素材，避免重新產生舊版模型。

## design-v1.5.1 — 2026-09-16

- 首頁瀏覽人次移至頁尾最底部，以與版權資訊一致的小字單行顯示，移除獨立大區塊。

## design-v1.5.0 — 2026-09-15

- 頁首導覽列新增 Threads 圖示連結，連至既有的 @drchenghao 帳號，桌機與手機頂部皆可直接開啟。
- 手機選單另提供具帳號文字的 Threads 連結，並調整小螢幕頁首間距。
- 首頁門診資訊下方新增網站瀏覽人次，從功能上線起累計全站可見頁面的載入次數，並顯示起算日期。
- 使用 Workers Free 支援的 SQLite Durable Object 原子累加，重新發布保留數值；排除已知爬蟲及跨站送出的計數請求，僅儲存總數與起算日期。

## design-v1.4.2 — 2026-09-15

- 依使用者提供的資料，專科／證照新增「高壓氧專科醫師」、「中華民國肥胖研究學會專科醫師」，並從個人專業領域及證照清單移除針灸、針刀。
- 首頁的專科／證照摘要改為讀取共用醫師資料，與關於頁保持一致。

## design-v1.4.1 — 2026-09-15

- 首頁、關於頁與一般網站頁面的 Open Graph／Twitter 分享縮圖改用使用者提供的 Logo 原圖，附上正確尺寸與替代文字。
- 衛教文章維持各篇文章的專屬分享封面。

## design-v1.4.0 — 2026-09-15

- 全站頁首與頁尾採用使用者提供的籃球投籃剪影 Logo，保留原圖文字、色彩與比例。
- Logo 由共用元件顯示，調整留白、頁首高度與手機／桌機選單切換寬度。

## design-v1.3.0 — 2026-09-10

**主題：64 張 AI 生成編輯插畫上線（依 `design/image-production/` 規格，由另一個 AI 以 xAI Imagine 產生並放入 `src/assets/generated/`）。**

新增
- 52 篇文章封面（1600×900 WebP）：列表卡片、文章頁封面、相關文章小卡、OG 分享圖自動改用；三篇已有真實照片者維持照片。
- 3 張治療頁主圖（葡萄糖增生、PRP、醫療體重管理，1200×900）；BMA 主圖依規格暫存於 `treatments/_hold/`，服務確認前不上線。
- 3 張專欄分類橫幅（1800×600）：分類列表頁標題右側與首頁專欄磁磚。
- 6 張首頁／全站裝飾背景：Hero 桌機／手機、醫師照片後方、區塊分隔、門診區、頁尾；原 SVG 裝飾退為備援。
- `design/image-production/GENERATION.md` 生成紀錄（實際模型、例外處理：`hamstring-strain-curry` 改為器材靜物）。

效果
- 專欄列表不再出現 3D 渲染封面（生成圖優先順序高於 3D 醫學示意圖）；文章頁的「醫學圖解」區塊仍在內文之後提供。

待確認
- 生成圖為編輯概念圖，上線前請醫師抽查與文章主題是否相符（`docs/05-todo-for-owner.md`）。

## design-v1.2.0 — 2026-09-10

**主題：合併另一個 AI 推送的「醫學圖解與 3D 素材庫」，並加上顯示開關。**

新增（來自遠端 `main`，由 CI bot 產生）
- `public/medical-visuals/`：52 篇文章各 6 個靜態圖（封面 1600/800/480、SVG＋WebP 圖卡、OG 分享圖）、47 組 GLB 3D 模型與預覽、膝屈曲 MP4；`src/data/medical-visuals.json` 資料表。
- `MedicalVisual.astro`／`MedicalModel.astro`：文章頁「醫學圖解」區塊（三點解說、注意事項、可下載圖卡、按下按鈕才載入的 `@google/model-viewer` 3D 檢視器）。
- `/medical-visuals/` 圖庫索引頁。

本版整合調整
- `src/data/site.js` 新增 `MEDICAL_VISUALS` 開關：`covers`（3D 渲染圖作為無照片文章的封面，預設開）、`section`（醫學圖解區塊位置，預設 `'after'`＝內文之後；原整合為內文之前）、`galleryIndexable`（預設 false：圖庫頁 noindex 並排除於 sitemap，待醫師審閱通過再開）。
- 封面優先順序統一為：frontmatter 真實照片 → GPT 生成圖（`src/assets/generated/`）→ 3D 醫學示意圖 → 分類幾何封面。
- 所有 3D 素材維持原標記 `clinician-review-pending`（尚待醫師審閱），前台顯示「示意草稿・尚待醫師審閱」。

注意
- `.github/workflows/medical-visuals.yml` 會在 `main` 上的文章、ArticleCard、ArticleLayout 等檔案變動時重建素材並由 bot 自動 commit 到 `main`；推送前請先 `git pull`。

## design-v1.1.0 — 2026-09-10

**主題：整合 SVG 視覺素材包與醫學解說圖，建立生成圖片放置區。**

新增
- 首頁 Hero 背景改用 `decor/hero-flow.svg`（桌機）／`decor/hero-flow-mobile.svg`（手機）；醫師照片後方改為 `decor/portrait-halo.svg` 光環。
- 首頁專欄區與門診區之間加入 `decor/section-wave.svg` 分隔曲線。
- 門診區塊背景 `decor/clinic-panel.svg`；頁尾背景 `decor/footer-flow.svg`。
- 四張治療卡與治療頁標題加入治療圖示（`treatments/*.svg`）。
- 「從問題開始找資訊」八格加入主題圖示（`topics/*.svg`）；主題頁與「可能相關的治療」列同步顯示圖示。
- 首頁專欄區的分類 chip 改為三張分類磁磚（`categories/*.svg` 插畫＋名稱＋說明）；分類列表頁標題右側顯示分類插畫。
- 6 張醫學解說圖（`public/medical/*.svg`）以 `<figure>` 嵌入 5 篇文章：ACL 與落地機制（2 張）、場邊 ABCDE、超音波導引、體操手腕生長板、運動性腦震盪。
- `src/assets/generated/` 放置區與 `src/lib/generated.ts` 自動偵測：放入文章封面／治療主圖／分類橫幅／裝飾背景即自動啟用，SVG 為備援。
- `<meta name="design-version">` 與 `DESIGN_VERSION` 常數。

變更
- `CategoryCover` 仍作為無封面文章的幾何備援（移除封面上的分類文字，避免與 chip 重複）。
- `.prose .figure` 樣式（深色資訊圖表邊框與圖說）。

未變更
- 色彩 token、字體、版面寬度、選單結構、門診／醫師資料。

## design-v1.0.0 — 2026-09-09

**第一版本。** Astro 7 靜態網站：Design System（teal 主色、amber 輔助色、Noto Sans TC）、首頁六區、關於頁、四個治療頁（11 段結構）、專欄（52 篇）、主題入口、門診頁、404、SEO／sitemap／JSON-LD、手機底部 CTA。
