# Product Roadmap

*Last updated: December 30, 2026 · Current version: 1.1.2*

Pheron Agent keeps moving toward one goal: a private, on-device agent that finishes real work on your Mac. This page lists what we are working on next. Items are ordered by priority, not by date, and may change as we test them.

## Next Up

### 1. Reliability for Long and Multi-Step Work
- **Long documents without cut-offs**: Long deliverables (proposals, PRDs, design documents) will be written in sections and checked for completeness, so a large document is never delivered half-finished.
- **Context that fits your Mac**: Memory and tool results will be trimmed before they reach the model, so long sessions stay within the context window of 16 GB Macs.
- **One-request media workflows**: Video steps (vertical crop, silence removal, captions, background music) will be chained automatically, each step using the previous step's output, so a single request produces one finished file.

### 2. Pheron Agent Remote for iPhone
- A companion iPhone app that mirrors your chats and approval cards from your Mac over your local network, with encrypted pairing. It is built and will be released after App Store review.

### 3. Verified Integrations
- Live end-to-end verification with real accounts for the integrations that are available but not yet fully tested, including GitHub, Zapier, Figma, Sentry, Unity, Unreal Engine, ArchiCAD, Autodesk Platform Services, Adobe, Polar, LemonSqueezy and Kit.

### 4. Sharper Vision
- **More accurate image answers**: Better counting and detail reading in images on 16 GB Macs.
- **Metal-Accelerated Frame Processing**: Streaming screen frames from macOS ScreenCaptureKit directly into MLX GPU memory for real-time visual tasks.

## Longer Term

### Multi-Agent Work
- **Process-Isolated Agents**: Separate agents running in isolated processes that collaborate on parallel tasks (for example, one agent coding while another runs the test suite).
- **Encrypted Sync Across Your Devices**: End-to-end encrypted sync of learned skills between your own Apple devices, with no cloud processing of their content.

### Power Efficiency
- **Battery-Aware Inference**: Pheron Agent already follows macOS Low Power Mode. Next, inference budgets (generation speed and context length) will adapt automatically when your Mac runs on battery.
- **Neural Engine Routing**: Moving request classification to the Apple Neural Engine so the GPU can stay idle during background work.

## Recently Shipped

These items were on earlier versions of this roadmap and are now available:
- **Image understanding on 16 GB Macs** (1.1.0): Models with built-in vision answer image questions with the main model, with no second model in memory.
- **Slack and Xcode integrations**: Slack through its official connection; Xcode build, test and Simulator control through Apple's official Xcode tools (1.1.0), and live LLDB debugging (1.1.1).
- **Siri, Shortcuts and Spotlight** (1.1.1): Ask Pheron Agent, have the answer read aloud and open a conversation from Siri, Shortcuts and Spotlight (macOS 27).
- **Energy and cost measurement** (1.1.0): Per-task energy and cost tracking, with a monthly report in Settings → Cost.

See the [Changelog](/changelog) for everything released so far.
