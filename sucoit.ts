// Quản lý sự cố IT
function getRemainingTime(allowedTime: number, usedTime: number): number {
    if (allowedTime <= 0 || usedTime < 0) return 0;
    if (usedTime >= allowedTime) return 0;
    return allowedTime - usedTime;
}

function getTicketStatus(allowedTime: number, usedTime: number, isCompleted: boolean): string {
    if (allowedTime <= 0 || usedTime < 0) return "Dữ liệu không hợp lệ";
    const remaining = getRemainingTime(allowedTime, usedTime);
    if (isCompleted) {
        return usedTime <= allowedTime ? "Hoàn thành đúng hạn" : "Hoàn thành quá hạn"; // Tương đương với complted bằng true
    }

    return remaining === 0 ? "Quá hạn" : remaining <= 15 ? "Sắp quá hạn" : "Đang xử lý"; // toán tử lồng nhau nếu thời gian xử lý 0 thì là quá hạn, nếu <= 15p thì quá hoặc không
}

const allowedTime = 60;
const usedTime = 60;
const isCompleted = false;

console.log(`Thời gian cho phép: ${allowedTime} phút`);
console.log(`Thời gian đã xử lý: ${usedTime} phút`);
console.log(`Thời gian còn lại: ${getRemainingTime(allowedTime, usedTime)} phút`);
console.log(`Đã hoàn thành: ${isCompleted ? "Có" : "Chưa"}`);
console.log(`Trạng thái: ${getTicketStatus(allowedTime, usedTime, isCompleted)}`);
