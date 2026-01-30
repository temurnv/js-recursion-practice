function fibs(number) {
    const arr = [0, 1];

    if (number === 0) return [0];

    if (number === 1) return [0, 1];


    if (number >= 2){
        let i = 2;
        while (number > 2) {
            arr.push(arr[i-1] + arr[i-2]);
            i = i+1;
            number = number - 1;
        }
        return arr;
    }
}

function fibsRec(number, arr = [0, 1]) {
    if (arr.length >= number) return arr.slice(0, number);

    arr.push(arr[arr.length - 1] + arr[arr.length-2]);

    return fibsRec(number, arr);

}
console.log(fibs(9));
console.log(fibsRec(5));