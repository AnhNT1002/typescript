// NGÀY 06: KIỂM TRA BẢO HÀNH THIẾT BỊ IT

// 1. Khai báo Type Alias Equipment:
// equipmentId: string   - Mã thiết bị
// equipmentName: string - Tên thiết bị
// warrantyMonths: number - Tổng số tháng bảo hành
// usedMonths: number     - Số tháng đã sử dụng

// 2. Viết hàm getRemainingWarranty
// Input: Object kiểu Equipment | Output: number
// - warrantyMonths <= 0 hoặc usedMonths < 0: trả về -1
// - Đã hết hoặc quá hạn bảo hành: trả về 0
// - Còn bảo hành: tính số tháng bảo hành còn lại.

// 3. Viết hàm getWarrantyStatus
// Input: Object kiểu Equipment | Output: string
// - Dữ liệu không hợp lệ: "Dữ liệu không hợp lệ"
// - Còn 0 tháng: "Hết bảo hành"
// - Còn từ 1 đến 3 tháng: "Sắp hết bảo hành"
// - Còn trên 3 tháng: "Còn bảo hành"
// Yêu cầu: Tái sử dụng hàm getRemainingWarranty.

// 4. Console.log thông tin thiết bị,
// số tháng bảo hành còn lại và trạng thái bảo hành.

// ================= THỰC HÀNH =================

// Bước 1: Khai báo Type Alias và Object

// Bước 2: Viết hàm getRemainingWarranty

// Bước 3: Viết hàm getWarrantyStatus

// Bước 4: Console.log và kiểm thử

type Equipment = {
    equipmentId: string;
    equipmentName: string;
    warrantyMonths: number;
    usedMonths: number;
};

function getRemainingWarranty(equipment: Equipment): number {
    if (equipment.warrantyMonths <= 0 || equipment.usedMonths < 0) return -1;

    return equipment.warrantyMonths - equipment.usedMonths <= 0
        ? 0
        : equipment.warrantyMonths - equipment.usedMonths;
}

function getWarrantyStatus(equipment: Equipment): string {
    const result = getRemainingWarranty(equipment);

    return result === -1
        ? "Dữ liệu không hợp lệ"
        : result === 0
          ? "Hết bảo hành"
          : result <= 3
            ? "Sắp hết bảo hành"
            : "Còn bảo hành";
}

const laptop: Equipment = {
    equipmentId: "IT-001",
    equipmentName: "Laptop",
    warrantyMonths: 24,
    usedMonths: 22,
};

console.log(`Mã thiết bị: ${laptop.equipmentId}`);
console.log(`Tên thiết bị: ${laptop.equipmentName}`);
console.log(`Thời hạn bảo hành: ${laptop.warrantyMonths} tháng`);
console.log(`Đã sử dụng: ${laptop.usedMonths} tháng`);
console.log(`Còn lại: ${getRemainingWarranty(laptop)} tháng`);
console.log(`Trạng thái: ${getWarrantyStatus(laptop)}`);
