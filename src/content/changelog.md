# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.1.2] - 2026-12-30

### Added
- **Interactive Offline HTML Dashboards (`dashboard_builder`)** — Build self-contained, offline interactive HTML dashboards with KPI grids, sortable tables, and inline SVG charts rendered with an in-chat live preview card.
- **Voice Dictation & Multi-Language Voice Coach** — Dictate prompts directly from the chat input bar via on-device Speech Recognition with a 5-language quick selector (`TR`, `EN`, `DE`, `FR`, `ES`) and TTS speed presets (`0.8×`, `1.0×`, `1.15×`).
- **Clickable File Links & Action Cards** — Every file Pheron Agent creates or exports ends with a deterministic clickable link and an inline **Open / Show in Finder** card.
- **Headless Video Editing & Local Transcription** — Added `video_processor` (FFmpeg / VideoToolbox / Apple Vision smart framing, trimming, concat, audio normalization, and `yt-dlp`) and `media_transcribe` (local Whisper / Apple Speech word-timestamped transcription exporting `.srt`, `.vtt`, and `.ass`).
- **32 Built-In Professional Expertise Packs & Enriched System Design** — Expanded from 26 to **32 specialist packs**: added **Graphic Design & Art Direction**, **Three.js & WebGL 3D**, **2D Motion, Whiteboard & Manim**, **Language Tutor** (CEFR A1–C2 roleplay, vocabulary notebook, HTML5 flashcards), **Game Development Engineering** (Godot 4, Unity 6, Unreal 5.9, HTML5/Phaser, FSM/AI, shaders), and **Fitness Coach** (home & gym programming, RPE/RIR autoregulation, equipment swaps, injury-safe guardrails, HTML5 workout tracker). Enriched **Software Architecture** with System Design building blocks, napkin math capacity planning, and a 6-step protocol.
- **96 Native Tools: Unity 6 MCP, ArchiCAD BIM & Default App Management** — Added **Unity 6+ MCP** (`unity_engine_tool`), **Graphisoft ArchiCAD** local JSON API (`archicad_bim_tool`), **Unreal Engine 5.9** support, and macOS default-app query/change by extension (`app_launcher`).
- **Blender 5.2 High-Level Building Blocks & Cycles Studio Render** — Added `mug`/`vase` primitives, `bevel`/`hollow`, deterministic `on_top_of` stacking, procedural PBR presets, FOV-accurate `auto_frame`, and `CYCLES` Metal GPU + studio lighting.

### Fixed
- **Sidebar Chat Switching, Mic Crash & Stability** — Fixed conversation switching in the sidebar, added missing microphone/speech privacy keys to prevent dictation crashes, eliminated long-block repetition loops, and fixed negative step labels beside failed-step icons.
- **Tool Routing, Document Integrity & UI Polish** — Fixed Language Tutor target-language locking, double-escaped newline handling in `write_file`, premature step completion labels, real active/total tool availability counting in Menu Bar and Analytics, full-response text selection/copying, instant local natural-language math evaluation, and Settings → AI layout polish.

## [1.1.1] - 2026-12-15

### Added
- **Pheron Agent Remote for iPhone (iOS 26)** — Free companion app on your local Wi-Fi network with Bonjour discovery, TLS 1.3 + Secure Enclave QR pairing, live chat and approval mirroring, task progress updates, Local Push notifications, and full English + Turkish support.
- **26 Built-In Professional Expertise Packs & 7 Role Presets** — Curated playbooks across 9 disciplines that load on demand only when your request matches (zero extra tokens in ordinary chats), with live search, category filtering, previews, and an optional Onboarding role picker.
- **Custom Skills Import/Export (`agentskills.io`) & Candidate Review** — Import standard `SKILL.md` folders or Xcode 27+ `.skillsbundle` packs in **Settings → AI → Skills Options…** with pre-import security, symlink, size, and script checks. All imported and newly learned skills start as passive candidates until approved; bundled scripts never auto-run and `allowed-tools` is ignored. Includes **Origin & Impact** evidence previews, **Broad scope** warnings, one-click **Undo**, and **Disable / Enable / Delete / Export…**.
- **Xcode 27.3 Integrations** — Native String Catalog (`.xcstrings`) MCP workflow guidance in `xcode_mcp_tool`, official `xcrun lldb-mcp` live debugger support (`lldb_mcp_tool` for backtraces, crash inspection, and Swift Concurrency task trees), one-click **Import from Xcode…** (`xcrun agent skills export`), and on-device CoreSpotlight / App Intents 27.3 conversation indexing.
- **Smart Record Verification for External Memory** — Your local model verifies recalled Mail, Notes, and WhatsApp items before showing them in the reminder strip beneath reports. Verified built-in models (such as Qwen3.5 9B) work immediately; other local models run an automatic idle 20-case local check (or on demand via **Verify Now**).
- **Polar.sh MCP (`polar_tool`) & 108 Tools** — Official Polar.sh remote MCP server with Production & Sandbox OAuth in the Connections Hub (32 services, 108 native tools total).
- **Hybrid Location Routing (`get_current_location`)** — Read-only city/district lookup (never raw coordinates) for everyday local queries like duty pharmacies, showtimes, traffic, and nearby events alongside *"Where am I?"* and weather.
- **In-App Help Guides & Legal Docs** — Comprehensive English + Turkish User Guide and Settings Guide, plus Turkish Privacy Policy, License Agreement, and Refund Policy that follow your app language automatically.

### Improved
- **Streamlined 11-Tab Settings & Apple HIG Polish** — Consolidated **Automations** and **Timeline** into **Settings → Advanced**, unified skill management under **Settings → AI → Skills Options…**, moved Privacy history/delete controls to the bottom-right, and matched the Cost detailed report window scaling to other sheets.
- **100% On-Device Inference** — Removed third-party cloud LLM routing (OpenRouter) so all conversations run strictly on your Apple Silicon Mac.
- **Safer Background Learning** — Missing API keys, offline local apps/servers, and declined approvals or permissions are never learned as rules; learned rules stay strictly scoped to their originating tool pair.

### Fixed
- **Self-Window Accessibility Crash (`SIGSEGV`)** — Reading the live accessibility tree when Pheron Agent itself is frontmost now runs safely on the main thread with a bounded traversal budget; external apps stay in the background.
- **Browser Live-Inspection Deduplication** — Live inspection actions (`browser_snapshot`, screenshots, console/network checks, UI tree reads) are no longer blocked as duplicate calls after clicks or page updates.
- **First-Launch Menu Bar Activation** — Menu bar items now respond immediately at launch without switching apps.
- **Routing, Parser & Step Status Fixes** — Action commands and Expertise Pack tasks stay out of casual chat mode; non-3D design/video prompts no longer route to Blender; HTML/JSX/Swift angle brackets and full answers are preserved; Expertise Pack drafts skip unnecessary web-research delays; and failed activity steps clearly show negative wording beside the red warning icon.
- **Sidebar Timestamps & WebFetch Cleanup** — Fixed live relative sidebar timestamps and prevented background WebFetch overlay windows from lingering on the desktop.
- **Notes, Images, Web Headlines & Expertise Packs** — Listing notes no longer fails with an AppleScript error; text, numbers and codes in images are read exactly with on-device text recognition; headline questions are answered from the page already open; Expertise Pack tasks go to the right specialist, deliver one complete document with placeholders instead of a title or follow-up questions, and finish as soon as the document is saved.

## [1.1.0] - 2026-12-08

### Added
- **Report Agent** — Reports now follow a fixed research process: several search engines, pages actually read, an evidence ledger, and every sentence written from a cited source and checked against it before delivery. Official sources are verified against Wikidata, you can approve the research plan first (Settings > General > Reports), and a stopped report still delivers the sections written so far.
- **Monthly Task & Cost Analytics** — Settings > Cost shows a monthly summary and a three-tab report (Tasks by Category, Efficiency & Measurement, Channels, Models & Days) with measured energy use priced at your own tariff, plus Markdown export. The agent can answer "what did this month cost?" with the new `monthly_cost_report` tool.
- **Vision in the Main Model** — Models that ship a vision tower (Qwen3.5/3.6/3.8, Gemma 3/4, Ministral 3, Devstral Small) load with image support and answer image questions themselves, with no second model in memory — including Qwen3.5 9B on 16 GB Macs.
- **LLM Infrastructure & Catalog** — MLX updated to mlx-swift 0.33.0 / mlx-swift-lm 3.33.0; models load exactly as published with their publisher's own sampling settings, and the engine decides whether a model can run before anything is downloaded. New: Qwen3.8 27B, NVIDIA Nemotron 3.5 Lightning 30B-A3B, LFM2.5 24B-A2B, Qwen3.5 4B 3D-Coder and MiniCPM5 2B.
- **Self-Improving Memory** — Background learning waits for 45 seconds of idle time, learned skills are validated before saving, every skill update keeps its previous version, and failing skills are repaired or retired automatically.
- **Headless Audio Editing (`audio_processor`)** — FFmpeg-based noise reduction, normalize, trim, fade, EQ, compressor, tempo, pitch and silence trimming with no audio editor open, plus a full non-destructive ID3v2.3/2.4 tag engine.
- **Adobe & CAD Integrations** — Adobe Creativity (Cloud OAuth), Adobe Desktop Suite, Autodesk APS, and a local AutoCAD / DXF engine with SVG export.
- **Connections Hub & Dual-Era MCP** — Test Connection for all 31 services, a key or developer-portal button wherever a key or app is needed, and one-click Copy Redirect URI; MCP connections negotiate protocol 2026-07-28 first with automatic fallback. 105 tools in total.
- **Export Anonymous Diagnostics** (Settings > Privacy) — A privacy-scrubbed support bundle with no chat history, paths, emails or tokens.
- **Live Activity View & Window Menu** — A running task shows a collapsible card with every step, a live thinking preview and real cache/speed figures; the app gains a standard Window menu (Minimize, Zoom, Chat ⌘0, Bring All to Front) and Close ⌘W.
- **Approve Once, Always Approve or Cancel** — High-risk actions show buttons under the approval card. "Always Approve" keeps the approval for that kind of action; Settings > Security shows how many are kept and Manage… lists them so any can be removed.
- **Location Answers** — "Where am I?" is answered from this Mac's location services when Location permission is granted (Settings > Permissions), in the language of the question.
- **File Backups** — Before the agent overwrites a file it keeps a copy in the app's own folder; Settings > General > File Backups sets how much space they may use.
- **OrbStack (`orbstack_control`)** — Containers, Docker Compose projects and Linux machines. Running containers or commands, giving a Linux machine access to files, and deleting ask first.
- **Large MoE Models for 96–512 GB Macs** — Qwen3.5 397B-A17B and 122B-A10B (text + images), Qwen3-Coder 480B-A35B, Qwen3 235B-A22B 2507 Instruct/Thinking, Qwen3-Next 80B-A3B Instruct/Thinking, Qwen3-Coder-Next, GLM-4.7, GLM-4.5-Air and Nemotron 3 Super, with 6-bit and 8-bit variants. They are installed only when you pick them in the Model Hub; first-run setup downloads at most 20 GB.
- **Web Search Keys** — Serper and Brave have their own cards in the MCP Hub, with a Get API Key button and a live key test.
- **Licensing** — One license runs on one Mac (move it with Settings > Profile > Deactivate on This Mac…), every task checks the license, and the app works offline for up to 7 days.

### Fixed
- **Chat Window Stability** — Conversations are kept apart (a running task no longer leaks into another chat), replies appear once and in order, and a finished task no longer ends with the "planning loop" error.
- **Copy & Paste** — ⌘C, ⌘V, ⌘X, ⌘A and ⌘Z work again in every window; the Edit menu is back.
- **Audacity** — Audacity 4 (which has no scripting support) is no longer launched; you are pointed to Audacity 3.7.x or `audio_processor`, and a command that did not run is no longer reported as done.
- **Send Confirmation** — Apple Mail and Lark messages now ask for confirmation before sending, like every other message tool.
- **Approval Cards** — Readable details, shown once, the real service (WhatsApp or iMessage) and recipient named; no card for a service that is not connected, and a failed approved action is no longer re-asked or reported as "completed".
- **Memory Saving** — Turkish "…hatırla" requests are really saved, and the assistant's own behaviour is no longer recorded as your preferences.
- **Connection Lifetimes** — Instagram no longer expires after 60 days, Slack tokens refresh correctly, and Stripe connects to Stripe's hosted server.
- **MCP Servers Mid-Task** — Browser and other MCP servers are no longer shut down 15–30 seconds after starting, in the middle of a task.
- **Engine Start-Up & Vision** — The first request after launch waits for the model instead of failing with "Engine not primed", and Qwen3.5 vision models no longer fail after the first answer.
- **Speed** — The agent's fixed instructions are cached between tasks: repeated tasks answer about twice as fast and later steps of a multi-step task take seconds.
- **Security Hardening** — Text the agent puts into AppleScript, JavaScript, Python or shell commands is quoted so it can never run as code. Writing to GitHub, Notion, Linear, Jira, Zapier, Sentry, Postgres or Kit, deleting a folder, and clicking on social sites during a multi-step plan ask for approval; X and LinkedIn IDs are checked, a post can no longer attach a local file or a local-network address, and MCP servers run at fixed versions.
- **Local API** — Requests need the token the app writes when it starts (the `pheron` command line reads it), and an approval sent through the local API is not accepted.
- **Privacy** — Sign-in logs no longer contain tokens or email addresses, and telemetry uses a random install ID.
- **Reliability** — A pending folder-permission prompt no longer freezes the app, automations no longer lose runs, and Audacity refuses a missing input file and checks that an export really exists.
- **Reports and Files** — A request to write a file such as "rapor.md" no longer starts a web-research report, and a report asked for "on the Desktop" is saved there.

## [1.0.7] - 2026-09-19

### Added
- **Xcode/Simulator Integration** — Bridges Apple's own official, Xcode-embedded MCP server: build/test/read/write an Xcode or Swift Package project, and drive a real Simulator (tap/type/swipe, hardware buttons) end to end — no third-party dependency.
- **TikTok Integration** — Bring-your-own-app connection (Settings > Connections > TikTok): publish a video or photo carousel directly, or send it to your own inbox as a draft. Also reads your own profile/creator info, video list, and post-processing status.
- **X (Twitter) — Bookmarks, Follows, Mutes, Blocks, Lists & Direct Messages** — Expanded beyond posting/deleting/liking/retweeting to cover bookmarking, following/unfollowing, muting/blocking, hiding replies, quote posts, polls, managing your own Lists, and sending/reading Direct Messages.
- **LinkedIn — Reshare, Articles, Multi-Image, Polls & Documents** — Reshare another post, share a link with a title/description, post up to 20 images, create a poll, attach a document (PDF/PPT/DOC), add a call-to-action button, and edit a post's text after publishing.
- **Facebook — Page Management & Photo Albums** — Update your Page's profile fields, create and upload to photo albums, plus per-post insights and a full reaction breakdown.
- **Instagram — Comment Moderation** — Hide/unhide a comment on your own post without deleting it, plus reading your own profile and recent media.
- **Conversation Archive** (Settings > Data & Privacy) — Opt-in, on-device search across your past iMessage/SMS, WhatsApp, and Mail conversations to answer "what did I decide with X"-style questions. Nothing is sent to the cloud; raw message text is never stored, only derived per-topic summaries and per-contact profiles, encrypted at rest.
- **Jira, Slack, Notion & Zapier — now fully live-tested and working**, each with a simpler or more reliable connection flow than before.
- **Hooks** — Automatically run a follow-up task whenever a specific tool call succeeds (e.g. "after every file save, run prettier on it"), alongside the existing time/file-change automations.

### Fixed
- **Reminder Due Dates** — A reminder created with a due date/time could silently save with no due date at all; fixed.
- **Instagram & Facebook Token Expiry** — Both connections could silently stop working about an hour after connecting because the short-lived token from the first login step was never exchanged for the real ~60-day one; fixed — reconnect once to pick it up.
- **TikTok OAuth Reliability** — Three separate causes for a generic "scope"/"malformed request" error during Connect via OAuth, all fixed (stray invisible characters from copy-paste, a token-exchange formatting mismatch, and a PKCE encoding mismatch).
- **Notion Connection** — Three separate problems made Notion impossible to connect at all (wrong OAuth server, manual registration instead of automatic, wrong request encoding); fixed — connecting is now a single "Connect via OAuth" click.
- **Social-Media Insight Misrouting** — Asking for a Facebook or Instagram Page's "performance" stats could get answered with your Mac's own CPU/RAM telemetry instead of the real insights tool; fixed.
- **X Tool Disambiguation** — The five X tools (post, delete, engagement, lists, direct messages) could get confused with each other on a single request; each now resolves to the one that actually matches.
- **Conversation & Skill Recall** — "What did I discuss with X" or "list my saved skills" could get answered from the model's own imagination instead of your real data; corrected to route through a real lookup.
- **Connection Availability Flicker** — A connected integration could briefly disappear from available tools mid-conversation under heavy system load, even after being confirmed working earlier in the same session; a confirmed-working result is now trusted for much longer.
- **Web Search Reliability** — Search is now a 5-tier fallback chain (Serper → Brave → DuckDuckGo → Google → Safari) that genuinely falls through on any tier's failure instead of stopping outright; an ambiguous single-word query (e.g. "Swift 6") is now disambiguated automatically; and the Safari fallback tier no longer touches or closes any of your own already-open Safari windows.
- **Long Audio Analysis Timeout** — A very long `music_dna` analysis on a large file could be killed partway through by a safety limit that didn't check whether it was still making progress; fixed.
- **Jira Reliability** — Fixed an endless retry loop on some requests, and a successfully-completed status change that could still be reported back to you as "failed."
- **Sentry Retry Loop** — Fixed getting stuck retrying endlessly when Sentry wasn't connected yet, instead of just saying so once.
- **Integration Routing Consistency** — Requests mentioning Jira, Sentry, Linear, Slack, or Postgres could be classified inconsistently between runs of the same request; now routed consistently every time.
- **Wrong Action-Name Guessing** — Jira, Linear, and Slack could each guess a plausible but nonexistent action name on the first try; each now uses its real, confirmed action for common operations.
- **Fabricated-Citation False Positive** — A correctly-cited real link could still get rejected as a fabricated source due to an embedded line-break character corrupting the comparison; fixed.
- **Postgres Startup Failure** — Fixed an upstream package dependency incompatibility that could prevent a Postgres connection from starting at all.
- **Analytics Default** — Corrected anonymous usage analytics to genuinely default to off, matching what Settings > Privacy has always said.
- **Xcode Background Service** — The app could silently launch Xcode's own background developer-tools service on every startup (visible as a hammer icon in the menu bar), even if you never touch Xcode automation; it now only starts the moment you actually ask for it.
- **Resource Leak (Energy Tracking & KV-Cache)** — Energy-usage tracking and the local model's KV-cache could fail to release/clear if a task ended in an error partway through, instead of only on a clean finish; closed across all three affected sites using Swift 6.4's new async `defer` support.

## [1.0.6] - 2026-08-01

### Added
- **Lark Suite Integration** — Bridges Lark/Feishu's official MCP server for messaging, chats, calendar, Base, docs, and tasks via a bring-your-own-app connection.
- **LemonSqueezy Integration** — Direct REST bridge for managing orders, customers, subscriptions, discounts, and license keys.
- **Kit (ConvertKit) Integration** — Direct REST bridge for managing subscribers, broadcasts, sequences, and tags.
- **MCP Hub Disconnect Support** — Every connected service now has a one-click way to clear its credential and disconnect.
- **Audacity Integration** — Control a running Audacity instance directly via its own scripting protocol for audio editing and effects.
- **Apple Notes, Reminders & Office Export** — Native Notes/Reminders support, real Excel/PowerPoint/Word export from Numbers/Keynote/Pages, and on-device background removal.

### Fixed
- **Web Search & Citation Reliability** — Fixed a batch of research-answer issues, including dropped search results, false "incomplete answer" rejections, and wrongly-flagged citations.
- **New Tool Discoverability** — Notes, Reminders, background removal, and the Office-document tools are now correctly reachable for simple requests.
- **Multi-Step Task Completion** — Fixed cases where the agent could describe a next step without executing it, or mark a report as done without writing it.
- **Memory & Recall Reliability** — "Remember this" requests now reliably save instead of silently doing nothing.
- **Safer Tool Retry Logic** — A tool disabled after repeated failures now recovers automatically, and permanent restrictions are reported immediately instead of retried.
- **Calendar Date Accuracy** — Fixed a bug where events could silently save with an incorrect date.
- **Stripe & Git Integration Fixes** — Corrected Stripe's action set after an upstream change and stabilized the Git MCP integration.
- **File & Folder Operation Safety** — Fixed edge cases in path-permission checks and folder move/copy behavior.
- **General Reliability** — Smaller fixes to telemetry delivery, browser automation, timeout budgets, and system-load detection.

## [1.0.5] - 2026-07-24

### Fixed
- **Source Citation Safety** — Fixed an issue where the agent could cite non-existent source URLs, dates, or version numbers by moving citation safety checks to the active execution path.
- **Compound Request Execution** — Fixed an issue where compound multi-part requests (e.g. asking for telemetry and OS version together) could return with only half the answer by enforcing missing tool calls.
- **Shell Output Redirect Safety** — Prevented bare single-file shell redirects (`command > file`) from bypassing binary protection and write safety checks.
- **Bot Detection & CAPTCHA Filtering** — Web search now detects and filters out CAPTCHA/bot-challenge pages from search engines to prevent reasoning from challenge text.
- **Google Search JS Stabilization** — Improved Google search result fetching by waiting for client-side JavaScript rendering to complete.
- **Safari Fallback Resilience** — Genuinely opens visible Safari tabs for search fallback with clear permission guidance when required.
- **Biometric & Keychain Concurrency** — Fixed Touch ID timeout handling and unblocked background Keychain reads from blocking tool-availability checks.
- **Daemon Retry Limits** — Prevented failing background daemon connections from retrying indefinitely.

### Added
- **Authoritative Source Researching** — Agent now prioritizes official project data, structured specs, and direct documentation over third-party search snippets.
- **Expanded GitHub Toolsets** — Added access for GitHub Actions, code security, Dependabot, discussions, advisories, gists, projects, labels, and notifications.

## [1.0.4] - 2026-07-06

### Added
- **MCP Tool Bridges** — Pheron Agent now integrates with external Model Context Protocol (MCP) servers including Git, Playwright browser automation, Perplexity web search, Stripe, GitHub, Notion, Unreal Engine, and Zapier.
- **MCP Hub & Connections** — Added a dedicated card-grid wizard in Settings > Connections to easily configure, save, and test credentials for external tool connections.
- **Context-Aware Recommendations** — The agent now suggests connecting missing integrations in Settings > Connections when a task requires a credential-gated tool.
- **Unified Screen & Accessibility Reasoning** — Chained screen-capture descriptions, OCR, and AX tree analysis for more cohesive and reliable browser/screen-related actions.
- **Local User Profile** — Preferences discovered by the agent and user identity information are now saved in a readable Markdown profile (`UserProfile.md`).
- **Performance Tab Redesign** — Merged Health and Analytics tabs under Settings into a single tab featuring real-time CPU, memory, and speed usage trend charts.
- **Disk Telemetry Support** — Telemetry reports now include boot volume free space alongside CPU and memory stats.

### Fixed
- **Multi-Turn Conversation Context** — Fixed context loss between consecutive turns in the same conversation thread, ensuring the agent remembers the immediate context.
- **Model Context Limits** — Corrected local model context budget scaling issues that artificially restricted usable token windows on higher-RAM systems.
- **Memory Loop Fixes** — Resolved a tool-calling loop trigger when looking up user-recall details (e.g., "do you remember my name?").
- **Keychain & Authentication Stability** — Fixed OAuth flow callbacks for Notion/Zapier and restored deleted Keychain entries during local test executions.
- **Task Switch Performance** — Stopped background processes and command executions immediately on timeout or task cancellation to prevent CPU leakages.
- **Turkish Command Preposition Routing** — Fixed a misrouting bug where Turkish prompts containing "üzerinden" (via) were incorrectly sent to the math/calculation path.

## [1.0.3] - 2026-06-19

### Added
- **Personal memory & recall** — the agent now reliably remembers and surfaces facts you've explicitly shared (background, CV, preferences) when you ask about them; closed a deep retrieval gap where saved facts could become effectively unsearchable
- **Multi-language file/folder commands** — "organize this folder" style requests now recognized in 13 languages (added ES, FR, DE, PT, IT, RU, ZH, JA, KO, AR alongside TR/EN), not just Turkish/English
- **MusicDNA report actions** — analysis results now include "Open Report" and "Show in Finder" buttons to jump straight to the generated `.dna.md` / `.report.plist` files
- **Telemetry — Supabase integration:** all telemetry events now flow through `telemetry_events` with authenticated requests, retry logic, and a synchronous flush on quit
- **Energy tracking — IOKit-based:** real CPU+GPU+ANE joule measurements via `powermetrics`, shown live in the menu bar effort indicator
- **Analytics default-on:** analytics now defaults to enabled when no explicit preference is set

### Fixed
- **Lost context after a clarifying question** — answering the agent's follow-up question (e.g. "which date format?") could previously derail the conversation into unrelated results (a stray "ram" substring match was misrouting these replies); the agent now stays on the original task after you answer
- **Faster personal-recall responses** — eliminated a wasted reasoning turn when the agent looks up something you previously told it
- Apple Music playback and volume control: confirmation now reflects the actual player state, fixing silent failures when Music wasn't already running
- Telemetry: RAM/inference metrics and authentication no longer report stale or zero values; failed analytics batches no longer fail silently
- Debug builds now sign with the correct development team, fixing missing entitlements

## [1.0.2] - 2026-06-03

### Added
- **Background task processing** — start a new conversation while a task is still running; the old conversation stays in the sidebar with a ⟳ indicator and continues in the background
- **Task interruption** — Stop button (and Escape key) cancels a running task mid-execution
- **Model Hub** — full model catalogue: 30+ local MLX models (Qwen3, Llama 4, Gemma 3/4, Mistral, Devstral, Phi-4, DeepSeek) in a 3-column grid; hardware-adaptive display
- **VLM (Vision) support** expanded: Qwen2.5-VL 7B added for 48 GB+ systems
- **Help → Model Catalog** documentation section with full file lists and RAM requirements
- **License deep link** — `pheron://activate?key=...` URL scheme for one-click activation
- Qwen3 Dense: 0.6B · 1.7B · 4B · 8B · 14B · 32B
- Qwen3 MoE: 30B-A3B · Coder-30B-A3B · Next-80B-A3B · 235B-A22B · Coder-480B-A35B
- Llama 4 Maverick (512 GB)
- Mistral Small 3.2 24B · Devstral Small 24B · Mistral Large 123B · Devstral 2 123B
- DeepSeek V4 Flash (192 GB)
- VLM: Qwen2.5-VL 7B (48 GB+)

### Changed
- Session titles now use the first message instead of the model name
- Model Hub VLM section shown separately
- Settings → AI tab now contains the Configuration section
- WebSearchTool reliability improvements

### Fixed
- License activation window recreates correctly when opened with a pre-filled key

## [1.0.1] - 2026-06-01

### Changed
- Minimum RAM updated to 16 GB across all docs and Info.plist

### Fixed
- Profile pane private relay Apple ID display (shows "Apple Account" + Apple logo)
- Settings window resize for Profile and Analytics tabs
- Help menu missing Refund Policy item
- In-app Help bundle path (documents were not loading)
- Documentation UI navigation paths corrected throughout

## [1.0.0] - 2026-06-01
Public Release

### Added
- Apple Sign In with Supabase authentication
- License activation via Lemon Squeezy

### Fixed
- Settings window auto-resizes per tab content
- Analytics tab window sizing fix (async data load)
- Profile pane window sizing fix

