class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices) {
        let hold = -Infinity; // best profit while holding a coin
        let sold = 0;         // best profit if we sold today
        let rest = 0;         // best profit while holding nothing and free to buy

        for (const price of prices) {
            const prevSold = sold;
            sold = hold + price;                // sell the coin we were holding
            hold = Math.max(hold, rest - price); // keep holding, or buy (only from rest)
            rest = Math.max(rest, prevSold);     // stay idle, or finish the cooldown
        }

        return Math.max(sold, rest);
    }
}