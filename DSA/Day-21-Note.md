# Day 21 - DP Patterns Mastered

## Problems Solved:
1. Min Cost Climbing Stairs (#746)
   dp[i] = min(dp[i-1]+cost[i-1], dp[i-2]+cost[i-2])

2. Unique Paths (#62)
   dp[i][j] = dp[i-1][j] + dp[i][j-1]
   2D DP - first row/col = 1

3. House Robber II (#213)
   Circular → split into 2 linear problems
   max(rob 0..n-2, rob 1..n-1)

4. Coin Change (#322)
   dp[i] = min(dp[i], dp[i-coin]+1)
   Init with infinity, check at end

## Total: 45/150 (30%) 🎉 MILESTONE!

## DP Patterns Summary:
→ 1D linear (Fibonacci-style)
→ 2D grid (paths)
→ Circular → split trick
→ Min coins (unbounded knapsack style)