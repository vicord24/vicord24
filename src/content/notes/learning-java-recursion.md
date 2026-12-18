---
title: Learning Java — Recursion
date: 2024-11-04
desc: Introductory CS007 notes on base cases, recursive reduction, and call-stack examples.
tags: ['Java', 'CS007', 'Recursion']
tier: archive
course: CS007
---

## Introduction

> A recursive algorithm breaks down the input or search space and applies the same logic to a smaller and smaller piece of the problem until the remaining piece is solvable without recursion.

### Factorial Function

```java
// e.g., fact(5) = 5 * 4 * 3 * 2 * 1
static int fact(int n) {
    if (n == 0) {
        return 1;
    }
    return n * fact(n - 1);
}
```

### Understanding Recursion

```java
public class Rev {
    public static void main(String[] args) {
        rev(31415926);
    }

    static void rev(int n) {
        if (n == 0) return; // Base case
        System.out.print(n % 10); // Operation
        n = n / 10; // Reduction
        rev(n); // Recursive call
    }
}
```

## Practice Snippets

### Example 1 — Countdown Print

```java
public void foo(int x) {
    if (x == 0)
        return;
    else {
        System.out.println(x);
        foo(x - 1);
    }
}

public static void main(String[] args) {
    foo(7); // prints 7 down to 1
}
```

### Example 2 — Sum 1..n

```java
public int foo(int x) {
    if (x == 0)
        return 0;
    else
        return x + foo(x - 1);
}

public static void main(String[] args) {
    System.out.println(foo(7)); // prints 28
}
```
