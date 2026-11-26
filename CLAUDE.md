# mkpa-tools：MKPA 設計標準

呢個 repo **只放設計標準**，唔放任何工具代碼，亦唔會部署。每個工具有自己嘅 GitHub repo，各自部署去 Netlify。

**改工具要去該工具自己嘅 repo 改，唔好喺呢度加工具代碼。**（2026 年 10 月曾經將所有工具放喺呢度，已經搬走；舊版本仍然喺 git 歷史入面。）

## 工具 repo 一覽

| Repo | 工具 | 類型 |
|---|---|---|
| `mickoo129/mkpa-home` | MKPA 工具箱（主頁 https://mkpa.netlify.app/，自動讀 `tools.json` 列出所有工具） | 純前端 |
| `mickoo129/bankrate` | 定存息口通：香港銀行定期息口比較 | 純前端（`public/`）＋ 爬蟲，GitHub Actions 每 2 小時更新 |
| `mickoo129/ci-promotion` | 危疾定義更新計劃（顧問自用，noindex） | 純前端 |
| `mickoo129/claimsreport` | 理賠數據解讀 2019–2025 | 純前端 |
| `mickoo129/fulfillment-ratio` | 紅利分紅實現率：香港保險公司公布的分紅實現率，按計劃、生效年份、同類平均及並排比較 | 純前端（`data.json` 由 `tools/build-data.py` 產生） |
| `mickoo129/finacial-planning` | 理財需求分析：人生計劃、壓力測試及四桶金（顧問面談用，主頁有顯示） | 純前端 |
| `mickoo129/elderly-housing-calc` | 長者公屋＋長生津計算機：一次過睇長生津同公屋資格（三個情況） | 純前端 |
| `mickoo129/hk-hospitals` | 香港醫院指南：公立、私家醫院、專科及急症搜尋 | 純前端 ＋ 一個 Netlify Function（急症室即時等候時間） |
| `mickoo129/hk-medical-insurance-compare` | 醫保對照：自願醫保、危疾及癌症保障比較 | 純前端 |
| `mickoo129/oala` | 長者生活津貼全程指南 | 純前端 |
| `mickoo129/mpf-compass` | 積金羅盤：強積金成分基金分析 | React + Vite（要 build），GitHub Actions 更新 MPFA 資料 |
| `mickoo129/public-rental-housing` | 公屋全程指南 | 純前端 |
| `mickoo129/vhis-rate` | 自願醫保保費規劃 | 純前端 |

每個工具 repo 都有自己嘅 CLAUDE.md，指返嚟呢份標準。

**`tools.json`**：所有工具嘅名、簡介、網址、分組。主頁（mkpa-home）自動讀呢個檔案，所以**加新工具、改網址或者想喺主頁隱藏某個工具，只要改 `tools.json`**（`show: false` 就唔顯示）。改網址（例如換自訂網域）都要改呢度。**喺工具自己嘅對話改咗工具名、簡介或者網址，都要同步改 `tools.json`**（嗰個對話冇 mkpa-tools 權限就提用家嚟呢度改）。

## 點樣將標準同步落各工具（上線方法）

喺 mkpa-tools 對話改完標準之後，同步落各工具 repo 分兩種做法：

- **細嘅統一改動**（顏色、距離、字眼、樣式微調、CLAUDE.md）：**直接 push 去各工具嘅 `main`**，唔開 PR。push 之前一定要自己測試：1440／1024／768／375 四個闊度截圖、冇橫向捲動、冇 console 錯誤；mpf-compass 要過 `typecheck`、`test`、`build`。上線後俾用家截圖同正式網址。出問題就即刻 `git revert` 再 push。
- **大改動**（成個頁頭／版面重新設計、改功能或計算、mpf-compass 嘅結構改動、刪除檔案）：**開 PR 等 Netlify 預覽**，俾預覽網址用家睇；用家喺對話回覆「OK」之後，由 Claude 用 GitHub API 一次過 merge，唔使用家逐個撳。
- 唔肯定屬邊種，當大改動處理。

## 所有工具都要遵守

1. 介面文字用繁體中文，`<html lang="zh-HK">`（或 `zh-Hant-HK`）；客人睇到嘅內容用淺白書面語，見下面「用語」。
2. 手機優先：手機闊度（約 375px）正常顯示，唔可以出現橫向捲動。
3. 純前端工具保持純前端，唔好加 build 步驟或 npm 依賴。
4. 唔好放任何密碼、API key 落 repo。
5. 改嘢之前一定用 repo 最新版本做底，唔好用對話記憶入面嘅舊代碼覆蓋。
6. 某個工具刻意同標準唔同，要寫喺該工具 CLAUDE.md 嘅「呢個工具嘅特別嘢」。同步標準時先讀嗰度，寫明係例外嘅唔好改返做標準；冇寫明嘅就當係未跟標準。

## 設計規格（MKPA 統一標準）

所有工具必須跟以下標準。每個工具可以保留自己嘅 CSS 變數名，但數值要對應呢套。

**標準檔案喺 `_standard/`**（唔會部署，只係範本）：
- `_standard/mkpa.css`：配色變數、分類色盤、電子名片、列印按鈕、列印頁頭嘅樣式。複製入工具嘅 CSS。
- `_standard/snippets.html`：icon 連結、字體連結、列印頁頭、列印按鈕、電子名片（連二維碼）、版權行、年份／列印日期 script。
- `_standard/make-icons.py` 同 `_standard/icons/`：產生工具 icon（見下面「Icon」）。
- `_standard/CLAUDE-template.md`：新工具 repo 嘅 CLAUDE.md 範本。改標準重點時要連範本一齊改。
- 改標準時先改呢度，再逐個工具 repo 同步。React 工具（mpf-compass）用佢 repo 入面嘅 `src/components/layout/mk-standard.tsx`。

### 配色

| 用途 | 變數（建議名） | 色碼 |
|---|---|---|
| 主色：主要按鈕、重點、色帶、圖表主系列 | `--mk-brand` | `#00A758`（宏利綠） |
| 綠色文字、連結、按鈕 hover | `--mk-brand-ink` | `#00753E` |
| 淺綠底（提示框、選中狀態） | `--mk-brand-soft` | `#E6F6EE` |
| 深色：頁頭底色、大標題、頁尾 | `--mk-deep` | `#0E5E57`（深青綠） |
| 內文文字 | `--mk-ink` | `#1D2B2A` |
| 次要文字 | `--mk-muted` | `#5B6B6A` |
| 頁面背景 | `--mk-bg` | `#F6F9F8` |
| 卡片／面板 | `--mk-surface` | `#FFFFFF` |
| 分隔線、邊框 | `--mk-line` | `#E3E9E7` |
| 警示（琥珀） | `--mk-warn` / `--mk-warn-soft` | `#8A5B00` / `#FFF5DC` |
| 錯誤、下跌（紅） | `--mk-danger` / `--mk-danger-soft` | `#C62828` / `#FDECEC` |

- 白底上嘅綠色**文字**一律用 `#00753E`（`#00A758` 喺白底對比度唔夠）。
- 主要按鈕：`#00A758` 底、白色粗體字；hover 轉 `#00753E`。
- 圖表只有一條線／一組柱時用宏利綠；多過一個分類就用下面「分類顏色」。
- **唔做深色模式**，唔好加 `prefers-color-scheme: dark` 或主題切換掣。
- mpf-compass 頁尾都用深青綠；內容區底色跟分頁轉（同其他工具一樣）。

### 版面闊度

- 內容最闊 **1320px**，兩邊留白 `clamp(16px, 3vw, 32px)`（手機約 16px、平板約 24px、桌面 32px）。
- 用 `_standard/mkpa.css` 嘅 `--mk-max`、`--mk-gutter` 或 `.mk-wrap`；工具自己嘅外框 class 都要用同樣數值。
- 例外：一大段文字可以自己限闊（約 720px）方便閱讀；簡報式頁面（例如 ci-promotion 嘅講解簡報）按簡報比例縮放。
- 手機（375px）、平板（768–1024px）都唔可以橫向捲動。

### Icon（每個工具都要有）

- 每個工具有一個簡單單色 icon：**宏利綠 `#00A758` 圓角方塊 + 白色線條圖形**（32×32 網格、線粗 2.5、圓角端）。
- 用 `_standard/make-icons.py` 產生全套檔案，唔好自己畫唔同風格：
  ```
  python3 _standard/make-icons.py <圖形> <工具網頁 folder> --name "工具全名" --short "短名"
  ```
  現成圖形喺 `_standard/icons/`；新工具可以照格式加一個新圖形。
- 產生嘅檔案同用途：
  - `favicon.svg`、`favicon.ico`：瀏覽器分頁
  - `apple-touch-icon.png`：iPhone／iPad「加至主畫面」
  - `icon-192.png`、`icon-512.png`、`site.webmanifest`：Android／Chrome「加至主畫面」或「安裝」
- `<head>` 要有 `_standard/snippets.html` 第 1 段嘅 icon 連結；標題旁邊用 `<img class="mk-logo" src="favicon.svg">` 顯示同一個 icon。
- 標題旁 icon 大細跟頁頭標題高度調整，大約 **24–40px**（`.mk-logo` 預設 32px）：頁頭窄就細啲，標題加副標題兩行字就大啲。唔使硬性統一做 32px。

| 工具 | 圖形 |
|---|---|
| mkpa-home | `apps` |
| bankrate | `trend-up` |
| ci-promotion | `pulse` |
| claimsreport | `shield-check` |
| elderly-housing-calc | `house-check` |
| finacial-planning | `pyramid` |
| fulfillment-ratio | `gauge` |
| hk-hospitals | `pin-plus` |
| hk-medical-insurance-compare | `shield-plus` |
| mpf-compass | `compass` |
| oala | `elder-cane` |
| public-rental-housing | `house` |
| vhis-rate | `medical-cross` |

### 頁頭（標題欄）

- **一定鎖住喺頂**（`position: sticky; top: 0`），用 `.mk-header`。
- 第一行約 56px 高：左邊 **icon + 工具名（下面細字簡介）**，右邊按鈕（「分享呢個方案」如適用、「列印 / 存 PDF」）。
- **手機都要見到工具名**（太長可以截斷）；手機上按鈕字可以縮短做「分享」「列印」（用 `.mk-long` 包住後半段）。
- **工具名下面一行細字簡介**（`.mk-sub`），講清楚工具做咩：**15 字以內、唔用句號結尾**（例如「自願醫保、危疾及癌症保障比較」）。手機太長會截斷做「…」。
- 簡介以外嘅嘢（口號、英文名、「MKPA · xxx」等）唔放標題欄；重要日期等資料放喺內文開頭。
- **所有工具頁頭一樣樣**：深青綠底（`--mk-deep`）、白色工具名、淺色簡介；頁頭入面嘅分享／列印掣用透明底白框。（2026 年 10 月試過淺色頁頭，覺得冇咁專業、品牌感弱，改返深青綠。）
- **分頁掣／導覽放喺工具名右邊**（同一行），用 `.mk-tabs` + `.mk-tab`（擺法跟 claimsreport）：圓角膠囊、字前有分類色點；選中變白色膠囊、字用該分類文字色。平板同手機（≤1023px）自動落第二行，一行過左右捲動，唔好摺成幾行；上下距離統一：頁頭頂 10px、工具名同分頁掣之間 8px、分頁掣同頁頭底 8px（由 `mkpa.css` 控制，頁頭行要有 `.mk-bar` class）。手機頁頭總高唔好超過約 110px。
- 工具自己嘅頁頭 CSS 唔好再改底色、分頁掣樣式；要改就改 `_standard/mkpa.css`。
- 列印時頁頭唔印，改用列印頁頭（`.mk-print-head`）。

### 分享呢個方案

- **有為客人個人化設定嘅工具**（例如輸入年齡、金額、揀計劃、篩選、並排比較）要有「分享呢個方案」掣；純資料閱讀嘅工具唔使。
- 用 `_standard/snippets.html` 嘅 `mkShare()`：手機彈出分享選單（WhatsApp 等），電腦複製連結並顯示「已複製連結，客人撳開會見到同一個方案」。
- 連結要包括設定（建議放喺網址 `#` 後面），撳開要重現同一個方案。
- **連結唔可以包括客人姓名或稱呼**。
- 提示：數據（保費表、息口）更新之後，客人再撳開會見到新數字；要記錄當日數字就用「列印 / 存 PDF」。

### 分類顏色

唔同分類用唔同顏色，**同一個分類喺所有工具都用同一隻色**（例如危疾一定係紫色）。用 `mkpa.css` 嘅 `--mk-cat-1`…`--mk-cat-8`（或 `.mk-cat-N` class），圖表用 `snippets.html` 嘅 `MK_CAT`。

| # | 意思 | 主色 | 文字色（白底） | 淺底 |
|---|---|---|---|---|
| 1 | 醫療／住院 | `#3072D4` | `#3072D4` | `#F1F5FC` |
| 2 | 人壽／身故 | `#D86F35` | `#B95924` | `#FCF5F1` |
| 3 | 危疾 | `#953CB3` | `#953CB3` | `#F8F1FA` |
| 4 | 意外 | `#158E92` | `#138185` | `#EFF7F7` |
| 5 | 儲蓄／退休／強積金 | `#C29323` | `#926F1B` | `#FBF7F0` |
| 6 | 癌症 | `#CD486B` | `#CB4266` | `#FCF2F5` |
| 7 | 中性／其他 | `#6F7377` | `#6F7377` | `#F5F5F5` |
| 8 | 後備 | `#845C4A` | `#845C4A` | `#F6F4F2` |

- **有固定意思嘅分類**（保險種類、儲蓄）一定用對應嗰隻色。
- **冇固定意思嘅分類**（地區、階段、公立／私家、男／女、基金類別、比較中嘅幾個項目等）按 1→8 次序順住用；人數或者項目多過 8 個先重用。
- 次序刻意排到**相鄰兩隻差好遠**（藍、橙、紫、青、金、玫瑰），所以按次序用時頭幾隻已經好易分。
- 主色用喺細位：圓點、標籤、卡片頂色條、圖表線／柱；**寫字一定用文字色**；大面積底色用淺底。
- 色盤刻意**唔太鮮艷、淺底好淡**（淺底大約只有 7% 色），金融工具要睇落穩陣；**宏利綠永遠係最主要嘅顏色**，分類色只做「指路」，唔好同綠色或者主要行動掣（電子名片、分享）爭。
- **選中嘅掣／標籤用白字時，底色一律用文字色（`-ink`）**，唔好用主色（例如金色主色配白字對比唔夠）。頁頭分頁掣例外：深色頁頭上選中變白色膠囊、字用文字色。
- **按工具類型分三級用色**（60-30-10：大部分係白／淺灰白，宏利綠同深青綠做主色，分類色只係點綴）：
  1. **分類有固定意思**（保險種類，例如醫保對照嘅自願醫保／危疾／癌症、claimsreport 嘅住院／危疾／身故／意外）：撳入去或者捲到嗰個分類，**成頁／成段底色轉做該分類淺底**，頂部加該分類色條；分頁掣有色點，選中嗰粒變白色膠囊（字用該分類文字色）。
  2. **功能分頁**（息口通、積金羅盤、醫院指南、危疾定義更新等，分頁本身唔係保險分類）：分頁掣有色點、選中嗰粒變白色膠囊；頁頭下面一條該分頁顏色色帶；內容底色用該分頁淺底（已經好淡）。卡片照舊白色。
  3. **長篇指南**（公屋、長生津等，章節本身冇分類意思）：**章節唔用大面積分類底色**，用白色同淺灰白（`--mk-bg`）交替分隔章節；分類色只用喺章節編號標籤、導覽色點同選中嘅導覽掣（每個章節按 1→8 次序各自一隻色）。
- 「總覽」、首頁之類唔屬任何分類嘅分頁用宏利綠。
- 手機上導覽左右捲動時，選中嗰項自動捲入畫面。
- **分類色唔用嚟做按鈕**（主要按鈕照舊宏利綠），亦**唔代表好壞**：「較好／上升」綠、「較差／下跌」紅、「警示」琥珀係另一套，唔好混用。
- 例外：保險公司嘅品牌色（例如醫保對照入面 AIA 紅、AXA 藍）代表公司，唔係分類，可以保留。

### 用語（按邊個睇分三級）

列印本、PDF 有機會俾客人屋企人睇，全口語唔夠專業，所以按讀者分：

1. **客人或者佢屋企人會睇到嘅內容 → 淺白書面語**：內文、標題、結果解釋、總結、重點摘要、比較頁說明、註腳、免責聲明、資料來源、講解簡報、一頁總結／列印版、彈出畀客人睇嘅提示（例如「列印保護」提示）。公開工具嘅內文都係（客人自己會開）。
   - 「淺白」：用「的、是、沒有、這、在、看、了、不」；句子短、長者睇得明；**唔好太公文**（唔用「茲」「謹此」「毋庸置疑」「惟」之類）。
   - 香港慣用名詞照用：長生津、生果金、公屋、富戶、自願醫保、強積金、定期、急症室等。官方名稱跟部門寫法。
   - 例：「呢個計劃保障咗 100 種病」→「這個計劃保障 100 種疾病」；「唔使等」→「無需等候」。
2. **顧問自己操作嘅介面 → 可以用口語**：輸入欄提示、「客戶資料」視窗、只有顧問會見到嘅提示（例如「已複製連結，客人撳開會見到同一個方案」）。
   - 客人都會見到嘅按鈕、分頁名、篩選：用短而中性、口語書面都通嘅字（例如「列印 / 存 PDF」「分享」「重設」）；標準掣「分享呢個方案」照用。
3. **WhatsApp／分享訊息 → 廣東話口語**：用家想客人感到親切、冇距離感（2026 年 11 月決定）。要有禮貌、唔好用粗俗字；問客人嘢時加「請問」（例如「請問你邊日方便？」），咁樣親切之餘又有禮貌；內容（數字、條件）照樣準確。

- 代碼註解、CLAUDE.md 等顧問／開發用文件照用口語。
- 同一頁唔好一段書面一段口語；改字眼唔可以改到數字、計法或分享連結格式。

### 輸入欄、下拉選單、標題

- **輸入欄、下拉選單唔加陰影**：白底、1px 灰邊（`--mk-line`），撳入去（focus）時邊轉宏利綠，唔加光暈或者陰影。（彈出嚟嘅選單、對話框、提示可以有陰影，因為佢哋浮喺內容上面。）
- **標題前面唔加豎線**（例如「| 全港成分基金」嗰種色條），標題直接用字；要分類色就用標題字色或者章節編號標籤。
- 資料提示框（例如「留意」、「重點」）用左邊色條係可以嘅，嗰個唔係標題。

### 字體

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Barlow:wght@500;600;700&family=Noto+Sans+HK:wght@400;500;700;900&display=swap" rel="stylesheet">
```

- 內文、標題：`"Noto Sans HK", "PingFang HK", "Microsoft JhengHei", system-ui, sans-serif`
- 大數字、金額、百分比：`"Barlow", "Noto Sans HK", system-ui, sans-serif`
- 唔用襯線字體（Serif）。

### 頁尾（每個工具一樣）

由上至下：工具專屬免責聲明 → 資料來源（如有）→ 電子名片 → MKPA 工具箱連結 → 版權。

```html
<footer class="mk-footer">
  <!-- 工具專屬免責聲明、資料來源放呢度 -->
  <p class="mk-contact">想進一步了解或有疑問？
    <a href="https://api.portfoplus.com/api/v1/adviser/5e41564ab3b1bc00153394db?m=link&amp;r=adviser" target="_blank" rel="noopener">查看電子名片 →</a>
    <span>可直接 WhatsApp、加 IG 或儲存聯絡資料</span>
  </p>
  <p class="mk-home-link"><a href="https://mkpa.netlify.app/" target="_blank" rel="noopener">MKPA 工具箱：更多實用工具 ↗</a></p>
  <p class="mk-copy">© <span class="mk-year">2026</span> Michael Koo Protection Alliance (MKPA). 版權所有。</p>
</footer>
<script>document.querySelectorAll('.mk-year').forEach(e=>e.textContent=new Date().getFullYear());</script>
```

- **聯絡資料只用電子名片連結**，唔好喺工具顯示電話、WhatsApp 號碼、電郵、牌照號碼，亦唔好加顧問資料輸入欄。
- 「分享去 WhatsApp」呢類分享功能可以保留，佢唔係聯絡資料。
- **MKPA 工具箱連結**（`.mk-home-link`）：主頁 `https://mkpa.netlify.app/`，一定開新分頁（`target="_blank"`），列印唔印。只放頁尾；頁頭標題旁嘅 icon 照舊返自己工具最頂，唔好改做去主頁。

### 列印／存 PDF（每個工具都要有）

- 按鈕文字統一：**「列印 / 存 PDF」**，用 `window.print()`。
- 紙張 A4；直向或橫向按內容決定（闊表格用橫向）。
- 列印時：隱藏導覽、按鈕、輸入提示等互動元素；保留顏色（`print-color-adjust: exact`）；卡片、表格行唔好斷頁（`break-inside: avoid`）。
- 列印版頂部顯示工具名稱同列印日期，底部顯示電子名片連結同版權行（PDF 入面條連結撳得到）。
- **手機列印**：iPhone 由主畫面 icon 以 app 模式開、或者喺 WhatsApp／IG／Facebook／微信等 app 內置瀏覽器開，`window.print()` 冇反應。所以：
  - `site.webmanifest` 一律用 `"display": "browser"`（主畫面 icon 喺 Safari／Chrome 開），唔好用 `standalone`；唔好加 `apple-mobile-web-app-capable`。
  - 每個工具 `</body>` 之前要有 `_standard/snippets.html` 第 6b 段「列印保護」：喺上面兩種情況撳 `.mk-print-btn` 會顯示提示同「複製連結」，叫用家用 Safari／Chrome 開再印。列印掣一定要有 `mk-print-btn` class。

## 新增工具

1. 喺 GitHub 開一個新 repo（英文細楷加連字號，例如 `price-calculator`）。
2. 寫 `index.html`，跟上面設計規格（頁頭、版面闊度、icon、配色、三級用色、字體、頁尾、列印、分享），由 `_standard/` 複製樣式同片段。
3. 揀或者畫一個圖形，用 `_standard/make-icons.py` 產生 icon，並喺上面 icon 表加一行。
4. 喺新 repo 加 CLAUDE.md：複製 `_standard/CLAUDE-template.md`，填好【】入面嘅嘢（工具名、圖形、特別嘢、屬三級用色邊一級）。
5. 喺上面「工具 repo 一覽」加一行，同埋喺 `tools.json` 加一項（名、簡介、一句描述、Netlify 網址、分組）；主頁會自動顯示。
6. 喺 Netlify 新增 site，連去新 repo。
