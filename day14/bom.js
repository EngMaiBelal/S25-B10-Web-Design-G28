/////////////////////////////////////////////////
// BOM
// console.log(window.document.body)
// window object 
// console.log(window.innerWidth)
// console.log(window.innerHeight)
// document.getElementById("openBtn").onclick = function(){
//     window.open("welcome.html")
// }
// let newWindow;
// document.getElementById("openBtn").onclick = function() {
//   newWindow = window.open("welcome.html", "_blank", "toolbar=yes,scrollbars=yes,resizable=yes,top=500,left=500,width=400,height=400");
// }
// document.getElementById("closeBtn").onclick = function() {
//   newWindow.close();
// }
// document.getElementById("assignBtn").addEventListener("click", assignLink);
// function assignLink(){
//     console.log("ok")
//     // location.assign("https://www.google.com");
//     location.assign("welcome.html");
// }
// // document.getElementById("replaceBtn").addEventListener("click", replaceLink);
// // function replaceLink(){
// //     location.replace("https://www.google.com");
// // }

// function backFun(){
//     window.history.back();
// }
// function forwardFun(){
//     history.forward(); 
// }
// function goTwoStep(){
//     history.go(2);
// }




// console.log(window.innerWidth)
// console.log(window.screen.width)
// console.log(screen.availWidth)

// console.log(window.innerHeight)
// console.log(window.screen.height)
// console.log(screen.availHeight)
////////////////////////////////////////////
// timing
// setTimeout(function(){
//     console.log("test")
// }, 5000);

// const setTiming = document.getElementById("setTime");
// const clearTiming = document.getElementById("clearTime");
// let handler;
// let handler2;
// setTiming.addEventListener("click", function(){
//     handler = setTimeout(test, 5000, " ahmed", " omar");
//     handler2 = setTimeout(test2, 5000);
// })
// clearTiming.addEventListener("click", function(){
//     clearTimeout(handler);
// })

// function test(x , y){
//     console.log("test " + x + y)
// }
// function test2(){
//     alert("hello");
// }

// set interval
// setInterval(printMsg, 2000);
// function printMsg(){
//     console.log("ok");
// }
// let counter = 0;
// const div = document.getElementById("demo");

// function countUp(){
//     div.innerHTML = counter;
//     counter++;
//     if(counter > 100){
//       clearInterval(x);
//     }
// }

// let x = setInterval(countUp, 50);
// intersection observer

///////////////////////////////////////
// up button

const btnUp = document.getElementById("upBtn");
window.onscroll = function(){
    if(window.scrollY >= ((window.innerHeight)/2)){
        btnUp.style.display = "block";
    }else{
        btnUp.style.display = "none";
    }
}
btnUp.onclick = function(){
    window.scrollTo({
        left:0,
        top: 0,
        behavior: "smooth"
    })
}

// scrolly , scroll x , scrollto, scrollby
// storage , oop
// jquery, ajax, asyn, roadmap