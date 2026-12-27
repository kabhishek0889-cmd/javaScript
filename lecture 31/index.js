// for loop

// for(let i =0;i<10;i++){
//     console.log(i+1);
    
// }
// let num = 50;
// for(let i = 0;i<=num;i++){
//     console.log(i);
    
// }

// while loop

// let i = 1;
// while(i<5){
//     console.log(i);
//     i++;
// }


// do while loop

// let i = 0;

// do{
//     console.log(i);
//     i++;
// }
// while(i<5);


// for(let i =0;i<5;i++){

//     if(i==3){
//         break;
//     }
//     console.log(i);
    
// }

// for(let i =0;i<5;i++){

//     if(i==3){
//         continue;
//     }
//     console.log(i);
    
// }

// for(let i =0;i<5;i++){

//     if(i %2 !=0){
//         continue;
//     }
//     console.log(i);
    
// }

// for(let i = 1;i<=10;i++){
//     console.log(i*5);
// }

// function in js


// function totalmarks(){
//     console.log("hi");
// }
// totalmarks();
// function totalmarks( username,mathmarks,science ,sanskrit){
//     console.log( `${username} totalmarks:`,mathmarks+science+sanskrit)

// }
// totalmarks("Abhishek",10,20,30);
// totalmarks("Abhisk",10,40,30);
// totalmarks("Abhik",10,20,50);

// function calculaor(num1,num2,operator){
//     switch(operator){
//         case "+":
//             console.log(`$(num1) $(operator) $(num2) =`,num1 + num2);
//             break;
//         case "*":
//              console.log(`$(num1) $(operator) $(num2) =`,num1 * num2);
//              break;
//         case "-":
//              console.log(`$(num1) $(operator) $(num2) =`,num1 - num2);
//              break;
//         case "/":
//              console.log(`$(num1) $(operator) $(num2) =`,num1 / num2);
//              break;
            

        
//     }

// }
// calculaor(3,2,"+");
function totalmarks(maths,science,english){
    return maths+science+english;
}

function calpercentage(username,maths,science,english){
    let total = totalmarks(maths,science,english);
    let percentage = (total/300)*100;
    console.log(`${username} percentage:`,percentage);

}
calpercentage("abhi",80,80,80)




