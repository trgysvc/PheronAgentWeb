# Architecture Overview

Pheron Agent is a high-performance, modular AI orchestration system built on **Swift 6** and **Native Systems** for the macOS ecosystem.

## 1. Modular Structure (Swift Package Manager)

The project leverages a multi-target structure with clear separation of concerns:

- **PheronAgent (App):** SwiftUI-based main application layer. Manages the user interface and application lifecycle.
- **PheronAgentCore:** The heart of the system. Manages LLM inference, the Agent Engine (Orchestrator, Planner, Executor), memory architecture, and security protocols.
- **PheronAgentUI:** Library containing shared UI components used across the app (such as `NeuralSightCards`, `TulparView`).
- **PheronAgentXPC:** Secure and sandboxed inter-process communication (IPC) helper that runs file operations and shell commands.
- **Planner / Executor / Critic XPC services:** Separate processes for the planning, execution and review stages of the UNO pipeline.
- **PheronEnergyDaemon:** Background helper that samples `powermetrics` every 500 ms for real energy figures.
- **`pheron` CLI:** Command-line client (`pheron ask …`) for the local agent API.
- **Titan Hub (Local API Server):** Native HTTP service on port 11500 with Ollama-style (`/api/generate`, `/api/tags`) and OpenAI-style (`/v1/chat/completions`) endpoints, plus `/api/agent` for full agent runs.
- **uma-bench:** Benchmark tool measuring Apple Silicon Unified Memory Architecture (UMA) performance.

## 2. Swift 6 and Concurrency

The system is designed in compliance with Swift 6 **Strict Concurrency** rules:
- **Actors & Distributed Actors:** Components such as `InferenceActor` and `InternalMonologueActor` utilize the Actor model to prevent data races.
- **Async/Await:** All asynchronous tasks are handled via structured Swift concurrency instead of legacy GCD/`DispatchQueue`.

## 3. On-Device Execution: Apple Silicon & MLX

All model inference runs on your Mac; there is no cloud model fallback:
- **MLX Swift:** Runs on-device inference on the Apple Silicon GPU through Metal, with an FP16 KV cache sized to your Mac's memory, prompt caching across tasks, and speculative decoding for Llama models.
- **Neural Engine & NaturalLanguage:** Lightweight on-device intent routing (keyword rules plus Apple's NaturalLanguage framework) decides how a request is handled before the main model runs.
- **Unified Memory Architecture (UMA):** Optimizes memory buffer pinning to get maximum throughput from Apple Silicon's shared memory layout.

## 4. UNO (Unified Native Orchestration)

The application's native IPC highway, UNO, replaces traditional JSON serialization with a **Binary-Native** protocol:
- **XPC Services:** Communication between modules is isolated via Apple's native XPC framework.
- **Binary Only:** Data is transported within the system in binary format (PropertyList) to eliminate parsing latency.
- **SecuritySentinel:** Enforces biometric verification before high-risk actions.
- **Confirmation gates:** Shell commands, payments and messages that send immediately wait for your approval on a confirmation card; credentials stay in the Keychain and reach the model only as masked placeholders.

---

### Technical Details & Reference
- **Package Configuration:** Modularity and targets are defined in `Package.swift`.
- **Workspace Bounds:** The default workspace is `~/Workspaces/PheronAgent/`; shell commands run inside a Seatbelt sandbox scoped to the active workspace.

---

## 5. User Interaction Layer

### Per-Token Streaming

Chat and report generation phases support per-token streaming:

- `LLMTypes.CompletionRequest.onToken: (@Sendable (String) -> Void)?` — Token callback field.
- `MLXProvider`: Think-block-aware streaming. Reasonings inside `<think>` tags are buffered and hidden from the UI.
- `Orchestrator.streamingMessage: @Published String` — Accumulates streaming tokens on the `@MainActor`.
- `ChatWindowView`: Live streaming bubble — updates dynamically and transitions atomically on final completion.
- `ChatBubble`: Supports Markdown rendering (bold, italic, code block). `CodeBlockView` provides monospace font, language label, and a copy button.

### CLARIFY Protocol

If a task is ambiguous, the agent stops and prompts the user instead of guessing:

```
<final>CLARIFY("Which directory did you mean?")</final>
```

- `ThinkParser.tryParseClarify()` runs prior to tool execution dispatch.
- `OrchestratorRuntime` delivers the query to the UI, ending the run cleanly.
- `CriticAgent` skips LLM evaluations for CLARIFY results, returning an auto-PASS.

### HardwareAdaptiveParams

`InferenceActor.generate()` uses dynamic configs tailored to hardware specs (`AutoConfigManager.shared.adaptiveParams()`), adjusting `maxKVSize`, `topK`, `minP`, and speculative decoding on the fly.

### One Pipeline for Every Request (v1.1.0)

Requests from the chat window, the local API and the `pheron` CLI all run through the same orchestrator: the same queue, settings, conversation history, clarification rule, end-of-task memory and saved chat. API callers continue a conversation with its `conversationID` instead of resending history.
