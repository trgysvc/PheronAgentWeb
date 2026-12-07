# Privacy Policy

*Effective date: June 1, 2026*

**Your conversations never leave your Mac.** No messages, no files, no task history — nothing you type into Pheron Agent is ever transmitted to our servers or any third party, unless you explicitly choose to use cloud inference (explained below).

---

## What Pheron Agent Does Not Do

- Does not transmit your prompts, responses, or task history anywhere — ever.
- Does not collect usage analytics by default. An opt-in anonymous reporting toggle is available in **Settings → Privacy** and is off by default.
- Does not include advertising SDKs or third-party tracking libraries.
- Does not sell your data to any third party.

## What Pheron Agent Requires

Pheron Agent uses **Supabase Auth** for account management, with **Sign in with Apple** as the authentication method. When you sign in, you authenticate directly with Apple (Face ID, Touch ID, or password) — your Apple ID credentials are never shared with us. Apple confirms your identity to Supabase, which creates your account and issues a session token to the app. Only your unique user ID and email address are stored in our Supabase backend. Your conversations and files are never sent to Supabase — only your authentication session is stored there.

If you enable anonymous usage reporting in Settings, aggregated usage events (tool names, duration, error codes — no content) are also stored in Supabase. You can disable this at any time, and the data is deleted on request.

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

You can delete chat history at any time from **Settings → Privacy → Delete All Chat History**.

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

Supabase stores your **user ID** and **email** to maintain your session. Your session is kept locally in the macOS Keychain and refreshed automatically. We do not sell or share this data.

### 2. Automatic Update Check (Sparkle)

Pheron Agent uses the Sparkle framework to check for updates. When it checks, it sends:

- App version number
- macOS version
- CPU architecture (Apple Silicon)
- IP address (inherent to any network request)

No personal identifiers, no usage data, no conversation content. The IP address is used only for routing the network request and is not stored or logged on our end.

### 3. Optional Anonymous Analytics (Supabase) — Off by Default

If you enable **Share Anonymous Usage Data** in Settings → Privacy, Pheron Agent sends to Supabase:

- Tool name, duration in milliseconds, and error code (if any) — never the content of your task
- Session start and end events, and the model ID in use
- App version and macOS version

No prompts, file contents, or personal information are ever included. You can turn this off at any time, and all stored events are deleted on request at support@pheronagent.com.

### 4. License Validation (Lemon Squeezy)

When you activate your license key, Pheron Agent sends to Lemon Squeezy:

- Your license key string
- A device name (e.g., "Pheron on MacBook Pro") — derived from your Mac's hostname

This happens once at activation, then again on every app launch while you're online — only the license key and a device identifier are sent to verify the license is still valid. Your name, email, or any personal data is not sent from the app — Lemon Squeezy already has your email from the purchase, and we do not re-send it.

If your device is offline, Pheron Agent keeps working normally for up to 24 hours since the last successful check. Offline use does not lock or disable the app — validation simply resumes the next time an internet connection is available.

Lemon Squeezy's privacy policy: [lemonsqueezy.com/privacy](https://www.lemonsqueezy.com/privacy)

> **Note:** Your name and email address are collected by Lemon Squeezy at the time of purchase and are governed by their privacy policy. If you request account deletion from us (support@pheronagent.com), we will remove your data from our systems; however, you must contact Lemon Squeezy separately to remove your purchase and billing records from their platform.

### 5. Cloud Inference (Optional — Not Yet Available)

By default, Pheron Agent uses a fully local model. Cloud inference via OpenRouter is built into the app but not yet enabled in this release. Once available, adding an OpenRouter API key in **Settings → AI** will send your prompts to OpenRouter's servers for processing. This will be:

- Entirely opt-in
- Require you to actively configure an API key
- Indicated by a visual badge in the chat window when active

When cloud inference is active, the same privacy expectations that apply to any cloud AI service apply. See [openrouter.ai/privacy](https://openrouter.ai/privacy).

---

## Data Deletion

To remove all data Pheron Agent has stored:

1. Quit Pheron Agent.
2. Delete `~/Library/Application Support/PheronAgent/` from your Mac.
3. Open **Keychain Access**, search for "supabase_session", "license_credential" and "external_memory_key", and delete any entries found.
4. Delete the app from your Applications folder.

---

## Your Rights

### EU / EEA (GDPR)

If you are located in the EU or EEA, you have rights under the General Data Protection Regulation including the right to access, rectify, erase, restrict, and object to processing of your personal data. We hold your email address and a unique user ID in our authentication system (Supabase). To request deletion of this data, contact us at the address below and we will remove it within 30 days.

### California (CCPA / CPRA)

If you are a California resident, you have the right to know what personal information is collected, to delete it, to opt out of sale (we do not sell data), and to non-discrimination for exercising these rights.

### Other Jurisdictions

We respect the privacy rights of users in all jurisdictions. Contact us with any questions.

---

## Contact

Privacy questions: **support@pheronagent.com**

Developer: Turgay Savacı — Istanbul, Turkey
