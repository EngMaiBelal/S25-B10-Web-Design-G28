// string method
// DOM
// -----------------------------------
// 1) array method
// const fruits = ["Apple", "Orange", "Apple", "Mango"];

// console.log(fruits.indexOf("Apple", 1))
// console.log(fruits.lastIndexOf("Apple"))
// console.log(fruits.includes("Orange"))


// const numbers = [4, 9, 16, 25, 29];
// numbers.forEach(test)
// function test(element , index, array){
//     array[index] = element *2
// }

// console.log(numbers)
// const numbers = [4, 9, 16, 25, 29];
// console.log(numbers.findIndex(myFunction));


// function myFunction(element , index) {
//   return element > 10;
// }

// const temp = [27, 28, 30, 40, 42, 35, 30];
// // let high = temp.findLast(function(element){
// //     return element > 40;
// // });
// // let high = temp.findLast((element , index)=> index > 3 );
// let high = temp.filter((element , index)=> index > 10 );
// console.log(high)
// x => x > 40

// const fruits = ["Banana", "Orange", "Apple", "Mango", "apple"];
// // toSorted, toReversed
// // console.log(fruits)

// // fruits.sort();
// // fruits.reverse();
// let x = fruits.toSorted();

// console.log(x);


// const num = [11, 102, 25000000000000, 297];
// num.sort();
// console.log(num);

// Array iteration some , every
// let text = "ABCDEFG";
// const myArr = Array.from(text);

// let array = ["apple", "banana", "orange"]
// // const newStr = array.toString();
// const newStr = array.join(" * ");

// console.log(newStr)



// const arr1 = [1, 2, 3];
// const arr2 = [4, 5, 6];
// // const arr3 = [...arr1, ...arr2];
// const arr3 = arr1.concat(arr2);
// console.log(arr3)

let a, b, x; //undefined
const arr1 = [1,2,3,4,5,6,7,8];
// a = 1;
// x = [2,3,4,5,6,7,8];
[a, b,  ...x] = arr1;

console.log(arr1);
console.log(x);
console.log(a);
console.log(b);