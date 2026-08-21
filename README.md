<div align="center">

```
╔══════════════════════════════════════════════════════════════════════════════╗
║  CYBERSHADOWSENSEI — S. Shriyukt                                            ║
║  Student, Computer Science, Graphic Era Deemed University, India            ║
╚══════════════════════════════════════════════════════════════════════════════╝
```

</div>

---

## ABSTRACT

I build systems that reason over context, perceive through multiple modalities,
and act autonomously. My current research interests span **agentic AI pipelines**
(RAG, tool-use, memory), **multimodal perception** (vision + speech), and the
boundary between language models and structured decision-making.

I treat engineering as applied science: measure the thing, understand why it
works, then ship it.

**Contact / Links**

```
GitHub   →  github.com/CyberShadowSensei
Email    →  [contact via GitHub issue]
```

---

## §1. SELECTED WORKS

| Repository | Domain | Stack | Status |
|---|---|---|---|
| [real-lies](https://github.com/CyberShadowSensei/real-lies) | Misinformation Detection · Multimodal AI | FastAPI, React, Groq, OpenRouter, Whisper | Deployed |
| [capsule-corp](https://github.com/CyberShadowSensei/capsule-corp) | Enterprise QA Platform · LangGraph Orchestration | Python, LangGraph, EasyOCR, Groq, Docker | Deployed |
| [nexus-ticket](https://github.com/CyberShadowSensei/nexus-ticket) | Autonomous Support · Ticket Clustering | JS, Ollama, Groq, RAG, Vector Search | Deployed |
| [spectra](https://github.com/CyberShadowSensei/spectra) | Accessibility · Real-Time Computer Vision | YOLOv8, Azure Apps, React, FastAPI | Deployed |
| [Project-Manager-AI-Agent](https://github.com/CyberShadowSensei/Project-Manager-AI-Agent) | AI Project Manager · Agentic Workflows | TypeScript, Next.js, RAG, React | Deployed |
| [contextAI](https://github.com/CyberShadowSensei/contextAI) | Contextual AI · Memory Engine · Voice | Python, FAISS, Whisper, Voice I/O | Active |

---

## §2. LIVE COMPUTATION — RULE 110 (TURING-COMPLETE AUTOMATON)

**Background.** Rule 110 is a one-dimensional elementary cellular automaton
operating on a binary string of cells. Each cell's next state is determined
solely by its current state and the state of its two immediate neighbours,
via the following lookup table:

```
  Pattern   →   Next
  ───────────────────
  111       →   0
  110       →   1
  101       →   1
  100       →   0
  011       →   1
  010       →   1
  001       →   1
  000       →   0
```

In 2004, Matthew Cook proved that Rule 110 is **Turing-complete**: given an
appropriate initial configuration, it can simulate any computation that any
computer can perform. This is a consequence of its ability to sustain
long-lived, interacting "glider" structures — emergent entities that arise
from no explicit programming, only from the iteration of the rule above.

**Current State.** The image below shows the most recent 30 generations of
the automaton running on this repository. Each row is one generation (newest
at the bottom). A dark cell is alive (1); light gray is dead (0).

<!-- AUTOMATON-START -->
![Rule 110 Automaton](automaton.png)

```
generation :     30
width      :     80  cells
seed       : 0000000000000000000000000000000000000010000000000000000000000000000000000000000000
updated    : 2026-08-21 11:56 UTC
```

<!-- AUTOMATON-END -->

**Interactivity.** You can seed the automaton with any binary pattern:

1. [Open an issue](https://github.com/CyberShadowSensei/CyberShadowSensei/issues/new?title=Seed+request&body=seed%3A+01011100010101) on this repository
2. Post a comment with the format:
   ```
   seed: 0101110001
   ```
3. GitHub Actions will parse the pattern, reset the grid, and begin evolving.
   The README will update within minutes.

The automaton advances one generation automatically every **6 hours**.

**→ Interactive demo:** [cybershadowsensei.github.io/CyberShadowSensei](https://cybershadowsensei.github.io/CyberShadowSensei)

*Source: `engine.py` · `seed.py` · `.github/workflows/evolve.yml`*

---

## §3. TECHNICAL STACK

```
Languages   : Python  ·  TypeScript  ·  JavaScript
AI/ML       : LLaMA   ·  Groq API    ·  OpenRouter  ·  Embeddings  ·  FAISS
Vision      : YOLOv8  ·  Azure CV    ·  Vision Transformers
Audio       : Whisper ·  TTS (ElevenLabs / gTTS)
Backend     : FastAPI ·  Flask
Frontend    : React   ·  Next.js
Deploy      : Vercel  ·  Azure       ·  GitHub Pages
```

---

<div align="center">

*"Rule 110 is Turing-complete. The universe might be, too."*

</div>
