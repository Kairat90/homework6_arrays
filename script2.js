const transactions = [1200, 45000, 800, 15500, 300, 24000];
let totalSum = 0;
let bigPurchasesCount = 0;

for (let item of transactions) {
    totalSum += item;
    if (item > 10000) {
        bigPurchasesCount++;
    }
}

console.log(`Итого потрачено за день: ${totalSum} тг`);
console.log(`Количество крупных покупок (более 10000 ₸): ${bigPurchasesCount}`); 