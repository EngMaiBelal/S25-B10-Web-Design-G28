// let x = {
//     fname: "ahmed",
//     age: 20,
//     speak: function(){
//         console.log("nnn");
//     }
// }
// console.log(x.age);
// x.speak();

// let text = "hello"
// let text2= new String("osama");
// console.log(typeof(text))
// console.log(typeof(text2))
/////////////////////////////////////////////////////
// oop => object oriented programming 
// style of coding 
// organize code, reduce repeation, easy maintance
// class => blueprint code
// object => instance of class
// principle oop
// 1) inhertiance
// 2) encapsulation => add security layer properties in class
// 3) polymorphism => methods do the same task have the same name (override in inheritance)
// 4) abstraction
// SOLID principle => help me corect oop




// class User{
//     type = "user";
//     fname = "omar";
//     email = "omar@gmail.com";
//     login(){
//         console.log("login user")
//     }
// }
// let user1 = new User;
// console.log(user1.email)
// user1.fname = "osama";
// console.log(user1.fname)

// let user2 = new User;
// console.log(user2.fname)

// class User{
//     type = "user";
//     // fname;
//     // email;
//     constructor(x, y){
//         this.fname = x;
//         this.email = y;
//     }
//     login(){
//         console.log("login user")
//     }
// }
// let user1 = new User("ahmed", "ahmed@gmail.com");
// console.log(user1.fname);

// 1) inhertiance
// reduce code , repeation, easy to maintance 
// user, admin , superadmin
class User{
    constructor(x, y, z){
        this.fname = x;
        this.email = y;
        this.password = z;
    }
    static updateProfile(){
        console.log("update profile")
    }
    deleteProfile(){
        console.log("delete profile")
    }
}
class Admin extends User{
    // code;
    constructor(fname, email, password, code){
        super(fname, email, password);
        this.code = code;
    }
    
    deleteUser(){
        console.log("delete user");
    }
    deleteProfile(){ // override => 
        console.log("delete profile admin")
    }
}

// class SuperAdmin extends Admin{
//     // delete user
//     deleteAdmin(){
//         console.log("delete admin");
//     }
 
// }
// let newAdmin = new Admin("noor", "noor@gmail.com", "66666", 255)
// console.log(newAdmin.code);
// newAdmin.updateProfile();
// newAdmin.deleteProfile();
// newAdmin.deleteUser()
User.updateProfile();
//  let newUser = new User("omar", "omar@gmail.com", "12345")
// newUser.updateProfile();
// newUser.deleteUser();


// circle, rectangle , square => area, perimeter
// function test(x){
//     console.log("no")

// }
// function test(){
//     console.log("ok")
// }
// test();

//////////////////////////////////////////////////
// 3 levels
// back layer layer developer
// localStorage.setItem("color", "green")
// // localStorage.colr = "kjj"

// encapsulation
// accessmodifier
// puplic , private , protected
// class User{
//     #type = "kk";
//     // getType(){
//     //     return this.#type;
//     // }
//     // setType(x){
//     //     this.#type = x;
//     // }
//     get ty(){
//         return this.#type;
//     }
//     set ty(x){
//         this.#type = x;
//     }
// }

// let x = new User();
// // x.setType("user")
// // console.log(x.getType());
// x.ty = "admin";
// console.log(x.ty);

// abstruction 
// abstract class Person{
//     // properties -->without  intialization
//     // methods -> without implementaion
//     email;
//     name;
//     password;
//     updateProfile();
//     deletProfile();
// }
// interface
// User, admin extends person 
// JavaScript Developer Roadmap: Step by step guide to learn JavaScript
// if(....){

    console.log("hello")
// }
console.log("ahmed")








