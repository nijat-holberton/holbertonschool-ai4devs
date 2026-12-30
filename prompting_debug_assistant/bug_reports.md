## Bug Report - bug1.py
- **Summary**: Syntax errors prevent script execution.
- **Root Cause**: Missing colon on `for user in users` and missing closing parenthesis in `print()`.
- **Resolution**: AI identified both missing characters; applied directly in `bug1_fixed.py`.
- **Lesson Learned**: Check syntax punctuation first when Python raises a `SyntaxError`.

## Bug Report - bug2.py
- **Summary**: Off-by-one error returns `n - 1` items instead of `n`.
- **Root Cause**: Loop started at `len(items) - n + 1`.
- **Resolution**: Changed to `range(max(0, len(items) - n), len(items))` (AI suggestion + manual `max(0, ...)` guard).
- **Lesson Learned**: Always test boundary cases like `n == len(items)` and `n > len(items)`.

## Bug Report - bug3.js
- **Summary**: Average calculation returns wrong result.
- **Root Cause**: `total = scores[i]` overwrote the sum on every loop iteration.
- **Resolution**: AI suggested changing `=` to `+=`; verified with `[80, 90, 70, 100]`.
- **Lesson Learned**: Verify accumulator updates carefully inside loops.

## Bug Report - bug4.js
- **Summary**: Incorrect sorting order and string concatenation in total.
- **Root Cause**: `sort()` without comparator sorts as strings, and `total + "5"` concatenates.
- **Resolution**: AI suggested `.slice().sort((a, b) => a - b)` and `Number(bonus)`.
- **Lesson Learned**: Always pass numeric comparators to `sort()` and validate input types.

## Bug Report - bug5.c
- **Summary**: Division by zero, out-of-bounds access, and integer division.
- **Root Cause**: `i <= size` reads past array end, `values[2]` is `0`, and `a / b` truncates.
- **Resolution**: AI spotted all three issues; manually chose returning `0.0` for `b == 0`.
- **Lesson Learned**: Always check array bounds, divisor safety, and numeric casting in C.
