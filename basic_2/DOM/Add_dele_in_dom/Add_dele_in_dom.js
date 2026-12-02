 //1. create element and then to add 
        let newbutn=document.createElement("button");   // create but will not display in screen   
        newbutn.innerText="click here";
        console.log(newbutn);
    // Now to add element in page --button will apppear on screeen now
        let div=document.querySelector("div");
        div.append(newbutn); //  add at end of div
        div.prepend(newbutn); // add at starting of div  
        //div.before(newbutn); // just before div 
        //div.after()// same after end of div
        
        // if i want it to access it after paragraph i will us p instead of div 


            let newhead =document.createElement("h1");
            newhead.innerHTML="<i> hi i am vivek thorat ";
            document.querySelector("body").prepend(newhead);// new  method 




            //2. to delete a element 
            let para=document.querySelector("p");
            para.remove();

            //newbutn.remove();


            
            //same method like append child and remove.child