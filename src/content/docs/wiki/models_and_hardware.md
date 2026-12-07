# Local Models & Hardware Scaling

Pheron Agent is designed exclusively for on-device inference using Apple Silicon. It sizes the model memory budget, the KV cache and speculative decoding to the specific hardware of your Mac.

---

## 1. Supported Local Models (v1.1.0 catalog)

The Model Hub offers 40 models from the `mlx-community` Hugging Face organization, all 4-bit MLX; v1.1.1 adds 11 large MoE models plus 17 of their 6-bit and 8-bit variants (see below). "Context" is the model's default context length; the real window is sized to your Mac's memory (section 3). "Images" marks models whose files include a vision tower: they answer image questions themselves, with no second model in memory.

### Qwen
| Model | Download | Min. RAM | Context | Tool Calling | Thinking | Images |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Qwen3.5 4B** | 2.85 GB | 6 GB | 8K | ✓ | ✓ | ✓ |
| **Qwen3.5 9B** | 5.57 GB | 10 GB | 32K | ✓ | ✓ | ✓ |
| **Qwen3.5 9B OptiQ** | 7.65 GB | 14 GB | 32K | ✓ | ✓ | ✓ |
| **Qwen3.5 27B** | 14.98 GB | 18 GB | 32K | ✓ | ✓ | ✓ |
| **Qwen3.6 27B** | 14.98 GB | 20 GB | 32K | ✓ | ✓ | ✓ |
| **Qwen3.6 35B-A3B (MoE)** | 19.03 GB | 24 GB | 32K | ✓ | ✓ | ✓ |
| **Qwen3.8 27B** | 14.97 GB | 20 GB | 32K | ✓ | ✓ | ✓ |
| **Qwen3 8B** | 4.30 GB | 8 GB | 32K | ✓ | ✓ | — |
| **Qwen3.5 4B 3D-Coder** | 3.69 GB | 7 GB | 8K | ✓ | ✓ | ✓ |

### Llama
| Model | Download | Min. RAM | Context | Tool Calling | Thinking | Images |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Llama 3.2 1B** | 0.66 GB | 2 GB | 8K | ✓ | — | — |
| **Llama 3.2 3B** | 1.70 GB | 4 GB | 8K | ✓ | — | — |
| **Llama 3.1 8B** | 4.22 GB | 8 GB | 16K | ✓ | — | — |
| **Llama 3.3 70B** | 36.98 GB | 48 GB | 32K | ✓ | — | — |

### Gemma
| Model | Download | Min. RAM | Context | Tool Calling | Thinking | Images |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Gemma 3 1B** | 0.71 GB | 2 GB | 32K | — | — | — |
| **Gemma 3 4B** | 3.20 GB | 6 GB | 32K | — | — | ✓ |
| **Gemma 3 12B** | 7.51 GB | 12 GB | 32K | — | — | ✓ |
| **Gemma 3 27B** | 15.71 GB | 24 GB | 32K | — | — | ✓ |
| **Gemma 4 E4B** | 4.82 GB | 8 GB | 64K | ✓ | ✓ | ✓ |
| **Gemma 4 26B** | 14.32 GB | 20 GB | 64K | ✓ | ✓ | ✓ |

### Mistral, Ministral & Devstral
| Model | Download | Min. RAM | Context | Tool Calling | Thinking | Images |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Ministral 3 3B** | 2.59 GB | 5 GB | 32K | ✓ | — | ✓ |
| **Ministral 3 8B** | 5.24 GB | 10 GB | 32K | ✓ | — | ✓ |
| **Ministral 3 14B** | 7.88 GB | 16 GB | 32K | ✓ | — | ✓ |
| **Mistral 7B v0.3** | 3.80 GB | 8 GB | 32K | ✓ | — | — |
| **Mistral Nemo 12B** | 6.43 GB | 12 GB | 128K | ✓ | — | — |
| **Mistral Small 24B** | 12.37 GB | 16 GB | 32K | ✓ | — | — |
| **Mistral Small 3.2 24B** | 12.37 GB | 16 GB | 32K | ✓ | — | — |
| **Devstral Small 24B** | 14.10 GB | 24 GB | 32K | ✓ | — | ✓ |

### Phi, DeepSeek, GLM, LFM, MiniCPM & Nemotron
| Model | Download | Min. RAM | Context | Tool Calling | Thinking | Images |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Phi-4 Mini** | 2.03 GB | 4 GB | 128K | ✓ | — | — |
| **Phi-4 14B** | 7.69 GB | 12 GB | 16K | — | — | — |
| **DeepSeek Coder V2 Lite** | 8.24 GB | 12 GB | 128K | — | — | — |
| **GLM-4.7 Flash** | 15.71 GB | 24 GB | 128K | ✓ | ✓ | — |
| **LFM2.5 24B-A2B** | 15.54 GB | 24 GB | 32K | ✓ | ✓ | — |
| **MiniCPM5 2B** | 1.33 GB | 3 GB | 8K | ✓ | ✓ | — |
| **Nemotron 3.5 Lightning 30B-A3B** | 16.57 GB | 24 GB | 32K | ✓ | ✓ | — |

### Vision-only models
| Model | Download | Min. RAM | Context | Tool Calling | Thinking | Images |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Qwen2.5-VL 3B** | 2.88 GB | 8 GB | 32K | — | — | only |
| **Qwen3-VL 4B** | 2.89 GB | 8 GB | 32K | — | — | only |
| **Qwen2.5-VL 7B** | 5.26 GB | 13 GB | 32K | — | — | only |

### Uncensored variants
| Model | Download | Min. RAM | Context | Tool Calling | Thinking | Images |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Gemma 3 4B (Uncensored)** | 2.42 GB | 6 GB | 32K | — | — | — |
| **Gemma 4 E4B (Uncensored)** | 3.97 GB | 8 GB | 64K | ✓ | ✓ | — |
| **Llama 3.1 8B (Uncensored)** | 3.98 GB | 8 GB | 16K | — | — | — |

### Large MoE models (coming in v1.1.1)
These 11 models join the Model Hub with v1.1.1, for Macs with 96 GB to 512 GB of memory. Only a few billion parameters are active per token, but every expert stays in memory, so the RAM requirement follows the full download. Speeds have not been measured yet.

| Model | Download | Min. RAM | Context | Tool Calling | Thinking | Images |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Qwen3.5 397B-A17B** | 208.51 GB | 512 GB | 256K | ✓ | ✓ | ✓ |
| **Qwen3.5 122B-A10B** | 64.84 GB | 128 GB | 256K | ✓ | ✓ | ✓ |
| **Qwen3-Coder 480B-A35B** | 251.55 GB | 512 GB | 256K | ✓ | — | — |
| **Qwen3 235B-A22B Instruct 2507** | 123.17 GB | 256 GB | 256K | ✓ | — | — |
| **Qwen3 235B-A22B Thinking 2507** | 123.17 GB | 256 GB | 256K | ✓ | ✓ | — |
| **Qwen3-Next 80B-A3B Instruct** | 41.78 GB | 96 GB | 256K | ✓ | — | — |
| **Qwen3-Next 80B-A3B Thinking** | 41.78 GB | 96 GB | 256K | ✓ | ✓ | — |
| **Qwen3-Coder-Next 80B-A3B** | 41.78 GB | 96 GB | 256K | ✓ | — | — |
| **GLM-4.7** | 184.94 GB | 512 GB | 200K | ✓ | ✓ | — |
| **GLM-4.5-Air** | 56.03 GB | 128 GB | 128K | ✓ | ✓ | — |
| **Nemotron 3 Super 120B-A12B** | 63.35 GB | 128 GB | 256K | ✓ | ✓ | — |

#### 6-bit and 8-bit variants (coming in v1.1.1)
Higher-precision versions of the models above: closer to the original weights, but larger and slower, since every generated token reads more data from memory. Which one to run is your choice in the Model Hub.

| Model | Quantization | Download | Min. RAM | Thinking | Images |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Qwen3.5 397B-A17B** | 6-bit | 300.79 GB | 512 GB | ✓ | ✓ |
| **Qwen3.5 122B-A10B** | 6-bit | 93.27 GB | 192 GB | ✓ | ✓ |
| **Qwen3.5 122B-A10B** | 8-bit | 121.70 GB | 256 GB | ✓ | ✓ |
| **Qwen3 235B-A22B Instruct 2507** | 6-bit | 177.91 GB | 512 GB | — | — |
| **Qwen3 235B-A22B Instruct 2507** | 8-bit | 232.65 GB | 512 GB | — | — |
| **Qwen3 235B-A22B Thinking 2507** | 8-bit | 232.65 GB | 512 GB | ✓ | — |
| **Qwen3-Next 80B-A3B Instruct** | 6-bit | 60.32 GB | 128 GB | — | — |
| **Qwen3-Next 80B-A3B Instruct** | 8-bit | 78.86 GB | 192 GB | — | — |
| **Qwen3-Next 80B-A3B Thinking** | 6-bit | 60.32 GB | 128 GB | ✓ | — |
| **Qwen3-Next 80B-A3B Thinking** | 8-bit | 78.86 GB | 192 GB | ✓ | — |
| **Qwen3-Coder-Next 80B-A3B** | 6-bit | 60.31 GB | 128 GB | — | — |
| **Qwen3-Coder-Next 80B-A3B** | 8-bit | 78.85 GB | 192 GB | — | — |
| **GLM-4.7** | 6-bit | 267.06 GB | 512 GB | ✓ | — |
| **GLM-4.5-Air** | 6-bit | 80.90 GB | 192 GB | ✓ | — |
| **GLM-4.5-Air** | 8-bit | 105.77 GB | 192 GB | ✓ | — |
| **Nemotron 3 Super 120B-A12B** | 6-bit | 91.42 GB | 192 GB | ✓ | — |
| **Nemotron 3 Super 120B-A12B** | 8-bit | 119.50 GB | 256 GB | ✓ | — |

Not listed because they exceed the 512 GB memory budget: Qwen3.5 397B 8-bit (393 GB), Qwen3-Coder 480B 8-bit (503 GB) and GLM-4.7 8-bit (349 GB plus KV headroom).

Notes:
- **MoE models** (Qwen3.6 35B-A3B, LFM2.5 24B-A2B, Nemotron 3.5 Lightning 30B-A3B) activate only a few billion parameters per token, but all experts stay in memory, so their RAM requirement follows their full size.
- **LFM2.5** is released under the LFM Open License v1.0, not Apache/MIT: https://www.liquid.ai/lfm-license
- **Vision-only models** describe images only (no tool calling); they are used when the loaded main model has no vision tower.

### Model Selection & Recommendation Logic

On first setup, `ModelSelector` picks the recommended model:
1. **Fits this Mac:** the download must fit the model memory budget (section 2) and the model's minimum RAM must not exceed your Mac's physical RAM.
2. **Tool calling required:** only models with native tool calling are eligible, because the agent relies on tool execution.
3. **Architecture preference:** **Qwen3.5 family** (priority 3) > **Llama 3.x** (2) > **Gemma 3/4** (1) > others (0); within the same family, the largest model that fits wins.
4. **Fallback:** if nothing eligible fits, the smallest local model is chosen.
5. **First-run download cap (v1.1.1):** setup installs at most a 20 GB download on its own (Qwen3.6 35B-A3B on Macs with 48 GB or more). The large MoE models are installed only when you pick one in the Model Hub.

On a 16 GB Mac this selects **Qwen3.5 9B**, which handles both text and images.

---

## 2. macOS Hardware Tiers & Memory Budget

Pheron Agent classifies Apple Silicon into four tiers by memory bandwidth:

| Hardware Tier | Memory Bandwidth | Typical Chips |
|---|---|---|
| **Starter** | under 125 GB/s | base M1, M2, M3, M4 |
| **Mid** | 125 – 260 GB/s | Pro chips |
| **High** | 260 – 600 GB/s | Max chips |
| **Ultra** | 600 GB/s and above | Ultra chips |

The **model memory budget** (weights + KV cache) follows a measured curve by installed RAM, capped by the GPU working-set limit macOS reports:

| RAM | 16 GB | 24 GB | 32 GB | 48 GB | 64 GB | 96 GB | 128 GB | 192 GB | 256 GB | 512 GB |
|---|---|---|---|---|---|---|---|---|---|---|
| **Model budget** | 6.8 GB | 11.5 GB | 18 GB | 28 GB | 40 GB | 62 GB | 84 GB | 128 GB | 172 GB | 350 GB |

Values between rows are interpolated; an 8 GB Mac gets half of the 16 GB budget.

---

## 3. KV Cache Sizing

The KV cache always runs in **full FP16 precision** — no KV quantization, so long tasks keep their accuracy. Its size is computed from the loaded model's real attention layout (full-attention layers × KV heads × head size) and whatever remains of the model memory budget after the weights:

`max context = (model budget − weights) ÷ bytes per token`, clamped to **2,048 – 131,072 tokens**.

Hybrid models such as Qwen3.5 have only a few full-attention layers, so they reach long contexts even on 16 GB Macs. Tool outputs sent to the model are trimmed to fit this live window; the full output stays in the session.

---

## 4. Speculative Decoding

Speculative decoding speeds up generation with a small, fast **draft model** whose guesses the main model verifies in a single GPU pass.

- **Llama 3.x models only:** they share a tokenizer with the bundled `Llama 3.2 1B` draft model. Qwen3.5 uses a hybrid attention/state-space design whose cache cannot be rolled back, so it runs without a draft model.
- **Draft length** adapts to bandwidth: **6 tokens** per step at 260 GB/s or more, otherwise **4 tokens**.
- Rolling back rejected tokens requires a trimmable FP16 cache, which is what Pheron Agent uses anyway.

---

## 5. Vision Support

- **In the main model (v1.1.0):** Qwen3.5/3.6/3.8, Gemma 3/4, Ministral 3 and Devstral Small load with their vision tower and are marked "Text + images" in the Model Hub. Image questions (`describe_image`, screen understanding) are answered by the loaded model itself.
- **Vision-only fallback:** when the main model has no vision tower, the largest vision-only model that fits the budget (Qwen2.5-VL 7B, Qwen3-VL 4B or Qwen2.5-VL 3B; about 1.5 GB extra for the vision encoder) is used. If none fits, the agent falls back to on-device OCR and says so.
- **Manual override:** `vlmEnabled` in `UserDefaults` forces vision-only models on or off; forcing them on a low-RAM Mac shrinks the KV cache.

---

## 6. Model Execution Local File Requirements

For Pheron Agent to successfully initialize and execute a model locally, specific configuration and weights files must be present under the local directory structure.

### Local Directory Structure
All models are stored under:
```bash
~/Library/Application Support/PheronAgent/Models/[model-id]/
```
Where `[model-id]` corresponds to the specific model name in `ModelRegistry` (e.g. `qwen3.5-9b-4bit`).

### Mandatory File Checklist
Each folder must contain the following verified files resolved from Hugging Face:

1. **`config.json` (Required)**
   * Defines the neural architecture (e.g. `Qwen2ForCausalLM`, `LlamaForCausalLM`). Contains network dimension sizes, hidden layers, head counts, and model types. If missing or corrupt (e.g., HF 401/404 HTML pages), model loading throws immediate errors.
2. **`tokenizer.json` (Required)**
   * Stores the complete vocabulary lists, special token encodings, and BPE merges.
3. **`tokenizer_config.json` (Required)**
   * Tokenizer parameters, templates, and instruction formats. Pheron Agent has self-healing bridge mechanisms (`UNOExternalBridge.patchTokenizerConfig`) to inject missing chat templates if not present in the downloaded repo.
4. **`generation_config.json` (Highly Recommended)**
   * Outlines output parameters, bounds, and most importantly, stop tokens (necessary for Qwen3.5/MLX v3 architectures to prevent runaway token generation).
5. **`chat_template.jinja` / `chat_template.json` (Recommended)**
   * Newer repos (Qwen3.5, LFM2.5, MiniCPM5, GLM-4.7) ship the chat template as a separate file instead of inside `tokenizer_config.json`. It takes precedence over the template in `tokenizer_config.json`; without it the model falls back to plain-text prompting.
6. **`special_tokens_map.json` (Recommended)**
   * Configures map indexes for special tags like `<|im_start|>`, `<|im_end|>`, `<|endoftext|>`.
7. **`preprocessor_config.json` (Vision Models Only)**
   * Configures the visual preprocessor grid parameters, normalisation, and patching size. **Absolutely required** for vision (both vision-only models and main models with a vision tower).
8. **Weights Files (`.safetensors`) (Required)**
   * **Single-file models:** Smaller models (<4B parameters) load a single `model.safetensors` weight file.
   * **Sharded models:** Large parameters are split into shards. They must be named precisely `model-00001-of-XXXXX.safetensors` up to `model-XXXXX-of-XXXXX.safetensors` (where `XXXXX` is the total shard count).
   * *Example:* a model split in two must have `model-00001-of-00002.safetensors` and `model-00002-of-00002.safetensors`, plus `model.safetensors.index.json`.
   * **Important:** If even one shard is missing or partially downloaded, the model load sequence will abort and roll back.


