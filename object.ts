// // Quản lý khách ahngf
// type Customer = {
//     readonly customerId: string;
//     fullname: string;
//     age: number;
//     phone: string;
//     email?: string;
// };
// const customer: Customer = {
//     customerId: "KH001",
//     fullname: "Nguyễn Văn An",
//     age: 30,
//     phone: "0987654321",
// };

// function showCustomer(kh: Customer): void {
//     console.log(`Mã khách hàng: ${kh.customerId}`);
//     console.log(`Tên khách hàng: ${kh.fullname}`);
//     console.log(`Tuổi: ${kh.age}`);
//     console.log(`SĐT: ${kh.phone}`);
//     console.log(`Email: ${kh.email ?? "Chưa cập nhật"}`);
// }

// function getCustomerName(kh: Customer): string {
//     return kh.fullname.toUpperCase();
// }

// function updatePhone(kh: Customer, newPhone: string): void {
//     kh.phone = newPhone;
// }

// // 6. Gọi hàm và kiểm tra kết quả
// console.log("=== THÔNG TIN KHÁCH HÀNG ===");
// showCustomer(customer);

// console.log("=== TÊN KHÁCH HÀNG VIẾT HOA ===");
// const customerName = getCustomerName(customer);
// console.log(customerName);

// console.log("=== SAU KHI CẬP NHẬT SĐT ===");
// updatePhone(customer, "0912345678");
// showCustomer(customer);

// bài 2: tổng tiền trước giảm

// type Invoice = {
//     invoiceId: string;
//     serviceName: string;
//     price: number;
//     quantity: number;
//     discount: number;
//     paidAmount: number;
//     getTotal: () => number;
//     getFinalPrice: () => number;
//     getDebt: () => number;
//     isPaid: () => boolean;
// };

// const invoice: Invoice = {
//     invoiceId: "HD1",
//     serviceName: "Bọc răng sứ",
//     price: 2500000,
//     quantity: 4,
//     discount: 0.1,
//     paidAmount: 500000,

//     getTotal(): number {
//         return this.price * this.quantity;
//     },
//     getFinalPrice(): number {
//         return this.getTotal() * (1 - this.discount);
//     },
//     getDebt(): number {
//         return this.getFinalPrice() - this.paidAmount;
//     },
//     isPaid(): boolean {
//         return this.paidAmount >= this.getFinalPrice();
//     },
// };

// function showInvoice(hd: Invoice): void {
//     console.log(`Mã HD: ${hd.invoiceId}`);
//     console.log(`Dịch vụ: ${hd.serviceName}`);
//     console.log(`Tổng tiền: ${hd.getTotal()}`);
//     console.log(`Sau giảm: ${hd.getFinalPrice()}`);
//     console.log(`Đã thanh toán: ${hd.paidAmount}`);
//     console.log(`Còn nợ: ${hd.getDebt()}`);
//     console.log(`Đã thanh toán đủ: ${hd.isPaid()}`);
// }

// console.log("=== THÔNG TIN HOÁ ĐƠN ===");
// showInvoice(invoice);

// Doanh thu cơ sở
type Revenue = {
    [branch: string]: number;
};

const revenue: Revenue = {
    CS1: 100000000,
    CS2: 150000000,
    CS3: 120000000,
    CS4: 200000000,
};

function setRevenue(table: Revenue, branch: string, amount: number): void {
    table[branch] = amount;
}

function getRevenue(table: Revenue, branch: string): number {
    return table[branch] ?? 0;
}

function countBranches(table: Revenue): number {
    return Object.keys(table).length;
}

function checkTarget(table: Revenue, branch: string, target: number): boolean {
    return getRevenue(table, branch) >= target;
}

setRevenue(revenue, "CS5", 180000000);

console.log("=== BÁO CÁO DOANH THU ===");

console.log(`Doanh thu CS2: ${getRevenue(revenue, "CS2")}`);
console.log(`Doanh thu CS9: ${getRevenue(revenue, "CS9")}`);
console.log(`Số lượng cơ sở: ${countBranches(revenue)}`);

console.log(`CS1 đạt mục tiêu: ${checkTarget(revenue, "CS1", 120000000)}`);
console.log(`CS4 đạt mục tiêu: ${checkTarget(revenue, "CS4", 120000000)}`);
