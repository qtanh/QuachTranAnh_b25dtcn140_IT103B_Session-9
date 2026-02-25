let a = +prompt("Enter the first number: ");
let b = +prompt("Enter the second number: ");
let choice;
do {
    choice = +prompt(`
1. Cộng hai số.
2. Trừ hai số.
3. Nhân hai số.
4. Chia hai số.
5. Thoát.
Your choice: 
`);
switch (choice) {
    case 1:
        alert(`Result: ${a+b}`)
        
        break;
    case 2:
        alert(`Result: ${a-b}`)
        
        break;
    case 3:
        alert(`Result: ${a*b}`)
        break;
    case 4:
        alert(`Result: ${a-b}`)
        break;
    case 5:
        alert("See ya")
        break;
    default:
        alert("Invailid choice!")
        break;
}
} while (choice!=5);