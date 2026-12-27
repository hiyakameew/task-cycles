export function rangeSum(start, end) {
    let sum = 0;

    for (let i = start; i <= end; i++) {
        if (i % 2 === 0) {
            sum += i;
        }
    }

    return sum;
}

export function iterationCount(a) {
    let count = 0;

    while (a > 0.1) {
        a /= 2;
        count++;
    }

    return count;
}

export function symbolsReplace(message) {
    let symbols = message.split('');
    let i = 2;

    do {
        if (i < symbols.length) {
            symbols[i] = '_';
        }
        i += 3;
    } while (i < symbols.length);

    return symbols.join('');
}
