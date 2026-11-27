# KORA AI Product Design & Neural Systems Standard

> **Official Kontyra Brand Specification & Product Division Guidelines**  
> Division: **Neural Foundation Models, Autonomous Agentic Systems & Multi-Modal Copilots**  
> Canonical URL: `kora.kontyra.name.ng`  
> Brand Accent: **Neural Magenta (`#B000D5` / `#D946EF`)**

---

## 1. Product Mission & Vision

KORA is Kontyra's flagship AI intelligence layer, powering conversational agents, background autonomous workers, IDE code completion, multimodal reasoning, and domain-specific assistance across all Kontyra platforms.

---

## 2. Visual & Architectural Grammar

- **Neural Accent Gradient:** Linear gradient from Deep Violet (`#7C3AED`) to Electric Magenta (`#D946EF`).
- **Streaming Telemetry & Thought Bubbles:**
  - Token streaming with smooth character rendering.
  - Collapsible internal monologue reasoning blocks (`thinking...`) styled with subtle dashed hairline borders (`border-dashed border-white/10`).
- **Syntax-Aware Code Blocks:**
  - High-contrast syntax highlighting using Prism / Shiki.
  - Integrated copy button, language indicator badge, and direct **"Open in DevOS IDE"** action trigger.
- **Model Selector & Token Metrics:**
  - Context window usage bar (e.g. `12.4k / 128k tokens`).
  - Latency and throughput indicator (`48 tokens/sec`).

---

## 3. Sovereign Infrastructure & Cloud Space Registry

All sovereign neural endpoints and model weights powering KORA are hosted across dedicated infrastructure:

| Component | Architecture & Repository | Role in Ecosystem |
| :--- | :--- | :--- |
| **KORA AI Master Gateway** | `https://huggingface.co/spaces/ProfessorCEO/Kora-AI` | Primary OpenAI-compatible REST API Gateway & SSE Token Streamer |
| **KORA Image Studio Space** | `https://huggingface.co/spaces/ProfessorCEO/Cool-SHOT-AI-IMAGINE` | Dedicated SDXL Turbo 1-2 step Diffusion Engine (~9s inference, zero watermarks) |
| **KORA Image Neural Model** | `ProfessorCEO/Cool-SHOT-AI-IMAGINE` | Sovereign text-to-image weights & PyTorch diffusers pipeline |
| **KORA Intelligence Engine** | `https://huggingface.co/ProfessorCEO/KORA-v1` | Sovereign LLM reasoning weights (`kora-v1-intelligence.Q4_K_M.gguf`) |
| **KORA Coder Engine** | `https://huggingface.co/ProfessorCEO/kora-coder-v1` | Sovereign autonomous code synthesis weights (`kora-coder-v1.Q4_K_M.gguf`) |
| **Cloudflare R2 Media CDN** | `https://pub-ca36ec775bc2411db57b100352558ed3.r2.dev` | Immutable zero-watermark public asset and generated image storage |

