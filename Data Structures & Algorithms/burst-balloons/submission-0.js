class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    maxCoins(nums) {
        const a = [1, ...nums, 1];
        const size = a.length;
        const dp = Array.from({ length: size }, () => new Array(size).fill(0));

        for (let len = 2; len < size; len++) {
            for (let l = 0; l + len < size; l++) {
                const r = l + len;
                let best = 0;
                for (let k = l + 1; k < r; k++) {
                    const val = dp[l][k] + dp[k][r] + a[l] * a[k] * a[r];
                    if (val > best) best = val;
                }
                dp[l][r] = best;
            }
        }

        return dp[0][size - 1];
    }
}