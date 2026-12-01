class Solution {
    /**
     * @param {string} s1
     * @param {string} s2
     * @param {string} s3
     * @return {boolean}
     */
    isInterleave(s1, s2, s3) {
        const m = s1.length, n = s2.length;
        if (m + n !== s3.length) return false;

        // dp[j] = can s1[0..i) and s2[0..j) form s3[0..i+j)
        const dp = new Array(n + 1).fill(false);
        dp[0] = true;

        // Row i = 0: only s2 contributes
        for (let j = 1; j <= n; j++) {
            dp[j] = dp[j - 1] && s2[j - 1] === s3[j - 1];
        }

        for (let i = 1; i <= m; i++) {
            // j = 0: only s1 contributes
            dp[0] = dp[0] && s1[i - 1] === s3[i - 1];

            for (let j = 1; j <= n; j++) {
                const k = i + j - 1;
                dp[j] =
                    (dp[j] && s1[i - 1] === s3[k]) ||       // came from s1 (dp[i-1][j])
                    (dp[j - 1] && s2[j - 1] === s3[k]);     // came from s2 (dp[i][j-1])
            }
        }

        return dp[n];
    }
}