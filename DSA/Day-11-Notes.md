# Day 11 - Advanced Graph Patterns

## "Reverse Thinking" Trick:
Instead of source → destination (complex)
Think: destination → source (often simpler!)

Used in:
- Pacific Atlantic: Ocean flows uphill to find cells
- Surrounded Regions: Find safe cells, not captured ones

## Problems:
1. Pacific Atlantic (#417) - Dual BFS reverse thinking
2. Surrounded Regions (#130) - Mark safe, flip rest
3. Shortest Path Binary Matrix (#1091) - 8-dir BFS
4. Number of Islands (#200) - REVISION (DFS + BFS)

## Rules:
- Shortest path → ALWAYS BFS
- 8 directions = add 4 diagonal pairs
- Mark visited when ADDING to queue
- Reverse thinking = very common interview trick!

## Total: 35/150 (23.3%) 🎉