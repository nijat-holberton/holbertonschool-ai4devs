## Bug 1 - bug1.py
**Intended Behavior**: Return the names of users who are 18 or older.
**Issue Type**: Syntax error.
**Notes**: Missing colon after the for loop and missing closing parenthesis in print().

## Bug 2 - bug2.py
**Intended Behavior**: Return the last n items of a list.
**Issue Type**: Off-by-one error.
**Notes**: Starting range at len(items) - n + 1 skips the first item.

## Bug 3 - bug3.js
**Intended Behavior**: Calculate the average of an array of scores.
**Issue Type**: Logical error.
**Notes**: Uses total = scores[i] instead of total += scores[i].

## Bug 4 - bug4.js
**Intended Behavior**: Sort numbers ascending, sum them, and add a numeric bonus.
**Issue Type**: Misuse of data types or libraries.
**Notes**: sort() without comparator sorts as strings; adding "5" concatenates.

## Bug 5 - bug5.c
**Intended Behavior**: Print 100 / values[i] as a double for each element.
**Issue Type**: Runtime exception.
**Notes**: Divides by zero, loops with i <= size (out of bounds), and does integer division.
