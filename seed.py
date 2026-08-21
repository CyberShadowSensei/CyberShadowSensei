#!/usr/bin/env python3
"""
Seed Parser for Rule 110 Automaton
=====================================
Called by the GitHub Actions `seed.yml` workflow when a profile issue
receives a comment matching `^seed: [01]+`.

Usage:
    python seed.py "seed: 01011100010101"

Parses the binary pattern, center-pads it to the grid width, resets
generation to 0, writes state.json, then calls engine.py to render
the initial frame.
"""

import json
import re
import subprocess
import sys
from datetime import datetime, timezone
from pathlib import Path

STATE_FILE = Path("state.json")
MAX_CELLS  = 80   # must match state.json "width"


def parse_seed(comment_body: str) -> list[int] | None:
    """
    Extract the binary pattern from a comment like 'seed: 010110001'.
    Returns a list of ints (0 or 1), or None if the pattern is invalid.
    """
    comment_body = comment_body.strip()

    # Match case-insensitive prefix
    m = re.match(r"^seed\s*:\s*([01\s]+)$", comment_body, re.IGNORECASE)
    if not m:
        return None

    raw = re.sub(r"\s+", "", m.group(1))
    if not raw or not all(c in "01" for c in raw):
        return None

    return [int(c) for c in raw]


def center_pad(pattern: list[int], width: int) -> list[int]:
    """Center the pattern within a zero-padded array of `width` cells."""
    if len(pattern) >= width:
        # Truncate from both ends equally if too long
        excess = len(pattern) - width
        return pattern[excess // 2 : excess // 2 + width]

    padding = width - len(pattern)
    left = padding // 2
    right = padding - left
    return [0] * left + pattern + [0] * right


def sha_of(cells: list[int]) -> str:
    return "".join(str(c) for c in cells)


def main() -> None:
    if len(sys.argv) < 2:
        print("Usage: python seed.py 'seed: PATTERN'")
        sys.exit(1)

    comment = " ".join(sys.argv[1:])
    pattern = parse_seed(comment)

    if pattern is None:
        print(f"ERROR: Could not parse pattern from: {comment!r}")
        print("       Expected format: seed: 0101110001")
        sys.exit(1)

    print(f"Parsed pattern ({len(pattern)} bits): {''.join(str(c) for c in pattern)}")

    # Load current state to get width
    state = json.loads(STATE_FILE.read_text())
    width = state.get("width", MAX_CELLS)

    # Pad/center pattern into the grid
    cells = center_pad(pattern, width)
    seed_str = "".join(str(c) for c in pattern)

    # Reset state
    state.update(
        {
            "generation": 0,
            "cells": cells,
            "seed_pattern": seed_str,
            "seed_sha": sha_of(cells),
            "last_updated": datetime.now(timezone.utc).isoformat(),
            "history": [cells],   # start fresh history with this seed row
        }
    )

    STATE_FILE.write_text(json.dumps(state, indent=2))
    print(f"State reset. Width={width}, seed='{seed_str}'")

    # Render the initial frame via engine.py
    result = subprocess.run([sys.executable, "engine.py"], capture_output=True, text=True)
    if result.returncode != 0:
        print("engine.py failed:", result.stderr)
        sys.exit(1)

    print(result.stdout)
    print("Seeding complete.")


if __name__ == "__main__":
    main()
