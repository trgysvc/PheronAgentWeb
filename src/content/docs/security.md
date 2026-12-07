# Security and Privacy

Pheron Agent is built with a **Privacy by Design** and **Sovereignty First** approach. Because it operates with full system automation privileges, security checks are enforced at every step of execution.

## 1. On-Device Local Isolation

Pheron Agent runs all planning, memory lookup, and execution loops on-device using local MLX models. There is no cloud model fallback: every prompt is answered by a model on your Mac.
- **What can leave your Mac is what you ask for**: a web search, a page fetch, or an action on a service you connected yourself (Slack, GitHub, Stripe, …) sends exactly that request to that service — nothing else.
- **Opt-in analytics only**: Anonymous usage reporting (tool names, durations, error codes — never content) is off by default and can be turned on in **Settings → Privacy**. Performance and energy logs stay on your Mac under `~/Library/Application Support/PheronAgent/`.
- **Your files stay local**: Screenshots, clipboard contents, chat history, and execution logs are never uploaded. **Export Anonymous Diagnostics…** builds a support bundle only when you ask for it, with chats, paths, user names, emails and tokens removed.

## 2. Confirmation Gates and Credential Protection

- **Approval before irreversible actions**: Shell commands, actions that move money, and messages or emails that are sent the moment the call succeeds (iMessage, WhatsApp, Apple Mail, Lark, social posts) wait for your approval on a confirmation card that names the real service, the recipient and the parameters. A service that is not connected never gets a card — the agent tells you to connect it first.
- **Credentials never reach the model**: API keys and tokens are stored in the Keychain. When the agent needs to talk about a stored secret it sees only a masked placeholder (first and last 4 characters, or a key ID), never the raw value, and secrets are kept out of the audit log and task traces.
- **Scrubbed diagnostics**: The diagnostics exporter removes chat history, file paths, user names, emails and API tokens before anything is packaged.

## 3. SecuritySentinel

- **SecuritySentinel**: Enforces biometric verification (Touch ID / Apple Watch, with password fallback) before executing high-risk actions such as sending messages, and before revealing the secure `vault.plist` configuration. If nobody answers the prompt, the action is not run and the agent says so.

## 4. Privilege Sandboxing

To execute macOS system tasks (such as terminal scripts and system controls), Pheron Agent uses Apple's **XPC Inter-Process Communication**:
- The main user interface runs inside a restricted user environment.
- Privilege-requiring tasks are delegated to `PheronAgentXPC`, a notarized background helper service compiled with Apple's Hardened Runtime and strict entitlements.
- All actions are logged and subject to user accessibility approvals.

## 5. Workspace Isolation

Every session is scoped to a single, user-designated workspace folder — not your whole filesystem. This boundary is enforced independently at two different layers, so a single mistake can't break out of it:
- **File tools**: Reading and writing files is only allowed inside the active workspace plus a small, user-configurable allowlist (defaults to `~/Documents`, `~/Desktop`, `~/Downloads`). Any other path is rejected outright — no silent remapping, no fallback location.
- **Absolute block list**: A separate, always-on deny list blocks sensitive system paths (such as `/etc/passwd`) regardless of workspace or allowlist settings, so it can't be reconfigured away by mistake.
- **Shell execution is kernel-enforced, not just app-level**: Commands run through the shell-execution tool are launched inside Apple's **Seatbelt sandbox** (`sandbox-exec`) with a profile scoped to the active workspace, and the process's working directory is pinned there. This is the same underlying primitive macOS uses to sandbox App Store apps — it's enforced by the kernel, not a Swift-level check the agent could talk its way around.
