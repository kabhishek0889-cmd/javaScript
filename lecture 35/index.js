// function example scope

// function hello(){
//     let state = "up";
//     console.log(state);
//     var productName = "laptop";
// }
// hello();
// console.log(state);
// console.log(productName);

// block example

// if(true){
//     let mobile = "iphone";
//     console.log(mobile);
// }
// console.log(mobile);

// for(var i=0; i<5; i++){
//     // console.log(i);
// }
// console.log(i);


// function counter(){
//     let count = 0;
//     count = count + 1;
//     console.log(count);
// }
// counter();
// counter();

// let count = 0;
// function counter(){
//     // let count = 0; 
//     count = count + 1;
//     console.log(count);
// }
// counter();
// counter();

// hoisting
// console.log(a);
// let a = 10;

// addnum();
// function addnum(){
//     console.log("hello");
// }


// var x = 10;
// function test(){
//     console.log(x);
//     var x = 4;
// }
// test();

// let city = "New York";
// function printcity(){
//     console.log(city);
    
// }

// function random(fn){
//     let city = "Los Angeles";
//     fn();
// }

// random(printcity);


function random(fn){
    let city = "patna";
    function printcity(){
        console.log(city);
    }
    return printcity;
}
let printcity = random();
printcity();


