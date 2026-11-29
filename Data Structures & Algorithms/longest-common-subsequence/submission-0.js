class Solution {
    /**
     * @param {string} text1
     * @param {string} text2
     * @return {number}
     */
    longestCommonSubsequence(text1, text2) {
        // Keep the shorter string as the column dimension to minimize space
        if (text2.length > text1.length) {
            [text1, text2] = [text2, text1];
        }

        const m = text1.length;
        const n = text2.length;
        let prev = new Int32Array(n + 1);
        let curr = new Int32Array(n + 1);

        for (let i = 1; i <= m; i++) {
            for (let j = 1; j <= n; j++) {
                if (text1[i - 1] === text2[j - 1]) {
                    curr[j] = prev[j - 1] + 1;
                } else {
                    curr[j] = Math.max(prev[j], curr[j - 1]);
                }
            }
            [prev, curr] = [curr, prev]; // reuse arrays; column 0 stays 0
        }

        return prev[n];
    }
}