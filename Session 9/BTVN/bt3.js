let a = +prompt("Enter the first number(use as radius for circle): ");
let b = +prompt("Enter the second number: ");
let choice;
do {
    choice = +prompt(`
1. Tính diện tích hình tròn.
2. Tính chu vi hình tròn.
3. Tính diện tích hình chữ nhật.
4. Tính chu vi hình chữ nhật.
5. Thoát.
Your choice: 
`);
switch (choice) {
    case 1:
        alert(`Result: ${a**2*3.14}`)
        
        break;
    case 2:
        alert(`Result: ${2*a*3.14}`)
        
        break;
    case 3:
        alert(`Result: ${a*b}`)
        break;
    case 4:
        alert(`Result: ${(a+b)*2}`)
        break;
    case 5:
        alert("See ya")
        break;
    default:
        alert("Invailid choice!")
        break;
}
} while (choice!=5);