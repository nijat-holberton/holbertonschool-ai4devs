## Bug 1 - bug1.py
**AI Diagnosis**: Missing colon after `for user in users` and missing closing parenthesis in `print(filter_adults(sample_users)`.
**Suggested Fix**: Change to `for user in users:` and `print(filter_adults(sample_users))`.
**Alternative Fixes Tested**: None.
**Result**: SyntaxError resolved; outputs `['Ali']`.

## Bug 2 - bug2.py
**AI Diagnosis**: Starting `range(len(items) - n + 1, len(items))` skips the first requested element (off-by-one error).
**Suggested Fix**: Change to `range(len(items) - n, len(items))` or return `items[-n:]`.
**Alternative Fixes Tested**: Tested `items[-n:]` with `n = 3` and `n = 5`; both returned the expected elements.
**Result**: Fix works as expected.

## Bug 3 - bug3.js
**AI Diagnosis**: Inside the loop, `total = scores[i]` overwrites `total` on every iteration instead of summing values.
**Suggested Fix**: Change `total = scores[i];` to `total += scores[i];`.
**Alternative Fixes Tested**: Tested `scores.reduce((acc, s) => acc + s, 0) / scores.length`.
**Result**: Both fixes work and return `85`.

## Bug 4 - bug4.js
**AI Diagnosis**: `values.sort()` sorts lexicographically without a comparator, and `total + "5"` concatenates strings instead of adding numbers.
**Suggested Fix**: Use `values.slice().sort((a, b) => a - b)` and `total + Number(bonus)`.
**Alternative Fixes Tested**: Tested `parseInt(bonus, 10)` instead of `Number(bonus)`.
**Result**: Both work; returns sorted `[1, 2, 10, 20, 35]` and `finalTotal: 73`.

## Bug 5 - bug5.c
**AI Diagnosis**: Loop `i <= size` accesses out-of-bounds memory, `values[2]` is `0` causing division by zero, and `a / b` does integer division.
**Suggested Fix**: Loop with `i < size`, check `if (b == 0)` before dividing, and cast `(double)a / b`.
**Alternative Fixes Tested**: None.
**Result**: Runs safely without crash or out-of-bounds access.
