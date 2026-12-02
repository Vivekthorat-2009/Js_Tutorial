let button1=document.querySelector("#b1");
//    let a =0;
// button1.onclick = (evt) => {       // here evt is event object 
//     // console.log(evt);
//     // console.log(evt.type);
//     //   console.log(evt.target);
//     //     console.log(evt.clientX,evt.clientY);
//     console.log("button1 has click")
//     a++;
//     console.log("buttpn click=",a)
// }
// let div=document.querySelector("div");
// div.onmouseover=()=>{
//     console.log("you are inside div")
// }

//js script have only one event 

// Event Listner have many event
//Node.addEventListner(event,callback)
button1.addEventListener("click",()=>{
    console.log("button was click func1");
});
button1.addEventListener("click",()=>{
    console.log("button was click func 2");
});
button1.addEventListener("click",()=>{
    console.log("button was click func 3");
});
let fun4=()=>{
    console.log("button was click func 4");
};
button1.addEventListener("click",()=>{
    console.log(fun4);
});



// to remove 
// button1.removeEventListener("click",fun4);