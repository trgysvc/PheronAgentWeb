# 隐私政策

*生效日期：2026 年 6 月 1 日 · 最后更新：2026 年 12 月 10 日*

*本文为英文原文的译本；如有出入，以英文版本为准。*

本政策适用于 macOS 版 **Pheron Agent** 及其 iPhone 配套应用 **Pheron Agent Remote**。

**你的对话不会发送给我们。** 消息、文件、任务历史——你在 Pheron Agent 中输入的任何内容都不会传输到我们的服务器。只有当你使用需要内容的功能时，内容才会离开你的 Mac，而且只会发送到该功能所需的地方：你与 Mac 配对的 iPhone、代理为你进行的网页搜索或打开的网页、你连接的第三方服务，或你启用后的云端推理。下文逐一说明。

---

## Pheron Agent 不会做的事

- 绝不会把你的提示、回复或任务历史传输给我们；除下文 **传输的内容** 中所述情况外，也不会传输给任何其他人。
- 默认不收集使用分析数据。**Settings → Privacy** 中有一个可选的匿名报告开关，默认关闭。
- 不包含广告 SDK 或第三方跟踪库。
- 不会把你的数据出售给任何第三方。

## Pheron Agent 需要的信息

Pheron Agent 使用 **Supabase Auth** 管理账户，并使用 **通过 Apple 登录** 作为认证方式。登录时，你直接通过 Apple 进行认证（面容 ID、触控 ID 或密码）——你的 Apple ID 凭证绝不会与我们共享。Apple 向 Supabase 确认你的身份，Supabase 随后创建你的账户并向应用签发会话令牌。我们的 Supabase 后端只存储：

- 你的用户 ID 和 Apple 提供给我们的电子邮件地址（如果你选择了 **隐藏邮件地址**，则为 Apple 的私密中转地址），以及仅在 Apple 共享时你的姓名；
- 激活许可证后，与你的用户 ID 关联的许可证密钥、Lemon Squeezy 激活 ID 以及执行激活的 Mac 名称，以便我们协助处理许可证问题和迁移，并防止一个许可证在超出其允许数量的 Mac 上使用。如果发现某个许可证在过多的 Mac 上处于激活状态，或因此拒绝了一次激活，我们也会记录该事件（用户 ID、许可证密钥、Mac 名称和激活数量）。

你的对话和文件绝不会发送到 Supabase。我们的 Supabase 项目托管在欧盟（德国法兰克福）。

如果你在设置中启用匿名使用报告，使用事件（工具名称、时长、错误代码——不含内容）也会存储在 Supabase 中，并使用在你的 Mac 上生成的随机 ID 标识，该 ID 不与你的账户或电子邮件关联。你可以随时关闭此功能，数据也可应要求删除。

---

## Pheron Agent 在本地存储的内容

Pheron Agent 保存的所有内容都留在你的 Mac 上：

| 数据 | 位置 | 用途 |
|---|---|---|
| 对话 | `~/Library/Application Support/PheronAgent/sessions/` | 会话延续 |
| 记忆与摘要 | `~/Library/Application Support/PheronAgent/memory/` | 跨会话上下文 |
| 习得的技能 | `~/Library/Application Support/PheronAgent/skills/` | 自我改进的流程 |
| 性能指标 | `~/Library/Application Support/PheronAgent/telemetry/` | 设备上的 Analytics 仪表板 |
| 设置 | macOS UserDefaults | 应用配置 |
| 许可证凭证 | macOS 钥匙串 | 许可证验证 |
| 已配对的 iPhone（设备名称、设备 ID、公钥） | macOS 钥匙串（`remote.pairedDevices.v1`） | Pheron Agent Remote：哪些 iPhone 可以连接 |
| 远程访问证书和密钥 | macOS 钥匙串（`remote.serverIdentity.v1`） | Pheron Agent Remote：加密与 iPhone 的连接 |
| 你所连接服务的 API 密钥和令牌 | macOS 钥匙串 | 代表你使用这些服务 |

你可以随时通过 **Settings → Privacy → Delete All Chat History** 删除聊天记录。

---

## Pheron Agent Remote — iPhone 配套应用（可选，默认关闭）

通过 Pheron Agent Remote，你可以在 iPhone 上使用 Mac 上的 Pheron Agent。它只在你本地网络中的 iPhone 与你自己的 Mac 之间工作。**中间没有 Pheron 服务器，没有账户，iPhone 应用在本地网络之外无法使用。**

**在你的 Mac 上**

- **默认关闭。** 只有当你在 **Settings → AI → PheronAgent Remote (iPhone)** 中打开 **Allow iPhone remote access** 时，远程访问才会启动；并且只有在你扫描 Mac 屏幕上显示的代码完成配对后，iPhone 才能连接。
- **仅限本地网络。** 远程访问开启期间，你的 Mac 会以其电脑名称在本地网络（Bonjour）上广播自身，以便 iPhone 找到它。同一网络中的设备可以看到这个名称。
- **发送到已配对 iPhone 的内容：** 对话窗口显示的内容——对话标题、消息、任务进度和审批请求——以及用于通知的简短提醒（任务是否已完成或需要你审批、对话标题，以及回答的最多 400 个字符）。
- **已配对 iPhone 可以做的事：** 与对话窗口相同——发送消息、回复审批请求、停止任务，以及新建、选择、重命名或删除对话。
- **加密与认证。** 每个连接都使用在你的 Mac 上创建的证书通过 TLS 1.3 加密；iPhone 会用配对代码中的指纹核对该证书。每台 iPhone 都用一把永不离开该 iPhone 的私钥证明自己的身份（在可用时存放于其安全隔区）。
- **存储内容：** 已配对 iPhone 的名称、ID 和公钥，以及你的 Mac 的远程访问证书，均存储在 macOS 钥匙串中（见上表）。你可以随时在同一部分移除 iPhone；关闭远程访问会停止所有连接。

**在你的 iPhone 上**

- **不收集数据。** Pheron Agent Remote 没有账户、没有分析、没有广告、没有跟踪，不会向我们或任何第三方发送任何内容。它只与已配对的 Mac 通信。
- **在 iPhone 上存储的内容：** 已配对 Mac 的名称和证书指纹，以及 iPhone 自己的设备密钥（iOS 钥匙串，仅限本设备，不包含在备份中）、你的外观选择，以及——如果你设置了通知——你家中 Wi-Fi 网络的名称（iOS 网络扩展设置）。对话仅在应用连接时显示，不会保存在 iPhone 上。
- **通知（可选）。** 如果你添加家中 Wi-Fi 网络并允许通知，那么当 iPhone 处于这些网络中时，即使应用已关闭，iOS 也会与 Mac 保持连接，并将 Mac 的提醒显示为通知。根据你的 iOS 通知设置，通知内容可能会出现在锁定屏幕上。你可以随时在应用设置中移除这些网络，或在 iOS 设置中关闭通知。
- **权限。** 相机：仅用于扫描配对代码。本地网络：用于查找并连接你的 Mac。通知：仅在你选择设置时使用。
- **删除。** 应用设置中的 **Unpair This iPhone** 会删除配对和通知设置；删除应用会清除它存储的所有内容。也请在 Mac 的设置中移除该 iPhone。

---

## 对话存档（可选，默认关闭）

Pheron Agent 可以选择导入你的 iMessage/短信、WhatsApp 和/或邮件历史，以便代理回答有关过去对话的问题（"我跟 X 说过什么"）。此功能完全可选，并按渠道逐一进行：

- **不再从设置中启动。** 应用内的导入控件（原位于 **Settings → Data & Privacy → Conversation Archive**）已于 2026-10-12 移除；应用不再向对话存档导入任何新内容。之前导入的摘要和档案会保留在你的本地数据库中，直到你删除它们（见下文"数据删除"）。之前的导入按渠道可选（iMessage/短信、WhatsApp、邮件），只有另外点按 **Import** 才会开始，范围为 3、6 或 9 个月。
- **仅限本地。** 从这些来源读取的任何内容都不会传输到任何地方。所有摘要都在设备上用本地模型完成——即使你为聊天配置了云端模式，也绝不会发送到云端推理。
- **绝不存储原始消息。** 导入期间，你的原始消息文本只在内存中保留到设备上的模型将其提炼完毕为止，随后即被丢弃——不会以任何形式写入磁盘。Pheron Agent 存储的是 **派生数据**：
  - 按话题对所讨论内容的简短摘要（例如"konser rezervasyonu — Cuma akşamı için masa ayrıldı"），以及
  - 按联系人重新生成的档案（推测的关系、语气、反复出现的话题以及发现的承诺/约定——只从摘要实际所述内容中提取，绝不推测）。

  两者都以加密形式（AES-256-GCM，密钥保存在 macOS 钥匙串中）存储在与其他长期记忆相同的本地数据库中（`~/Library/Application Support/PheronAgent/experience_vault.sqlite`），并以相同方式删除（见下文"数据删除"）。对方的显示名称（如有）会与其原始标识符（电话号码、电子邮件地址或 WhatsApp ID）一同存储——除此之外，我们不会将标识符与你的通讯录进行匹配。
- **不会自动调用。** 只有当你提出需要用到它们的问题时，才会检索这些摘要和档案——绝不会悄悄加入每一轮聊天中。
- **关于 WhatsApp 的重要说明：** WhatsApp 在你的 Mac 上的本地消息存储没有 macOS 层面的访问保护（不同于需要"完全磁盘访问权限"的 iMessage 和邮件）——任何以你的身份运行的应用在技术上都可以读取它。在此打开 WhatsApp 开关，是决定 Pheron Agent 是否真正读取它的唯一条件；我们告诉你这一点，是为了让你在知情的情况下做出决定，而不是因为 Pheron Agent 增加了原本不存在的新风险。
- **iMessage/短信和邮件** 还需要你在系统设置中授予"完全磁盘访问权限"（见 Settings → Permissions）——没有该权限，macOS 本身就会阻止读取。

## 外部记忆（可选，默认关闭）

除对话存档外，Pheron Agent 还可以为你自己的邮件、备忘录和 WhatsApp 聊天建立一个私密的可搜索索引，以便代理回答诸如"我给 X 写过关于 Y 的什么"或"我上个月记的那条备忘录里写了什么"之类的问题。它与对话存档是不同的功能：对话存档是手动导入由模型撰写的摘要；外部记忆则保存你自己消息中经过清理的简短摘录，并在你提问时进行搜索。

- **默认关闭，按来源设置。** **Settings → Memory** 中有一个总开关，以及邮件、备忘录和 WhatsApp 各自的开关。所有开关初始均为关闭。在你打开总开关和至少一个来源之前，不会读取、索引甚至打开任何内容。
- **读取的内容。** 邮件：收件箱和已发送邮箱（在你于 **Settings → Memory** 中选择的导入范围内：3、6 或 9 个月，或默认的 2 年；垃圾邮件、废纸篓、草稿和归档会被跳过）。备忘录：未设密码保护且不在"最近删除"中的备忘录。WhatsApp：你放在 `~/Documents/PheronAgent Chat Exports` 中的聊天导出文件，以及 WhatsApp Desktop 的本地数据库（如存在）。
- **权限。** 邮件需要"完全磁盘访问权限"（Settings → Permissions）。备忘录会触发一次 macOS 提示，询问是否允许 Pheron Agent 控制备忘录。WhatsApp 的本地存储没有 macOS 层面的保护，因此其开关是唯一的关卡；参见"对话存档"下的说明。
- **仅限本地。** 所有内容都留在你的 Mac 上，绝不会发送到云端推理或任何服务器，即使你为聊天配置了云端模式也是如此。
- **存储方式。** 存储在 `~/Library/Application Support/PheronAgent/ExternalMemory/ExternalMemory.sqlite` 中，其中标题、人员和正文均加密存储（AES-256-GCM）。密钥是你 macOS 钥匙串中的一个独立项目（`external_memory_key`），并非其他记忆所用的密钥。日期、来源类型和内容指纹以未加密形式存储，以便维护索引。旁边的一个小文件记录每个来源已读取到的位置，因此同步只会查看新项目。
- **同步时机。** 启动后不久同步一次，之后每隔几小时在后台同步，且仅在代理空闲时进行（推理期间、热量或内存压力较大时、低电量模式下都不会进行）；此外，每次点按 **Sync Now** 时也会同步。加密密钥只会在你打开此功能或点按 Sync Now 时创建，绝不会由后台运行创建。
- **使用时机。** 仅当你提出涉及过去的邮件、备忘录或聊天的问题时。每个问题最多向设备上的模型提供 3 条简短摘录，每条都标注来源和日期，并标记为数据而非指令；看起来像是给代理下达指令的文本会在存储前移除，使用前再移除一次。每次查询都会在本地审计日志中写入一行（来源、日期、数量）；问题和摘录正文不会写入日志。
- **删除。**
  - 关闭某个 **来源开关** 时会请求确认，随后停止该来源的同步，并永久删除从中索引的所有内容。
  - **Delete External Memory Index**（Settings → Memory）会删除所有已索引项目、同步历史和钥匙串密钥，并关闭此功能。
  - **Factory Reset**（Settings → Advanced）会先执行同样的操作，再清除应用的其余数据。
  - **Delete All Chat History**（Settings → Privacy）不会影响外部记忆，上述按钮也不会影响你的对话存档。
  - Pheron Agent 绝不会修改或删除你原始的邮件、备忘录和 WhatsApp 数据。

## Pheron Agent 访问的系统 API

应用为正常运行会读取标准的 macOS 系统信息。这些信息都不会传输到外部。

| API | 原因 |
|---|---|
| 文件时间戳 | 在工具输出中报告文件的修改时间 |
| 磁盘空间 | 在下载大型模型前发出提醒 |
| 系统运行时间 | 在 Analytics 仪表板中测量任务时长 |
| UserDefaults | 存储应用设置 |

---

## 传输的内容 — 完整列表

### 1. 认证（Supabase Auth + 通过 Apple 登录）— 始终开启

Pheron Agent 使用以"通过 Apple 登录"为提供方的 Supabase Auth。登录流程如下：

1. 你通过 Apple 进行认证（面容 ID、触控 ID 或密码）。
2. Apple 向应用返回一个令牌——你的 Apple ID 凭证绝不会离开 Apple。
3. 应用将该令牌转发给 Supabase，Supabase 验证后向应用签发会话令牌。

Supabase 存储你的 **用户 ID** 和 **电子邮件**，以维持你的会话（以及 **Pheron Agent 需要的信息** 中所述的许可证数据）。你的会话保存在本地的 macOS 钥匙串中，并会自动刷新。我们不会出售或共享这些数据。

### 2. 自动检查更新（Sparkle）

Pheron Agent 使用 Sparkle 框架检查更新。检查时会发送：

- 应用版本号
- macOS 版本
- CPU 架构（Apple 芯片）
- IP 地址（任何网络请求都必然包含）

不含个人标识符、使用数据或对话内容。我们不会将 IP 地址用于任何用途；我们的托管服务商可能会在标准访问日志中短暂保留它。

### 3. 可选的匿名分析（Supabase）— 默认关闭

如果你在 **Settings → Privacy** 中启用 **Share Anonymous Usage Data**，Pheron Agent 会向 Supabase 发送：

- 工具名称、以毫秒为单位的时长和错误代码（如有）——绝不包含你的任务内容
- 会话开始和结束事件，以及正在使用的模型 ID
- 应用版本和 macOS 版本
- 为本次安装在你的 Mac 上生成的随机 ID——不是你的账户 ID，也不是由你的硬件派生的

绝不包含提示、文件内容或个人信息。你可以随时关闭此功能；向 support@pheronagent.com 提出请求后，所有已存储的事件都会被删除。

### 4. 许可证验证（Lemon Squeezy）

激活许可证密钥时，Pheron Agent 会向 Lemon Squeezy 发送：

- 你的许可证密钥
- 设备名称（例如"Pheron on MacBook Pro"）——由你的 Mac 主机名生成

这一过程在激活时进行一次，之后在联网状态下每次启动应用时再次进行——只发送许可证密钥和设备标识符，用于确认许可证仍然有效。应用不会发送你的姓名、电子邮件或任何个人数据——Lemon Squeezy 在你购买时已拥有你的电子邮件，我们不会再次发送。

当你的 Mac 离线时，Pheron Agent 会照常运行。离线使用不会锁定或停用应用——下次连接互联网时，验证会自动恢复。

Lemon Squeezy 隐私政策：[lemonsqueezy.com/privacy](https://www.lemonsqueezy.com/privacy)

> **注意：** Lemon Squeezy 是 Pheron Agent 的登记销售商（merchant of record）：它负责销售许可证、收取付款并处理退款。你的姓名、电子邮件地址和付款信息由 Lemon Squeezy 在购买时收集，并受其隐私政策约束；根据该政策，这些信息存储在美国。我们绝不会接收或存储你的银行卡信息。如果你向我们申请删除账户（support@pheronagent.com），我们会从我们的系统中删除你的数据；但如需从其平台删除你的购买和账单记录，你必须另行联系 Lemon Squeezy。

### 5. 云端推理（可选——尚未提供）

默认情况下，Pheron Agent 使用完全本地的模型。通过 OpenRouter 进行的云端推理已内置于应用中，但在此版本中尚未启用。推出后，在 **Settings → AI** 中添加 OpenRouter API 密钥会将你的提示发送到 OpenRouter 的服务器进行处理。该功能将：

- 完全可选
- 需要你主动配置 API 密钥
- 启用时在聊天窗口中以可见徽标标示

启用云端推理时，适用与任何云端 AI 服务相同的隐私预期。参见 [openrouter.ai/privacy](https://openrouter.ai/privacy)。

### 6. 模型下载（Hugging Face）

Pheron Agent 运行的本地 AI 模型会在你安装或切换模型时从 Hugging Face（huggingface.co）下载。请求包含模型的文件名和你的 IP 地址（任何网络请求都必然包含）；不会发送账户、提示或内容。Hugging Face 隐私政策：[huggingface.co/privacy](https://huggingface.co/privacy)

### 7. 网页搜索与网页

当任务需要最新信息时，代理会在网上搜索，并可能打开网页。搜索查询（由代理根据你的请求撰写）和网页地址会连同你的 IP 地址一起发送给搜索服务商或网站。搜索服务商依次为：Serper 和 Brave Search（仅当你在设置中添加了它们的 API 密钥时），然后是 DuckDuckGo 和 Google；最后的备选是 Safari。你的对话本身不会被发送。各服务商收到的数据适用其各自的隐私政策。

### 8. 你连接的服务

你可以通过 **Settings → Connections** 连接第三方服务（例如 GitHub、Notion、Slack、Figma、Adobe、Autodesk、Stripe 或社交网络）。在你用自己的账户或密钥连接某项服务之前，不会向其发送任何内容；连接之后，也只发送你请求的任务所需的内容（例如你让代理发布的帖子正文，或在你的 Notion 工作区中的一次搜索）。你的密钥和令牌存储在 macOS 钥匙串中。各服务收到的数据适用其各自的隐私政策；你可以随时在设置中断开某项服务的连接。

---

## 数据删除

如需删除 Pheron Agent 存储的所有数据：

1. 退出 Pheron Agent。
2. 从你的 Mac 删除 `~/Library/Application Support/PheronAgent/`。
3. 打开 **钥匙串访问**，搜索"supabase_session""license_credential""external_memory_key""remote.pairedDevices.v1"和"remote.serverIdentity.v1"，并删除找到的条目。
4. 从"应用程序"文件夹中删除该应用。
5. 在 iPhone 上删除 Pheron Agent Remote（这会清除它存储的所有内容）。

---

## 你的权利

### 欧盟 / 欧洲经济区（GDPR）

如果你位于欧盟或欧洲经济区，你享有《通用数据保护条例》规定的权利，包括访问、更正、删除、限制处理以及反对处理你的个人数据的权利。我们在 Supabase 中保存 **Pheron Agent 需要的信息** 中列出的账户和许可证数据。我们使用这些数据来提供你的账户和许可证（履行与你签订的合同）；匿名使用数据只有在你同意时才会发送，你可以在设置中撤回同意。我们会保留这些数据，直到你要求我们删除为止。如需申请访问或删除，请通过下方地址联系我们；我们将在 30 天内答复。

### 土耳其（KVKK）

根据土耳其《个人数据保护法》（KVKK，第 6698 号），数据控制者为土耳其伊斯坦布尔的 Turgay Savacı。你可以写信至下方地址，询问你的数据是否被处理、申请访问、更正或删除，并行使第 11 条规定的其他权利；我们将在 30 天内答复。

### 加利福尼亚州（CCPA / CPRA）

如果你是加利福尼亚州居民，你有权了解收集了哪些个人信息、要求删除这些信息、选择不出售（我们不出售数据），并且不会因行使这些权利而受到歧视。

### 第三方

我们不会出售你的数据，也不会与任何其他人共享。**传输的内容** 中列出的服务只在你使用相关功能时直接从你的 Mac 接收数据，并按照其各自的隐私政策处理。Supabase 依据其数据处理协议，代表我们在欧盟境内存储我们的账户数据。

### 其他司法管辖区

我们尊重所有司法管辖区用户的隐私权。如有任何问题，请联系我们。

---

## 联系方式

隐私问题：**support@pheronagent.com**

开发者：Turgay Savacı — 土耳其伊斯坦布尔
