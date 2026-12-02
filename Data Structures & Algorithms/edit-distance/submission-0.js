class Solution {
    /**
     * @param {string} word1
     * @param {string} word2
     * @return {number}
     */
    minDistance(word1, word2) {
        const m = word1.length, n = word2.length;

        let prev = new Array(n + 1);
        let curr = new Array(n + 1);

        // Converting empty word1 to first j chars of word2 takes j inserts
        for (let j = 0; j <= n; j++) prev[j] = j;

        for (let i = 1; i <= m; i++) {
            curr[0] = i; // delete all i characters
            for (let j = 1; j <= n; j++) {
                if (word1[i - 1] === word2[j - 1]) {
                    curr[j] = prev[j - 1];
                } else {
                    curr[j] = 1 + Math.min(
                        prev[j],     // delete
                        curr[j - 1], // insert
                        prev[j - 1]  // replace
                    );
                }
            }
            [prev, curr] = [curr, prev];
        }

        return prev[n];
    }
}