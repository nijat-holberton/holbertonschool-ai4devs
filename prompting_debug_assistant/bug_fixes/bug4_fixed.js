function sortAndSum(values, bonus) {
    const sorted = values.slice().sort((a, b) => a - b);
    let total = 0;
    for (let i = 0; i < sorted.length; i++) {
        total += sorted[i];
    }
    const finalTotal = total + Number(bonus);
    return { sorted, finalTotal };
}

const nums = [10, 2, 35, 1, 20];
console.log(sortAndSum(nums, "5"));
