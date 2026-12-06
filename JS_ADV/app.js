console.log("one");     //this is example of synchronous 
console.log("two");
console.log("three");

// function hello(){
//     console.log("hello i am smart");
// }

// setTimeout(hello,4000);  // 2sec=2000milisecond
//or
// setTimeout(
// ()=>{
//     console.log("hello i am herrro ");
// },3600

// asynchronous example
console.log("4");
console.log("5");
setTimeout(
()=>{
    console.log("hello i am herrro ");
},3600

);
console.log("6");
console.log("7");
//here all statement will ,print and after timout at last fun will load


// Callback-callback is the funct passed as an argument to another funct
function sum(a,b){
    console.log(a+b);
}
function calculator(a,b,sumCallback){
    sumCallback(a,b);
}
calculator(1,2,sum);    //we dont use sum() no parenthesis


// now problem arise in callback is follows
///callback hell-condition were there are nested callback
//nesting = multiple if else or loop in loop etc
