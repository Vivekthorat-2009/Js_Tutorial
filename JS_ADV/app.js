

// console.log("one");     //this is example of synchronous 
// console.log("two");
// console.log("three");

// // function hello(){
// //     console.log("hello i am smart");
// // }

// // setTimeout(hello,4000);  // 2sec=2000milisecond
// //or
// // setTimeout(
// // ()=>{
// //     console.log("hello i am herrro ");
// // },3600

// // asynchronous example
// console.log("4");
// console.log("5");
// setTimeout(
// ()=>{
//     console.log("hello i am herrro ");
// },3600

// );
// console.log("6");
// console.log("7");
// //here all statement will ,print and after timout at last fun will load


// // Callback-callback is the funct passed as an argument to another funct
// function sum(a,b){
//     console.log(a+b);
// }
// function calculator(a,b,sumCallback){
//     sumCallback(a,b);
// }
// calculator(1,2,sum);    //we dont use sum() no parenthesis


// // now problem arise in nested callback is follows
// ///callback hell-condition were there are nested callback
// //nesting = multiple if else or loop in loop etc

// function getdata(dataId){
//   setTimeout(()=>{
//       console.log("data",dataId);
//   },2000);

// }

// getdata(1);
// getdata(2);
// getdata(3);
// //prints All 123 after 2 sec
// //if we want to wait for 2 sec and then print 1,wait 2sec then 2 ..
// function getdata1(dataId1,getNextData1){
//   setTimeout(()=>{
//       console.log("data",dataId1);
//       if(getNextData1){
//         getNextData1();
//       }
      
//   },2000);

// }
// getdata1(1,()=>{
//     console.log("gettinng data 2...")
//     getdata(2,()=>{
//         console.log("gettinng data 3...")
//         getdata(3,()=>{
//             console.log("gettinng data 4...")
//             getdata(4)
//         })
//     })
// });
// //above is very complex syntax and example
// //as it is just basic one
// //this example is called as nested callback (callback hell)

// //to solve callback hell there is promises


// //promises
// // a code eventually completion of task
// //promises is object in javascript

// //syntax:
// // let promise=new promise((Resolve,reject)=>{...})


let promise= new Promise((resolve, reject) => {
    console.log("hello promise");
    resolve("success"); //created by js 
    reject("some error occur")
})

// state of promise
// -pending
// -fulfilled(resolved)
// -rejected

//it is used when we send request to API and it send us response in form of promise
// function getdata1(dataId1,getNextData1){
//     return new Promise((resolve ,  reject)=>{
//       setTimeout(()=>{
//       console.log("data",dataId1);
//       resolve("success");
//       if(getNextData1){
//         getNextData1();
//     }
//       },2000);
//     })}


    //if promise it fullfilled then  we use promise.then()
    //if promise is rejected then  we use promise.catch()
  
const getpromise=()=>{
    return new Promise((resolve, reject) => {
        console.log("i am promise");
        resolve("success");
        //reject("error");   
        //if there is error  then no below function is printed

    })
}
let promise1 =getpromise();
promise1.then(()=>{  //here we can  use .catch() if there is reject or error
    console.log("proimise fullfiles");
})