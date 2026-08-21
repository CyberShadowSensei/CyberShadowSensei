#!/usr/bin/env python3
"""
Rule 110 Cellular Automaton Engine
===================================
Advances the automaton one generation, renders a PNG image,
and updates the profile README.md between its marker comments.

Rule 110 lookup table (proven Turing-complete by M. Cook, 2004):
  111 -> 0
  110 -> 1
  101 -> 1
  100 -> 0
  011 -> 1
  010 -> 1
  001 -> 1
  000 -> 0
"""

import json
import re
import sys
from datetime import datetime, timezone
from pathlib import Path

try:
    from PIL import Image, ImageDraw
except ImportError:
    sys.exit("pillow is required: pip install pillow")

# ─── Constants ────────────────────────────────────────────────────────────────

RULE = {
    (1, 1, 1): 0,
    (1, 1, 0): 1,
    (1, 0, 1): 1,
    (1, 0, 0): 0,
    (0, 1, 1): 1,
    (0, 1, 0): 1,
    (0, 0, 1): 1,
    (0, 0, 0): 0,
}

CELL_SIZE   = 10        # pixels per cell
MAX_HISTORY = 30        # rows to display in the image
IMG_PAD     = 20        # padding around the grid (px)
BG_COLOR    = (245, 245, 240)   # off-white background
DEAD_COLOR  = (220, 218, 212)   # very light gray for dead cells
LIVE_COLOR  = (30,  30,  30)    # near-black for live cells
BORDER_COLOR = (180, 178, 172)  # grid border

STATE_FILE  = Path("state.json")
README_FILE = Path("README.md")
PNG_FILE    = Path("automaton.png")


# ─── Rule 110 Logic ───────────────────────────────────────────────────────────

def step(cells: list[int]) -> list[int]:
    """Apply one generation of Rule 110. Boundaries wrap (toroidal)."""
    n = len(cells)
    return [
        RULE[(cells[(i - 1) % n], cells[i], cells[(i + 1) % n])]
        for i in range(n)
    ]


# ─── Rendering ────────────────────────────────────────────────────────────────

def render_png(history: list[list[int]], width: int, output_path: Path) -> None:
    """
    Render the generation history as a monochrome PNG.
    Each row = one generation. Newest generation is at the bottom.
    """
    rows = len(history)
    img_w = width * CELL_SIZE + 2 * IMG_PAD
    img_h = rows * CELL_SIZE + 2 * IMG_PAD

    img = Image.new("RGB", (img_w, img_h), BG_COLOR)
    draw = ImageDraw.Draw(img)

    # Draw border rectangle
    draw.rectangle(
        [IMG_PAD - 1, IMG_PAD - 1, img_w - IMG_PAD, img_h - IMG_PAD],
        outline=BORDER_COLOR,
        width=1,
    )

    for row_idx, row in enumerate(history):
        for col_idx, cell in enumerate(row):
            x0 = IMG_PAD + col_idx * CELL_SIZE
            y0 = IMG_PAD + row_idx * CELL_SIZE
            x1 = x0 + CELL_SIZE - 1
            y1 = y0 + CELL_SIZE - 1
            color = LIVE_COLOR if cell else DEAD_COLOR
            draw.rectangle([x0, y0, x1, y1], fill=color)

    img.save(output_path, "PNG", optimize=True)


# ─── README Update ────────────────────────────────────────────────────────────

def update_readme(state: dict) -> None:
    """Replace content between AUTOMATON-START and AUTOMATON-END markers."""
    if not README_FILE.exists():
        print("README.md not found — skipping update")
        return

    content = README_FILE.read_text(encoding="utf-8")

    gen        = state["generation"]
    width      = state["width"]
    seed       = state.get("seed_pattern", "unknown")
    updated_at = state.get("last_updated", "—")[:10]

    # Parse ISO date for display
    try:
        dt = datetime.fromisoformat(state["last_updated"].replace("Z", "+00:00"))
        updated_at = dt.strftime("%Y-%m-%d %H:%M UTC")
    except Exception:
        pass

    block = (
        f"\n"
        f"![Rule 110 Automaton](automaton.png)\n"
        f"\n"
        f"```\n"
        f"generation : {gen:>6d}\n"
        f"width      : {width:>6d}  cells\n"
        f"seed       : {seed}\n"
        f"updated    : {updated_at}\n"
        f"```\n"
        f"\n"
    )

    new_content = re.sub(
        r"(<!-- AUTOMATON-START -->).*?(<!-- AUTOMATON-END -->)",
        rf"\1{block}\2",
        content,
        flags=re.DOTALL,
    )

    README_FILE.write_text(new_content, encoding="utf-8")


# ─── Main ─────────────────────────────────────────────────────────────────────

def main() -> None:
    # Load state
    state = json.loads(STATE_FILE.read_text())
    cells   = state["cells"]
    width   = state["width"]
    history = state.get("history", [])

    # Advance one generation
    new_cells = step(cells)
    state["generation"] += 1
    state["cells"] = new_cells
    state["last_updated"] = datetime.now(timezone.utc).isoformat()

    # Update history (keep last MAX_HISTORY rows)
    history.append(new_cells)
    if len(history) > MAX_HISTORY:
        history = history[-MAX_HISTORY:]
    state["history"] = history

    # Render PNG
    render_png(history, width, PNG_FILE)
    print(f"Rendered {PNG_FILE} ({len(history)} rows × {width} cols)")

    # Update README
    update_readme(state)
    print(f"Updated README.md — generation {state['generation']}")

    # Save state
    STATE_FILE.write_text(json.dumps(state, indent=2))
    print(f"Saved state.json")


if __name__ == "__main__":
    main()
