let students = [];
let choice;
do {
    choice = +prompt(`
1. Nhập danh sách sinh viên.
2. Hiển thị danh sách sinh viên.
3. Tìm sinh viên theo tên.
4. Xóa sinh viên khỏi danh sách.
5. Thoát.
Your choice: 
`);
let ask;
switch (choice) {
    case 1:
         ask = +prompt("How many students you want to add?");
        for(let i =0;i<ask;i++){
            let studentName = prompt("Student name");
            students.push(studentName);
        }
        
        break;
    case 2:
        alert(students);
        break;
    case 3:
        let find = prompt("Enter the student's name that you want to find");
            if (students.indexOf(find)!=-1) {
                console.log(students[students.indexOf(find)]);
                alert("Check result in console!");
                
            }else{
                alert("Student not exist in the array")
            }
        break;
    case 4:
        let delFind = prompt("Enter the student's name that you want to delete");
            if (students.indexOf(delFind)!=-1) {
                students.splice(students.indexOf(delFind),1);
                alert("Deleted")
            }else{
                alert("Student not exist in the array")
            }
        break;
    case 5:
        alert("See ya")
        break;
    default:
        alert("Invailid choice!")
        break;
}
} while (choice!=5);