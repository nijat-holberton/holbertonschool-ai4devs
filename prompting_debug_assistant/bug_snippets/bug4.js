function sortAndSum(values, bonus) {
    const sorted = values.sort();
    let total = 0;
    for (let i = 0; i < sorted.length; i++) {
        total += sorted[i];
    }
    const finalTotal = total + bonus;
    return { sorted, finalTotal };
}

const nums = [10, 2, 35, 1, 20];
console.log(sortAndSum(nums, "5"));
