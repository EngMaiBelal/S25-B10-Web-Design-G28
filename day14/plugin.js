// Dom
// function validatation(event){
//     event.preventDefault();
//     console.log(document.forms['register']['fname'].value)
//     // const fname = document.querySelector("input[name=fname]").value.trim();
//     // const lname = document.querySelector("input[name=lname]").value.trim();
//     // const email = document.querySelector("input[name=email]").value.trim();
//     // const password = document.querySelector("input[name=password]").value.trim();
//     // const REgxEmail = /[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,3}$/;
//     // let fnameFlag = false;
//     // let lnameFlag = false;
//     // let emailFlag = false;
//     // let passwordFlag = false;

//     // if(!(fname === "" || fname.length < 3 || fname.length > 20)){
//     //     fnameFlag = true;
//     // }
//     // if(email !== "" && REgxEmail.test(email)){
//     //     emailFlag = true;
//     // }
    
//     // if(fnameFlag === false){
//     //     event.preventDefault();
//     //     Swal.fire({
//     //         icon: "info",
//     //         title: "Wrong Name",
//     //         text: "you must enter atleast 3 letters"
//     //     });
//     //     validFname.innerHTML =`<span style="color:red">wrong name</span>`;
//     // }

//     // if( fnameFlag === false || emailFlag === false){
//     //     event.preventDefault();
//     //     // alert("wrong field");
//     // }
//      // if( fnameFlag === false || lnameFlag === false || emailFlag === false || passwordFlag === false){
//     //     event.preventDefault();
//     // }
// }
// https://sweetalert2.github.io/#usage

////////////////////////
// clone element
// const par = document.getElementById("mainPar");
// const btn = document.getElementById("copyBtn");
// let counter = 0;
// btn.addEventListener("click", function(){
//     let newPar = par.cloneNode(true);
//     let value = "name"+ counter;
//     newPar.setAttribute("id", value);
//     console.log(newPar);
//     document.body.append(newPar);
//     counter++;
// });
