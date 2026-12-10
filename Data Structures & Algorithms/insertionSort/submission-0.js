class Solution {
    /**
     * @param {Pair[]} pairs
     * @returns {Pair[][]}
     */
    insertionSort(pairs) {
        const res = [];
        const arr = pairs.slice();

        for (let i = 0; i < arr.length; i++) {
            const cur = arr[i];
            let j = i - 1;

            while (j >= 0 && arr[j].key > cur.key) {
                arr[j + 1] = arr[j];
                j--;
            }
            arr[j + 1] = cur;

            res.push(arr.slice());
        }

        return res;
    }
}