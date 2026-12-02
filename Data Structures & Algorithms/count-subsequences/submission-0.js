class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {number}
     */
    numDistinct(s, t) {
        const m = s.length, n = t.length;
        if (n > m) return 0;

        const dp = new Array(n + 1).fill(0);
        dp[0] = 1;

        for (let i = 0; i < m; i++) {
            // Go backwards so dp[j-1] still holds the value from the previous row
            for (let j = Math.min(i + 1, n); j >= 1; j--) {
                if (s[i] === t[j - 1]) {
                    dp[j] += dp[j - 1];
                }
            }
        }

        return dp[n];
    }
}