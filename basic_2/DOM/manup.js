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
 

// search element in console of browser by div.innerText
 let div =document.querySelector("div");
 console.dir(div);
        