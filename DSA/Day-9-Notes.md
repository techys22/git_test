# Day 10 - Graph BFS + Multi-source BFS

## BFS Template:
queue = deque([start])
visited = set([start])

while queue:
    node = queue.popleft()
    for neighbor in graph[node]:
        if neighbor not in visited:
            visited.add(neighbor)
            queue.append(neighbor)

## Multi-source BFS:
Start BFS from MULTIPLE nodes simultaneously!
Used when: Multiple starting points (Rotting Oranges!)

## Problems:
1. Find Path Exists (#1971) - Basic BFS
2. Number of Islands BFS version - DFS vs BFS
3. Rotting Oranges (#994) - Multi-source BFS ⭐
4. 01 Matrix (#542) - Multi-source BFS

## Total: 31/150 (20.7%) 🎉

## DFS vs BFS:
DFS → Recursion, go deep, good for: connected components
BFS → Queue, level by level, good for: shortest path