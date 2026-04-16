export {fibs, fibsRec};

function fibs(n) {

    if (n <= 0 || !Number.isInteger(n)) return

    let arr = [];

    if (n < 2) {
        arr.push(0);
        return arr
    }
    else {
        let prev = 0;
        let current = 1;
        arr.push(prev, current);

        for(i = 2; i < n; i++) {
            let next = prev + current;
            prev = current;
            current = next;
            arr.push(current);
        }
        return arr
    }
}

function fibsRec(n) {
    if (n <= 0 || !Number.isInteger(n)) return
    if (n == 1) return [0]
    if (n == 2) return [0, 1]
    const arr = fibsRec(n - 1)
    return [...arr, arr[n-2] + arr[n-3]]
}