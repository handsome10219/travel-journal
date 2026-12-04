# 旅日手帳 V2.0 Pro

手機優先的旅行、代購、記帳與多人分帳靜態 PWA。無需 build，網站根目錄為 index.html。

## 功能
- 行程、代購訂單、照片、參考商品網址、退稅與手續費
- 店家與地區採買清單、客戶帳單、收款
- 現金與信用卡、多人均攤與還款、預訂資料
- 多趟旅行、瀏覽器離線快取、JSON 全部備份
- 選用 Firebase Auth + Firestore 做手動雲端備份/下載（非即時同步）

## Vercel
在 Vercel 匯入這個 GitHub repo，框架選 Other，Root Directory 為 `./`，無需 Build Command。Production Branch = `main`。GitHub push 會觸發 Vercel 部署。

## Firebase（尚需手動設定）
1. 到 Firebase Console 建立專案，註冊 Web App。
2. 設定 `firebase-config.js` 為 Firebase 提供的 web app configuration（不要把服務帳戶私鑰放進網頁）。
3. 在 Authentication 啟用 Google 登入，將你的 Vercel 網域加入 Authorized Domains。
4. 建立 Firestore，貼上 `firestore.rules` 的權限規則。
5. 在旅日手帳「設定」頁 Google 登入，再用「上傳全部旅行」、「下載雲端資料」手動同步。

資料預設儲存在使用者裝置 localStorage，不會自動上傳；照片會占用瀏覽器儲存空間。請定期下載 JSON 備份。PWA 在 iPhone Safari 分享選單選「加入主畫面」。

注意：GitHub 程式碼儲存庫不會儲存使用者的旅行內容。切勿將真實客戶、證件、訂房詳細資料硬寫到 GitHub repo。
