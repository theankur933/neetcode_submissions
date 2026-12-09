class Solution {
    /**
     * @param {number} x
     * @param {number} n
     * @return {number}
     */
    myPow(x, n) {
        let exp = n < 0 ? -n : n;
        let base = x;
        let result = 1;

        while (exp > 0) {
            if (exp % 2 === 1) {
                result *= base;
            }
            base *= base;
            exp = Math.floor(exp / 2);
        }

        return n < 0 ? 1 / result : result;
    }
}