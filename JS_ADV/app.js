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


// now problem arise in nested callback is follows
///callback hell-condition were there are nested callback
//nesting = multiple if else or loop in loop etc

function getdata(dataId){
  setTimeout(()=>{
      console.log("data",dataId);
  },2000);

}

getdata(1);
getdata(2);
getdata(3);
//prints All 123 after 2 sec
//if we want to wait for 2 sec and then print 1,wait 2sec then 2 ..
function getdata1(dataId1,getNextData1){
  setTimeout(()=>{
      console.log("data",dataId1);
      if(getNextData1){
        getNextData1();
      }
      
  },2000);

}
getdata1(1,()=>{
    getdata(2)
});