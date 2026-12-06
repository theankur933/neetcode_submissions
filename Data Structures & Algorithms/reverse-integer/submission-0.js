class Solution {
    /**
     * @param {number} x
     * @return {number}
     */
    reverse(x) {
        const MAX = 2147483647;
        const MIN = -2147483648;
        const maxDiv10 = Math.trunc(MAX / 10); // 214748364
        const minDiv10 = Math.trunc(MIN / 10); // -214748364

        let result = 0;
        while (x !== 0) {
            const digit = x % 10;
            x = (x - digit) / 10;

            if (result > maxDiv10 || (result === maxDiv10 && digit > 7)) return 0;
            if (result < minDiv10 || (result === minDiv10 && digit < -8)) return 0;

            result = result * 10 + digit;
        }
        return result;
    }
}