// NGÀY 05: QUẢN LÝ TỒN KHO VẬT TƯ NHA KHOA
// Thời gian: 20–30 phút | Ngày: 23/12/2026

// 1. Khai báo Type Alias Material:
// materialId: string   - Mã vật tư
// materialName: string - Tên vật tư
// stock: number       - Tồn kho hiện tại
// minStock: number    - Tồn kho tối thiểu
// maxStock: number    - Tồn kho tối đa

// 2. Viết hàm getStockStatus
// Input: Object kiểu Material | Output: string
// - stock < 0 hoặc minStock <= 0 hoặc maxStock <= minStock: "Dữ liệu không hợp lệ"
// - stock = 0: "Hết hàng"
// - 0 < stock <= minStock: "Cần nhập hàng"
// - minStock < stock <= maxStock: "Tồn kho bình thường"
// - stock > maxStock: "Tồn kho vượt mức"

// 3. Viết hàm getImportQuantity
// Input: Object kiểu Material | Output: number
// - Hết hàng hoặc cần nhập hàng: maxStock - stock
// - Các trường hợp còn lại: trả về 0
// Yêu cầu: Tái sử dụng hàm getStockStatus.

// 4. Dữ liệu kiểm thử (minStock = 20, maxStock = 100)
// stock | Trạng thái              | Cần nhập
// -5    | Dữ liệu không hợp lệ    | 0
// 0     | Hết hàng                | 100
// 10    | Cần nhập hàng           | 90
// 20    | Cần nhập hàng           | 80
// 21    | Tồn kho bình thường     | 0
// 50    | Tồn kho bình thường     | 0
// 100   | Tồn kho bình thường     | 0
// 120   | Tồn kho vượt mức        | 0
// Kiểm thử thêm: minStock = 0 hoặc maxStock < minStock.

// 5. Console.log kết quả mong muốn:
// Mã vật tư: VT001
// Tên vật tư: Composite trám răng
// Tồn kho hiện tại: 10
// Tồn kho tối thiểu: 20
// Tồn kho tối đa: 100
// Trạng thái: Cần nhập hàng
// Số lượng cần nhập: 90

// Kiến thức: Type Alias, Object, Function, Early Return,
// toán tử ba ngôi và tái sử dụng Function.

// ================= THỰC HÀNH =================

// Bước 1: Khai báo Type Alias và Object

// Bước 2: Viết hàm getStockStatus

// Bước 3: Viết hàm getImportQuantity

// Bước 4: Console.log và kiểm thử

type Material = {
    materialId: string;
    materialName: string;
    stock: number;
    minStock: number;
    maxStock: number;
};

const material: Material = {
    materialId: "VT001",
    materialName: "MTA",
    stock: 10,
    minStock: 20,
    maxStock: 100,
};
// VIết thường
function getStockStatus(ma: Material): string {
    if (ma.stock < 0 || ma.minStock <= 0 || ma.maxStock <= ma.minStock)
        return "Dữ liệu không hợp lệ";
    if (ma.stock === 0) return "Hết hàng";
    if (ma.stock > 0 && ma.stock <= ma.minStock) return "Cần nhập hàng";
    if (ma.stock > ma.minStock && ma.stock <= ma.maxStock) return "Bình thường";
    if (ma.stock > ma.maxStock) return " Vượt mức";
    return "";
}

function getImportQuantity(ma: Material): number {
    const status = getStockStatus(ma);
    if (status === "Dữ liệu không hợp lệ") return 0;
    if (status === "Hết hàng" || status === "Cần nhập hàng") return ma.maxStock - ma.stock;
    return 0;
}

// Viết bằng toán tử 3 ngồi
type Material = {
    materialId: string;
    materialName: string;
    stock: number;
    minStock: number;
    maxStock: number;
};

const material: Material = {
    materialId: "VT001",
    materialName: "MTA",
    stock: 10,
    minStock: 20,
    maxStock: 100,
};

// Kiểm tra trạng thái tồn kho
function getStockStatus(ma: Material): string {
    if (ma.stock < 0 || ma.minStock <= 0 || ma.maxStock <= ma.minStock)
        return "Dữ liệu không hợp lệ";

    return ma.stock === 0
        ? "Hết hàng"
        : ma.stock <= ma.minStock
          ? "Cần nhập hàng"
          : ma.stock <= ma.maxStock
            ? "Tồn kho bình thường"
            : "Tồn kho vượt mức";
}

// Tính số lượng cần nhập
function getImportQuantity(ma: Material): number {
    const status = getStockStatus(ma);

    return status === "Hết hàng" || status === "Cần nhập hàng" ? ma.maxStock - ma.stock : 0;
}

// Hiển thị kết quả
console.log(`Mã vật tư: ${material.materialId}`);
console.log(`Tên vật tư: ${material.materialName}`);
console.log(`Tồn kho hiện tại: ${material.stock}`);
console.log(`Tồn kho tối thiểu: ${material.minStock}`);
console.log(`Tồn kho tối đa: ${material.maxStock}`);
console.log(`Trạng thái: ${getStockStatus(material)}`);
console.log(`Số lượng cần nhập: ${getImportQuantity(material)}`);
