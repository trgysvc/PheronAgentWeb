# Pheron Agent Memory Architecture (v1.1.0)

Pheron Agent gives every task a small, fixed-budget memory context instead of replaying whole conversations, and keeps long-term knowledge in on-device stores that are searched with Metal-accelerated vector similarity.

## 1. The Memory Context Every Task Starts With

`MemoryContextBuilder` assembles one block at task start, so the model sees what it needs without calling a memory tool. Each layer has its own character budget, so one large source cannot crowd out the others; the whole block stays at about 2,000 characters (~500 tokens).

| Layer | Content | Budget |
| :--- | :--- | :--- |
| **0** | Your identity summary (name, role, language, project) from your own `UserProfile.md` | 200 chars |
| **1** | Daily notes — today and yesterday | 400 chars |
| **2** | Knowledge-base snippet relevant to the request | 400 chars |
| **3** | Cross-session summary ring buffer (the last 30 sessions) | 430 chars |
| **4** | Learned habits relevant to the request (relevance ≥ 0.55; only habits that name this kind of request) | 390 chars |
| **5** | Verified index of consolidated long-term memory (`MemoryBank`) | 250 chars |

Facts you have saved about yourself are deliberately **not** injected into every turn; they are looked up on demand when you ask ("what do you know about me?").

## 2. Working Memory and Consolidation

- **L1 working stream**: a disk-backed ring buffer (binary plist) shared by the chat window and the local API. It survives restarts, so consolidation can accumulate across sessions.
- **Background consolidation (`DreamActor`)**: when enough material has accumulated, the agent consolidates it into versioned `MemoryBank` files and linked memory pages. It starts only after **45 seconds of idle time** and steps aside as soon as you start a task. Thresholds adapt to your chip tier (`DreamPolicy`).
- **Salience filter**: short-lived state — directory listings, live CPU/battery/clock readings, open-window lists, raw timeout errors — is never learned as a habit, skill or fact.
- **Grounding check**: a learned habit, skill or summary that names a file path, URL, UUID or IP address not present in the conversation it came from is not saved (or is set aside for review in **Settings → Advanced**). The assistant's own behaviour is never recorded as your preference.

## 3. Metal-Accelerated Search (Experience Vault)

Past task solutions and habits live in a local SQLite store (`ExperienceVault`) as Float32 vectors produced by Apple's NaturalLanguage embeddings. Similarity search runs on the GPU through a Metal compute kernel (`cosine_similarity_batch`), so scanning thousands of entries takes milliseconds.

## 4. Personal Memory (Opt-In)

With **Settings → Memory** enabled, the agent can search an on-device index of your Mail, Notes and chats (`search_personal_memory`) to answer "what did X write" or "the note I took last month" questions. It is off by default; chat identifiers are stored as keyed hashes, and nothing is uploaded.

## 5. Tool Output and the Context Window

Large tool results are cut for the model's context at a size derived from the live context window of the loaded model (not a fixed number). The full result is kept in the session, and the model is told where to find it if it needs more detail.

---

### Related Resources
- [SkillVault — Procedural Memory](skill_vault.md)
- [System Stability & Self-Healing](system_stability.md)
