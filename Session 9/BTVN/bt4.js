let choice;
let number = [];
let ask;
let moremore;
do {
    choice = +prompt(`
        1. Nhập danh sách số nguyên.
        2. Tính trung bình các số.
        3. Tìm số chẵn lớn nhất.
        4. Tìm số lẻ nhỏ nhất.
        5. Thoát.
        Your choice: 
        `);
    switch (choice) {
        case 1:
            ask = +prompt("How many interger number you want to add in array");
            for (let i = 0; i < ask; i++) {
                moremore = +prompt(`Number ${i}`);
                number.push(moremore);
            }
            break;
        case 2:
            let total = 0;
            for (let i = 0; i < ask; i++) {
                total += number[i];
            }
            alert(`Result: ${total / ask}`)
            break;
        case 3:
            let max = number[0];
            for (let i = 0; i < ask; i++) {
                if (number[i] % 2 == 0) {
                    if (max < number[i]) {
                        max = number[i];
                    }
                }
            }
            alert(`Maximun even number: ${max}`);
            break;
        case 4:
            let min = number[0];
            for (let i = 0; i < ask; i++) {
                if (number[i] % 2 != 0) {
                    if (min > number[i]) {
                        min = number[i];
                    }
                }
            }
            alert(`Minimun odd number: ${min}`)
            break;
        case 5:
            alert("See ya")
            break;
        default:
            alert("Invailid choice!")
            break;
    }
} while (choice != 5);