class Solution {
    /**
     * @param {number} m
     * @param {number} n
     * @return {number}
     */
    uniquePaths(m, n) {
        // dp[j] = number of ways to reach column j in the current row
        const dp = new Array(n).fill(1);

        for (let i = 1; i < m; i++) {
            for (let j = 1; j < n; j++) {
                dp[j] += dp[j - 1]; // from above (old dp[j]) + from left (dp[j-1])
            }
        }

        return dp[n - 1];
    }
}