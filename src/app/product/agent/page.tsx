"use client";

import Image from "next/image";
import Link from "next/link";
import styles from "../../page.module.css";
import SiteFooter from "../../components/SiteFooter";
import SiteHeader from "../../components/SiteHeader";
import { useLanguage } from "../../../context/LanguageContext";

export default function AgentPage() {
  const { language, t } = useLanguage();

  const ENGINE_COMPONENTS = [
    {
      icon: "🚀",
      title: t("features.titan_title", "Titan Engine"),
      desc: t("features.titan_desc", "On-device MLX inference with an FP16 KV cache sized to your Mac's memory (up to 131K context), prompt caching across tasks, and speculative decoding with a small draft model for Llama models."),
      meta: t("features.titan_meta", "Local Inference"),
    },
    {
      icon: "🧠",
      title: t("features.ane_title", "On-Device Intent Router"),
      desc: t("features.ane_desc", "Every request is classified on your Mac before planning: deterministic rules plus Apple's NaturalLanguage framework route it to the right tool category, a direct answer, or the full agent loop — without an extra LLM call."),
      meta: t("features.ane_meta", "Zero-LLM Routing"),
    },
    {
      icon: "💾",
      title: t("features.memory_title", "Layered Memory"),
      desc: t("features.memory_desc", "Each task starts with a compact memory context — your profile, today's and yesterday's notes, knowledge-base snippets, a cross-session summary buffer, relevant habits and consolidated long-term memory — backed by Metal-accelerated vector search over past experience."),
      meta: t("features.memory_meta", "Metal RAG"),
    },
    {
      icon: "⚡",
      title: t("features.energy_title", "Energy Profiling"),
      desc: t("features.energy_desc", "Measured by the PheronEnergyDaemon helper, which samples CPU, GPU and ANE power with powermetrics every 500 ms for hardware-level Joule accounting per task."),
      meta: t("features.energy_meta", "True Joule Accounting"),
    },
    {
      icon: "🔒",
      title: t("features.privacy_title", "Safety Gates"),
      desc: t("features.privacy_desc", "Everything runs on-device. Irreversible actions — shell commands, payments, messages and emails — wait for your approval on a confirmation card, stored credentials are never shown to the model, and diagnostics are scrubbed before export."),
      meta: t("features.privacy_meta", "Privacy Centric"),
    },
    {
      icon: "🛠️",
      title: t("features.skillvault_title", "SkillVault"),
      desc: t("features.skillvault_desc", "Self-improving procedural memory. The agent writes and patches its own .skill.md tool scripts, while a background curator Actor consolidates skills across sessions."),
      meta: t("features.skillvault_meta", "Self-Improving"),
    },
  ];

  const MODELS = [
    // Generated from the app catalog (Sources/PheronAgentCore/LLM/ModelCatalog.swift, v1.1.0 + v1.1.1 large MoE models).
    { name: "Qwen3.5 4B", arch: "Qwen 3.5", quant: "4-bit MLX", ram: "6 GB UMA", speed: "~80 tok/s (M4)", toolCall: "✓", thinking: "✓", note: "Text + images. 8K recommended context · 2.85 GB download." },
    { name: "Qwen3.5 9B", arch: "Qwen 3.5", quant: "4-bit MLX", ram: "10 GB UMA", speed: "~50 tok/s (M4)", toolCall: "✓", thinking: "✓", note: "Default model for 16 GB Macs. Text + images. 32K recommended context · 5.57 GB download." },
    { name: "Qwen3.5 9B OptiQ", arch: "Qwen 3.5", quant: "OptiQ 4-bit", ram: "14 GB UMA", speed: "~50 tok/s (M4)", toolCall: "✓", thinking: "✓", note: "Text + images. 32K recommended context · 7.65 GB download." },
    { name: "Qwen3.5 27B", arch: "Qwen 3.5", quant: "4-bit MLX", ram: "18 GB UMA", speed: "~20 tok/s (M4 Pro)", toolCall: "✓", thinking: "✓", note: "Text + images. 32K recommended context · 14.98 GB download." },
    { name: "Qwen3.6 27B", arch: "Qwen 3.6", quant: "4-bit MLX", ram: "20 GB UMA", speed: "~18 tok/s (M4 Pro) est.", toolCall: "✓", thinking: "✓", note: "Text + images. 32K recommended context · 14.98 GB download." },
    { name: "Qwen3.6 35B-A3B (MoE)", arch: "Qwen 3.6 MoE", quant: "4-bit MLX", ram: "24 GB UMA", speed: "~35 tok/s (M4 Pro) est.", toolCall: "✓", thinking: "✓", note: "Text + images. MoE: all experts stay in memory. 32K recommended context · 19.03 GB download." },
    { name: "Qwen3.8 27B", arch: "Qwen 3.8", quant: "4-bit MLX", ram: "20 GB UMA", speed: "~18 tok/s (M4 Pro) est.", toolCall: "✓", thinking: "✓", note: "Text + images. 32K recommended context · 14.97 GB download." },
    { name: "Qwen3 8B", arch: "Qwen 3", quant: "4-bit MLX", ram: "8 GB UMA", speed: "~40 tok/s (M4)", toolCall: "✓", thinking: "✓", note: "32K recommended context · 4.30 GB download." },
    { name: "Llama 3.2 1B", arch: "Llama 3.2", quant: "4-bit MLX", ram: "2 GB UMA", speed: "~180 tok/s (M4)", toolCall: "✓", thinking: "—", note: "8K recommended context · 0.66 GB download." },
    { name: "Llama 3.2 3B", arch: "Llama 3.2", quant: "4-bit MLX", ram: "4 GB UMA", speed: "~120 tok/s (M4)", toolCall: "✓", thinking: "—", note: "8K recommended context · 1.70 GB download." },
    { name: "Llama 3.1 8B", arch: "Llama 3.1", quant: "4-bit MLX", ram: "8 GB UMA", speed: "~35 tok/s (M4)", toolCall: "✓", thinking: "—", note: "16K recommended context · 4.22 GB download." },
    { name: "Llama 3.3 70B", arch: "Llama 3.3", quant: "4-bit MLX", ram: "48 GB UMA", speed: "~10 tok/s (M4 Max)", toolCall: "✓", thinking: "—", note: "32K recommended context · 36.98 GB download." },
    { name: "Gemma 3 1B", arch: "Gemma 3", quant: "4-bit MLX", ram: "2 GB UMA", speed: "~250 tok/s (M4)", toolCall: "—", thinking: "—", note: "32K recommended context · 0.71 GB download." },
    { name: "Gemma 3 4B", arch: "Gemma 3", quant: "4-bit MLX", ram: "6 GB UMA", speed: "~85 tok/s (M4)", toolCall: "—", thinking: "—", note: "Text + images. 32K recommended context · 3.20 GB download." },
    { name: "Gemma 3 12B", arch: "Gemma 3", quant: "4-bit MLX", ram: "12 GB UMA", speed: "~35 tok/s (M4 Pro)", toolCall: "—", thinking: "—", note: "Text + images. 32K recommended context · 7.51 GB download." },
    { name: "Gemma 3 27B", arch: "Gemma 3", quant: "4-bit MLX", ram: "24 GB UMA", speed: "~20 tok/s (M4 Max)", toolCall: "—", thinking: "—", note: "Text + images. 32K recommended context · 15.71 GB download." },
    { name: "Gemma 4 E4B", arch: "Gemma 4", quant: "4-bit MLX", ram: "8 GB UMA", speed: "~60 tok/s (M4)", toolCall: "✓", thinking: "✓", note: "Text + images. 64K recommended context · 4.82 GB download." },
    { name: "Gemma 4 26B", arch: "Gemma 4 MoE", quant: "4-bit MoE", ram: "20 GB UMA", speed: "~25 tok/s (M4 Pro)", toolCall: "✓", thinking: "✓", note: "Text + images. MoE: all experts stay in memory. 64K recommended context · 14.32 GB download." },
    { name: "Ministral 3 3B", arch: "Ministral 3", quant: "4-bit MLX", ram: "5 GB UMA", speed: "~70 tok/s (M4) est.", toolCall: "✓", thinking: "—", note: "Text + images. 32K recommended context · 2.59 GB download." },
    { name: "Ministral 3 8B", arch: "Ministral 3", quant: "4-bit MLX", ram: "10 GB UMA", speed: "~45 tok/s (M4) est.", toolCall: "✓", thinking: "—", note: "Text + images. 32K recommended context · 5.24 GB download." },
    { name: "Ministral 3 14B", arch: "Ministral 3", quant: "4-bit MLX", ram: "16 GB UMA", speed: "~28 tok/s (M4 Pro) est.", toolCall: "✓", thinking: "—", note: "Text + images. 32K recommended context · 7.88 GB download." },
    { name: "Mistral 7B v0.3", arch: "Mistral", quant: "4-bit MLX", ram: "8 GB UMA", speed: "~45 tok/s (M4)", toolCall: "✓", thinking: "—", note: "32K recommended context · 3.80 GB download." },
    { name: "Mistral Nemo 12B", arch: "Mistral", quant: "4-bit MLX", ram: "12 GB UMA", speed: "~30 tok/s (M4 Pro)", toolCall: "✓", thinking: "—", note: "128K recommended context · 6.43 GB download." },
    { name: "Mistral Small 24B", arch: "Mistral", quant: "4-bit MLX", ram: "16 GB UMA", speed: "~18 tok/s (M4 Pro)", toolCall: "✓", thinking: "—", note: "32K recommended context · 12.37 GB download." },
    { name: "Mistral Small 3.2 24B", arch: "Mistral", quant: "4-bit MLX", ram: "16 GB UMA", speed: "~18 tok/s (M4 Pro)", toolCall: "✓", thinking: "—", note: "32K recommended context · 12.37 GB download." },
    { name: "Devstral Small 24B", arch: "Mistral", quant: "4-bit MLX", ram: "24 GB UMA", speed: "~17 tok/s (M4 Pro)", toolCall: "✓", thinking: "—", note: "Text + images. 32K recommended context · 14.10 GB download." },
    { name: "Phi-4 Mini", arch: "Phi 4", quant: "4-bit MLX", ram: "4 GB UMA", speed: "~150 tok/s (M4)", toolCall: "✓", thinking: "—", note: "128K recommended context · 2.03 GB download." },
    { name: "Phi-4 14B", arch: "Phi 4", quant: "4-bit MLX", ram: "12 GB UMA", speed: "~35 tok/s (M4 Pro)", toolCall: "—", thinking: "—", note: "16K recommended context · 7.69 GB download." },
    { name: "DeepSeek Coder V2 Lite", arch: "DeepSeek MoE", quant: "4-bit MoE", ram: "12 GB UMA", speed: "~30 tok/s (M4 Pro)", toolCall: "—", thinking: "—", note: "MoE: all experts stay in memory. 128K recommended context · 8.24 GB download." },
    { name: "GLM-4.7 Flash", arch: "GLM-4.7 MoE", quant: "4-bit MoE", ram: "24 GB UMA", speed: "~10–12 tok/s (M4 Pro)", toolCall: "✓", thinking: "✓", note: "MoE: all experts stay in memory. 128K recommended context · 15.71 GB download." },
    { name: "LFM2.5 24B-A2B", arch: "LFM2.5 MoE", quant: "OptiQ 4-bit MoE", ram: "24 GB UMA", speed: "~15–25 tok/s (M4 Pro) est.", toolCall: "✓", thinking: "✓", note: "MoE: all experts stay in memory. 32K recommended context · 15.54 GB download." },
    { name: "Qwen3.5 4B 3D-Coder", arch: "Qwen 3.5", quant: "OptiQ 4-bit", ram: "7 GB UMA", speed: "~70 tok/s (M4) est.", toolCall: "✓", thinking: "✓", note: "Text + images. 8K recommended context · 3.69 GB download." },
    { name: "MiniCPM5 2B", arch: "MiniCPM5", quant: "4-bit MLX", ram: "3 GB UMA", speed: "~120 tok/s (M4) est.", toolCall: "✓", thinking: "✓", note: "8K recommended context · 1.33 GB download." },
    { name: "Nemotron 3.5 Lightning 30B-A3B", arch: "Nemotron-H MoE", quant: "4-bit MLX", ram: "24 GB UMA", speed: "~30 tok/s (M4 Pro) est.", toolCall: "✓", thinking: "✓", note: "MoE: all experts stay in memory. 32K recommended context · 16.57 GB download." },
    // Large MoE models — added to the app catalog for v1.1.1 (96–512 GB Macs).
    { name: "Qwen3.5 397B-A17B", arch: "Qwen 3.5 MoE", quant: "4-bit MLX", ram: "512 GB UMA", speed: "Not measured yet", toolCall: "✓", thinking: "✓", note: "Coming in v1.1.1. MoE: all experts stay in memory. Text + images. 17B active parameters; 256K context · 208.51 GB download." },
    { name: "Qwen3.5 122B-A10B", arch: "Qwen 3.5 MoE", quant: "4-bit MLX", ram: "128 GB UMA", speed: "Not measured yet", toolCall: "✓", thinking: "✓", note: "Coming in v1.1.1. MoE: all experts stay in memory. Text + images. 10B active parameters; 256K context · 64.84 GB download." },
    { name: "Qwen3-Coder 480B-A35B", arch: "Qwen 3 MoE", quant: "4-bit MLX", ram: "512 GB UMA", speed: "Not measured yet", toolCall: "✓", thinking: "—", note: "Coming in v1.1.1. MoE: all experts stay in memory. Coding agent. 35B active parameters; 256K context · 251.55 GB download." },
    { name: "Qwen3 235B-A22B Instruct 2507", arch: "Qwen 3 MoE", quant: "4-bit MLX", ram: "256 GB UMA", speed: "Not measured yet", toolCall: "✓", thinking: "—", note: "Coming in v1.1.1. MoE: all experts stay in memory. 22B active parameters; 256K context · 123.17 GB download." },
    { name: "Qwen3 235B-A22B Thinking 2507", arch: "Qwen 3 MoE", quant: "4-bit MLX", ram: "256 GB UMA", speed: "Not measured yet", toolCall: "✓", thinking: "✓", note: "Coming in v1.1.1. MoE: all experts stay in memory. Always reasons before answering. 22B active; 256K context · 123.17 GB download." },
    { name: "Qwen3-Next 80B-A3B Instruct", arch: "Qwen3-Next MoE", quant: "4-bit MLX", ram: "96 GB UMA", speed: "Not measured yet", toolCall: "✓", thinking: "—", note: "Coming in v1.1.1. MoE: all experts stay in memory. 3B active parameters; 256K context · 41.78 GB download." },
    { name: "Qwen3-Next 80B-A3B Thinking", arch: "Qwen3-Next MoE", quant: "4-bit MLX", ram: "96 GB UMA", speed: "Not measured yet", toolCall: "✓", thinking: "✓", note: "Coming in v1.1.1. MoE: all experts stay in memory. Always reasons before answering. 3B active; 256K context · 41.78 GB download." },
    { name: "Qwen3-Coder-Next 80B-A3B", arch: "Qwen3-Next MoE", quant: "4-bit MLX", ram: "96 GB UMA", speed: "Not measured yet", toolCall: "✓", thinking: "—", note: "Coming in v1.1.1. MoE: all experts stay in memory. Coding agent. 3B active parameters; 256K context · 41.78 GB download." },
    { name: "GLM-4.7", arch: "GLM-4.7 MoE", quant: "4-bit MLX", ram: "512 GB UMA", speed: "Not measured yet", toolCall: "✓", thinking: "✓", note: "Coming in v1.1.1. MoE: all experts stay in memory. ~32B active parameters; 200K context · 184.94 GB download." },
    { name: "GLM-4.5-Air", arch: "GLM-4.5 MoE", quant: "4-bit MLX", ram: "128 GB UMA", speed: "Not measured yet", toolCall: "✓", thinking: "✓", note: "Coming in v1.1.1. MoE: all experts stay in memory. ~12B active parameters; 128K context · 56.03 GB download." },
    { name: "Nemotron 3 Super 120B-A12B", arch: "Nemotron-H MoE", quant: "4-bit MLX", ram: "128 GB UMA", speed: "Not measured yet", toolCall: "✓", thinking: "✓", note: "Coming in v1.1.1. MoE: all experts stay in memory. 12B active parameters; 256K context · 63.35 GB download." },
    // 6-bit and 8-bit variants of the large MoE models — app catalog, v1.1.1.
    { name: "Qwen3.5 397B-A17B · 6-bit", arch: "Qwen 3.5 MoE", quant: "6-bit MLX", ram: "512 GB UMA", speed: "Not measured yet", toolCall: "✓", thinking: "✓", note: "Coming in v1.1.1. Higher-precision variant; MoE: all experts stay in memory. Text + images. 17B active parameters; 256K context · 300.79 GB download." },
    { name: "Qwen3.5 122B-A10B · 6-bit", arch: "Qwen 3.5 MoE", quant: "6-bit MLX", ram: "192 GB UMA", speed: "Not measured yet", toolCall: "✓", thinking: "✓", note: "Coming in v1.1.1. Higher-precision variant; MoE: all experts stay in memory. Text + images. 10B active parameters; 256K context · 93.27 GB download." },
    { name: "Qwen3.5 122B-A10B · 8-bit", arch: "Qwen 3.5 MoE", quant: "8-bit MLX", ram: "256 GB UMA", speed: "Not measured yet", toolCall: "✓", thinking: "✓", note: "Coming in v1.1.1. Higher-precision variant; MoE: all experts stay in memory. Text + images. 10B active parameters; 256K context · 121.70 GB download." },
    { name: "Qwen3 235B-A22B Instruct 2507 · 6-bit", arch: "Qwen 3 MoE", quant: "6-bit MLX", ram: "512 GB UMA", speed: "Not measured yet", toolCall: "✓", thinking: "—", note: "Coming in v1.1.1. Higher-precision variant; MoE: all experts stay in memory. 22B active parameters; 256K context · 177.91 GB download." },
    { name: "Qwen3 235B-A22B Instruct 2507 · 8-bit", arch: "Qwen 3 MoE", quant: "8-bit MLX", ram: "512 GB UMA", speed: "Not measured yet", toolCall: "✓", thinking: "—", note: "Coming in v1.1.1. Higher-precision variant; MoE: all experts stay in memory. 22B active parameters; 256K context · 232.65 GB download." },
    { name: "Qwen3 235B-A22B Thinking 2507 · 8-bit", arch: "Qwen 3 MoE", quant: "8-bit MLX", ram: "512 GB UMA", speed: "Not measured yet", toolCall: "✓", thinking: "✓", note: "Coming in v1.1.1. Higher-precision variant; MoE: all experts stay in memory. 22B active parameters; 256K context · 232.65 GB download." },
    { name: "Qwen3-Next 80B-A3B Instruct · 6-bit", arch: "Qwen3-Next MoE", quant: "6-bit MLX", ram: "128 GB UMA", speed: "Not measured yet", toolCall: "✓", thinking: "—", note: "Coming in v1.1.1. Higher-precision variant; MoE: all experts stay in memory. 3B active parameters; 256K context · 60.32 GB download." },
    { name: "Qwen3-Next 80B-A3B Instruct · 8-bit", arch: "Qwen3-Next MoE", quant: "8-bit MLX", ram: "192 GB UMA", speed: "Not measured yet", toolCall: "✓", thinking: "—", note: "Coming in v1.1.1. Higher-precision variant; MoE: all experts stay in memory. 3B active parameters; 256K context · 78.86 GB download." },
    { name: "Qwen3-Next 80B-A3B Thinking · 6-bit", arch: "Qwen3-Next MoE", quant: "6-bit MLX", ram: "128 GB UMA", speed: "Not measured yet", toolCall: "✓", thinking: "✓", note: "Coming in v1.1.1. Higher-precision variant; MoE: all experts stay in memory. 3B active parameters; 256K context · 60.32 GB download." },
    { name: "Qwen3-Next 80B-A3B Thinking · 8-bit", arch: "Qwen3-Next MoE", quant: "8-bit MLX", ram: "192 GB UMA", speed: "Not measured yet", toolCall: "✓", thinking: "✓", note: "Coming in v1.1.1. Higher-precision variant; MoE: all experts stay in memory. 3B active parameters; 256K context · 78.86 GB download." },
    { name: "Qwen3-Coder-Next 80B-A3B · 6-bit", arch: "Qwen3-Next MoE", quant: "6-bit MLX", ram: "128 GB UMA", speed: "Not measured yet", toolCall: "✓", thinking: "—", note: "Coming in v1.1.1. Higher-precision variant; MoE: all experts stay in memory. 3B active parameters; 256K context · 60.31 GB download." },
    { name: "Qwen3-Coder-Next 80B-A3B · 8-bit", arch: "Qwen3-Next MoE", quant: "8-bit MLX", ram: "192 GB UMA", speed: "Not measured yet", toolCall: "✓", thinking: "—", note: "Coming in v1.1.1. Higher-precision variant; MoE: all experts stay in memory. 3B active parameters; 256K context · 78.85 GB download." },
    { name: "GLM-4.7 · 6-bit", arch: "GLM-4.7 MoE", quant: "6-bit MLX", ram: "512 GB UMA", speed: "Not measured yet", toolCall: "✓", thinking: "✓", note: "Coming in v1.1.1. Higher-precision variant; MoE: all experts stay in memory. ~32B active parameters; 200K context · 267.06 GB download." },
    { name: "GLM-4.5-Air · 6-bit", arch: "GLM-4.5 MoE", quant: "6-bit MLX", ram: "192 GB UMA", speed: "Not measured yet", toolCall: "✓", thinking: "✓", note: "Coming in v1.1.1. Higher-precision variant; MoE: all experts stay in memory. ~12B active parameters; 128K context · 80.90 GB download." },
    { name: "GLM-4.5-Air · 8-bit", arch: "GLM-4.5 MoE", quant: "8-bit MLX", ram: "192 GB UMA", speed: "Not measured yet", toolCall: "✓", thinking: "✓", note: "Coming in v1.1.1. Higher-precision variant; MoE: all experts stay in memory. ~12B active parameters; 128K context · 105.77 GB download." },
    { name: "Nemotron 3 Super 120B-A12B · 6-bit", arch: "Nemotron-H MoE", quant: "6-bit MLX", ram: "192 GB UMA", speed: "Not measured yet", toolCall: "✓", thinking: "✓", note: "Coming in v1.1.1. Higher-precision variant; MoE: all experts stay in memory. 12B active parameters; 256K context · 91.42 GB download." },
    { name: "Nemotron 3 Super 120B-A12B · 8-bit", arch: "Nemotron-H MoE", quant: "8-bit MLX", ram: "256 GB UMA", speed: "Not measured yet", toolCall: "✓", thinking: "✓", note: "Coming in v1.1.1. Higher-precision variant; MoE: all experts stay in memory. 12B active parameters; 256K context · 119.50 GB download." },
    { name: "Qwen2.5-VL 3B", arch: "Qwen 2.5 VL", quant: "4-bit MLX", ram: "8 GB UMA", speed: "~20 tok/s (M2 Pro)", toolCall: "—", thinking: "—", note: "Vision-only model for image analysis (no tool calling). 32K recommended context · 2.88 GB download." },
    { name: "Qwen3-VL 4B", arch: "Qwen 3 VL", quant: "4-bit MLX", ram: "8 GB UMA", speed: "~18 tok/s (M3 Pro)", toolCall: "—", thinking: "—", note: "Vision-only model for image analysis (no tool calling). 32K recommended context · 2.89 GB download." },
    { name: "Qwen2.5-VL 7B", arch: "Qwen 2.5 VL", quant: "4-bit MLX", ram: "13 GB UMA", speed: "~10 tok/s (M3 Max)", toolCall: "—", thinking: "—", note: "Vision-only model for image analysis (no tool calling). 32K recommended context · 5.26 GB download." },
    { name: "Gemma 3 4B (Uncensored)", arch: "Gemma 3", quant: "4-bit MLX", ram: "6 GB UMA", speed: "~85 tok/s (M4)", toolCall: "—", thinking: "—", note: "Uncensored variant. 32K recommended context · 2.42 GB download." },
    { name: "Gemma 4 E4B (Uncensored)", arch: "Gemma 4", quant: "4-bit MLX", ram: "8 GB UMA", speed: "~60 tok/s (M4)", toolCall: "✓", thinking: "✓", note: "Uncensored variant. 64K recommended context · 3.97 GB download." },
    { name: "Llama 3.1 8B (Uncensored)", arch: "Llama 3.1", quant: "4-bit MLX", ram: "8 GB UMA", speed: "~35 tok/s (M4)", toolCall: "—", thinking: "—", note: "Uncensored variant. 16K recommended context · 3.98 GB download." },
  ];

  const HW_TIERS = [
    { chip: "Starter · base chips (M1–M4)", models: "4B – 9B models", speed: "under 125 GB/s memory bandwidth", features: ["Titan Engine", "Intent Router", "104 Tools", "FP16 KV Cache", "Text + Images (Qwen3.5 9B)"], highlight: false },
    { chip: "Mid · Pro chips", models: "9B – 27B models", speed: "125–260 GB/s memory bandwidth", features: ["Titan Engine", "Intent Router", "104 Tools", "FP16 KV Cache", "Text + Images"], highlight: true },
    { chip: "High · Max chips", models: "27B – 35B models; 80B–122B MoE with 96–128 GB (v1.1.1)", speed: "260–600 GB/s memory bandwidth", features: ["Titan Engine", "Intent Router", "104 Tools", "FP16 KV Cache", "Up to 131K Context"], highlight: false },
    { chip: "Ultra · Ultra chips", models: "70B dense; 235B–480B MoE with 256–512 GB (v1.1.1)", speed: "600+ GB/s memory bandwidth", features: ["Titan Engine", "Intent Router", "104 Tools", "FP16 KV Cache", "Up to 131K Context"], highlight: false },
  ];

  return (
    <div className={styles.container}>
      {/* Navigation Header */}
      <SiteHeader activeTab="product" />

      {/* Hero */}
      <section className={styles.hero} style={{ paddingBottom: "60px" }}>
        <div className={styles.heroTagline}>{t("agent.tagline", "Technical Specifications")}</div>
        <h1 className={styles.heroTitle}>
          <span>PheronAgent</span>{" "}
          <span className="text-neon">{t("agent.heroNeon", "Under the Hood")}</span>
        </h1>
        <p className={styles.heroSubtitle}>
          {t("agent.heroSubtitle", "A hardware-native autonomous AI agent for macOS. Built on Swift 6 UNO architecture, running entirely on Apple Silicon via local MLX inference.")}
        </p>
        <div className={styles.heroRequirement}>
          <svg className={styles.appleIcon} viewBox="0 0 170 170">
            <path d="M150.37 130.25c-2.45 5.66-5.35 10.87-8.71 15.66-4.58 6.53-8.33 11.05-11.22 13.56-4.48 4.12-9.28 6.23-14.42 6.35-3.69 0-8.14-1.05-13.32-3.18-5.19-2.12-9.97-3.17-14.34-3.17-4.58 0-9.49 1.05-14.75 3.17-5.26 2.13-9.5 3.24-12.74 3.35-4.37.13-9.13-1.84-14.3-5.9-3.58-2.83-7.5-7.66-11.75-14.53-8.61-13.9-15.02-30.88-19.23-50.96-2.58-12.35-3.87-24-3.87-34.98 0-16.14 3.87-29.21 11.62-39.22 7.74-10.02 17.5-15.15 29.27-15.4 5.37-.12 11.02 1.63 16.94 5.25 5.92 3.63 9.94 5.44 12.06 5.44 1.79 0 5.44-1.5 10.96-4.5 5.51-3 10.9-4.57 16.16-4.7 11.96-.13 22.01 4.22 30.15 13.06 6.04 6.57 10.37 14.53 13 23.86-13.5 8.16-20.12 18.91-19.87 32.26.25 10.39 4.17 19.1 11.75 26.13 7.58 7.03 16.42 11 26.54 11.9-2.61 7.62-5.78 15.17-9.5 22.65zM119.22 30.3c0-7.85 2.8-15.34 8.4-22.5 7.64-9.39 16.94-14.3 27.9-14.7 1.06 8.36-1.92 16.32-8.94 23.87-7.02 7.55-15.82 12.22-26.4 13.01-.63-.94-.96-1.74-.96-2.68z" />
          </svg>
          <span>{t("agent.reqText", "macOS 26.0+ · Apple Silicon · 16 GB RAM minimum")}</span>
        </div>
      </section>

      {/* Engine Components */}
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionTag}>{t("features.tag", "Under the Hood")}</span>
          <h2 className={styles.sectionTitle}>{t("features.title", "Built for Extreme Performance")}</h2>
          <p className={styles.sectionSubtitle}>
            {t("features.subtitle", "Pheron Agent is built with native Apple hardware components to achieve speeds unmatched by cloud-based alternatives.")}
          </p>
        </div>
        <div className={styles.featuresGrid}>
          {ENGINE_COMPONENTS.map((c) => (
            <div key={c.title} className={`${styles.featureCard} glass-card`}>
              <div className={styles.featureIcon}>{c.icon}</div>
              <h3 className={styles.featureTitle}>{c.title}</h3>
              <p className={styles.featureDesc}>{c.desc}</p>
              <div className={styles.featureMeta}>
                <span className={styles.featureMetaDot} /> {c.meta}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Supported Models */}
      <section className={styles.section} style={{ borderTop: "1px solid var(--border-glass)", paddingTop: "80px" }}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionTag}>{t("agent.modelsTag", "Local Models")}</span>
          <h2 className={styles.sectionTitle}>{t("agent.modelsTitle", "Supported Models")}</h2>
          <p className={styles.sectionSubtitle}>
            {t("agent.modelsSubtitle", "All models run entirely on-device via MLX. No internet required. Tool calling and thinking mode support varies by architecture.")}
          </p>
        </div>

        <div style={{ overflowX: "auto" }}>
          <table style={{
            width: "100%",
            borderCollapse: "collapse",
            fontSize: "14px",
            fontFamily: "var(--font-mono)",
          }}>
            <thead>
              <tr style={{ borderBottom: "1px solid var(--border-glass)" }}>
                {[
                  t("agent.thModel", "Model"),
                  t("agent.thArch", "Architecture"),
                  t("agent.thQuant", "Quantization"),
                  t("agent.thRam", "Min RAM"),
                  t("agent.thSpeed", "Speed"),
                  t("agent.thTool", "Tool Calling"),
                  t("agent.thThinking", "Thinking Mode")
                ].map((h) => (
                  <th key={h} style={{
                    padding: "12px 16px",
                    textAlign: "left",
                    fontSize: "11px",
                    fontWeight: 600,
                    letterSpacing: "1px",
                    textTransform: "uppercase",
                    color: "var(--text-tertiary)",
                  }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {MODELS.map((m, i) => (
                <tr key={m.name} style={{
                  borderBottom: "1px solid var(--border-glass)",
                  background: i % 2 === 0 ? "rgba(255,255,255,0.01)" : "transparent",
                }}>
                  <td style={{ padding: "14px 16px", fontWeight: 600, color: "var(--text-primary)" }}>
                    {m.name}
                    {m.note && (
                      <div style={{ fontSize: "11px", color: "var(--text-tertiary)", fontWeight: 400, marginTop: "3px", fontFamily: "var(--font-inter)" }}>
                        {m.note}
                      </div>
                    )}
                  </td>
                  <td style={{ padding: "14px 16px", color: "var(--text-secondary)" }}>{m.arch}</td>
                  <td style={{ padding: "14px 16px" }}>
                    <span style={{
                      padding: "2px 8px",
                      borderRadius: "4px",
                      fontSize: "11px",
                      fontWeight: 600,
                      background: m.quant.startsWith("OptiQ") ? "rgba(127,0,255,0.15)" : "rgba(255,255,255,0.05)",
                      color: m.quant.startsWith("OptiQ") ? "#a78bfa" : "var(--text-secondary)",
                      border: m.quant.startsWith("OptiQ") ? "1px solid rgba(127,0,255,0.3)" : "1px solid var(--border-glass)",
                    }}>
                      {m.quant}
                    </span>
                  </td>
                  <td style={{ padding: "14px 16px", color: "var(--text-secondary)" }}>{m.ram}</td>
                  <td style={{ padding: "14px 16px", color: "var(--color-cyan)" }}>{m.speed}</td>
                  <td style={{ padding: "14px 16px", textAlign: "center" }}>
                    {m.toolCall === "✓" ? (
                      <span style={{ color: "#22c55e", fontSize: "16px" }}>✓</span>
                    ) : (
                      <span style={{ color: "var(--text-tertiary)", fontSize: "13px" }}>—</span>
                    )}
                  </td>
                  <td style={{ padding: "14px 16px", textAlign: "center" }}>
                    {m.thinking === "✓" ? (
                      <span style={{ color: "#22c55e", fontSize: "16px" }}>✓</span>
                    ) : (
                      <span style={{ color: "var(--text-tertiary)", fontSize: "13px" }}>—</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Hardware Tiers */}
      <section className={styles.section} style={{ borderTop: "1px solid var(--border-glass)", paddingTop: "80px" }}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionTag}>{t("agent.hwTag", "Hardware Requirements")}</span>
          <h2 className={styles.sectionTitle}>{t("agent.hwTitle", "Performance by Chip")}</h2>
          <p className={styles.sectionSubtitle}>
            {t("agent.hwSubtitle", "Pheron Agent automatically selects the best model for your hardware. All tiers require macOS 26.0+ and Apple Silicon.")}
          </p>
        </div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
          gap: "20px",
        }}>
          {HW_TIERS.map((tier) => (
            <div key={tier.chip} className="glass-card" style={{
              padding: "28px",
              borderRadius: "16px",
              border: tier.highlight
                ? "1px solid rgba(0,242,254,0.3)"
                : "1px solid var(--border-glass)",
              background: tier.highlight
                ? "rgba(0,242,254,0.04)"
                : "rgba(255,255,255,0.02)",
              position: "relative",
            }}>
              {tier.highlight && (
                <span style={{
                  position: "absolute",
                  top: "-11px",
                  left: "20px",
                  background: "var(--color-cyan)",
                  color: "#06060a",
                  fontSize: "10px",
                  fontWeight: 700,
                  letterSpacing: "1px",
                  padding: "3px 10px",
                  borderRadius: "99px",
                  textTransform: "uppercase",
                }}>{t("agent.rec", "Recommended")}</span>
              )}
              <div style={{ fontWeight: 700, fontSize: "15px", marginBottom: "6px" }}>{tier.chip}</div>
              <div style={{ fontSize: "12px", color: "var(--text-tertiary)", marginBottom: "16px", fontFamily: "var(--font-mono)" }}>
                {tier.models} · {tier.speed}
              </div>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "6px" }}>
                {tier.features.map((f) => (
                  <li key={f} style={{ fontSize: "13px", color: "var(--text-secondary)", display: "flex", alignItems: "center", gap: "8px" }}>
                    <span style={{ color: "#22c55e", fontSize: "12px" }}>✓</span> {f}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p style={{
          marginTop: "24px",
          fontSize: "12px",
          color: "var(--text-tertiary)",
          textAlign: "center",
          lineHeight: "1.6",
        }}>
          {t("agent.hwNote", "Speeds are approximate and refer to the chip shown in each row; older chips run slower. Image understanding runs in the main model on vision-capable models — including Qwen3.5 9B on 16 GB Macs.")}
        </p>
      </section>

      <SiteFooter />
    </div>
  );
}
