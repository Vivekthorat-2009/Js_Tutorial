//fetch API

//understanding Terms

//1) AJAX is Asynchronous js & xml
//2)JSON is javascript obejct notation
//json()method: is asynch funct return promise input json,output javascipt object

const URL ="https://catfact.ninja/docs?api-docs.json/fACTS";
const  factpara =  document.querySelector("#fact");
const btn =document.querySelector("#getfact");

const getFacts=async ()=>{
    console.log("getting data");
    let response=await fetch(URL);  //get request
    console.log(response);
    let data = await response.json();
    //console.log(data.info.title);
    factpara.innerText=data.info.title;
};
btn.addEventListener("click",getFacts);

//here fetch api provide an interface fro fetching(sending/recieving data)
//it uses request and Responce object
// learn http request and response code 
