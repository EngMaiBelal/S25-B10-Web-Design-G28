///////////////////////////////
// shadowing
// let x = 2;
// function sum(){
//     x = 10 + 3;
//     console.log(x);
// }
// sum();
// console.log(x); // 13

// let x = 2;
// function sum(){
//     // local
//     let x = 10 + 3;
//     console.log(x);
// }
// sum();
// console.log(x); 

// var x = 5;
// if(true){
//     var x =10;
// }
// console.log(x)
////////////////////////////////////
// let x = 10;
// function test(num){
//     num += 5;
//     console.log(num);
// }
// test(x);  //15
// console.log(x); //10

// let num = 10;
// function test($num){
//     num += 5;
//     console.log(num);
// }
// test(num); //15
// test(num); //15
// test(num); //15
// test(num); //15
// console.log(num); //15

// counter calling function
// by reference
// let x = 0;
// function counter($x){
//     x+=1;
//     return x;
// }
// counter(x);
// counter(x);
// counter(x);
// console.log(x)
// by shadowing
// let x = 0;
// function counter(){
//     x+=1;
//     return x;
// }
// counter(x);
// counter(x);
// counter(x);
// console.log(x)
/////////////////////////////////////////////
// Math
// Math object => static methods, properties
// console.log(Math.round(3.5)); //4
// console.log(Math.round(3.1)); //3
// console.log(Math.round(-3.6)); //-4

// console.log(Math.floor(3.5)); //3
// console.log(Math.floor(3.1)); //3
// console.log(Math.floor(-3.6)); //-4
// console.log(Math.floor(-3.1)); //-4
 
// console.log(Math.ceil(3.5)); //4
// console.log(Math.ceil(3.1)); //4
// console.log(Math.ceil(-3.6)); //-3
// console.log(Math.ceil(-3.1)); //-3

// console.log(Math.trunc(3.5)); //3
// console.log(Math.trunc(3.1)); //3
// console.log(Math.trunc(-3.6)); //-3
// console.log(Math.trunc(-3.1)); //-3

// console.log(Math.sign(-3.1));
// console.log(Math.sign(5));
// console.log(Math.sign(0));
// console.log(3**2);
// console.log(Math.pow(3, 2));
// console.log(Math.sqrt(64));

// const myDate = new Date();
// const day = myDate.getDay();
// // console.log(typeof(day));
// let dayName = "";
// switch(day){
//     case 0:
//         dayName+="sunday";
//         break;
//     case 1:
//         dayName+="Monday";
//         break;
// }
// console.log(dayName);

//////////////////////////////////////
// string , number , boolean, undefined , null

// let x = 999999999999999999999;
// let y = 99999999999999995899525n;
// let z = BigInt(99999999999999995899525);
// console.log(y , z, x)

///////////////////////////////////////////
// array => container can store many values
// let lapColor = "black";
// let size= 1000;
// let code = 54888;
// let brand = "hp"
// let mylap = ["black", 1000, 54888, "hp", true];
// let codes = [1233, 5988, 9888]
// let fruits = ["apple", "banana", "orange", "kiwi"];
// console.log(fruits);
// console.log(fruits.length);
// console.log(fruits[fruits.length-1]);
// console.log(fruits.at(-2));
// let numbers = [
//     [1, 2, 3],
//     [4, 5, 6],
//     [7, 8, 9]
// ]
// console.log(numbers[1][1])
// console.log(numbers.at(1).at(1))


// let y = [
//     [1, 2, 3],
//     [4, [9, 10, 11], 6],
//     [7, 8, 9]
// ]
// console.log(y[1][1][2]);

// let fruits = ["apple", "banana", "orange", "orange", "banana"];
// let text = "omar"
// fruits[0] = "kiwi";
// fruits[4] = "apple";
// fruits[9] = "apple";
// fruits[fruits.length] ="apple"

// console.log(fruits[4])
// console.log(fruits)
// console.log(typeof(fruits)) // object
// console.log(Array.isArray(fruits)) // array => true
// console.log(fruits instanceof Array);  // array => 
// let fruits = ["apple", "banana", "orange", "orange", "banana"];

// let mylap = [
//     color =>"black", 
//     code=> 1000, 
//     size=> 54888, 
//     brand=> "hp", 
//     isMic => true
// ];

// console.log(mylap)
/////////////////////////////////
// Array Method
// let text ="hello world"; // at, length
// let fruits = ["apple", "banana", "orange", "orange", "banana"];
// console.log(fruits.toString())
// console.log(fruits.join(" * "))
// fruits[fruits.length] ="blablbala";
// console.log(fruits);
// (Pop--> remove, push--> add ) --->  last element
// fruits.pop();
// fruits.push("Mango");
// console.log(fruits);
// (shift--> remove, unshift--> add ) --->  first element
// fruits.shift();
// fruits.unshift("mango");
// console.log(fruits);

// const myGirls = ["Cecilie", "Lone"];
// const myBoys = ["Emil", "Tobias", "Linus"];

// const x = myGirls.concat(myBoys)
// console.log(x);
// console.log(myBoys);
// const myArray = ["Emil", "Tobias", "Linus"];
// const myChildren = myArray.concat(["Peter", "jjjj"]); 
// console.log(myChildren)

// const myArr = [[1,2],[3,4],[5,6]];

// const newArr = myArr.flat();
// console.log(newArr)

// flat map

// let fruits = ["Banana", "Orange", "Apple", "Mango"];
// fruits.splice(1, 2, "lemon");
// // console.log(fruits.splice(1,0, "lemon")) // return remove
// console.log(fruits);

// let newFruits = fruits.toSpliced(1, 2, "lemon"); // new array
// console.log(fruits)
// console.log(newFruits)
// let part = fruits.slice(0, 2);
// console.log(part)
// console.log(fruits)

// let x = 50;
// console.log(typeof(x));
// let y = x.toString();
// console.log(typeof(y));
//////////////////////////////////////////////
// looping
// console.log("mai");
// console.log("mai");
// console.log("mai");
// console.log("mai");
// console.log("mai");
// console.log("mai");
// for(intial; condition; step){

// }
// for(let i = 1; i <= 6; i++){
//     console.log("mai"); // 6 times
// }

// for(let i = 1; i<= 12; i+=2){
//     console.log("mai"); // 6 times
// }

// for(let i = 20; i>= 15; i-- ){
//     console.log("mai");
// }
// no of iteration
/////////////////////////////////////////
// while loop
// intial value;
// while(condition){
//     code; 
//     step ;
// }
// let i = 1;
// while(i <= 6){
//     console.log("mai");
//     i++;
// }
// let fname= prompt("enter your name");
// while(fname === ""){
//     fname = prompt("enter your name");
// }

// do while
// intial;
// do{
//     code;
//     step ;
// }
// while(condition)
// let i = 0;
// do{
//     console.log("mai");
//     i++; //1
// }
// while(i > 1)

/////////////////////////////////////////
// looping in array
// let fruits = ["apple", "banana", "orange", "Mango", "banana"];
// // fruits[0]+=" fruit";
// // fruits[1]+=" fruit";
// // fruits[2]+=" fruit";
// // fruits[3]+=" fruit";
// // fruits[4]+=" fruit";
// // console.log(fruits);
// for(let i = 0; i< fruits.length; i++){
//     fruits[i]+=" fruit";
// }
// console.log(fruits);

// let numbers = [11, 25, 30, 48, 58, 67];
// let len = numbers.length;

// for(let i = 0; i< len ; i++){
//     if( i === 3){
//         // continue; // current iteration
//         // break; //  from loop
//     }
//     console.log(numbers[i]);
// }

// foreach
// let fruits = ["apple", "banana", "orange", "Mango", "banana"];
// fruits[0]
// fruits.forEach(test);
// function test(element, index, array){
//     array[index] = element + " fruit";
//     if(index === 2){
//         // continue or break --> error
//     }
// }
// console.log(fruits.forEach(test)); // undefined


// let fruits = ["apple", "banana", "orange", "Mango", "banana"];
// fruits.map(test);
// function test(element, index, array){
//     array[index] = element + " fruit";
//     // return "yes";
// }
// console.log(fruits);
// ---------------------------------------------------------------
// object => literal
let myLap = {
    //properties key(unique) : value
    color: "black",
    brand: "dell",
    code: 123456,
    // code: 333333, // override
    // method key: function
    // open: function(x){
    //     let text = `color lap is ${x}`;
    //     return text;
    // }
    open: function(){
        let text = `color lap is ${this.color}`;
        // let text = `color lap is ${color}`;
        return text;
    },
    close: function(){
        console.log(this.open()); // this ==> current object
        console.log("close")
    }
}
// myLap.color = "red";    // change
// myLap.id = 12345678922; // add element
// // console.log(myLap["code"]);
// console.log(myLap);
// console.log(myLap.open("green"));
// myLap.close();

//////////////////////////////////////////////
// number method
// isFinite , isInteger , isSafeInt , isNaN --> true, false 
// Number ,  parent, parseFloat
let text = "1235466"; // numeric string --> convert number

// console.log(Number(true));
// console.log(Number(false));
// console.log(Number("10"));
// console.log(Number("  10"));
// console.log(Number("10  "));
// console.log(Number(" 10  "));
// console.log(Number("10.33"));
// console.log(Number("10,33")); // NaN
// console.log(Number("10 33")); // NaN
// console.log(Number("John")); // NAN

// console.log(parseInt(true)); //NAN
// console.log(parseInt(false));//NAN
// console.log(parseInt("10"));
// console.log(parseInt("  10"));
// console.log(parseInt("10  "));
// console.log(parseInt(" 10  "));
// console.log(parseInt("10.33"));
// console.log(parseInt("10,33")); // 10
// console.log(parseInt("10 33")); // 10
// console.log(parseInt("John")); // NAN

console.log(parseFloat(true)); //NAN
console.log(parseFloat(false));//NAN
console.log(parseFloat("10"));
console.log(parseFloat("  10"));
console.log(parseFloat("10  "));
console.log(parseFloat(" 10  "));
console.log(parseFloat("10.33")); // 10.33
console.log(parseFloat("10,33")); // 10
console.log(parseFloat("10 33")); // 10
console.log(parseFloat("John")); // NAN
























