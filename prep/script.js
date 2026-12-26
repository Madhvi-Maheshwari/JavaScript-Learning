// javascript - > synchronous , single threaded  , just in time(jit) , dynamic language (anything)
// console.log("hello");


//variables :-> container to store data ; scope-(boundries)
// types  :  1. let - >block scope  -boundries set hoti   can not redeclare can be reassigned 
//           2.const -> block scope --boundries set hoti h can not reassign or redeclare
//           3.var ->global scope can be redeclare and reassigned but use less

//  let amnt = 5000;
//  amnt=500
//  console.log(amnt);


// const name="pol";
// console.log(name);

// var t = 67;
// var t=23;
// console.log(t);


//scoping
// {
//     let tab=39;
//     console.log(tab);
// }


// {
//     const nam= "hjd";
//     console.log(nam);
    
// }
// {
//     var a=0;

// }
// console.log(a);


//data types - > type of data
//1.primitive -> 1.string - "ygsh"
//               2.Number - 64,6,74,323
//               3.Boolean - true/false
//              4.null - null (blank)
//              5.undefined - define nhi hua
//              6.symbol - uniqueness
//              7.BigInt - 21736784737n
//2.non primitive / reference  -> 1.array
//                                  2.object
//                              3.functions
//                              4.set
//                              5.Map


// let container = "hello hyy kaise ho";
// console.log(container);

// let data = 68;
// console.log(data);

// data = 68n;
// console.log(data);


// container=true;
// console.log(container);

// container = null;
// console.log(null);

// container = undefined;
// console.log(container);

// container = Symbol("name");
// console.log(container);


//aray - [2,"madhvi" , 673,'c' , [] , {},null] heterogenous 

// let arr  = ["pawan",46,'c'];
// console.log(arr);

//obj {key:value , key:value,key:value} 

// let obj1 = {
//     name:"madhvi",
//     age:56,
//     house:384
// };
// let obj2 = {
//     name:"maddhu",
//     age:52,
//     house:364
// };
// let obj = [obj1,obj2];
// console.log(obj);
// console.log(obj1.age,obj1.house);
// console.log(obj[0].age);

//update/read---
// obj1.age= 78;
// console.log(obj1);
// console.log(obj[0].age);

//spread operator - ... - only values copy hoti h aur naya obj create hota h new address pe
// let obj3 = {...obj1};
// console.log(obj3);



//operators 
//1.arithmetic -> + , - ,* , / , % , **(pow) , --
//2.assignment -> =,+=,-=,*= , /= , %= , **=
//comparison -> ==,=== , !=,!==,<,>,<=,>=
//logical -> && ,|| , !
//ternary -> (?:)


//string+int = concat (string)
//string-int=int(minus perform)
//NaN - not a number which is a number
//a**b a ki power b

// == compare only content
// == compare datatype with content



//falsy value ->  false , 0,0n,"",NaN,null,undefined,document.all
//truthy values - > all values except falsy values

//ternary operator
// false?console.log("hey"):console.log("bye");



//Functions - a reusable block of code that can write once and use many times by it's name it takes input as parameters perform a task and returns the result

// function greet(parameters){
//     console.log("Good morninggg!!!");
    
// }
// greet(arguments);

//types of functions 1. function expression -es-5
//                     2.function statements-es-5
//                     3.anonymous function-es-5
//                     4.arrow function -es-6

//1.exepression function
//function add(a,b){
//      console.log(a+b);
//}

//2.function statement  - refernce /heap memory
// const sum = function(a,b){
//     console.log(a+b);   
// }



//3.anonymous
// function(){
//     console.log("heyy...");   
// }



//4.arrow funtion - fat arrow function

// let abc = ()=>{
//     console.log("abc executed..");   
// }
// abc();


//return in functions
// let checkEligibility = (age) =>{
//     if(age>=18){
//         return "eligible for vote";
//     }else{
//         return "not eligible for vote";
//     }
// }
// console.log(checkEligibility(46));

 
//loops - a loop repeats the same code again and again. It keeps running until a condition tells it to stop
//1.for loop -  jb hume sb pta hota h 

// for(start;condition;end||change){

// }
//ex -
// let arr=["ravi","yash","tanishk","madhvi","nishu"];
// for(let i=0;i<arr.length;i++){
//     console.log(arr[i]);
    
// }


//2.while loop  -- jb hume end nhi pta hota

// let i=0;
// while(i<arr.length){
//     console.log(arr[i]);
//     i++;
// }

// do while - ek brr toh code chlega hi
// let i=11;
// do{
//     console.log("hello");
//     i++; 
// }while(i<9);


//break , continue


//functions -  higher order function , rest operator
//1. higher order function  - aise functions jo apne parameter or return kre functions unhe hum HOF khte h
// let abc = () =>{
//     return ()=>{
//         console.log("hello");
        
//     };
// }
// let res = abc();
// res();
//here abc() is higher order function

// let abc =(a)=>{
//     a();
// }
// abc(()=>{console.log("function as an argument");
// })
//here also abc is higher order function
// callback function - wps call krna means function passed as an argument called callback function

//2.rest operator - 
// let abc =(a,b,...rest)=>{
//     console.log(a,b,...rest);
//     console.log(a,b,rest);
    
// }
// abc(34,53,567,35,"hello");



//array methods
const users = [
    { name: "Rahul", age: 22 },
    { name: "Priya", age: 21 },
    { name: "Amit", age: 24 },
    { name: "Sneha", age: 23 },
    { name: "Rohit", age: 25 },
    { name: "Anjali", age: 20 },
    { name: "Vikas", age: 26 },
    { name: "Neha", age: 22 },
    { name: "Karan", age: 27 },
    { name: "Pooja", age: 21 }
];
//1.forEach() :  aisaa higher order method jo kch return nhi krta

// users.forEach((val)=>{
//     console.log(val);
// })

// let res = users.forEach((val)=>{
//     return val;
// })
// console.log(res); // returned undefined bec. foreach kch return nhi krta

//2.map : retur array of same length
// let res = users.map((val)=>{return val.name;
// });
// console.log(res);

//3.filter : filteration krna such as remove ,trim and change according to condition
// let res = users.filter((val)=>{
//     return val.name!=="Rohit" ;  //true or false pe kaam krta h filter
// })
// console.log(res);


//4.reduce
let numbers=[658,4773,47,7549,739];
// i.by for loop
//ii.
// let res = numbers.reduce((accumulator,val)=>{
//     return accumulator+val;
// },0) //0 is value of accumulator
// console.log(res);


// JS Execution Process : executes in browser 
//callstack - executes line by line : datastructure -LIFO but in js one by one executes : isiliye it is synchronous single threaded language


//clousers  - execute hone ke bdd bhi js mei hold rhti h
//clouser -  a clouser is a function that remembers the variables from the place where it was created , even after that outer function has finished

// let outer=()=>{
//     let a=90; //block scope
//     return ()=>{
//         console.log(a);
        
//     }
// }

// let res = outer();
// console.log(res);
// res();



//Asynchronous javascript
console.log("hey..");
let a=90;
console.log(a);

setTimeout(()=>{
    console.log("ok...");
    
},1000) // 1000 time in ms
let sum = () =>{
    console.log(63+36);
}
sum();

//asynchronous mei sidestack hota h jisme 2 queues hote h 1.priority queue-isme promise aate h 2.callback queue -  isme setTimeout aa gya is process handle krta h event loop- act as watchman
    














