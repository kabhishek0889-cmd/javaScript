// let student = {
//     name:"Abhishek",
//     rollno:2,
//     subject:["maths","english"]
// }
// let {subject,name,rollno}= student
// console.log(subject);

// let student = {
//     name:"Abhishek",
//     rollno:2,
//     subject:["maths","english"]
// }
// let {subject, ...hello}= student
// console.log(hello);

// rename
// let student = {
//     name:"Abhishek",
//     rollno:2,
//     subject:["maths","english"]
// }
// let {subject:abhishek, ...hello}= student
// console.log(abhishek);

// add two object using rest operation;
// let obj1 = {
//     name:"nishant",
//     phone:74656374674,
// }

// let obj2 = {
//     address:"india",
//     adharcard: 475757686949,
//     name:"yash",
// }

// let obj3 = {...obj1 , ...obj2};
// console.log(obj3);

// update in array and object;
// const arr = [1,2,3,4,5,7,9];
// arr[1] = "updated";
// console.log(arr);

// let obj = {
//     name:"nishant",
//     rollno:345,

// }
// obj = {
//     add:"gfhfg",

// }
// console.log(obj)

// const obj = {
//     name:"nishant",
//     rollno:345,

// }
// obj.name = "abhishek"
// console.log(obj)


// const obj = {
//     name:"nishant",
//     rollno:345,
//     address:null,

// }
// obj.name = "abhishek"
// console.log(obj.address)

// let arr1 = [1,3,4,6,2];
// arr1.shift();
// console.log(arr1);

// let arr1 = [1,3,4,6,2];
// arr1.splice(3,0,"hello");
// console.log(arr1);

// let arr1 = [1,3,4,6,2];

// let trmarr = arr1.slice(1,4);
// console.log(trmarr);

// let arr1 = [1,3,4,6,2];
// let res = arr1.find((value) => {
//     return value ==3;
// })
// console.log(res)

// let arr1 = [1,3,4,6,2,[3,4,6,[7,4,5,6,7,4]]];

// console.log(arr1.flat(Infinity));

// let arr1 = [1,3,4,6,2];

// let arrcopy = arr1;
// arrcopy.pop()
// console.log("arr1:" ,arr1);
// console.log("arrcopy:" ,arrcopy);

// MAP EXAMPLE

// let originalprice = [234,567,890,45,678];
 // let discountPrice = [];
// const discountPrice = originalprice.map((value) =>{
//     return value*0.9;
// })
// console.log(discountPrice);

// let student = [
//     {
//         name:"abhishek",
//         marks : 45,
//     },
//     {
//         name:"abhi",
//         marks:43,
//     },
//     {
//         name:"arya",
//         marks:47,    
//     }
// ]
// console.log(student)

// let studentName = [];
// student.forEach((value) =>{
//     studentName.push(value.name);
// })
// console.log(studentName);

// const studentName = student.map((student) => student.name);
// const studentName = student.map((student) => student.marks);
// console.log(studentName);

// let boostedMarks = student.map((student) =>{
//     return{...student,marks:student.marks+10};
// })
// console.log(boostedMarks);


let students = [
    {
        name:"abhishek",
        marks : 45,
    },
    {
        name:"abhi",
        marks:23,
    },
    {
        name:"arya",
        marks:27,    
    }
]
// console.log(students)

// let failestudent = [];
// students.forEach((student) =>{
//     if(student.marks < 33){
//         failestudent.push(student)
//     }
// })

// console.log(failestudent);

// chaining concept
// const failedstudent = students.filter((student)=> student.marks<33).map((student)=> student.name);
// console.log(failedstudent);


let marks = [34,5,66,7,54,23,34];
let totalmarks = 0;
marks.forEach((marks) => totalmarks += marks);
console.log(totalmarks);