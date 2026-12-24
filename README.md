# 委員服務網

民意代表的公開網站與內容後台。前端 React，後端 Express，資料存在 SQLite。

## 啟動

需要 Node.js 22 以上。

```sh
npm install
npm run build
npm run seed          # 選用：匯入標明【範例】的內容
cp .env.example .env   # 要用 AI 才需要填
npm start
```

開啟 http://127.0.0.1:4102 。第一次啟動時，終端機會印出設定碼，到 `/setup` 用它建立管理員。網站沒有預設帳號或密碼。範例內容上線前請在後台刪除。

開發時分別執行 `npm start` 和 `npm run dev`。測試：`npm test`。

## 功能

| 角色 | 可以做的事 |
|---|---|
| 民眾 | 看消息、政策主張、活動與介紹，搜尋、線上報名與取消、送出陳情 |
| 助理 | 寫稿、上傳圖片、預覽、送審、撤回 |
| 管理員 | 審稿發布、草稿、送審、排程、版本還原、圖片上傳、預覽、報名名單與 CSV、處理來信、網站設定、使用者與操作紀錄 |

## AI

使用 Claude API。設定 `ANTHROPIC_API_KEY`，或用 `ant auth login` 登入後設定 `AI_USE_ANT_PROFILE=1`（ant CLI：https://platform.claude.com/docs/en/cli-sdks-libraries/cli/quickstart）。

- 後台寫作輔助：寫摘要、想標題、校對、改寫易讀版、列出待查證事項。只把標題和內文送出，結果不會自動存檔或發布。
- `AI_MONTHLY_BUDGET_USD` 是每月費用上限，超過就停止呼叫。
- 沒有設定時，AI 功能會直接說明無法使用，不會顯示假內容。

## 部署到 Netlify

正式網址：https://legislator-office-tw.netlify.app

```sh
node server/deploy-netlify.mjs <網站 ID> --prod
```

- 資料庫和上傳檔案存在 Netlify Blobs 的 `site`。`server/netlify.js` 會在每次寫入後存檔，並比對版本，避免同時寫入時互相覆蓋。適合小流量；常態有多人同時寫入時，請改用一般資料庫。
- 必要的環境變數是 `SETUP_CODE`（建立第一位管理員用，至少 16 個字）。要用 AI 再加 `ANTHROPIC_API_KEY` 和 `AI_MONTHLY_BUDGET_USD`。單次 AI 呼叫超過 50 秒會失敗。
- 每個上傳檔案最多 4 MB。
- 每天台灣時間 3:40 備份資料庫，保留 14 份。上傳的檔案不在備份裡。
- 還原：`netlify blobs:get site backups/日期 --output old.txt`，再執行 `netlify blobs:set site app.db --input old.txt --force`。

## 上線前要做的事

- 放在 HTTPS 反向代理後面，設定 `NODE_ENV=production`、`HOST` 和 `TRUST_PROXY=1`。
- 備份：執行 `npm run backup`，網站開著也可以。會把資料庫和上傳檔案複製到 `backups/`，並檢查資料庫是否完整。用 `BACKUP_DIR` 可以改放到其他磁碟。
- 還原：停止網站，把 `data/` 改名留存，再把備份資料夾的內容複製成新的 `data/`。
- 隱私權頁列出程式實際保存的資料。負責單位、保存期限等內容，請在後台「網站設定」的「隱私權補充說明」填寫。
- 使用者可以在帳號設定下載自己的資料或刪除帳號。
- 補上隱私權政策。
- 目前沒有寄信功能。忘記密碼時，由管理員在「使用者」產生一次性密碼連結。
- 舊原型裡的人物簡介與政策內容沒有搬過來，因為無法確認正確。請由本人提供資料。

`legacy-cra/` 是舊的原型，只供對照。
