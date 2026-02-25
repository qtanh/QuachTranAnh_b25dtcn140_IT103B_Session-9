let names = ["Laptop", "Mouse", "Keyboard", "Monitor", "USB Hub", "Webcam", "Headset"];
let prices = [1200, 250, 85, 600, 450, 150, 250];
let stocks = [10, 0, 5, 3, 20, 0, 8];
let choice;
do {
    choice = +prompt(
        `
1. Lọc sản phẩm cao cấp
2. Kiểm định trạng thái dữ liệu
3. Phân tích giá trị vốn hóa
4. Triển khai chiến dịch chiết khấu
5. Truy vấn sản phẩm theo từ khóa
6. Báo cáo tình trạng tồn kho
7. Thoát chương trình

Your choice:`);

    switch (choice) {
        case 1:
            console.log("High grade products: ");

            for (let i = 0; i < prices.length; i++) {
                if (prices[i] > 500) {
                    console.log(names[i]);

                }
            }
            break;
        case 2:
            let flag = true;
            for (let i = 0; i < stocks.length; i++) {
                if (stocks[i] == 0) {
                    flag = false;
                    break;
                }
            }
            if (flag == false) {
                alert("At least 1 product is out of stock");
            }
            for (let i = 0; i < prices.length; i++) {
                if (prices[i] > 100) {
                    flag = false;
                    break;
                }
            }
            if (flag == false) {
                alert("Al product is not ensure for base prices")
            }
            break;
        case 3:
            let total = 0;
            for (let i = 0; i < prices.length; i++) {
                total += prices[i] * stocks[i];
            }
            alert(`Total ${total}`);
            break;
        case 4:
            for (let i = 0; i < prices.length; i++) {
                prices[i] *= 0.9;
                console.log(`${names[i]} - ${prices[i]} - ${stocks[i]}`);

            }
            alert("Check result in console")
            break;
        case 5:
            let ask = prompt("Enter the name of product that you want to find: ").toLowerCase();
           for (let i = 0; i < names.length; i++) {
        if (names[i].toLowerCase().includes(ask)) {
            alert(`${names[i]} - ${prices[i]} - ${stocks[i]}`);
        }
    }
            break;
        case 6:
            for (let i = 0; i < names.length; i++) {
                if (stocks[i] > 0) {
                    console.log(`${names[i]} on stock`);

                } else {
                    console.log(`${names[i]} out of stock`);

                }
            }
            break;
        case 7:
            alert("See ya")
            break;
        default:
            alert("Invailid choice")
            break;
    }
} while (choice != 7);