/**
 * Câu 4 (Ôn tập Buổi 10): tính số tiền phải trả theo yêu cầu ở câu 3.
 * - 500.000 <= đơn < 1.000.000: giảm 10%; đơn >= 1.000.000: giảm 15%; đơn < 500.000: không giảm.
 * - Thành viên Vàng giảm thêm 5% (cộng dồn vào tỷ lệ trên).
 * - Đơn hợp lệ: 0 < đơn <= 50.000.000 (đồng), ngoài khoảng này ném IllegalArgumentException.
 * - Số tiền phải trả làm tròn xuống đến đồng (chia nguyên).
 */
public class DiscountCalculator {

    public static long payable(long order, boolean gold) {
        if (order <= 0 || order > 50_000_000L) {          // quyết định 1 (điều kiện 1a, 1b)
            throw new IllegalArgumentException("Giá trị đơn hàng không hợp lệ: " + order);
        }
        int rate = 0;
        if (order >= 1_000_000L) {                         // quyết định 2
            rate = 15;
        } else if (order >= 500_000L) {                    // quyết định 3
            rate = 10;
        }
        if (gold) {                                        // quyết định 4
            rate += 5;
        }
        return order * (100 - rate) / 100;
    }
}
