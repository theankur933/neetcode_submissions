class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number}
     */
    findTargetSumWays(nums, target) {
        const total = nums.reduce((a, b) => a + b, 0);

        // Impossible if |target| exceeds the total or parity doesn't match
        if (Math.abs(target) > total || (total + target) % 2 !== 0) return 0;

        const subset = (total + target) / 2;
        const dp = new Array(subset + 1).fill(0);
        dp[0] = 1;

        for (const num of nums) {
            for (let s = subset; s >= num; s--) {
                dp[s] += dp[s - num];
            }
        }

        return dp[subset];
    }
}