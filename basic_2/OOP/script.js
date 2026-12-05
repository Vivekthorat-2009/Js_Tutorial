//prototype is special property of object 
//if object&protoype have same method objects method  is been used
const emp={
    calcTx()
    {
        console.log("tax rate is 10% above 12lpa");

    },
};

const emp1={
    salary:45000,
};
const emp2={
    salary:405000,
    calcTx(){
        console.log("tax is 35%");  // now while using it will use this method not of prototype
    }
};
const emp3={
    salary:55000,
};
//inherited the characteristic form emp to emp1,emp2,emp3;
emp1.__proto__=emp;
emp2.__proto__=emp;
emp3.__proto__=emp;

// by using  class we will create Object
 // class is blue print
class Car{
    Car(){
        console.log("constructor invoke");
    }
    start(){
        console.log("car started");
    }
    stop(){
    console.log("car Stop");
    }
    setbrand(brand){            // Also use it in constructor 
        this.brandName=brand;   //can also give brand instead of  brandName;

    }
}

let c1=new Car();       //c1&c2 conatain same property as both have same class
let c2=new Car();
let c3=new Car();
c3.setbrand("B-M-W");
c1.start;
c1.stop;
//constructor in JS
// it invoke automatically when obj is there 
// if constructor is not present then method is autotmatically invoke
//---------syntax-------
//      class MyClass
//     { cosntructor(){ ..}
//       myMethod(){....}
//     }
//---------------------------------
//Inheritance in js
// transfer property from parent class to child class
// keyword use is "extends"
//  eg=
class parent{
    parent(){
        console.log("elder age")
    }
    hello(){
        console.log("helo ");
    }
}
class child extends parent{
constructor(){
    console.log("less in age ");
}
}
let obj=new child;
//if child and parent have same function it will use  child func
//also know as method over riding
//super keyword ==use to call constructor of parent class
//eg     

// class Person{
//     constructor(){
//         this.species="homo sapiens";
//     }
//     eat(){
//         console.log("eat");
//     }
// }
// class Engineer extends Person{
// constructor(branch){
//     super(); //to envoke parent class constructor
//     this.branch=branch;
// }
// work(){
//     console.log("solve problem ");
// }
// }
// let engObj=new Engineer("chemical eng");