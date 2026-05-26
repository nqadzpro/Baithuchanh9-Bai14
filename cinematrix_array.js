let ticketPrices = [50000, 90000, 120000];
let seatMap = [
    [0, 1, 0],
    [1, 0, 0],
    [0, 1, 1]
];
function bookSeat(row, col) {
    if (
        typeof row !== "number" ||
        typeof col !== "number" ||
        !Number.isInteger(row) ||
        !Number.isInteger(col)
    ) {
        console.log("Dữ liệu không hợp lệ");
        return;
    }
    if (row <0 || row >= seatMap.length) {
        console.log("Hàng ghế đặt không hợp lệ");
        return;
    }
    if (col <0 || col >= seatMap[row].length) {
        console.log("Cột ghế đặt không hợp lệ");
        return;
    }
    if (seatMap[row][col]===1) {
        console.log("Ghế đã được đặt. Vui lòng chọn ghế khác!")
    } else {
        seatMap[row][col]=1;
        let price = ticketPrices[row];
        console.log(`Đã đặt ghế tại hàng ${row}, cột ${col}`);
        console.log(`Giá vé: ${price} VNĐ`);
    }
}
bookSeat(0, 0);
bookSeat(1, 1);
bookSeat(2, 0);
bookSeat(0, 1);
bookSeat(-1, 0);
bookSeat(3, 0);
bookSeat(0, -1);
bookSeat(0, 3);
bookSeat("1", 0);
bookSeat(1.5, 0);
bookSeat(null, 0);
bookSeat(0, 0, 999);