def filter_adults(users):
    adults = []
    for user in users:
        age = user.get("age", 0)
        if age >= 18:
            adults.append(user["name"])
    return adults

sample_users = [
    {"name": "Ali", "age": 22},
    {"name": "Nigar", "age": 16},
]
print(filter_adults(sample_users))
