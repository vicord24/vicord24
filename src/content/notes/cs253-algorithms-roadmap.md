---
title: Algorithms Study Guide — CS 253
date: 2026-12-10
desc: Condensed review sheet covering complexity, sorting (HeapSort vs. Arrays.sort), searching, hashing, graphs, paradigms, TSP, and max flow from Emory CS 253.
tags: ['Algorithms', 'CS 253', 'Graphs', 'Sorting']
tier: standard
course: Emory CS 253
---

## 1. Complexity & Asymptotic Growth

Common growth rates from fastest to slowest:

| Complexity | Intuition | Typical Example |
| :--- | :--- | :--- |
| `O(1)` | Fixed number of steps regardless of input size | Array index lookup, hash table average lookup |
| `O(log n)` | Halves the search space each iteration | Binary search, balanced BST operations |
| `O(n)` | Single pass over the input | Linear scan, BFS/DFS on sparse tree |
| `O(n log n)` | Divide-and-conquer or heap-based ordering | Merge sort, heap sort, average quick sort |
| `O(n²)` | Pairwise comparison / nested loops | Bubble, selection, and insertion sort |
| `O(2ⁿ)` / `O(n!)` | Enumerating subsets or permutations | Power set, brute-force TSP |

## 2. Sorting & Efficient Sorting

- **Elementary sorts** (`O(n²)`): Insertion sort shines on nearly sorted data; selection sort minimizes writes.
- **HeapSort** (`O(n log n)` worst-case, `O(1)` extra space):
  - Build a max-heap bottom-up from index `n/2 - 1` down to `0` (`O(n)`).
  - Repeatedly swap root with the last unsorted slot and `heapify` down (`O(log n)` each).
- **Benchmarking takeaway**: In my `Heap.java` experiment comparing custom HeapSort against Java's `Arrays.sort()` over input sizes `{10, 100, 1000, 10000}`, tracking `comparecount`, `swapcount`, and wall-clock time (`System.nanoTime()`) highlights how cache locality and Dual-Pivot Quicksort tuning outperform textbook HeapSort even at identical `O(n log n)` growth.

```java
// Bottom-up heapify phase before extraction
for (int i = n / 2 - 1; i >= 0; i--) {
    heapify(input, n, i);
}
```

## 3. Searching & Binary Search Trees

- **Binary Search**: Requires sorted input; keep loop invariants tight on `[lo, hi]` to avoid off-by-one bugs.
- **BST Invariant**: For every node `x`, keys in `left(x)` are `< x.key` and keys in `right(x)` are `≥ x.key` (in my `BinaryTree.java`, duplicates route consistently via recursive `insert(int k)`).
- **Multidimensional Searching**: Extends single-key ordering (e.g., k-d trees / spatial partitioning) when queries filter on multiple coordinates simultaneously.

## 4. Hashing

- Goal: `O(1)` expected-time insert, lookup, and delete via a hash function mapping keys into a bounded bucket array.
- **Collision handling**: Separate chaining (linked buckets) vs. open addressing (linear/quadratic probing).
- **Load factor (`α = n / m`)**: Keep `α` bounded (commonly `≤ 0.75`) and rehash into a larger prime-sized table when exceeded.

## 5. Graph Algorithms

- **Representations**:
  - Adjacency list: `O(V + E)` space — preferred for sparse graphs.
  - Adjacency matrix: `O(V²)` space — `O(1)` edge check, suited for dense graphs.
- **Traversals**: BFS (Queue → shortest path in unweighted graphs) and DFS (Stack/recursion → connectivity, cycle checks, topological order).
- **Shortest Paths & Spanning Trees**: Weighted graph algorithms (Dijkstra, Bellman-Ford, Kruskal/Prim MST) build directly on priority queues and union-find reasoning.

## 6. Algorithm Design Paradigms, TSP & Max Flow

- **Divide & Conquer**: Split problem, solve recursively, combine results (Merge Sort, Binary Search).
- **Greedy**: Make locally optimal choices when greedy-choice property and optimal substructure hold.
- **Dynamic Programming**: Memoize overlapping subproblems to turn exponential recursion into polynomial tables.
- **Basic TSP**: Classic NP-hard tour optimization — exact search scales factorially (`O(n!)`), motivating heuristics and approximations.
- **Network Flow**: Maximize `s → t` flow subject to capacity and conservation constraints; key idea is augmenting paths in the **residual graph** (Max-Flow Min-Cut intuition).
