---
title: Java OOP, Big-O & Adjacency-List Graphs — CMPINF 0401
date: 2025-04-29
desc: Distilled study guide from CMPINF 0401 covering inheritance, runtime polymorphism, arrays vs. ArrayList, Big-O basics, and adjacency-list GraphLL design.
tags: ['Java', 'OOP', 'Graphs', 'CMPINF 0401']
tier: standard
course: CMPINF 0401
---

## 1. Plain Array vs. `ArrayList`

- **Plain array**: Fixed capacity set at creation; you manually track `count` (`count - 1` is last element, `count` is next insertion slot) and guard against overflow.
- **`ArrayList`**: Maintains `.size()` automatically, starts with default capacity (`10`), grows dynamically, and enforces packed elements at the front.

## 2. Core OOP: Inheritance & Runtime Polymorphism

- **Inheritance (`extends`)**: Models an `IS-A` relationship so subclasses reuse parent fields/methods.
  - `super(...)` invokes the parent constructor and **must be the first line** of the subclass constructor.
  - Every class implicitly extends `java.lang.Object`.
  - Mark classes/methods `final` to prevent subclassing or overriding.
- **Runtime Polymorphism**: A parent-typed reference holds a subclass instance; the overridden method executed is determined by the **actual runtime type**, not the declared variable type.

```java
class A { void print() { System.out.println("A"); } }
class B extends A { @Override void print() { System.out.println("B"); } }
class C extends B { @Override void print() { System.out.println("C"); } }

A[] items = { new A(), new B(), new C() };
for (A obj : items) {
    obj.print(); // prints A, B, C via dynamic dispatch
}
```

Why it matters: unified interfaces (`doPrint(A obj)`), clean collections of mixed subtypes, and easy extensibility without modifying existing callers.

## 3. Adjacency-List Graph (`GraphLL`)

From `Project10_Graph2`, an adjacency list stores an array of linked lists `G[]`, where `G[src]` holds outgoing edges `(dest, weight)`:

| Operation | Approach | Complexity |
| :--- | :--- | :--- |
| `addEdge(src, dest, w)` | Head-insert edge node into `G[src]` | `O(1)` |
| `hasEdge(src, dest)` | Scan `G[src]` list | `O(k)` (`k` = out-degree) |
| `removeEdge(src, dest)` | Unlink target node from `G[src]` | `O(k)` |
| `outDegree(src)` | Count length of `G[src]` | `O(k)` |
| `inDegree(dest)` | Scan all adjacency lists for `dest` | `O(n + m)` |
| `degree(node)` | `inDegree(node) + outDegree(node)` | `O(n + m)` |
| `max/minInDegree()` | Recompute per node in nested pass | `O(n(n + m))` |

> **Optimization note**: Recomputing `inDegree` across all vertices for min/max queries leads to `O(n(n + m))`. Precomputing an `inDeg[]` array during edge insertion drops those queries to `O(n)`.

## 4. Essential String & Big-O Checklist

- **Key `String` methods**: `length()`, `charAt()`, `indexOf()`, `substring()`, `equals()` (never `==` for content), `endsWith()`, `toUpperCase()` / `toLowerCase()`, `String.valueOf()`.
- **Immutability**: Classes with `private` fields and no public setters prevent external mutation of internal state.
