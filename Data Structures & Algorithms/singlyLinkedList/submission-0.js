class ListNode {
    constructor(val, next = null) {
        this.val = val;
        this.next = next;
    }
}

class LinkedList {
    constructor() {
        this.head = new ListNode(-1); // dummy node
        this.tail = this.head;
    }

    /**
     * @param {number} index
     * @return {number}
     */
    get(index) {
        let cur = this.head.next;
        let i = 0;
        while (cur !== null) {
            if (i === index) return cur.val;
            cur = cur.next;
            i++;
        }
        return -1;
    }

    /**
     * @param {number} val
     * @return {void}
     */
    insertHead(val) {
        const node = new ListNode(val, this.head.next);
        this.head.next = node;
        if (node.next === null) this.tail = node;
    }

    /**
     * @param {number} val
     * @return {void}
     */
    insertTail(val) {
        const node = new ListNode(val);
        this.tail.next = node;
        this.tail = node;
    }

    /**
     * @param {number} index
     * @return {boolean}
     */
    remove(index) {
        let prev = this.head;
        let i = 0;
        while (i < index && prev !== null) {
            prev = prev.next;
            i++;
        }

        // prev is the node before the one to remove
        if (prev === null || prev.next === null) return false;

        if (prev.next === this.tail) this.tail = prev;
        prev.next = prev.next.next;
        return true;
    }

    /**
     * @return {number[]}
     */
    getValues() {
        const res = [];
        let cur = this.head.next;
        while (cur !== null) {
            res.push(cur.val);
            cur = cur.next;
        }
        return res;
    }
}