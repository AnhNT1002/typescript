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

function tinhTienSauGiam(price: number, discount: number): number {
    return price * (1 - discount);
}
console.log(tinhTienSauGiam(10000000, 0.2));
