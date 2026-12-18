---
title: Learning Java — Arrays
date: 2024-11-30
desc: Early CS007 notes on sorted insertion and enhanced for-loop traversal in Java arrays.
tags: ['Java', 'CS007', 'Arrays']
tier: archive
course: CS007
---

## Sort the Array (Insertion Logic)

```java
// infile -> 7 5 1 3 6 2 9
// i = index of last initialized element in array (e.g., array.length - 1)

while (i is still in bounds AND value at [i] is greater than new value) {
    copy arr[i] UP one slot;
    decrement i;
}

put new value into [i + 1];
```

## Enhanced For-Loop Traversal

```java
for (int value : array) {
    System.out.println(value + " ");
}
```
