let ask = +prompt("How many number you want to add in the array");
let number = [];
for (let i = 0; i < ask; i++) {
    let add = +prompt(`Number ${i}`);
    number.push(add);
}
let isTrue = true;
let d = number[1] - number[0];
if (number.length <= 2) {
    alert('True');
}
for (let i = 0; i < number.length-1; i++) {
    if (number[i + 1] - number[i] != d) {
        isTrue = false;
        alert(`False`);
        break;
    }
}
if (isTrue) {
    alert(`True`);
}