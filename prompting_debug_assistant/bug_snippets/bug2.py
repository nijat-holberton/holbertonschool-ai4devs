def get_last_n_items(items, n):
    if n <= 0:
        return []
    result = []
    for i in range(len(items) - n + 1, len(items)):
        result.append(items[i])
    return result

numbers = [10, 20, 30, 40, 50]
print("Last 3:", get_last_n_items(numbers, 3))
print("Last 5:", get_last_n_items(numbers, 5))
