// Arthimetic operators
// let x = 5;
// console.log(x++)
// console.log(x)
// console.log(++x)
// console.log(3**2)
// assignment operators
// let x = 7;
// // x = x+3;
// // x+=3
// // console.log(x)
// let y = x; // by value not reference
// console.log(y)
// x+=4; //11
// console.log(y)
// logical operators
// console.log(5>3 && 6>10)
// console.log(5<3 || 6>10)
// let x =7;
// let y = 7;
// console.log(!(x === y))
// let x = null;
// let y="student";
// let result =x || y;
// let result =x ?? y;
// console.log(result)
/////////////////////////////////////////////////////////
// conditional statment
// if(condition){
//     result
// }
// let type="user"
// if(type ==="admin"){
//     console.log("admin")
// }else{
//     console.log("other")
// }
// let temp = 10;
// if(temp < 0){
//     console.log("very cold")
// }else if(temp > 0 && temp <= 10){
//     console.log("cold");
// }else if(temp >10 && temp <=20){
//     console.log("warm")
 
// }else{
//     console.log("hot")
// }
//switch case
// let type="wqdswqs";
// switch(type){
//     case "admin":
//         console.log("admin");
//         break;
//     case "supplier":
//     case "user":
//         console.log("user");
//         break;
//     case "superAdmin":
//         console.log("superAdmin");
//         break;
//     default:
//         console.log("error typing")
// }
// nested if
// let fname="omar";
// let age = 10;
 
// if(fname === "omar"){
//     if(age === 20){
//         console.log("you are user")
//     }else if(age===30){
//         console.log(".....");
//     }
//     else{
//         console.log("no")
//     }
// }else{
//     console.log("you aren`t user")
// }
// switch(age){
//     case 10:
//         console.log("yes")
// }
// let x = 10;
// let y = 10;
// let z = 10;
// let m = 10;
// let n = 10;

// let percentage = ((x+y+z+m+n)/100)*100;
// if(percentage >= 90){ //100---> 90
//     console.log("grade A")
// // }else if(percentage >= 80 && percentage < 90 ){//90-->80
// }else if(percentage >= 80){
//     console.log("grade B")
// } else if(percentage >= 70 && percentage < 80 ){
//     console.log("grade c")
// } else if(percentage >= 60 && percentage < 70 ){
//     console.log("grade d")
// } else if(percentage >= 40 && percentage < 60 ){
//     console.log("grade e")
// } else{
//     console.log("grade f")
// }
// ternary operator
// condition ? <expression if true> : <expression if false>
// let type = "user";
// // if(type ==="admin"){
// //     console.log("admin")
// // }
// (type === "admin") ? console.log("yes") : console.log("no");
// (type === "admin") ? console.log("yes") : null;
///////////////////////////////////////////////////
// function => block of code
// 1) function no i/p , no o/p
// myFunction(); // hoisting
// function myFunction(){
//     console.log("function");
// }

// myFunction();
// myFunction();
// myFunction();
// myFunction();
// myFunction();

// 2) i/p, no o/ps
// let fname="mai";
// let id = 235;

// function printMsg(x, y){ // paremeters => decleration
//     console.log(`hello ${x}, your id is ${y}`);
//     // return undefined
// }
// printMsg("ahmed", 200);
// printMsg( fname, id); // arguments => invocation
// 3)  i/ps, o/ps
// function sum(num1, num2){
//     let msg = "hello"
//     console.log(msg);
//     return num1 + num2 ;
//     // console.log(num1 +num2)
// }
// sum(7, 3)
// console.log(sum(2, 5));
// let result = sum(2 , 6);
// result+= 10;
// console.log(result)

// 4) noi/ps , o/ps
// function test(){
//     return "test blablabla";
// }
// // let x = test();
// console.log(test())
// console.log(test)

// default parameters
// function sum(y , z=0, x=1){
//     return x + y + z;
// }
// console.log(sum(5, 3, 2));
// console.log(sum(5, 3));
// console.log(sum(5));

//////////////////////////////////////////////////////
// rest parameter 

// function sum(x, y, z, o=2){
//     console.log(arguments.length)
// }
// // console.log(typeof(sum)); // function, object
// sum(3,4, 5)
// function sum(...args){ // array
//     console.log(args);
// }
// sum(8,52, 9, 778)


////////////////////////////////////////
// invocation types
// 1) by name
// 2) self invocation 
// (function(){console.log("yes")})();
// 3)event --> document
////////////////////////////////////
// function expression  => prevent hoisting
// let x = function test(){
//     return ("test")
// }
// console.log(x());
// console.log(x(" mai"));
// let x = function(g){ //annonymous function
//     return ("test" + g)
// }

// arrow function ==> short hand function expression , prevent hoisting, this
// let x = (g)=> "test" + g;
// console.log(x(" mai"));
// scoping (global, local ,block)
// 1) any variable decleare with(let, var, const) in global scope can access in any scope
// const x = 8, y = 10, z = 12;
// // global scope
// console.log(x, y,z)
// function testScope(){
//     //local scope
//     console.log(x, y,z);
// }
// testScope();
// if( 5 === 5){
//     // block scope
//     console.log(x, y, z);
// }
//2) any decleration varible by(var, let, const) can access in it`s scope only

// function testScope(){
//     let x = 8;
//     console.log(x);
//     return x;
// }
// // console.log(x); 
// let num = testScope();
// console.log(num);
// if(true){
//     console.log(x);
// }
// 3) any decleration varible by(let, const) can access in it`s scope only, but var can access in global or local scope

// if(true){
//     var x = 5;
//     let y = 6;
//     const z = 7;

// }

// console.log(x) // 5
// console.log(y) // error
// console.log(z) //error
// function testScope(){
//     // console.log(x) //5
//     // console.log(y) //error
//     console.log(z) //error
// }
// testScope();
// let prec = 95;
// let grade= "your grade is ";
// if(prec >= 90){
//     grade += "grade A";
// }

// console.log(grade)

// --------------------------------------------------------------------
// recursive function
// 8 76543210
// function countDown(number) {
//     if(number >= 0){
//         console.log(number); // 9 8 .... 0
//         return countDown(number-1); // countDown(-1)
//     }
// }
// countDown(10)
// function countDown(number){
//     if(number < 0){
//         return;
//     }
//     console.log(number);
//     countDown(--number);
// }
// countDown(10)

// countUp(2) ---> 20
// scoping advanced ex
// function test(){
//     let x = 100;
//     if(true){
//         console.log(x);//1
//     }
//     console.log(x);//2
//     function test2(){
//         console.log(x);//3
//     }
//     test2();
// }
// test()
/////////////////////////////////
// callback function
function getUser(x){
    let name = "ahmed";
    x(name);
}

getUser(helloMsg);

function helloMsg(name){
    console.log(`hello, ${name}`);
} 



















