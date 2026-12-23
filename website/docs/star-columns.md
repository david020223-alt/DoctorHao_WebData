# 球星專欄上架流程

每集維護一個 Markdown 檔。EP01 的 [原始文章](../src/content/articles/star-er-01-goga-pectoralis.md) 與 [圖文預覽](ep01-preview.md) 可作為範例。預覽由原始文章產生，請勿分開修改。

1. 在 src/content/articles 放入新文章。使用唯一英文短網址。影片集數填 category 為 star-er，並填入 episode 的 number、youtubeId、seconds、summary。球星傷病圖文加上 star-injuries 標籤。需要同時出現在運動傷害及疼痛時，再加 sports-injury。純圖文也可直接使用 star-injuries 分類。
2. 用已公開且可嵌入的 YouTube 影片 ID，勿將原始影片、私有素材、聲音樣本或登入檔存進 Git。首次上架確認頻道、正確日期、逐字字幕、手機播放和備援連結。將圖解放在 public 下單獨的集數目錄，加入有意義的替代文字。
3. 分開描述球隊公告、現場報導與推測受力。註明研究母群、分母與限制。核對圖片作者、作品名、修改方式、授權原頁、AI 示意說明和免責聲明。文章結尾放入粉專與延伸閱讀。
4. 在 website 目錄使用 Node 24。安裝鎖定相依套件後，執行下列檢查。EP01 驗收會讀取建置後 HTML，檢查雙分類、七篇舊文、影片、圖檔與授權資訊。

```sh
npm ci
node scripts/preview-episode.mjs star-er-01-goga-pectoralis
npm run build
node scripts/verify-star-er.mjs
npm run check
npm run preview
```

5. 測試首頁、手機選單、專欄列表與文章。正式發布前須比對本機尚未同步的改動，尤其是 Worker 與瀏覽統計設定。按官網 README 的 Wrangler 流程從完整建置部署，保留原有 Durable Object 與資產設定。勿用單頁預覽覆蓋整站。
6. 正式站驗收要檢查 /articles/star-er/、/articles/star-injuries/ 和本集網址均可正常瀏覽，實際點播、檢查站內連結與手機閱讀。確認成功後才把官網文章網址交給社群使用。草稿及未核准的社群貼文保持原狀。
