/* 
create a function that return only even numbers  */
function isEven(numbers){
    const even=[];
    for (const number of numbers) {
        if (number%2===0) {
            even.push(number);
        }
    }
    return even;
}
const numbers= [3,467,4,3,67,80,44,20,30];
const result = isEven(numbers)
console.log('All Even Numbers:'+result);


/*  return also sum of all even number */
function sumOfNumbers(numbers){
    let sum =0;
    for (const number of numbers) {
        if (number%2===0) {
            sum+=number;
        }
    }
    return sum;
}

const numbs=[12,13,15,18,20,44,56,76,98,87];
const sumOfNumber = sumOfNumbers(numbs);
console.log('Sum of all number: '+sumOfNumber);
