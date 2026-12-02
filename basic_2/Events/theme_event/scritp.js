let button1=document.querySelector("#b1");
let cuurent_mode="light";//or dark
let body=document.querySelector("body")
button1.addEventListener("click",()=>{
if(cuurent_mode==="light"){
     cuurent_mode="dark";
     body.classList.add("dark");
     body.classList.remove("light");
    
}
else{
    cuurent_mode="light";
    body.classList.add("light");
    body.classList.remove("dark");
}
console.log(cuurent_mode);

})

