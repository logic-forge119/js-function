/* Task-3
Write a function called make_avg() which will take an array of integers and the size of that array and return the average of those values. */

function make_avg(numbers,size){
    let sum=0;
    const len = make_avg.length;
    for (const number of numbers) {
        sum+=number;
    }
    return sum/size;
}
 const numbs= [2,3,4,6,34,56,78];
 console.log(make_avg(numbs,numbs.length));
 