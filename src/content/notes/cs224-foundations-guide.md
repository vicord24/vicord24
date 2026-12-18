---
title: Foundations of Computer Science — CS 224
date: 2026-12-18
desc: Study guide covering the CS 224 topics beyond basic discrete math — digital logic, induction, recurrences, algorithm correctness, modular crypto, probability, Big-O witnesses, and DFAs.
tags: ['CS 224', 'Discrete Math', 'Automata', 'Probability']
tier: standard
course: Emory CS 224
---

> Covers the full **Emory CS 224** roadmap (Chapters 1–12), focusing on topics that extend my earlier [NUS CS1231 Discrete Math notes](/vicord24/notes/exchange-discrete-math) (propositional/predicate logic, proofs, sets, relations, and basic counting).

## 1. Digital Logic Circuits & Number Systems (Ch. 2.4–2.5)

- **Boolean Gates**: `NOT`, `AND`, `OR`, `NAND`, `NOR`, `XOR` — any Boolean truth table can be realized as a **Sum-of-Products** (DNF) circuit.
- **Number Systems**: Positional conversion across binary (`base 2`), octal (`base 8`), decimal (`base 10`), and hexadecimal (`base 16`). Group binary digits in fours for instant hex conversion.
- **Two's Complement**: Fixed-width signed representation where negating `x` flips all bits and adds `1`, enabling unified addition/subtraction hardware.

## 2. Induction & Algorithm Correctness (Ch. 4.10, 5.1–5.5)

- **Weak Induction**:
  1. **Base case**: Prove `P(b)`.
  2. **Inductive step**: Assume `P(k)` for arbitrary `k ≥ b` and prove `P(k + 1)`.
- **Strong Induction**: Assume `P(b), P(b+1), ..., P(k)` to prove `P(k + 1)` — ideal for divisibility, prime factorization, and tree/recursive proofs.
- **Loop Invariants (Correctness)**:
  1. **Initialization**: Invariant `I` holds before the first iteration.
  2. **Maintenance**: If `I` and guard `G` hold before an iteration, `I` still holds after.
  3. **Termination**: Combine `I` with `¬G` at loop exit to prove the postcondition (plus a decreasing variant for termination).

## 3. Recurrences & 2nd-Order Linear Relations (Ch. 5.6–5.8)

- **Iteration / Unrolling**: Expand `aₙ` step by step until a closed-form summation pattern emerges, then verify with induction.
- **2nd-Order Linear Homogeneous Recurrence**:
  Given `aₙ = A·aₙ₋₁ + B·aₙ₋₂`, solve the characteristic equation:

  `t² - A·t - B = 0`

  - **Distinct roots `r₁ ≠ r₂`**: `aₙ = C·r₁ⁿ + D·r₂ⁿ`
  - **Repeated root `r`**: `aₙ = (C + D·n)·rⁿ`
  - Solve constants `C, D` from initial conditions `a₀, a₁`.

## 4. Modular Arithmetic & Cryptography (Ch. 8.4)

- **Congruence**: `a ≡ b (mod n)` iff `n | (a - b)`. Addition, subtraction, and multiplication preserve congruence.
- **Euclidean Algorithm**: Repeatedly compute `gcd(a, b) = gcd(b, a mod b)` until remainder `0`.
- **Modular Inverse**: `a⁻¹ mod n` exists iff `gcd(a, n) = 1` (found via Extended Euclidean Algorithm).
- **Public-Key (RSA) Intuition**: Choose primes `p, q`, set `n = p·q`, `φ(n) = (p-1)(q-1)`, pick `e` coprime to `φ(n)`, and compute `d ≡ e⁻¹ (mod φ(n))`. Encryption: `c ≡ mᵉ (mod n)`; decryption: `m ≡ cᵈ (mod n)`.

## 5. Counting with Repetition, Binomial & Probability (Ch. 9.2–9.9)

- **Rules**: Multiplication (independent choices), Addition (disjoint cases), Pigeonhole (`n+1` pigeons in `n` holes ⇒ at least one hole has `≥ 2`).
- **Combinations with Repetition (Stars & Bars)**: Choosing `r` unordered items from `n` types: `C(r + n - 1, r)`.
- **Binomial Theorem**: `(x + y)ⁿ = Σ C(n, k) · x^(n-k) · yᵏ`.
- **Probability Basics**:
  - Uniform sample space: `P(E) = |E| / |S|`.
  - Conditional probability: `P(A | B) = P(A ∩ B) / P(B)` (`P(B) > 0`).
  - Independence: `P(A ∩ B) = P(A) · P(B)`.
  - **Total Probability & Bayes' Rule**: `P(B | A) = P(A | B)·P(B) / P(A)`.

## 6. Formal Big-O Notation (Ch. 11.2)

For non-negative functions `f(n)` and `g(n)`:

| Notation | Formal Definition (Witnesses `C, k > 0`) | Meaning |
| :--- | :--- | :--- |
| `f = O(g)` | `∃C, k` s.t. `∀n > k, |f(n)| ≤ C·|g(n)|` | Asymptotic upper bound |
| `f = Ω(g)` | `∃C, k` s.t. `∀n > k, |f(n)| ≥ C·|g(n)|` | Asymptotic lower bound |
| `f = Θ(g)` | `f = O(g)` and `f = Ω(g)` | Tight asymptotic bound |

## 7. Formal Languages & Deterministic Finite Automata (Ch. 12.1–12.2)

- **Definitions**: Alphabet `Σ` (finite symbol set), string `w ∈ Σ*` (empty string `ε`), language `L ⊆ Σ*`.
- **DFA 5-Tuple**: `M = (Q, Σ, δ, q₀, F)`
  - `Q`: finite set of states
  - `Σ`: input alphabet
  - `δ: Q × Σ → Q`: total transition function
  - `q₀ ∈ Q`: start state
  - `F ⊆ Q`: set of accepting (final) states
- **Acceptance**: A string `w` is accepted by `M` iff feeding its symbols one by one from `q₀` ends in some state `q ∈ F`.
