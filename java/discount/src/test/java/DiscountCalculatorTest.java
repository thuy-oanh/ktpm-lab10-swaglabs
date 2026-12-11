import static org.junit.jupiter.api.Assertions.*;

import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.CsvSource;
import org.junit.jupiter.params.provider.ValueSource;

class DiscountCalculatorTest {

    // Đường cơ sở (V(G) = 6), BVA và bảng quyết định - cột cuối là số tiền phải trả (đồng)
    @ParameterizedTest(name = "đơn {0}, Vàng={1} -> phải trả {2}")
    @CsvSource({
        // Đường cơ sở
        "1000000, false, 850000",   // P0: >= 1 triệu, không Vàng
        "600000,  false, 540000",   // P3: 500k..<1 triệu
        "400000,  false, 400000",   // P4: < 500k
        "1000000, true,  800000",   // P5: Vàng cộng dồn 15% + 5%
        // BVA quanh các ngưỡng
        "1,        false, 1",
        "499999,   false, 499999",
        "500000,   false, 450000",
        "999999,   false, 899999",
        "50000000, false, 42500000",
        "499999,   true,  474999",
        "500000,   true,  425000",
        "999999,   true,  849999",
        "50000000, true,  40000000",
        // Bảng quyết định (3 mức x Vàng/không Vàng)
        "300000,   true,  285000",
        "700000,   true,  595000",
        "2000000,  false, 1700000",
        "2000000,  true,  1600000"
    })
    void tinhSoTienPhaiTra(long order, boolean gold, long expected) {
        assertEquals(expected, DiscountCalculator.payable(order, gold));
    }

    @ParameterizedTest(name = "đơn {0} không hợp lệ")
    @ValueSource(longs = {-1, 0, 50_000_001L})
    void donKhongHopLeNemNgoaiLe(long order) {
        assertThrows(IllegalArgumentException.class, () -> DiscountCalculator.payable(order, false));
        assertThrows(IllegalArgumentException.class, () -> DiscountCalculator.payable(order, true));
    }
}
