// let customer: string = "Nguyễn Văn An"
// let customerCode: string = "KH001"
// let phone: string = "0914789999"
// console.log (`Khách hàng: ${customer}`)
// console.log (`Mã KH: ${customerCode}`)
// console.log(`SĐT: ${phone}` )

// let layCaoRang: number = 200000;
// let tr: number = 500000;
// let nr: number = 800000;
// let total: number = layCaoRang + tr + nr
// console.log(`Tổng tiền: ${total.toLocaleString("vi-VN")}VNĐ`)

// let ho: string = "Nguyễn";
// let tenDem: string = "Văn";
// let ten: string = "An";
// console.log(`${ho} ${tenDem} ${ten}`)


// let giaDV: number = 2000000;
// let giamGia: number = 0.1;
// let tienGiam: number = giaDV * giamGia;
// let thucThu: number = giaDV - tienGiam;
// console.log(`Tiền giảm: ${tienGiam.toLocaleString("vi-VN")}`)
// console.log(`Thực thu ${thucThu.toLocaleString("vi-VN")}`)

// let tongTien: number = 500000;
// let daThanhToan: number = 1000000;
// let daThanhToanDu: boolean = tongTien >= daThanhToan;
// console.log("Đã thanh toán đủ:", daThanhToanDu);

// let gia1: string = "500000";
// let gia2: number = 300000;
// let gia1New: number = Number(gia1);
// let total: number = gia1New + gia2
// console.log(`Tổng tiền: ${total.toLocaleString("vi-VN")}VNĐ`)

let tenKH: string = "Nguyễn Văn An";
let maKH: string = "KH001";
let tenDichVu: string = "Bọc răng sứ";
let donGia: number = 2500000;
let soLuong: number = 4;
let giamGia: number = 0.1;
let daThanhToan: number = 5000000;

let total: number = donGia*soLuong;
let tienGiam: number = total * giamGia;
let sauGiam: number = total - tienGiam;
let conNo: number = sauGiam - daThanhToan;
let status: boolean = daThanhToan >= sauGiam;

console.log (`Khách hàng: ${tenKH}`)
console.log (`Mã KH: ${maKH}`)
console.log (`Dịch vụ: ${tenDichVu}`)
console.log (`Số lượng: ${soLuong}`)
console.log(`Tổng tiền: ${total.toLocaleString("vi-VN")} VNĐ`)
console.log(`Tiền giảm: ${tienGiam.toLocaleString("vi-VN")} VNĐ`)
console.log(`Sau giảm: ${sauGiam.toLocaleString("vi-VN")} VNĐ`)
console.log(`Đã thanh toán: ${daThanhToan.toLocaleString("vi-VN")} VNĐ`)
console.log(`Còn nợ: ${conNo.toLocaleString("vi-VN")} VNĐ`)
console.log(`Thanh toán đủ: ${status.toLocaleString("vi-VN")} VNĐ`)


