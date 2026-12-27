# PheronAgent External Tool Integrations — Complete Capability Reference
**Last updated:** 2026-12-26 (v1.1.2) — Added Unity 6+ MCP (`unity_engine_tool`), Graphisoft ArchiCAD local JSON API (`archicad_bim_tool`), and Unreal Engine 5.9 support.  
**Purpose:** Single reference document for ALL external tool integrations in PheronAgent.

## Architecture Overview
1. **Model Context Protocol (MCP) Servers** — Official JSON-RPC 2.0 servers (`Git`, `Memory`, `Playwright`, `Perplexity`, `Stripe`, `GitHub`, `Zapier`, `Notion`, `Unreal Engine`, `Lark`, `Chrome DevTools`, `Xcode`, `Adobe`, `Autodesk APS`, and more in **Settings → Connections**).
2. **Direct REST API** — Authentication via Keychain HTTP headers (`Higgsfield`, `LemonSqueezy`, `Kit`, and the LinkedIn/X/Instagram/TikTok/Facebook social-media set).
3. **Custom Process Bridges** — Headless process execution (`Blender 3D`, `AutoCAD DXF`).

**Protocol negotiation (v1.1.0):** the client first speaks MCP **2026-07-28** (`server/discover`); servers that do not support it yet automatically fall back to **2025-06-18** (`initialize` + `Mcp-Session-Id`), so no server is left inactive. A request timer only fails a request that is still unanswered, so a long tool call no longer kills a healthy server mid-task.

**Connections hub:** every service in **Settings → Connections** has a direct link to its developer portal, a one-click **Copy Redirect URI** for OAuth apps, and a **Test Connection** button.

---

# SECTION A — Model Context Protocol (MCP) Servers

## A.1 — `git_tool` (UBID 96) — Official Git MCP Server
- **Command:** `uvx mcp-server-git`
- **Status:** ✅ Live-Verified
- **Actions:** `git_status`, `git_diff_unstaged`, `git_diff_staged`, `git_diff`, `git_add`, `git_commit`, `git_reset`, `git_log`, `git_show`, `git_create_branch`, `git_checkout`, `git_branch`.

## A.2 — `memory_tool` (UBID 97) — Official Memory Knowledge Graph MCP Server
- **Command:** `npx -y @modelcontextprotocol/server-memory`
- **Status:** ✅ Live-Verified
- **Actions:** `create_entities`, `create_relations`, `add_observations`, `delete_entities`, `delete_observations`, `delete_relations`, `read_graph`, `search_nodes`, `open_nodes`.

## A.3 — `browser_tool` (UBID 98) — Official Playwright MCP Server
- **Command:** `npx @playwright/mcp@latest`
- **Status:** ✅ Live-Verified
- **Actions:** `browser_navigate`, `browser_snapshot`, `browser_click`, `browser_type`, `browser_fill_form`, `browser_take_screenshot`, `browser_wait_for`, `browser_close` (22 actions total).

## A.4 — `perplexity_tool` (UBID 99) — Official Perplexity MCP Server
- **Command:** `npx -y @perplexity-ai/mcp-server`
- **Status:** ✅ Live-Verified
- **Actions:** `perplexity_search`, `perplexity_ask`, `perplexity_research`, `perplexity_reason`.

## A.5 — `stripe_tool` (UBID 100) — Official Stripe MCP Server
- **Transport:** Streamable HTTP, Stripe's hosted server at `https://mcp.stripe.com` (the deprecated `@stripe/mcp` npm proxy is no longer used).
- **Key:** an agent API key (or OAuth). From 2027-01-11 Stripe no longer accepts full-access secret keys or non-agent restricted keys for MCP.
- **Status:** ✅ Live-Verified
- **Actions:** read tools (`get_stripe_account_info`, `stripe_api_search`, `stripe_api_details`, `stripe_api_read`, `search_stripe_documentation`, `stripe_analytics`, `get_balance_summary`, …) run without a prompt; everything that writes or moves money (`stripe_api_write`, `create_refund`, `send_money`, `transfer_money`, …) waits for your approval on a confirmation card.

## A.6 — `github_tool` (UBID 101) — Official GitHub MCP Server
- **Execution:** the official `github-mcp-server` binary (v2.3.0, checksum-verified), speaking MCP 2026-07-28.
- **Status:** ✅ Live-Verified
- **Actions:** ~70 tools across Repositories, Issues, Pull Requests, Actions, Discussions, Gists, Projects, Security Advisories, and Notifications.

## A.7 — `zapier_tool` (UBID 102) — Official Zapier MCP Server
- **Transport:** Streamable HTTP
- **Status:** ⚠️ Pending User Setup (Requires custom Zapier MCP endpoint URL).

## A.8 — `notion_tool` (UBID 103) — Official Notion MCP Server
- **Transport:** Streamable HTTP with OAuth 2.0
- **Status:** ⚠️ Pending OAuth Authentication.

## A.9 — `unreal_engine_tool` (UBID 104) — Official Unreal Engine 5.8/5.9+ Editor MCP Server
- **Transport:** Streamable HTTP (Localhost `http://127.0.0.1:8000/mcp`)
- **Status:** ⚠️ Experimental (Requires Unreal Engine 5.8/5.9+ editor plugin enabled).

## A.10 — `lark_tool` (UBID 112) — Official Lark/Feishu OpenAPI MCP Server
- **Command:** `npx -y @larksuiteoapi/lark-mcp mcp -a <appID> -s <appSecret> --domain https://open.larksuite.com -t preset.im.default,preset.base.default,preset.doc.default,preset.task.default,preset.calendar.default`
- **Auth:** Bring-your-own app (App ID + App Secret from a custom app at open.larksuite.com), tenant_access_token mode — no OAuth. See [Lark Suite Setup](lark_suite_setup.md).
- **Status:** ✅ Live-Verified (2026-08-07, real app credentials, 27 tools returned via `tools/list`).
- **Actions:** `im_v1_message_create/list`, `im_v1_chat_create/list`, `im_v1_chatMembers_get`, `calendar_v4_calendarEvent_create/get/patch`, `calendar_v4_calendar_primary`, `calendar_v4_freebusy_list`, `contact_v3_user_batchGetId`, `bitable_v1_app_create`, `bitable_v1_appTable_create/list`, `bitable_v1_appTableField_list`, `bitable_v1_appTableRecord_create/search/update`, `docx_v1_document_rawContent`, `docx_builtin_search/import`, `task_v2_task_create/patch/addMembers/addReminders`, `wiki_v1_node_search`, `wiki_v2_space_getNode`, `drive_v1_permissionMember_create`.

---

## A.11 — `adobe_creativity_tool` (UBID 174) — Adobe Creativity Cloud MCP Server
- **Transport:** Streamable HTTP, Adobe's hosted server; sign in with your Adobe account (OAuth).
- **Capabilities:** Firefly image generation and cloud tasks for Photoshop, Lightroom, Illustrator, Express, Premiere, InDesign and Adobe Stock.

## A.12 — `adobe_desktop_tool` (UBID 175) — Adobe Desktop Apps MCP Suite
- **Transport:** stdio (`adobe-mcp-suite`, requires Node.js).
- **Capabilities:** controls the Adobe apps installed on your Mac — Photoshop, Illustrator, InDesign, Premiere Pro and After Effects.

## A.13 — `autodesk_aps_tool` (UBID 177) — Autodesk Platform Services MCP Server
- **Capabilities:** Autodesk Construction Cloud / BIM 360 hubs, projects, folders and cloud CAD metadata via your own APS app credentials.

# SECTION B — Direct REST API Integrations

## B.1 — `higgsfield_generate` (UBID 87) — Higgsfield REST API
- **Endpoint:** `https://platform.higgsfield.ai`
- **Supported Models:** Soul, Seedream, DoP, Kling, Seedance (text-to-image and image-to-video).

## B.2 — `linkedin_post` (UBID 125) — LinkedIn REST API
- **Endpoint:** `https://api.linkedin.com/rest/posts`
- **Auth:** OAuth 2.0, bring-your-own app (Client ID + Secret from your own developer.linkedin.com app) — see [LinkedIn & X Setup](linkedin_x_setup.md).
- **Status:** ✅ Live-Verified (2026-09-11, real post published and confirmed on the connected account).
- **Scope:** publishes a text post to the connected member's own personal profile only (`w_member_social`). Company-page posting, messaging, connections, and search are outside LinkedIn's self-serve API and require separate partner approval — not available here.

## B.3 — `x_post` (UBID 126) — X (Twitter) REST API
- **Endpoint:** `https://api.x.com/2/tweets`
- **Auth:** OAuth 2.0 PKCE, bring-your-own app (Client ID from your own developer.x.com app) — see [LinkedIn & X Setup](linkedin_x_setup.md).
- **Status:** ⚠️ OAuth connection live-verified (2026-09-11, real PKCE authorize + token exchange succeeded). Actual publish call still unverified — blocked on adding a payment method (X requires one before any write call, no free tier).
- **Cost:** every successful post is billed by X (~$0.015, ~$0.20 if it contains a link) — no free tier.

---

# SECTION C — Custom Process Bridges

## C.1 — `blender_3d` (UBID 60) — Blender 3D Python Process Bridge
- **Execution:** Headless `blender --background --python script.py` in sandbox.
- **Capabilities:** 29+ actions covering mesh creation, materials, keyframe animations, camera rigs, modifiers, GLTF export, and custom Python `bpy` script execution.

## C.2 — `autocad_dxf_tool` (UBID 176) — Local AutoCAD / DXF Engine
- **Execution:** headless Python process (`ezdxf`), launched on demand — AutoCAD itself is not required.
- **Capabilities:** create, read, edit and inspect 2D/3D DXF drawings (lines, polylines, circles, text, layers, blocks) and export an SVG preview.

## A.18 — `unity_engine_tool` (UBID 185) — Official Unity 6+ MCP Server
- **Transport:** STDIO relay to the official Unity 6+ MCP Server.
- **Capabilities:** Scene hierarchy inspection, GameObject creation/transform/component editing, C# script diagnostics, and Editor play/build automation.

## C.3 — `archicad_bim_tool` (UBID 186) — Graphisoft ArchiCAD Local JSON API
- **Endpoint:** `http://127.0.0.1:19723` (ArchiCAD JSON API).
- **Capabilities:** Query BIM elements, properties, classifications, materials, and schedules from the active ArchiCAD project.
