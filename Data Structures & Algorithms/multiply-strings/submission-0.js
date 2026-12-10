class Solution {
    /**
     * @param {string} num1
     * @param {string} num2
     * @return {string}
     */
    multiply(num1, num2) {
        if (num1 === "0" || num2 === "0") return "0";

        const m = num1.length, n = num2.length;
        const res = new Array(m + n).fill(0);

        for (let i = m - 1; i >= 0; i--) {
            const a = num1.charCodeAt(i) - 48;
            for (let j = n - 1; j >= 0; j--) {
                const b = num2.charCodeAt(j) - 48;
                const sum = a * b + res[i + j + 1];
                res[i + j + 1] = sum % 10;
                res[i + j] += Math.floor(sum / 10);
            }
        }

        let k = 0;
        while (k < res.length - 1 && res[k] === 0) k++;
        return res.slice(k).join("");
    }
}