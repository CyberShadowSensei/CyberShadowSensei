/**
 * rule110.js — Rule 110 Elementary Cellular Automaton Engine
 * ============================================================
 * Pure JavaScript implementation. No dependencies.
 *
 * Rule 110 lookup table (Wolfram 2002, Cook 2004):
 *   111→0  110→1  101→1  100→0  011→1  010→1  001→1  000→0
 */

const RULE_110 = {
  "111": 0, "110": 1, "101": 1, "100": 0,
  "011": 1, "010": 1, "001": 1, "000": 0,
};

/**
 * Apply one step of Rule 110 to a cells array.
 * @param {number[]} cells  Array of 0/1 values.
 * @returns {number[]}      Next generation.
 */
export function step(cells) {
  const n = cells.length;
  return cells.map((_, i) => {
    const l = cells[(i - 1 + n) % n];
    const c = cells[i];
    const r = cells[(i + 1) % n];
    return RULE_110[`${l}${c}${r}`];
  });
}

/**
 * Parse a binary string ("010110...") into a cells array.
 * Validates that the string contains only 0/1 characters.
 * Returns null if invalid.
 * @param {string} str
 * @returns {number[]|null}
 */
export function parseSeed(str) {
  const clean = str.trim().replace(/\s+/g, "");
  if (!/^[01]+$/.test(clean)) return null;
  return [...clean].map(Number);
}

/**
 * Center-pad (or truncate) a pattern to exactly `width` cells.
 * @param {number[]} pattern
 * @param {number}   width
 * @returns {number[]}
 */
export function centerPad(pattern, width) {
  if (pattern.length === width) return pattern;
  if (pattern.length > width) {
    const excess = pattern.length - width;
    return pattern.slice(Math.floor(excess / 2), Math.floor(excess / 2) + width);
  }
  const padding = width - pattern.length;
  const left = Math.floor(padding / 2);
  const right = padding - left;
  return [...Array(left).fill(0), ...pattern, ...Array(right).fill(0)];
}

/**
 * Generate N generations from a starting cell array.
 * @param {number[]} initial
 * @param {number}   generations
 * @returns {number[][]}  Array of rows, including initial.
 */
export function evolve(initial, generations) {
  const history = [initial];
  let current = initial;
  for (let i = 0; i < generations; i++) {
    current = step(current);
    history.push(current);
  }
  return history;
}

/**
 * Render a 2D history grid onto a <canvas> element.
 * @param {CanvasRenderingContext2D} ctx
 * @param {number[][]} history   Rows of 0/1 values.
 * @param {number}     cellSize  Pixels per cell.
 * @param {string}     liveColor CSS color for live cells.
 * @param {string}     deadColor CSS color for dead cells.
 */
export function render(ctx, history, cellSize, liveColor = "#1e1e1e", deadColor = "#dcdcd6") {
  const width  = history[0].length;
  const height = history.length;

  ctx.canvas.width  = width  * cellSize;
  ctx.canvas.height = height * cellSize;

  for (let row = 0; row < height; row++) {
    for (let col = 0; col < width; col++) {
      ctx.fillStyle = history[row][col] ? liveColor : deadColor;
      ctx.fillRect(col * cellSize, row * cellSize, cellSize, cellSize);
    }
  }
}
