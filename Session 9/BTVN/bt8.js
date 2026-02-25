function maximize (){
    let question = prompt("Enter a number that you want to arrange").toString().split('');
    question.sort((a,b)=>{
        return b-a;
    })
    let result = Number(question.join(''));
    return result;
}
console.log(maximize());
