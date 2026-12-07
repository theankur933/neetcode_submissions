class Solution {
    /**
     * @param {number[][]} matrix
     * @return {number[]}
     */
    spiralOrder(matrix) {
        const result = [];
        let top = 0;
        let bottom = matrix.length - 1;
        let left = 0;
        let right = matrix[0].length - 1;

        while (top <= bottom && left <= right) {
            // Top row, left to right
            for (let j = left; j <= right; j++) {
                result.push(matrix[top][j]);
            }
            top++;

            // Right column, top to bottom
            for (let i = top; i <= bottom; i++) {
                result.push(matrix[i][right]);
            }
            right--;

            // Bottom row, right to left (only if a row remains)
            if (top <= bottom) {
                for (let j = right; j >= left; j--) {
                    result.push(matrix[bottom][j]);
                }
                bottom--;
            }

            // Left column, bottom to top (only if a column remains)
            if (left <= right) {
                for (let i = bottom; i >= top; i--) {
                    result.push(matrix[i][left]);
                }
                left++;
            }
        }

        return result;
    }
}