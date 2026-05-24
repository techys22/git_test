# Day 2 - Arrays & Strings (Continued)

## Problems Solved Today:

### 1. Contains Duplicate (LeetCode #217) - Easy
**Approach:** We can sort the elements and check if(nums[i] == nums[i-1])
**Time:** O(nlogn)
**Space:** O(1)
**Approach:** Or use an unordered map and return false if count becomes 2 of element
**Time:** O(n)
**Space:** O(n)
**Key Learning:** Hashing i guess

### 2. Product of Array Except Self (LeetCode #238) - Medium
**Approach:** using prefix and suffix appraoch
              initializing ans array with 1 and starting a loop from 1 to n to calculate prefix by ans[i] = ans[i-1]*nums[i-1];
              --Initializing suffix = 1
              --then calculating suffix on the ans array itself by initializing a   loop(i = n-2; i >= 0) and 
              suffix *= num[i+1];
              ans[i] *= suffix

**Time:** O(n)
**Space:** O(1)
**Key Learning:** prefix sum and suffix sum

### 3. Maximum Subarray (LeetCode #53) - Medium
**Approach:** Kadane's Algorithm -- sum = 0; maxi = int_min; 
                                    loop(0->n)
                                    {
                                        sum += nums[i];
                                        if(sum > maxi)
                                            maxi = sum
                                        if(sum < 0)
                                            sum == 0;
                                    }
                                    return maxi
**Time:** O(n)
**Space:** O(1)
**Key Learning:** kadane's approach

### 4. Valid Anagram (LeetCode #242) - Easy
**Approach:** creating an array freq of 26 size and using two loops ..one for incrementing the freq[s[i]-'a']++ and one for decrementing the freq[t[i]-'a']--;
again using a loop for checking if all the elements are 0 ..if not ...its not an anagram 
**Time:** O(n)
**Space:** O(n)
**Key Learning:** character 

---

## Total Problems: 7/150 (Day 1: 3, Day 2: 4)
## Patterns Mastered: Hash Set, Prefix/Suffix Arrays, Kadane's Algorithm, Character Counting