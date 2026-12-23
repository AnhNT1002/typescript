// // tính tiền dịch vụ
// function calculatePrice(price: number, calculate: (n: number) => number): number {
//     return calculate(price);
// }
// const result1 = calculatePrice(1000000, (n) => n * 2);
// const result2 = calculatePrice(1000000, (n) => n * 0.9);
// const result3 = calculatePrice(1000000, (n) => n + 500000);
// console.log(result1);
// console.log(result2);
// console.log(result3);

// Chuẩn hoá tên khách hàng
// function formatCustomer(name: string, format: (name: string) => string): string {
//     return format(name);
// }

// const result1 = formatCustomer("Nguyễn Văn An", (name) => name.toUpperCase());
// const result2 = formatCustomer("Nguyễn Văn An", (name) => name.toLowerCase());
// const result3 = formatCustomer("   Nguyễn Văn An   ", (name) => name.trim());
// console.log(result1);
// console.log(result2);
// console.log(result3);

// Kiểm tra trạng thái thanh toán
// function checkPayment(amount: number, check: (n: number) => boolean): boolean {
//     return check(amount);
// }
// const result1 = checkPayment(5000000, (n) => n >= 5000000);
// const result2 = checkPayment(3000000, (n) => n >= 5000000);
// const result3 = checkPayment(0, (n) => n === 0);

// Xử lý giá dịch vụ qua 2 bước
// function processPrice(
//     price: number,
//     discount: (n: number) => number,
//     tax: (n: number) => number
// ): number {
//     return tax(discount(price));
// }
// const result = processPrice(
//     10000000,
//     (n) => n * 0.9,
//     (n) => n * 1.08
// );
// console.log(result);

// function tinhTienSauGiam(price: number, discount: number): number {
//     return price * (1 - discount);
// }
// console.log(tinhTienSauGiam(10000000, 0.2));

// function getDebt(total: number, paid: number): number {
//     const debt = total - paid;
//     if (paid >= total) {
//         return 0;
//     } else {
//         return debt;
//     }
// }

// console.log(getDebt(10000000, 6000000));
// console.log(getDebt(8000000, 3000000));
// console.log(getDebt(10000000, 6000000));
// console.log(getDebt(5000000, 5000000));
// console.log(getDebt(5000000, 7000000));
// console.log(getDebt(3000000, 0));

// // tính % dung lượng sử dụng
// function getDiskStatus(totalCapacity: number, usedCapacity: number): string {
//     const status = (usedCapacity / totalCapacity) * 100;
//     if (status < 80) {
//         return "Bình thường";
//     } else if (status >= 80 && status < 90) {
//         return "Cảnh báo";
//     } else {
//         return "Nguy hiểm";
//     }
// }

// console.log(getDiskStatus(50, 30));
// console.log(getDiskStatus(50, 40));
// console.log(getDiskStatus(50, 43));
// console.log(getDiskStatus(50, 45));
// console.log(getDiskStatus(100, 95));
// console.log(getDiskStatus(0, 0));

function getFinalPrice(price: number, quantity: number) {
    if (price <= 0 || quantity <= 0) {
        return 0;
    } else {
        const total = price * quantity;
        if (total < 5000000) return total;
        if (total < 10000000) return total * (1 - 0.5);
        if (total < 20000000) return total * (1 - 0.1);
        return total * (1 - 0.15);
    }
}

console.log(getFinalPrice(2000000, 2));
console.log(getFinalPrice(2500000, 2));
console.log(getFinalPrice(3000000, 3));
console.log(getFinalPrice(2500000, 4));
console.log(getFinalPrice(5000000, 4));
console.log(getFinalPrice(-500000, 2));
console.log(getFinalPrice(2500000, 0));
console.log(getFinalPrice(0, 3));
