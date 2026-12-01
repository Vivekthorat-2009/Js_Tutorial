//first search element by id 
        let heading =document.getElementById("heading ");
        console.dir("ID isequal to",heading);
        // console.log("ID isequal to",id);
//-------------------------------------------------
// search element by class

        let headings=document.getElementsByClassName("heading");
        // console.log(headings);
        console.dir(headings);
//---------------------------------------------------
//search element by Tags
         let paragraph=document.getElementsByTagName("p");
        console.dir(paragraph);


//------------------------------------------------------

//   USING QUERY SELECTOR 

// for 1 st element 
        let element1=document.querySelector("p");
        console.dir(element1);

// for all element 
        let all_element=document.querySelectorAll("p");
        console.dir(all_element);

// for element by class   (   use   .   (dot )    )  
 
        let class_element = document.querySelectorAll(".heading");
        console.dir(class_element);

//  for element by ID    (  use # )

        let tag_element = document.querySelector("#heading");  
        console.dir(tag_element);
 

// search element in console of browser by div.innerText and div.innerHTML for tags /html code 
let div =document.querySelector("div");
 console.dir(div);
        
 // aslo do div.innerText ="  abcd";  ==changes html code in runtime on browser in console
 
 //textContent = returns hidden text on console

//+++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
 // attribute
//to get attribute we use getAttribute 
let para = document.querySelector("p");         //we get paragraph class name by this tag 
console.log(para.getAttribute("class"));        //for all paragraph and other tag except <div> tag

// for div tag

let div_idname=div.getAttribute("id");          // here we get id of div tag by this type .
console.log(div_idname);                        // same for name attribute.

// to set attribute from existing to new value we use

//let para = document.querySelector("p");   
console.log(para.setAttribute("abc","Intro")); 
//   here in console it will show undefined but in element it is been done

// now acccess style element
let divtag = document.querySelector("div");
// to change background color we use
divtag.style.backgroundColor="green";   //here background color is been change 
// same for font size
divtag.style.fontSize="20px";
div.innerText="hello this is vivek thorat";  // this is also included in it 
//-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=