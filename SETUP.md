# GitHub Profile Overhaul — Setup & Deployment Guide

This document contains every step needed to deploy all generated files to GitHub.
Execute them in order. Each section is self-contained.

---

## Prerequisites

Install the GitHub CLI (`gh`) if not already installed:
```powershell
winget install GitHub.cli
gh auth login    # log in with your browser
```

Verify:
```powershell
gh auth status   # should show "Logged in to github.com as CyberShadowSensei"
```

---

## STEP 1 — Create the Profile Repository

> **Critical:** The repository name MUST exactly match your username.

```powershell
gh repo create CyberShadowSensei --public --description "My special profile repository featuring a live Rule 110 Turing-complete cellular automaton"
```

---

## STEP 2 — Push the Profile Repository Files

```powershell
# Navigate to the profile repo directory
cd E:\github\CyberShadowSensei

# Initialize git and push
git init
git add .
git commit -m "feat: initial profile — Rule 110 Turing machine + lab notebook README"
git branch -M main
git remote add origin https://github.com/CyberShadowSensei/CyberShadowSensei.git
git push -u origin main
```

---

## STEP 3 — Enable GitHub Actions Permissions

In the GitHub web UI:
1. Go to https://github.com/CyberShadowSensei/CyberShadowSensei/settings/actions
2. Under **Workflow permissions**, select **"Read and write permissions"**
3. Check **"Allow GitHub Actions to create and approve pull requests"**
4. Click **Save**

---

## STEP 4 — Enable GitHub Pages

In the GitHub web UI:
1. Go to https://github.com/CyberShadowSensei/CyberShadowSensei/settings/pages
2. Under **Source**, select **"Deploy from a branch"**
3. Branch: `main`, Folder: `/docs`
4. Click **Save**

The demo will be live at: https://cybershadowsensei.github.io/CyberShadowSensei/

---

## STEP 5 — Run the First Evolution (Test the Action)

```powershell
# Manually trigger the evolve workflow to confirm it works
gh workflow run evolve.yml --repo CyberShadowSensei/CyberShadowSensei
```

Check it ran: https://github.com/CyberShadowSensei/CyberShadowSensei/actions

---

## STEP 6 — Create the Seed Issue (Enable Interactivity)

```powershell
# Create a pinned "Seed the Automaton" issue that visitors can comment on
gh issue create \
  --repo CyberShadowSensei/CyberShadowSensei \
  --title "🧬 Seed the Rule 110 Automaton" \
  --body "## How to seed the automaton

Post a comment below with any binary pattern (only 0s and 1s) in this format:

\`\`\`
seed: 0101110001
\`\`\`

GitHub Actions will:
1. Parse your pattern
2. Reset the grid to generation 0 with your seed
3. Begin evolving every 6 hours
4. React with 🚀 to confirm your seed was accepted

**Try these patterns:**
- \`seed: 1\` — single cell (simplest, produces complex structure)
- \`seed: 10101010\` — alternating (produces periodic carpet)
- \`seed: 11010110111\` — pseudo-random start

The interactive demo is at: https://cybershadowsensei.github.io/CyberShadowSensei/"
```

Then pin this issue from the GitHub web UI (Issues → pin the issue).

---

## STEP 7 — Update GitHub Profile Sidebar Descriptions

Run these commands to add descriptions and topics to each repo:

```powershell
# real-lies (TruthLens)
gh repo edit CyberShadowSensei/real-lies \
  --description "Multimodal misinformation detector: video, audio, image, and text analysis using LLMs + Vision Transformers" \
  --add-topic misinformation \
  --add-topic deepfake-detection \
  --add-topic llm \
  --add-topic fastapi \
  --add-topic react \
  --add-topic groq \
  --add-topic openrouter \
  --add-topic whisper

# capsule-corp (AIVOA.AI)
gh repo edit CyberShadowSensei/capsule-corp \
  --description "Autonomous AI QA complaint management platform for pharma: LangGraph + EasyOCR + Groq + RAG" \
  --add-topic ai-agents \
  --add-topic langgraph \
  --add-topic python \
  --add-topic fastapi \
  --add-topic rag \
  --add-topic groq \
  --add-topic llm \
  --add-topic ocr

# nexus-ticket
gh repo edit CyberShadowSensei/nexus-ticket \
  --add-topic ai-agents \
  --add-topic ticket-clustering \
  --add-topic ollama \
  --add-topic groq \
  --add-topic rag \
  --add-topic enterprise \
  --add-topic javascript

# contextAI
gh repo edit CyberShadowSensei/contextAI \
  --description "Contextual AI assistant with persistent memory, RAG, multimodal I/O, and voice interface" \
  --add-topic rag \
  --add-topic embeddings \
  --add-topic ai-assistant \
  --add-topic whisper \
  --add-topic tts \
  --add-topic python \
  --add-topic retrieval-augmented-generation

# spectra
gh repo edit CyberShadowSensei/spectra \
  --add-topic accessibility \
  --add-topic computer-vision \
  --add-topic yolo \
  --add-topic speech-recognition \
  --add-topic microsoft-azure \
  --add-topic smart-glasses

# spectra-yolo-api
gh repo edit CyberShadowSensei/spectra-yolo-api \
  --description "YOLOv8 object detection FastAPI backend for Spectra accessibility glasses, deployed on Azure" \
  --add-topic yolov8 \
  --add-topic fastapi \
  --add-topic azure \
  --add-topic computer-vision \
  --add-topic python \
  --add-topic object-detection

# Project-Manager-AI-Agent
gh repo edit CyberShadowSensei/Project-Manager-AI-Agent \
  --description "AI project manager with RAG knowledge base, multi-agent workflows, and a Next.js UI" \
  --add-topic ai-agents \
  --add-topic rag \
  --add-topic typescript \
  --add-topic nextjs \
  --add-topic project-management
```

---

## STEP 8 — Push LICENSE and README files to repos that need them

### capsule-corp — Add LICENSE
```powershell
# Using gh api to add a file (base64-encoded content)
$content = [Convert]::ToBase64String([Text.Encoding]::UTF8.GetBytes((Get-Content E:\github\CyberShadowSensei\_repo-updates\capsule-corp\LICENSE -Raw)))
gh api repos/CyberShadowSensei/capsule-corp/contents/LICENSE `
  --method PUT `
  -f message="chore: add MIT license" `
  -f content="$content"
```

### nexus-ticket — Add LICENSE
```powershell
$content = [Convert]::ToBase64String([Text.Encoding]::UTF8.GetBytes((Get-Content E:\github\CyberShadowSensei\_repo-updates\nexus-ticket\LICENSE -Raw)))
gh api repos/CyberShadowSensei/nexus-ticket/contents/LICENSE `
  --method PUT `
  -f message="chore: add MIT license" `
  -f content="$content"
```

### spectra-yolo-api — Add LICENSE and README
```powershell
# LICENSE
$content = [Convert]::ToBase64String([Text.Encoding]::UTF8.GetBytes((Get-Content E:\github\CyberShadowSensei\_repo-updates\spectra-yolo-api\LICENSE -Raw)))
gh api repos/CyberShadowSensei/spectra-yolo-api/contents/LICENSE `
  --method PUT `
  -f message="chore: add MIT license" `
  -f content="$content"

# README.md
$content = [Convert]::ToBase64String([Text.Encoding]::UTF8.GetBytes((Get-Content E:\github\CyberShadowSensei\_repo-updates\spectra-yolo-api\README.md -Raw)))
gh api repos/CyberShadowSensei/spectra-yolo-api/contents/README.md `
  --method PUT `
  -f message="docs: add README explaining API and deployment" `
  -f content="$content"
```

---

## STEP 9 — Pin the 6 Best Repos (Ranked by Technical Complexity & Production Readiness)

GitHub pinning requires the web UI (the API doesn't support it without GraphQL):

1. Go to https://github.com/CyberShadowSensei
2. Click **"Customize your pins"**
3. Select and order these 6 repositories:

   1. **`real-lies` (TruthLens)** — *Rank #1*
      - **Why:** Highest technical complexity (Multimodal AI: Video, Audio, Image & Text). Combines Vision Transformers, Whisper STT, Groq/OpenRouter LLM pipelines, FastAPI, and React.

   2. **`capsule-corp` (AIVOA.AI)** — *Rank #2*
      - **Why:** Enterprise production readiness. Built with LangGraph state graphs, EasyOCR document extraction, Groq LLM workflows, Docker Compose, and a polished React/Redux editorial UI.

   3. **`nexus-ticket`** — *Rank #3*
      - **Why:** Production AI backend architecture. Hybrid local (Ollama) + cloud (Groq) LLMs, vector-based ticket clustering, and automated routing.

   4. **`spectra`** — *Rank #4*
      - **Why:** Real-time Computer Vision & Cloud Deployment. YOLOv8 object detection microservice deployed on Azure Container Apps, paired with React smart-glasses UI.

   5. **`Project-Manager-AI-Agent`** — *Rank #5*
      - **Why:** Agentic Full-Stack TypeScript. Next.js UI, RAG knowledge base integration, structured multi-agent project workflow orchestration.

   6. **`contextAI`** — *Rank #6*
      - **Why:** Core RAG & Voice Pipeline. FAISS vector search, Whisper voice input, TTS output, persistent context memory engine.

---

## STEP 10 — Verify Everything

```powershell
# Confirm profile repo exists and shows README
Start-Process "https://github.com/CyberShadowSensei"

# Confirm GitHub Pages is live
Start-Process "https://cybershadowsensei.github.io/CyberShadowSensei/"

# Check Actions history
Start-Process "https://github.com/CyberShadowSensei/CyberShadowSensei/actions"
```

---

## File Inventory

### Profile Repository (`CyberShadowSensei/CyberShadowSensei`)
```
E:\github\CyberShadowSensei\
├── README.md                        ← Profile README (lab notebook style)
├── engine.py                        ← Rule 110 evolution engine
├── seed.py                          ← Seed pattern parser
├── state.json                       ← Current automaton state (30 generations in)
├── automaton.png                    ← Current rendered frame (committed)
├── LICENSE                          ← MIT
├── .github/
│   └── workflows/
│       ├── evolve.yml               ← 6-hour scheduled evolution
│       └── seed.yml                 ← Issue comment seed handler
└── docs/
    ├── index.html                   ← Interactive GitHub Pages demo
    └── rule110.js                   ← JS Rule 110 engine module
```

### Repo Update Files (`_repo-updates/`)
```
E:\github\CyberShadowSensei\_repo-updates\
├── capsule-corp/
│   └── LICENSE
├── nexus-ticket/
│   └── LICENSE
└── spectra-yolo-api/
    ├── LICENSE
    └── README.md
```
