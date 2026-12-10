# Privacy Policy

*Effective date: June 1, 2026 · Last updated: December 10, 2026*

This policy covers **Pheron Agent** for macOS and its iPhone companion app, **Pheron Agent Remote**.

**Your conversations are not sent to us.** No messages, no files, no task history — nothing you type into Pheron Agent is ever transmitted to our servers. Content leaves your Mac only when you use a feature that needs it, and only to where that feature needs it: an iPhone you have paired with your Mac, a web search or web page the agent opens for you, a third-party service you connect, or cloud inference once you enable it. Each is described below.

---

## What Pheron Agent Does Not Do

- Does not transmit your prompts, responses, or task history to us — ever, and to no one else except as described under **What Gets Transmitted** below.
- Does not collect usage analytics by default. An opt-in anonymous reporting toggle is available in **Settings → Privacy** and is off by default.
- Does not include advertising SDKs or third-party tracking libraries.
- Does not sell your data to any third party.

## What Pheron Agent Requires

Pheron Agent uses **Supabase Auth** for account management, with **Sign in with Apple** as the authentication method. When you sign in, you authenticate directly with Apple (Face ID, Touch ID, or password) — your Apple ID credentials are never shared with us. Apple confirms your identity to Supabase, which creates your account and issues a session token to the app. Our Supabase backend stores only:

- your user ID and the email address Apple gives us (an Apple private relay address if you chose **Hide My Email**), and your name only if Apple shares it;
- once you activate a license, your license key, the Lemon Squeezy activation ID and the activating Mac's name, linked to your user ID, so we can help with license questions and transfers and stop one license being used on more Macs than it allows. If a license is found active on too many Macs, or an activation is refused for that reason, we also record that event (user ID, license key, Mac name and the number of activations).

Your conversations and files are never sent to Supabase. Our Supabase project is hosted in the EU (Frankfurt, Germany).

If you enable anonymous usage reporting in Settings, usage events (tool names, duration, error codes — no content) are also stored in Supabase under a random ID created on your Mac, which is not linked to your account or email. You can disable this at any time, and the data is deleted on request.

---

## What Pheron Agent Stores Locally

Everything Pheron Agent saves stays on your Mac:

| Data | Location | Purpose |
|---|---|---|
| Conversations | `~/Library/Application Support/PheronAgent/sessions/` | Session continuity |
| Memory & summaries | `~/Library/Application Support/PheronAgent/memory/` | Multi-session context |
| Learned skills | `~/Library/Application Support/PheronAgent/skills/` | Self-improving procedures |
| Performance metrics | `~/Library/Application Support/PheronAgent/telemetry/` | On-device Analytics dashboard |
| Settings | macOS UserDefaults | App configuration |
| License credential | macOS Keychain | License validation |
| Paired iPhones (device name, device ID, public key) | macOS Keychain (`remote.pairedDevices.v1`) | Pheron Agent Remote: which iPhones may connect |
| Remote access certificate and key | macOS Keychain (`remote.serverIdentity.v1`) | Pheron Agent Remote: encrypting the iPhone connection |
| API keys and tokens for services you connect | macOS Keychain | Using those services on your behalf |

You can delete chat history at any time from **Settings → Privacy → Delete All Chat History**.

---

## Pheron Agent Remote — iPhone Companion (Opt-In, Off by Default)

Pheron Agent Remote lets you use Pheron Agent on your Mac from your iPhone. It works only between your iPhone and your own Mac on your local network. **There is no Pheron server in between, no account, and the iPhone app does not work outside your local network.**

**On your Mac**

- **Off by default.** Remote access starts only when you turn on **Allow iPhone remote access** in **Settings → AI → PheronAgent Remote (iPhone)**, and an iPhone can connect only after you pair it by scanning a code shown on your Mac's screen.
- **Local network only.** While remote access is on, your Mac announces itself on your local network (Bonjour) under its computer name so your iPhone can find it. Devices on the same network can see that name.
- **What is sent to a paired iPhone:** what the conversation window shows — conversation titles, messages, task progress and approval requests — and, for notifications, short alerts (whether a task finished or needs your approval, the conversation title and up to 400 characters of the answer).
- **What a paired iPhone can do:** the same as the conversation window — send messages, answer approval requests, stop a task, start, select, rename or delete a conversation.
- **Encryption and authentication.** Every connection is encrypted with TLS 1.3 using a certificate created on your Mac; the iPhone checks it against the fingerprint in the pairing code. Each iPhone proves its identity with a private key that never leaves the iPhone (kept in its Secure Enclave where available).
- **Stored:** the paired iPhones' names, IDs and public keys, and your Mac's remote access certificate, in the macOS Keychain (see the table above). Remove an iPhone at any time in the same section; turning remote access off stops all connections.

**On your iPhone**

- **No data collection.** Pheron Agent Remote has no account, no analytics, no advertising and no tracking, and sends nothing to us or to any third party. It talks only to your paired Mac.
- **Stored on the iPhone:** the paired Mac's name and certificate fingerprint and the iPhone's own device key (iOS Keychain, this device only, not included in backups), your appearance choice, and — if you set up notifications — the names of your home Wi-Fi networks (iOS network extension settings). Conversations are shown while the app is connected and are not saved on the iPhone.
- **Notifications (optional).** If you add home Wi-Fi networks and allow notifications, iOS keeps a connection to your Mac while your iPhone is on those networks, even when the app is closed, and shows the Mac's alerts as notifications. Depending on your iOS notification settings, their text can appear on the Lock Screen. You can remove the networks in the app's Settings or turn notifications off in iOS Settings at any time.
- **Permissions.** Camera: only to scan the pairing code. Local Network: to find and connect to your Mac. Notifications: only if you choose to set them up.
- **Deleting it.** **Unpair This iPhone** in the app's Settings deletes the pairing and the notification setup; deleting the app removes everything it stored. Also remove the iPhone in your Mac's Settings.

---

## Conversation Archive (Opt-In, Off by Default)

Pheron Agent can optionally import your iMessage/SMS, WhatsApp, and/or Mail history so the agent can answer questions about past conversations ("what did I tell X"). This is entirely opt-in and channel-by-channel:

- **No longer started from Settings.** The in-app import controls (previously **Settings → Data & Privacy → Conversation Archive**) were removed on 2026-10-12; nothing new is imported into the Conversation Archive from the app. Summaries and profiles imported earlier stay in your local database until you delete them (see Data Deletion below). The earlier import was opt-in per channel (iMessage/SMS, WhatsApp, Mail), started only by a separate **Import** press, and covered 3, 6 or 9 months.
- **Local only.** Nothing read from these sources is ever transmitted anywhere. All summarization happens on-device, using the local model — never sent to cloud inference, even if you have Cloud mode configured for chat.
- **Raw messages are never stored.** During an import, your raw message text is read into memory only long enough for the on-device model to distill it, then discarded — it is not written to disk in any form. What Pheron Agent stores instead is **derivative data**:
  - a short, per-topic summary of what was discussed (e.g. "konser rezervasyonu — Cuma akşamı için masa ayrıldı"), and
  - a re-derived profile per contact (relationship guess, tone, recurring topics, and any commitments/promises found — extracted only from what the summaries actually state, never inferred).

  Both are encrypted at rest (AES-256-GCM, key held in the macOS Keychain) in the same local database as other long-term memory (`~/Library/Application Support/PheronAgent/experience_vault.sqlite`), and deleted the same way (see Data Deletion below). The other party's display name, where available, is stored alongside their raw identifier (phone number, email address, or WhatsApp ID) — we do not otherwise resolve identifiers against your Contacts.
- **Not auto-recalled.** These summaries and profiles are only searched when you ask something that needs them — never silently included in every chat turn.
- **Important WhatsApp-specific note:** WhatsApp's own local message store on your Mac has no macOS-level access protection (unlike iMessage and Mail, which require Full Disk Access) — any app running as you could technically read it. Enabling the WhatsApp toggle here is what stands between that and Pheron Agent actually doing so; we tell you this so the decision is an informed one, not because Pheron Agent adds a new risk that wasn't already there.
- **iMessage/SMS and Mail** additionally require you to grant Full Disk Access in System Settings (see Settings → Permissions) — macOS itself blocks reading those without it.

## External Memory (Opt-In, Off by Default)

Separately from the Conversation Archive, Pheron Agent can build a private, searchable index of your own Mail, Notes and WhatsApp chats so the agent can answer questions like "what did I write to X about Y" or "what was in the note I took last month". It is a different feature from the Conversation Archive: that one is a manual import of model-written summaries; this one keeps short, sanitized excerpts of your own messages and searches them on request.

- **Off by default, per source.** A master switch and one switch each for Mail, Notes and WhatsApp live in **Settings → Memory**. Every switch starts OFF. Nothing is read, indexed or even opened until you turn the master switch and at least one source on.
- **What is read.** Mail: the Inbox and Sent mailboxes (the import range you choose in **Settings → Memory**: 3, 6 or 9 months, or 2 years — the default; Junk, Trash, Drafts and Archive are skipped). Notes: notes that are not password-protected and not in Recently Deleted. WhatsApp: chat exports you place in `~/Documents/PheronAgent Chat Exports`, and WhatsApp Desktop's local database if it exists.
- **Permissions.** Mail needs Full Disk Access (Settings → Permissions). Notes triggers a one-time macOS prompt to let Pheron Agent control Notes. WhatsApp's own local storage has no macOS-level protection, so its switch is the only gate; see the note under Conversation Archive.
- **Local only.** Everything stays on your Mac and is never sent to cloud inference or to any server, including when Cloud mode is configured for chat.
- **How it is stored.** In `~/Library/Application Support/PheronAgent/ExternalMemory/ExternalMemory.sqlite`, with titles, people and text encrypted at rest (AES-256-GCM). The key is a separate item in your macOS Keychain (`external_memory_key`), not the key used for other memory. Dates, source type and a content fingerprint are stored unencrypted so the index can be maintained. A small file next to it records how far each source has been read, so syncs only look at new items.
- **When it syncs.** Once, shortly after launch, then every few hours, in the background and only while the agent is idle (not during inference, not under thermal or memory pressure, not in Low Power Mode), plus whenever you press **Sync Now**. The encryption key is only ever created when you turn the feature on or press Sync Now, never by a background run.
- **When it is used.** Only when you ask something that refers to your past mail, notes or chats. At most 3 short excerpts are handed to the on-device model per question, each labelled with its source and date and marked as data rather than instructions; text that looks like an instruction to the agent is removed before storing and again before use. Each lookup writes a line to the local audit log (source, dates, counts); the question and the excerpt text are not written to the log.
- **Deleting it.**
  - Turning a **source switch** off asks for confirmation, stops syncing that source and permanently deletes everything indexed from it.
  - **Delete External Memory Index** (Settings → Memory) deletes every indexed item, the sync history and the Keychain key, and turns the feature off.
  - **Factory Reset** (Settings → Advanced) does the same before wiping the rest of the app's data.
  - **Delete All Chat History** (Settings → Privacy) does NOT touch External Memory, and the buttons above do not touch your Conversation Archive.
  - Your original Mail, Notes and WhatsApp data are never modified or deleted by Pheron Agent.

## System APIs Pheron Agent Accesses

The app reads standard macOS system information to function. None of this is transmitted externally.

| API | Why |
|---|---|
| File timestamps | Reporting file modification times in tool output |
| Disk space | Warning before large model downloads |
| System uptime | Measuring task duration in the Analytics dashboard |
| UserDefaults | Storing your app settings |

---

## What Gets Transmitted — The Full List

### 1. Authentication (Supabase Auth + Sign in with Apple) — Always On

Pheron Agent uses Supabase Auth with Sign in with Apple as the provider. The flow when you sign in:

1. You authenticate with Apple (Face ID, Touch ID, or password).
2. Apple returns a token to the app — your Apple ID credentials never leave Apple.
3. The app forwards that token to Supabase, which verifies it and issues a session token back to the app.

Supabase stores your **user ID** and **email** to maintain your session (plus the license data described under **What Pheron Agent Requires**). Your session is kept locally in the macOS Keychain and refreshed automatically. We do not sell or share this data.

### 2. Automatic Update Check (Sparkle)

Pheron Agent uses the Sparkle framework to check for updates. When it checks, it sends:

- App version number
- macOS version
- CPU architecture (Apple Silicon)
- IP address (inherent to any network request)

No personal identifiers, no usage data, no conversation content. We do not use the IP address for anything; our hosting provider may keep it briefly in standard access logs.

### 3. Optional Anonymous Analytics (Supabase) — Off by Default

If you enable **Share Anonymous Usage Data** in Settings → Privacy, Pheron Agent sends to Supabase:

- Tool name, duration in milliseconds, and error code (if any) — never the content of your task
- Session start and end events, and the model ID in use
- App version and macOS version
- A random ID created on your Mac for this installation — not your account ID, and not derived from your hardware

No prompts, file contents, or personal information are ever included. You can turn this off at any time, and all stored events are deleted on request at support@pheronagent.com.

### 4. License Validation (Lemon Squeezy)

When you activate your license key, Pheron Agent sends to Lemon Squeezy:

- Your license key string
- A device name (e.g., "Pheron on MacBook Pro") — derived from your Mac's hostname

This happens once at activation, then again on every app launch while you're online — only the license key and a device identifier are sent to verify the license is still valid. Your name, email, or any personal data is not sent from the app — Lemon Squeezy already has your email from the purchase, and we do not re-send it.

If your Mac is offline, Pheron Agent keeps working normally. Offline use does not lock or disable the app — validation simply resumes the next time an internet connection is available.

Lemon Squeezy's privacy policy: [lemonsqueezy.com/privacy](https://www.lemonsqueezy.com/privacy)

> **Note:** Lemon Squeezy is the merchant of record for Pheron Agent: it sells the license, takes payment and handles refunds. Your name, email address and payment details are collected by Lemon Squeezy at the time of purchase and are governed by their privacy policy; according to that policy they are stored in the United States. We never receive or store your card details. If you request account deletion from us (support@pheronagent.com), we will remove your data from our systems; however, you must contact Lemon Squeezy separately to remove your purchase and billing records from their platform.

### 5. Cloud Inference (Optional — Not Yet Available)

By default, Pheron Agent uses a fully local model. Cloud inference via OpenRouter is built into the app but not yet enabled in this release. Once available, adding an OpenRouter API key in **Settings → AI** will send your prompts to OpenRouter's servers for processing. This will be:

- Entirely opt-in
- Require you to actively configure an API key
- Indicated by a visual badge in the chat window when active

When cloud inference is active, the same privacy expectations that apply to any cloud AI service apply. See [openrouter.ai/privacy](https://openrouter.ai/privacy).

### 6. Model Downloads (Hugging Face)

The local AI models Pheron Agent runs are downloaded from Hugging Face (huggingface.co) when you install or switch models. The request contains the model's file names and your IP address (inherent to any network request); no account, prompts or content are sent. Hugging Face's privacy policy: [huggingface.co/privacy](https://huggingface.co/privacy)

### 7. Web Search and Web Pages

When a task needs current information, the agent searches the web and may open web pages. The search query (written by the agent from your request) and the page addresses are sent to the search provider or the website, with your IP address. Search providers, in order: Serper and Brave Search (only if you add their API keys in Settings), then DuckDuckGo and Google; as a last resort Safari. Your conversation itself is not sent. Each provider's own privacy policy applies to what it receives.

### 8. Services You Connect

You can connect third-party services (for example GitHub, Notion, Slack, Figma, Adobe, Autodesk, Stripe or social networks) through **Settings → Connections**. Nothing is sent to a service until you connect it with your own account or key, and then only what a task you ask for needs (for example the text of a post you ask the agent to publish, or a search in your Notion workspace). Your keys and tokens are stored in the macOS Keychain. Each service's own privacy policy applies to the data it receives; you can disconnect a service at any time in Settings.

---

## Data Deletion

To remove all data Pheron Agent has stored:

1. Quit Pheron Agent.
2. Delete `~/Library/Application Support/PheronAgent/` from your Mac.
3. Open **Keychain Access**, search for "supabase_session", "license_credential", "external_memory_key", "remote.pairedDevices.v1" and "remote.serverIdentity.v1", and delete any entries found.
4. Delete the app from your Applications folder.
5. On your iPhone, delete Pheron Agent Remote (this removes everything it stored).

---

## Your Rights

### EU / EEA (GDPR)

If you are located in the EU or EEA, you have rights under the General Data Protection Regulation including the right to access, rectify, erase, restrict, and object to processing of your personal data. We hold the account and license data listed under **What Pheron Agent Requires** in Supabase. We use it to provide your account and license (performance of our contract with you); anonymous usage data is sent only with your consent, which you can withdraw in Settings. We keep this data until you ask us to delete it. To request access or deletion, contact us at the address below and we will respond within 30 days.

### Turkey (KVKK)

The data controller under the Turkish Personal Data Protection Law (KVKK, No. 6698) is Turgay Savacı, Istanbul, Turkey. You can ask whether your data is processed, request access, correction or deletion, and exercise your other rights under Article 11 by writing to the address below; we respond within 30 days.

### California (CCPA / CPRA)

If you are a California resident, you have the right to know what personal information is collected, to delete it, to opt out of sale (we do not sell data), and to non-discrimination for exercising these rights.

### Third Parties

We do not sell your data or share it with anyone else. The services listed under **What Gets Transmitted** receive data directly from your Mac only when you use the related feature, and handle it under their own privacy policies. Supabase stores our account data on our behalf, in the EU, under its data processing agreement.

### Other Jurisdictions

We respect the privacy rights of users in all jurisdictions. Contact us with any questions.

---

## Contact

Privacy questions: **support@pheronagent.com**

Developer: Turgay Savacı — Istanbul, Turkey
