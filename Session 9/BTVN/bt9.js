let blankEven = [];
let numbers = [];

function arrange (){
    let ask = +prompt("How many numbers do you want to add into array");
    for(let i=0;i<ask;i++){
        let add = +prompt(`Number ${i}`);
        numbers.push(add);
    }
    for(let i=0;i<ask;i++){
        if(numbers[i]%2==0){
            blankEven.push(numbers[i]);
        }
    }
    blankEven.sort((a,b)=>a-b);
   let result = [];
   let index = 0;
    for(let i =0;i<numbers.length;i++){
        if(numbers[i]%2==0){
            result.push(blankEven[index]);
            index++;
        }else{
            result.push(numbers[i]);
        }
    }
    console.log(result);
    
}
arrange();
