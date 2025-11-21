// function addStorage(){
//     localStorage.setItem("color", "green");
//     localStorage.setItem("type", "user");
// }
// document.getElementById("demo").innerHTML = localStorage.getItem("color");
// function removeItem(){
//     localStorage.removeItem("type");
//     // localStorage.removeItem("color");
// }
// function clearStorage(){
//     localStorage.clear();
// }

function addStorage(){
    sessionStorage.setItem("color", "green");
    sessionStorage.setItem("type", "user");
}
// document.getElementById("demo").innerHTML = sessionStorage.getItem("color");
function removeItem(){
    sessionStorage.removeItem("type");
    // localStorage.removeItem("color");
}
function clearStorage(){
    sessionStorage.clear();
}