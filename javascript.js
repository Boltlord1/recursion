function fibs(num) {
    const array = [0]
    if (num > 0) array.push(1)
    for (let i = 0; i < num - 2; i++) {
        array.push(array.at(-2) + array.at(-1))
    }
    return array
}

function fibsRec(num) {
    if (num < 2) return [0]
    if (num === 2) return [0, 1]
    return fibsRec(num - 1).concat(fibsRec(num - 1)[num - 2] + fibsRec(num - 1)[num - 3])
}

function mergeSort(array) { 
    if (array.length === 1) {
        return array
    }
    const length = Math.round(array.length / 2)
    return merge(mergeSort(array.toSpliced(length)), mergeSort(array.toSpliced(0, length)))
}

function merge(left, right) {
    let a = []
    console.log(left)
    console.log(right)
    while (true) {
        if (left.length < 1) {
            a = a.concat(right)
            break
        } else if (right.length < 1) {
            a = a.concat(left)
            break
        }
        if (left[0] > right[0]) {
            a.push(right.shift())
        } else {
            a.push(left.shift())
        }
    }
    return a
}