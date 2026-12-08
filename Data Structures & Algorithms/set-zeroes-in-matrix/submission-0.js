class Solution {
    /**
     * @param {number[][]} matrix
     * @return {void}
     */
    setZeroes(matrix) {
        const m = matrix.length;
        const n = matrix[0].length;

        // The first row/column double as marker storage, so record
        // separately whether they originally contained a zero.
        let firstRowZero = false;
        let firstColZero = false;

        for (let j = 0; j < n; j++) {
            if (matrix[0][j] === 0) { firstRowZero = true; break; }
        }
        for (let i = 0; i < m; i++) {
            if (matrix[i][0] === 0) { firstColZero = true; break; }
        }

        // Mark: if matrix[i][j] is 0, flag its row and column in the first row/column.
        for (let i = 1; i < m; i++) {
            for (let j = 1; j < n; j++) {
                if (matrix[i][j] === 0) {
                    matrix[i][0] = 0;
                    matrix[0][j] = 0;
                }
            }
        }

        // Zero out inner cells based on the markers.
        for (let i = 1; i < m; i++) {
            for (let j = 1; j < n; j++) {
                if (matrix[i][0] === 0 || matrix[0][j] === 0) {
                    matrix[i][j] = 0;
                }
            }
        }

        // Finally, handle the first row and column themselves.
        if (firstRowZero) {
            for (let j = 0; j < n; j++) matrix[0][j] = 0;
        }
        if (firstColZero) {
            for (let i = 0; i < m; i++) matrix[i][0] = 0;
        }
    }
}