class Solution {
    /**
     * @param {string} s
     * @param {string} p
     * @return {boolean}
     */
    isMatch(s, p) {
        const m = s.length, n = p.length;
        const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(false));
        dp[0][0] = true;

        const matches = (i, j) => p[j] === '.' || p[j] === s[i];

        for (let i = 0; i <= m; i++) {
            for (let j = 1; j <= n; j++) {
                if (p[j - 1] === '*') {
                    // zero occurrences of the preceding element
                    dp[i][j] = dp[i][j - 2];
                    // one or more occurrences
                    if (i > 0 && matches(i - 1, j - 2)) {
                        dp[i][j] = dp[i][j] || dp[i - 1][j];
                    }
                } else if (i > 0 && matches(i - 1, j - 1)) {
                    dp[i][j] = dp[i - 1][j - 1];
                }
            }
        }

        return dp[m][n];
    }
}