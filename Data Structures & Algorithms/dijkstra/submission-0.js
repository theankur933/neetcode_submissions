class Solution {
    /**
     * @param {number} n
     * @param {number[][]} edges
     * @param {number} src
     * @returns {Object}
     */
    shortestPath(n, edges, src) {
        const adj = Array.from({ length: n }, () => []);
        for (const [u, v, w] of edges) {
            adj[u].push([v, w]);
        }

        const dist = new Array(n).fill(Infinity);
        dist[src] = 0;

        // Min-heap of [distance, vertex]
        const heap = [[0, src]];
        const push = (item) => {
            heap.push(item);
            let i = heap.length - 1;
            while (i > 0) {
                const p = (i - 1) >> 1;
                if (heap[p][0] <= heap[i][0]) break;
                [heap[p], heap[i]] = [heap[i], heap[p]];
                i = p;
            }
        };
        const pop = () => {
            const top = heap[0];
            const last = heap.pop();
            if (heap.length > 0) {
                heap[0] = last;
                let i = 0;
                while (true) {
                    let l = 2 * i + 1, r = l + 1, s = i;
                    if (l < heap.length && heap[l][0] < heap[s][0]) s = l;
                    if (r < heap.length && heap[r][0] < heap[s][0]) s = r;
                    if (s === i) break;
                    [heap[s], heap[i]] = [heap[i], heap[s]];
                    i = s;
                }
            }
            return top;
        };

        while (heap.length > 0) {
            const [d, u] = pop();
            if (d > dist[u]) continue; // stale entry

            for (const [v, w] of adj[u]) {
                const nd = d + w;
                if (nd < dist[v]) {
                    dist[v] = nd;
                    push([nd, v]);
                }
            }
        }

        const res = {};
        for (let i = 0; i < n; i++) {
            res[i] = dist[i] === Infinity ? -1 : dist[i];
        }
        return res;
    }
}