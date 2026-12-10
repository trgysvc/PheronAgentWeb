# 隱私權政策

*生效日期：2026 年 6 月 1 日 · 最後更新：2026 年 12 月 10 日*

*本文為英文原文的譯本；如有出入，以英文版本為準。*

本政策適用於 macOS 版 **Pheron Agent** 及其 iPhone 配套應用程式 **Pheron Agent Remote**。

**你的對話不會傳送給我們。** 訊息、檔案、任務歷史——你在 Pheron Agent 中輸入的任何內容都不會傳輸到我們的伺服器。只有當你使用需要內容的功能時，內容才會離開你的 Mac，而且只會傳送到該功能所需的地方：你與 Mac 配對的 iPhone、代理為你進行的網頁搜尋或開啟的網頁、你連線的第三方服務，或你啟用後的雲端推理。下文逐一說明。

---

## Pheron Agent 不會做的事

- 絕不會把你的提示、回覆或任務歷史傳輸給我們；除下文 **傳輸的內容** 中所述情況外，也不會傳輸給任何其他人。
- 預設不收集使用分析資料。**Settings → Privacy** 中有一個可選的匿名報告開關，預設關閉。
- 不包含廣告 SDK 或第三方跟蹤庫。
- 不會把你的資料出售給任何第三方。

## Pheron Agent 需要的資訊

Pheron Agent 使用 **Supabase Auth** 管理帳號，並使用 **使用 Apple 登入** 作為認證方式。登入時，你直接透過 Apple 進行認證（Face ID、Touch ID 或密碼）——你的 Apple ID 憑證絕不會與我們共享。Apple 向 Supabase 確認你的身份，Supabase 隨後建立你的帳號並向應用程式簽發會話令牌。我們的 Supabase 後端只儲存：

- 你的使用者 ID 和 Apple 提供給我們的電子郵件地址（如果你選擇了 **隱藏我的電子郵件**，則為 Apple 的私密中轉地址），以及僅在 Apple 共享時你的姓名；
- 啟用許可證後，與你的使用者 ID 關聯的許可證金鑰、Lemon Squeezy 啟用 ID 以及執行啟用的 Mac 名稱，以便我們協助處理許可證問題和遷移，並防止一個許可證在超出其允許數量的 Mac 上使用。如果發現某個許可證在過多的 Mac 上處於啟用狀態，或因此拒絕了一次啟用，我們也會記錄該事件（使用者 ID、許可證金鑰、Mac 名稱和啟用數量）。

你的對話和檔案絕不會傳送到 Supabase。我們的 Supabase 專案託管在歐盟（德國法蘭克福）。

如果你在設定中啟用匿名使用報告，使用事件（工具名稱、時長、錯誤程式碼——不含內容）也會儲存在 Supabase 中，並使用在你的 Mac 上生成的隨機 ID 標識，該 ID 不與你的帳號或電子郵件關聯。你可以隨時關閉此功能，資料也可應要求刪除。

---

## Pheron Agent 在本地儲存的內容

Pheron Agent 儲存的所有內容都留在你的 Mac 上：

| 資料 | 位置 | 用途 |
|---|---|---|
| 對話 | `~/Library/Application Support/PheronAgent/sessions/` | 會話延續 |
| 記憶與摘要 | `~/Library/Application Support/PheronAgent/memory/` | 跨會話上下文 |
| 習得的技能 | `~/Library/Application Support/PheronAgent/skills/` | 自我改進的流程 |
| 效能指標 | `~/Library/Application Support/PheronAgent/telemetry/` | 裝置上的 Analytics 儀表板 |
| 設定 | macOS UserDefaults | 應用程式配置 |
| 許可證憑證 | macOS 鑰匙圈 | 許可證驗證 |
| 已配對的 iPhone（裝置名稱、裝置 ID、公鑰） | macOS 鑰匙圈（`remote.pairedDevices.v1`） | Pheron Agent Remote：哪些 iPhone 可以連線 |
| 遠端存取證書和金鑰 | macOS 鑰匙圈（`remote.serverIdentity.v1`） | Pheron Agent Remote：加密與 iPhone 的連線 |
| 你所連線服務的 API 金鑰和令牌 | macOS 鑰匙圈 | 代表你使用這些服務 |

你可以隨時透過 **Settings → Privacy → Delete All Chat History** 刪除聊天記錄。

---

## Pheron Agent Remote — iPhone 配套應用程式（可選，預設關閉）

透過 Pheron Agent Remote，你可以在 iPhone 上使用 Mac 上的 Pheron Agent。它只在你本地網路中的 iPhone 與你自己的 Mac 之間工作。**中間沒有 Pheron 伺服器，沒有帳號，iPhone 應用程式在本地網路之外無法使用。**

**在你的 Mac 上**

- **預設關閉。** 只有當你在 **Settings → AI → PheronAgent Remote (iPhone)** 中開啟 **Allow iPhone remote access** 時，遠端存取才會啟動；並且只有在你掃描 Mac 螢幕上顯示的程式碼完成配對後，iPhone 才能連線。
- **僅限本地網路。** 遠端存取開啟期間，你的 Mac 會以其電腦名稱在本地網路（Bonjour）上廣播自身，以便 iPhone 找到它。同一網路中的裝置可以看到這個名稱。
- **傳送到已配對 iPhone 的內容：** 對話視窗顯示的內容——對話標題、訊息、任務進度和審批請求——以及用於通知的簡短提醒（任務是否已完成或需要你審批、對話標題，以及回答的最多 400 個字元）。
- **已配對 iPhone 可以做的事：** 與對話視窗相同——傳送訊息、回覆審批請求、停止任務，以及新建、選擇、重新命名或刪除對話。
- **加密與認證。** 每個連線都使用在你的 Mac 上建立的證書透過 TLS 1.3 加密；iPhone 會用配對程式碼中的指紋核對該證書。每臺 iPhone 都用一把永不離開該 iPhone 的私鑰證明自己的身份（在可用時存放於其安全隔離區）。
- **儲存內容：** 已配對 iPhone 的名稱、ID 和公鑰，以及你的 Mac 的遠端存取證書，均儲存在 macOS 鑰匙圈中（見上表）。你可以隨時在同一部分移除 iPhone；關閉遠端存取會停止所有連線。

**在你的 iPhone 上**

- **不收集資料。** Pheron Agent Remote 沒有帳號、沒有分析、沒有廣告、沒有跟蹤，不會向我們或任何第三方傳送任何內容。它只與已配對的 Mac 通訊。
- **在 iPhone 上儲存的內容：** 已配對 Mac 的名稱和證書指紋，以及 iPhone 自己的裝置金鑰（iOS 鑰匙圈，僅限本裝置，不包含在備份中）、你的外觀選擇，以及——如果你設定了通知——你家中 Wi-Fi 網路的名稱（iOS 網路擴充套件設定）。對話僅在應用程式連線時顯示，不會儲存在 iPhone 上。
- **通知（可選）。** 如果你新增家中 Wi-Fi 網路並允許通知，那麼當 iPhone 處於這些網路中時，即使應用程式已關閉，iOS 也會與 Mac 保持連線，並將 Mac 的提醒顯示為通知。根據你的 iOS 通知設定，通知內容可能會出現在鎖定螢幕上。你可以隨時在應用程式設定中移除這些網路，或在 iOS 設定中關閉通知。
- **許可權。** 相機：僅用於掃描配對程式碼。本地網路：用於查詢並連線你的 Mac。通知：僅在你選擇設定時使用。
- **刪除。** 應用程式設定中的 **Unpair This iPhone** 會刪除配對和通知設定；刪除應用程式會清除它儲存的所有內容。也請在 Mac 的設定中移除該 iPhone。

---

## 對話存檔（可選，預設關閉）

Pheron Agent 可以選擇匯入你的 iMessage/簡訊、WhatsApp 和/或郵件歷史，以便代理回答有關過去對話的問題（「我跟 X 說過什麼」）。此功能完全可選，並按渠道逐一進行：

- **不再從設定中啟動。** 應用程式內的匯入控制元件（原位於 **Settings → Data & Privacy → Conversation Archive**）已於 2026-10-12 移除；應用程式不再向對話存檔匯入任何新內容。之前匯入的摘要和檔案會保留在你的本地資料庫中，直到你刪除它們（見下文「資料刪除」）。之前的匯入按渠道可選（iMessage/簡訊、WhatsApp、郵件），只有另外點按 **Import** 才會開始，範圍為 3、6 或 9 個月。
- **僅限本地。** 從這些來源讀取的任何內容都不會傳輸到任何地方。所有摘要都在裝置上用本地模型完成——即使你為聊天配置了雲端模式，也絕不會傳送到雲端推理。
- **絕不儲存原始訊息。** 匯入期間，你的原始訊息文字只在記憶體中保留到裝置上的模型將其提煉完畢為止，隨後即被丟棄——不會以任何形式寫入磁碟。Pheron Agent 儲存的是 **派生資料**：
  - 按話題對所討論內容的簡短摘要（例如「konser rezervasyonu — Cuma akşamı için masa ayrıldı」），以及
  - 按聯絡人重新生成的檔案（推測的關係、語氣、反覆出現的話題以及發現的承諾/約定——只從摘要實際所述內容中提取，絕不推測）。

  兩者都以加密形式（AES-256-GCM，金鑰儲存在 macOS 鑰匙圈中）儲存在與其他長期記憶相同的本地資料庫中（`~/Library/Application Support/PheronAgent/experience_vault.sqlite`），並以相同方式刪除（見下文「資料刪除」）。對方的顯示名稱（如有）會與其原始識別符號（電話號碼、電子郵件地址或 WhatsApp ID）一同儲存——除此之外，我們不會將識別符號與你的通訊錄進行匹配。
- **不會自動呼叫。** 只有當你提出需要用到它們的問題時，才會檢索這些摘要和檔案——絕不會悄悄加入每一輪聊天中。
- **關於 WhatsApp 的重要說明：** WhatsApp 在你的 Mac 上的本地訊息儲存沒有 macOS 層面的存取保護（不同於需要「完整磁碟取用權限」的 iMessage 和郵件）——任何以你的身份執行的應用程式在技術上都可以讀取它。在此開啟 WhatsApp 開關，是決定 Pheron Agent 是否真正讀取它的唯一條件；我們告訴你這一點，是為了讓你在知情的情況下做出決定，而不是因為 Pheron Agent 增加了原本不存在的新風險。
- **iMessage/簡訊和郵件** 還需要你在系統設定中授予「完整磁碟取用權限」（見 Settings → Permissions）——沒有該許可權，macOS 本身就會阻止讀取。

## 外部記憶（可選，預設關閉）

除對話存檔外，Pheron Agent 還可以為你自己的郵件、備忘錄和 WhatsApp 聊天建立一個私密的可搜尋索引，以便代理回答諸如「我給 X 寫過關於 Y 的什麼」或「我上個月記的那條備忘錄裡寫了什麼」之類的問題。它與對話存檔是不同的功能：對話存檔是手動匯入由模型撰寫的摘要；外部記憶則儲存你自己訊息中經過清理的簡短摘錄，並在你提問時進行搜尋。

- **預設關閉，按來源設定。** **Settings → Memory** 中有一個總開關，以及郵件、備忘錄和 WhatsApp 各自的開關。所有開關初始均為關閉。在你開啟總開關和至少一個來源之前，不會讀取、索引甚至開啟任何內容。
- **讀取的內容。** 郵件：收件箱和已傳送郵箱（在你於 **Settings → Memory** 中選擇的匯入範圍內：3、6 或 9 個月，或預設的 2 年；垃圾郵件、廢紙簍、草稿和歸檔會被跳過）。備忘錄：未設密碼保護且不在「最近刪除」中的備忘錄。WhatsApp：你放在 `~/Documents/PheronAgent Chat Exports` 中的聊天匯出檔案，以及 WhatsApp Desktop 的本地資料庫（如存在）。
- **許可權。** 郵件需要「完整磁碟取用權限」（Settings → Permissions）。備忘錄會觸發一次 macOS 提示，詢問是否允許 Pheron Agent 控制備忘錄。WhatsApp 的本地儲存沒有 macOS 層面的保護，因此其開關是唯一的關卡；參見「對話存檔」下的說明。
- **僅限本地。** 所有內容都留在你的 Mac 上，絕不會傳送到雲端推理或任何伺服器，即使你為聊天配置了雲端模式也是如此。
- **儲存方式。** 儲存在 `~/Library/Application Support/PheronAgent/ExternalMemory/ExternalMemory.sqlite` 中，其中標題、人員和正文均加密儲存（AES-256-GCM）。金鑰是你 macOS 鑰匙圈中的一個獨立專案（`external_memory_key`），並非其他記憶所用的金鑰。日期、來源型別和內容指紋以未加密形式儲存，以便維護索引。旁邊的一個小檔案記錄每個來源已讀取到的位置，因此同步只會檢視新專案。
- **同步時機。** 啟動後不久同步一次，之後每隔幾小時在後臺同步，且僅在代理空閒時進行（推理期間、熱量或記憶體壓力較大時、低耗電模式下都不會進行）；此外，每次點按 **Sync Now** 時也會同步。加密金鑰只會在你開啟此功能或點按 Sync Now 時建立，絕不會由後臺執行建立。
- **使用時機。** 僅當你提出涉及過去的郵件、備忘錄或聊天的問題時。每個問題最多向裝置上的模型提供 3 條簡短摘錄，每條都標註來源和日期，並標記為資料而非指令；看起來像是給代理下達指令的文字會在儲存前移除，使用前再移除一次。每次查詢都會在本地審計日誌中寫入一行（來源、日期、數量）；問題和摘錄正文不會寫入日誌。
- **刪除。**
  - 關閉某個 **來源開關** 時會請求確認，隨後停止該來源的同步，並永久刪除從中索引的所有內容。
  - **Delete External Memory Index**（Settings → Memory）會刪除所有已索引專案、同步歷史和鑰匙圈金鑰，並關閉此功能。
  - **Factory Reset**（Settings → Advanced）會先執行同樣的操作，再清除應用程式的其餘資料。
  - **Delete All Chat History**（Settings → Privacy）不會影響外部記憶，上述按鈕也不會影響你的對話存檔。
  - Pheron Agent 絕不會修改或刪除你原始的郵件、備忘錄和 WhatsApp 資料。

## Pheron Agent 存取的系統 API

應用程式為正常執行會讀取標準的 macOS 系統資訊。這些資訊都不會傳輸到外部。

| API | 原因 |
|---|---|
| 檔案時間戳 | 在工具輸出中報告檔案的修改時間 |
| 磁碟空間 | 在下載大型模型前發出提醒 |
| 系統執行時間 | 在 Analytics 儀表板中測量任務時長 |
| UserDefaults | 儲存應用程式設定 |

---

## 傳輸的內容 — 完整列表

### 1. 認證（Supabase Auth + 使用 Apple 登入）— 始終開啟

Pheron Agent 使用以「使用 Apple 登入」為提供方的 Supabase Auth。登入流程如下：

1. 你透過 Apple 進行認證（Face ID、Touch ID 或密碼）。
2. Apple 向應用程式返回一個令牌——你的 Apple ID 憑證絕不會離開 Apple。
3. 應用程式將該令牌轉發給 Supabase，Supabase 驗證後向應用程式簽發會話令牌。

Supabase 儲存你的 **使用者 ID** 和 **電子郵件**，以維持你的會話（以及 **Pheron Agent 需要的資訊** 中所述的許可證資料）。你的會話儲存在本地的 macOS 鑰匙圈中，並會自動重新整理。我們不會出售或共享這些資料。

### 2. 自動檢查更新（Sparkle）

Pheron Agent 使用 Sparkle 框架檢查更新。檢查時會傳送：

- 應用程式版本號
- macOS 版本
- CPU 架構（Apple 晶片）
- IP 地址（任何網路請求都必然包含）

不含個人識別符號、使用資料或對話內容。我們不會將 IP 地址用於任何用途；我們的託管服務商可能會在標準存取日誌中短暫保留它。

### 3. 可選的匿名分析（Supabase）— 預設關閉

如果你在 **Settings → Privacy** 中啟用 **Share Anonymous Usage Data**，Pheron Agent 會向 Supabase 傳送：

- 工具名稱、以毫秒為單位的時長和錯誤程式碼（如有）——絕不包含你的任務內容
- 會話開始和結束事件，以及正在使用的模型 ID
- 應用程式版本和 macOS 版本
- 為本次安裝在你的 Mac 上生成的隨機 ID——不是你的帳號 ID，也不是由你的硬體派生的

絕不包含提示、檔案內容或個人資訊。你可以隨時關閉此功能；向 support@pheronagent.com 提出請求後，所有已儲存的事件都會被刪除。

### 4. 許可證驗證（Lemon Squeezy）

啟用許可證金鑰時，Pheron Agent 會向 Lemon Squeezy 傳送：

- 你的許可證金鑰
- 裝置名稱（例如「Pheron on MacBook Pro」）——由你的 Mac 主機名生成

這一過程在啟用時進行一次，之後在聯網狀態下每次啟動應用程式時再次進行——只傳送許可證金鑰和裝置識別符號，用於確認許可證仍然有效。應用程式不會傳送你的姓名、電子郵件或任何個人資料——Lemon Squeezy 在你購買時已擁有你的電子郵件，我們不會再次傳送。

當你的 Mac 離線時，Pheron Agent 會照常執行。離線使用不會鎖定或停用應用程式——下次連線網際網路時，驗證會自動恢復。

Lemon Squeezy 隱私權政策：[lemonsqueezy.com/privacy](https://www.lemonsqueezy.com/privacy)

> **注意：** Lemon Squeezy 是 Pheron Agent 的登記銷售商（merchant of record）：它負責銷售許可證、收取付款並處理退款。你的姓名、電子郵件地址和付款資訊由 Lemon Squeezy 在購買時收集，並受其隱私權政策約束；根據該政策，這些資訊儲存在美國。我們絕不會接收或儲存你的銀行卡資訊。如果你向我們申請刪除帳號（support@pheronagent.com），我們會從我們的系統中刪除你的資料；但如需從其平臺刪除你的購買和賬單記錄，你必須另行聯絡 Lemon Squeezy。

### 5. 雲端推理（可選——尚未提供）

預設情況下，Pheron Agent 使用完全本地的模型。透過 OpenRouter 進行的雲端推理已內建於應用程式中，但在此版本中尚未啟用。推出後，在 **Settings → AI** 中新增 OpenRouter API 金鑰會將你的提示傳送到 OpenRouter 的伺服器進行處理。該功能將：

- 完全可選
- 需要你主動配置 API 金鑰
- 啟用時在聊天視窗中以可見徽標標示

啟用雲端推理時，適用與任何雲端 AI 服務相同的隱私預期。參見 [openrouter.ai/privacy](https://openrouter.ai/privacy)。

### 6. 模型下載（Hugging Face）

Pheron Agent 執行的本地 AI 模型會在你安裝或切換模型時從 Hugging Face（huggingface.co）下載。請求包含模型的檔名和你的 IP 地址（任何網路請求都必然包含）；不會傳送帳號、提示或內容。Hugging Face 隱私權政策：[huggingface.co/privacy](https://huggingface.co/privacy)

### 7. 網頁搜尋與網頁

當任務需要最新資訊時，代理會在網上搜尋，並可能開啟網頁。搜尋查詢（由代理根據你的請求撰寫）和網頁地址會連同你的 IP 地址一起傳送給搜尋服務商或網站。搜尋服務商依次為：Serper 和 Brave Search（僅當你在設定中新增了它們的 API 金鑰時），然後是 DuckDuckGo 和 Google；最後的備選是 Safari。你的對話本身不會被髮送。各服務商收到的資料適用其各自的隱私權政策。

### 8. 你連線的服務

你可以透過 **Settings → Connections** 連線第三方服務（例如 GitHub、Notion、Slack、Figma、Adobe、Autodesk、Stripe 或社交網路）。在你用自己的帳號或金鑰連線某項服務之前，不會向其傳送任何內容；連線之後，也只傳送你請求的任務所需的內容（例如你讓代理釋出的帖子正文，或在你的 Notion 工作區中的一次搜尋）。你的金鑰和令牌儲存在 macOS 鑰匙圈中。各服務收到的資料適用其各自的隱私權政策；你可以隨時在設定中斷開某項服務的連線。

---

## 資料刪除

如需刪除 Pheron Agent 儲存的所有資料：

1. 退出 Pheron Agent。
2. 從你的 Mac 刪除 `~/Library/Application Support/PheronAgent/`。
3. 開啟 **鑰匙圈存取**，搜尋「supabase_session」「license_credential」「external_memory_key」「remote.pairedDevices.v1」和「remote.serverIdentity.v1」，並刪除找到的條目。
4. 從「應用程式」資料夾中刪除該應用程式。
5. 在 iPhone 上刪除 Pheron Agent Remote（這會清除它儲存的所有內容）。

---

## 你的權利

### 歐盟 / 歐洲經濟區（GDPR）

如果你位於歐盟或歐洲經濟區，你享有《通用資料保護條例》規定的權利，包括存取、更正、刪除、限制處理以及反對處理你的個人資料的權利。我們在 Supabase 中儲存 **Pheron Agent 需要的資訊** 中列出的帳號和許可證資料。我們使用這些資料來提供你的帳號和許可證（履行與你簽訂的合同）；匿名使用資料只有在你同意時才會傳送，你可以在設定中撤回同意。我們會保留這些資料，直到你要求我們刪除為止。如需申請存取或刪除，請透過下方地址聯絡我們；我們將在 30 天內答覆。

### 土耳其（KVKK）

根據土耳其《個人資料保護法》（KVKK，第 6698 號），資料控制者為土耳其伊斯坦布林的 Turgay Savacı。你可以寫信至下方地址，詢問你的資料是否被處理、申請存取、更正或刪除，並行使第 11 條規定的其他權利；我們將在 30 天內答覆。

### 加利福尼亞州（CCPA / CPRA）

如果你是加利福尼亞州居民，你有權瞭解收集了哪些個人資訊、要求刪除這些資訊、選擇不出售（我們不出售資料），並且不會因行使這些權利而受到歧視。

### 第三方

我們不會出售你的資料，也不會與任何其他人共享。**傳輸的內容** 中列出的服務只在你使用相關功能時直接從你的 Mac 接收資料，並按照其各自的隱私權政策處理。Supabase 依據其資料處理協議，代表我們在歐盟境內儲存我們的帳號資料。

### 其他司法管轄區

我們尊重所有司法管轄區使用者的隱私權。如有任何問題，請聯絡我們。

---

## 聯絡方式

隱私問題：**support@pheronagent.com**

開發者：Turgay Savacı — 土耳其伊斯坦布林
