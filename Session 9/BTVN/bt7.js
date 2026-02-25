let sample = [1, 2, 3, 5];
let example = [1, 2, 4, 5];
function checkcheck(array){
    let d = array[1]-array[0];
    for(let i=0;i<array.length-1;i++){
        if(array[i+1]-array[i]!=d){
            alert(`Missing number: ${array[i]+d}`);
        }
    }
}
checkcheck(sample);