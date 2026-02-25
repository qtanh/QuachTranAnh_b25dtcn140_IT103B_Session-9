let sample = [1, 2, 3, 4, 5, 6, 7, 8];
let blank = [];
let result;
function seperate (array,value){
    for(let i=0;i<array.length;i+=value){
        result = array.slice(i,i+value);
        blank.push(result);
    }
    return blank;
}
console.log(seperate(sample,3));
console.log(seperate(sample,2));