# 山歌簿｜客語拼音與歌曲創作靈感

一個可直接部署的繁體中文單頁網站，提供常用客語詞句搜尋、四縣／海陸腔拼音對照、創作靈感卡片，以及可複製的 AI 音樂生成 Prompt。網站不需要伺服器或 API 金鑰。

## 本機預覽

直接以瀏覽器開啟 `index.html` 即可。也可以在專案資料夾執行 `python -m http.server 8000`，再開啟 `http://localhost:8000`。

## 發布到 GitHub

1. 在 GitHub 建立新的空白 repository。
2. 在這個資料夾初始化 Git，提交檔案，再將 GitHub repository 設為 `origin` 並推送 `main` 分支。

## 發布到 Render

1. 登入 Render，選擇 **New → Static Site**，連結剛才的 GitHub repository。
2. Render 會讀取 `render.yaml`；若使用表單設定，Publish Directory 填 `.`，Build Command 留空。
3. 點選 **Create Static Site**。部署完成後，Render 會提供 `*.onrender.com` 網址；之後推送新 commit 會自動重新部署。

## 拼音資料說明

示例涵蓋四縣腔與海陸腔，採台灣常用客語拼音風格。客語各地腔調、詞彙與標調寫法可能不同；此表適合入門參考，正式教材或出版內容請再由母語者／客語教師校訂。英語與日語欄提供語意翻譯，並非客語發音的外文轉寫。
