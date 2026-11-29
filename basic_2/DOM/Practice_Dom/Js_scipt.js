 let divs = document.querySelectorAll(".box");
 console.log(divs);
// div[0].innerText = "vivek";
// div[1].innerText= "Kailas";
// div[2].innerText= "Thorat";

// or use LOOP 

let index=1;
for(div of divs){
    div.innerText=`abcde ${index} `;
    index++;
}
