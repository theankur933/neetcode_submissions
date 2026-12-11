
class Solution {
    /**
     * @param {character[][]} board
     * @param {string[]} words
     * @return {string[]}
     */
    findWords(board, words) {
        const trie = {};

        // Build the Trie
        for (const word of words) {
            let node = trie;

            for (const ch of word) {
                if (!node[ch]) {
                    node[ch] = {};
                }
                node = node[ch];
            }

            node.word = word;
        }

        const rows = board.length;
        const cols = board[0].length;
        const result = [];

        const dfs = (r, c, node) => {
            const ch = board[r][c];

            // No word has this prefix
            if (!node[ch]) return;

            node = node[ch];

            // Found a complete word
            if (node.word !== undefined) {
                result.push(node.word);
                delete node.word; // Prevent duplicates
            }

            // Mark the current cell as visited
            board[r][c] = '#';

            // Explore up, down, left, and right
            if (r > 0) dfs(r - 1, c, node);
            if (r < rows - 1) dfs(r + 1, c, node);
            if (c > 0) dfs(r, c - 1, node);
            if (c < cols - 1) dfs(r, c + 1, node);

            // Backtrack: restore the original character
            board[r][c] = ch;

            // Prune exhausted Trie branches
            if (Object.keys(node).length === 0) {
                delete trie[ch];
            }
        };

        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                dfs(r, c, trie);
            }
        }

        return result;
    }
}
