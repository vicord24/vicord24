---
title: Learning Java — Sets
date: 2024-11-11
desc: Introductory CS007 notes on set properties, union, intersection, difference, and XOR.
tags: ['Java', 'CS007', 'Sets']
tier: archive
course: CS007
---

## Introduction

A set is an unordered collection of items (of the same type) stored in a container with **no duplicates allowed**.

```text
set X = { A, B, C }
cardinality of X = |X| = 3
total subsets (power set size) = 2^n
```

## Operations

Set operations create a third set and do **not** modify the input sets:

```java
String[] set1 = { "A", "B", "C", "D" };
String[] set2 = { "C", "D", "E", "F" };
```

1. **Union**: `set1 ∪ set2 = { "A", "B", "C", "D", "E", "F" }` (order-independent)
2. **Intersection**: `set1 ∩ set2 = { "C", "D" }` (bounded by the smaller set length)
3. **Difference**: `set1 - set2 = { "A", "B" }` (elements in `set1` not in `set2`)
4. **Symmetric Difference (XOR)**: `difference(union(set1, set2), intersection(set1, set2))`

> Exercise constraint: implement XOR in a single return statement using only the three helper functions above—no loops, no new array allocations, and no manual resizing.
