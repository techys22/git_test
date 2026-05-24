# Day 1 - Arrays & Strings

## Problems Solved:

### 1. Two Sum (LeetCode #1)
**Difficulty:** Easy  
**Approach:** Hash Map  
**Time Complexity:** O(n)  
**Space Complexity:** O(n)  

**Key Learning:**  
Use hash map when you need O(1) lookup. Store complement as key.

**Code Pattern:**
```python
def twoSum(nums, target):
    seen = {}
    for i, num in enumerate(nums):
        complement = target - num
        if complement in seen:
            return [seen[complement], i]
        seen[num] = i
```

---

### 2. Best Time to Buy and Sell Stock (LeetCode #121)
**Difficulty:** Easy  
**Approach:** Single Pass with Min Tracker  
**Time Complexity:** O(n)  
**Space Complexity:** O(1)  

**Key Learning:**  
Track minimum price while iterating, calculate max profit on each iteration.

---

### 3. Remove Duplicates from Sorted Array (LeetCode #26)
**Difficulty:** Easy  
**Approach:** Two Pointers  
**Time Complexity:** O(n)  
**Space Complexity:** O(1)  

**Key Learning:**  
Use two pointers for in-place array modifications. Slow pointer tracks position.

---

## Patterns Learned:
1. **Hash Map Pattern:** Use for O(1) lookups
2. **Running Min/Max:** Track while iterating  
3. **Two Pointers:** For in-place modifications

## Next Steps:
- Practice more two-pointer problems
- Learn sliding window technique
- Study string manipulation patterns