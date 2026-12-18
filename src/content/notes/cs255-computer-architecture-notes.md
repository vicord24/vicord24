---
title: Systems, Memory & Caches — CS 255 / CS0447
date: 2026-04-20
desc: Reference notes tying together data representation, dynamic memory, CPU execution cycles, cache locality, and MIPS calling conventions.
tags: ['Systems', 'MIPS', 'CS 255', 'CS0447']
tier: standard
course: CS 255 / CS0447
---

## 1. Binary & Floating-Point Representation

- **Unsigned vs. Two's Complement**:
  - Unsigned `n`-bit range: `0` to `2ⁿ - 1`.
  - Two's complement range: `-2^(n-1)` to `2^(n-1) - 1`; negate via bitwise NOT + 1.
- **Sign vs. Zero Extension**:
  - Arithmetic immediates (`addi`, signed loads) **sign-extend** the MSB.
  - Logical/unsigned immediates (`andi`, `addui`) **zero-extend** upper bits.
- **Real Numbers (IEEE-754)**: Represented as `(-1)^s × 1.mantissa × 2^(exp - bias)` — be cautious with equality checks because finite binary fractions introduce rounding error.

## 2. Memory Layout & Dynamic Structures

- **Stack**: Function frames, local variables, saved registers (`$ra`, `$s0–$s7`). Grows/shrinks automatically in LIFO order.
- **Heap**: Dynamically allocated structs/nodes (e.g., linked lists, trees) whose lifetime outlives a single function call.
- **Pointers & Linked Traversal**: A linked list node stores payload + next pointer (`0($s0)` value, `4($s0)` next link in 32-bit MIPS), terminating on `NULL` (`$zero`).

## 3. CPU Structure & Execution Cycle

Each instruction progresses through the classic cycle:

1. **Fetch**: Read instruction from memory/ROM at `PC`.
2. **Decode**: Split opcode, source/target register indices, function code, and immediate fields; assert control signals.
3. **Execute**: Read registers and run ALU arithmetic/logic/shift or compute branch target / effective memory address.
4. **Memory**: Perform RAM read (`lw`) or write (`sw`) when enabled.
5. **Write-Back**: Route selected result (ALU, RAM, `HI/LO`, `PC+1`, or immediate) back to the register file and advance `PC`.

*(See the [µMIPS 16-bit Micro CPU](/vicord24/projects/umips-cpu) project page for a concrete 14-signal single-cycle datapath.)*

## 4. Caches & Locality

- **Why caches matter**: CPU registers run orders of magnitude faster than main RAM; caches keep hot blocks close to the core.
- **Temporal locality**: Recently accessed data is likely to be reused soon (loop counters, stack top).
- **Spatial locality**: Nearby memory addresses are likely to be accessed together (sequential array scans).
- **Direct-mapped / Set-associative lookup**: Address splits into **`Tag | Index | Block Offset`**. Misses fall into compulsory, capacity, and conflict misses.

## 5. MIPS Calling Convention Quick Sheet

```asm
# Standard callee-saved prologue / epilogue
func:
    addi  $sp, $sp, -8
    sw    $ra, 4($sp)       # save return address if calling jal
    sw    $s0, 0($sp)       # preserve caller's $s0
    # ... body using $a0–$a3 (args) and $v0–$v1 (returns) ...
    lw    $s0, 0($sp)
    lw    $ra, 4($sp)
    addi  $sp, $sp, 8
    jr    $ra
```

- Caller-saved (`$t0–$t9`): free to overwrite inside a function, not guaranteed across `jal`.
- Callee-saved (`$s0–$s7`, `$ra`, `$sp`): must be restored before returning.
