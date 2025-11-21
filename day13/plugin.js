// DOM => Document Object Model
// how to get an element in html
// const header = document.getElementById("main");
// const pars = document.getElementsByTagName("p"); // html collection
// const mainContent = document.getElementsByClassName("main-content"); // html collection
// const mainContent = document.querySelectorAll("div .main-content"); // Nodelist
// console.log(header);
// console.log(pars);
// console.log(mainContent[1]);
// console.log(pars[0]); 
// console.log(document.links[1])


// Change element in html
// 1) change content
// https://www.w3schools.com/jsref/prop_node_textcontent.asp
// const header = document.getElementById("main");
// header.innerHTML = "Noor ";
// document.getElementById("addH2").innerHTML = "     <h2>blablabla</h2>    ";
// console.log(document.getElementById("addH2").innerHTML );

// document.getElementById("addH2").innerText = `     <h2 style="color:red;">blablabla</h2>    `;
// console.log(document.getElementById("addH2").innerText)

// document.getElementById("addH2").textContent = `   Blablabla   `;
// console.log(document.getElementById("addH2").textContent);
//////////////////////////////////////////////////////////////////////
// 2) change attribute 
// let link = document.getElementById("first");
// link.href = "welcome.html";
// link.setAttribute("target", "_blank");
// link.setAttribute("test", "mai");
/////////////////////////////////////////////////////////////////////
//3) change style
// const header = document.getElementById("main");
// header.style.color = "red";
// header.style.fontSize ="60px";
// header.classList.add("active");
// header.classList.remove("active");
///////////////////////////////////////////////////////////////////
// 4) add and remove element in js
// let newPar = document.createElement("p");
// newPar.innerText = "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Nemo eius ratione eaque! Reprehenderit, ullam. Laboriosam cupiditate soluta repellendus provident non, aliquam quibusdam id qui delectus aperiam eum, esse inventore repellat.";
// newPar.setAttribute("id", "test");
// document.getElementById("addH2").appendChild(newPar); // last child
// document.getElementById("addH2").prepend(newPar); // first child
// document.getElementById("addH2").before(newPar); // previous sibling
// document.getElementById("addH2").after(newPar); // next sibling
// console.log(newPar);





///////////////////////////////////////////////////////////
// event

// let x = document.getElementById("btn");

// function convertContent(){
//     x.innerHTML = "Ahmed";
// }
// function changeStyle(){
//     x.style.color =" red ";
// }
/////////////////////////////////////////////
// let x = document.getElementById("btn");
// x.onclick = convertContent;

// function convertContent(){
//     x.innerHTML = "Ahmed";
// }

// x.onclick = function(){
//     x.innerHTML = "Ahmed";
// }
////////////////////////////////////////////////////////
// event listener

// let x = document.getElementById("btn");
// // x.addEventListener("click", convertContent)
// // function convertContent(){
// //     x.innerText = "omar";
// // }
// x.addEventListener("click", function(){
//     x.innerText = "omar";
// });
//////////////////////////////////

// let header = document.getElementById("main");
// let btn = document.getElementById("btn");
// btn.onclick = function(){
//     header.innerHTML = "hanen";
//     header.style.fontSize = "60px";
// }
// btn.ondblclick = function(){
//     header.style.backgroundColor= "black";
// }
// btn.onclick = function(){
//     header.style.color = "orange"; // override
// }
// btn.addEventListener("click", function(){
//     header.innerHTML = "hanen";
//     header.style.fontSize = "60px";
// });
// btn.addEventListener("click", function(){
//     header.style.color = "orange";
// });

















// ex --> add, relationship 
// form









