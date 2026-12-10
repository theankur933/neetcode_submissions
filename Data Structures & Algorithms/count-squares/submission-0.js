class CountSquares {
    constructor() {
        this.cnt = new Map();   // "x,y" -> multiplicity
        this.pts = [];          // distinct points as [x, y]
    }

    /**
     * @param {number[]} point
     * @return {void}
     */
    add(point) {
        const key = point[0] * 1001 + point[1];
        const c = this.cnt.get(key) || 0;
        if (c === 0) this.pts.push([point[0], point[1]]);
        this.cnt.set(key, c + 1);
    }

    /**
     * @param {number[]} point
     * @return {number}
     */
    count(point) {
        const [qx, qy] = point;
        let res = 0;

        for (const [px, py] of this.pts) {
            const dx = Math.abs(px - qx);
            const dy = Math.abs(py - qy);
            if (dx === 0 || dx !== dy) continue;

            const diag = this.cnt.get(px * 1001 + py);
            const a = this.cnt.get(qx * 1001 + py) || 0;
            const b = this.cnt.get(px * 1001 + qy) || 0;
            res += diag * a * b;
        }

        return res;
    }
}