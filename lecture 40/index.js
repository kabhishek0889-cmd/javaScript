// let btn = document.querySelector("#btn");
// btn.addEventListener("click",function(){
//     console.log("hello hello ");
// })


// let btn = document.querySelector("#btn");
// let h1 = document.querySelector("#gift");
// function revelgift(){
//     h1.classList.remove("hidden");
//     h1.classList.add("reveled");
// }
// btn.addEventListener("click", revelgift);

// let btn = document.querySelector("#btn");
// let h1 = document.querySelector("#gift");
// function revelgift(event){
//     console.log(event);
//     console.log(event.target);
//     console.log(event.currentTarget);
//     console.log(event.type);

//     h1.classList.toggle("hidden");
// }
// btn.addEventListener("dblclick", revelgift);

// let btn2 = document.querySelector("#btn2");
// btn2.addEventListener("click",(s)=>{
//     console.log(s);
//     console.log(s.target);
//     console.log(s.currentTarget);
//     console.log(s.type);
// })


// let counter = 0;
// function fun1(e){   
//     if(counter<3){
//         console.log(e)
//         counter++;

//     }
//     else{
//         btn2.removeEventListener("click",  fun1);

//     }

    
// }
// let btn2 = document.querySelector("#btn2");
// btn2.addEventListener("click", fun1);


// let outter = document.querySelector("#outter");
// let inner = document.querySelector("#inner");
// let btn3 = document.querySelector("#btn3");

// outter.addEventListener("click", (e) =>{
//     console.log("ouuter")
// });
// inner.addEventListener("click" , (e)=>{
//     console.log("inner");
//     e.stopPropagation();
// })
// btn3.addEventListener("click", (e)=>{
//     console.log("btn3");
//     e.stopPropagation()
// })


let products = [
    {
        name:"Iphone 20",
        price: 12345,
        imgUrl: "https://m.media-amazon.com/images/I/61knPJtYRpL._SX679_.jpg"
    },
    {
        name:"Iphone 10",
        price: 12345,
        imgUrl: "https://m.media-amazon.com/images/I/61knPJtYRpL._SX679_.jpg"
    },
    {
        name:"Iphone 12",
        price: 12345,
        imgUrl: "https://m.media-amazon.com/images/I/41D9TUZxXwL._SY300_SX300_QL70_FMwebp_.jpg"
    },
    {
        name:"Iphone 30",
        price: 12345,
        imgUrl: "https://m.media-amazon.com/images/I/41D9TUZxXwL._SY300_SX300_QL70_FMwebp_.jpg"
    },
    {
        name:"Iphone 40",
        price: 12345,
        imgUrl: "https://m.media-amazon.com/images/I/41D9TUZxXwL._SY300_SX300_QL70_FMwebp_.jpg"
    }
]

let productList = document.querySelector("#product-list")

products.forEach((product) => {
    const card = document.createElement("div");
    card.classList.add("singleProduct");

    const dltbtn = document.createElement("button");
    dltbtn.textContent = "Remove product btn";


    // dltbtn.addEventListener("click" ,(e)=> {
    //     card.remove()
    // })

    card.innerHTML = `<div>
       <img src=${product.imgUrl} alt="">
    </div>
    <div class="productDetail">
        <p>${product.name}</p>
        <p>${product.price}</p>
    </div>
   `
   card.append(dltbtn);

   

    productList.append(card)


});
productList.addEventListener("click" , (e)=>{
    e.stopPropagation();
    console.log(e.target.parentElement);
    console.log(e.target.tagName)
    if(e.target.tagName == "BUTTON"){
        e.target.parentElement.remove()

    }
    


})