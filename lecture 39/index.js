// let h1 = document.querySelector("h1");


// let p = document.querySelector("#desc");
// // console.log(p);

// p.textContent = "this is a paragraph";
// console.log(p);

// console.log(p.textContent);
// console.log(p.innerText);
// console.log(p.innerHTML);

// p.setAttribute("style", "background-color: red; color: white; font-size: 20px; padding: 10px; border-radius: 5px;");

// let btn = document.querySelector("#btn");
// btn.setAttribute("disabled", "true");

// p.classList.add("random"); 
// p.classList.remove("random");
// p.classList.toggle("random");
// p.classList.contains("random");

// createElement and appendChild example

// let div = document.createElement("div");
// div.textContent = "this is a div";
// let body = document.querySelector("body");
// body.appendChild(div); //insert at the end of the body
// body.prepend(div); //insert at the beginning of the body


// let products = [{ name: "Product 1", price: 100 }, { name: "Product 2", price: 200 }, { name: "Product 3", price: 300 }];
// let productList = document.querySelector("#productList");

// products.forEach((product) => {
//     const card = document.createElement("p");
//     card.textContent = `${product.name} - ${product.price}`;
//     productList.appendChild(card);
// })

// removing

// let body = document.querySelector("body");
// let h2 = document.querySelector("h2");
// body.removeChild(h2); //removes the h2 element from the body

//selector revision

// let h1 = document.getElementById("h1");
// console.log(h1);
// let p = document.querySelector("#desc");
// console.log(p);

// let p = document.querySelector("#desc");
// p.textContent = "this is a paragraph";
// console.log(p);

// let p = document.querySelector("#desc");
// p.innerHTML = "<b>hello dostooo</b>";
// p.textContent = "<b>hello dosto</b>";
// console.log(p);

// let p = document.querySelector("#desc");
// p.innerText = "<b>hello dosto</b>";
// console.log(p);
// let p = document.querySelector("#desc");
// p.setAttribute("style","backgound-color: pink");

// let btn = document.querySelector("#btn")
// btn.setAttribute("Disabled","true");

// let res = btn.getAttribute("Disabled","false")
// console.log(res);
// p.removeAttribute("style")

// let p = document.querySelector("#desc")
// p.classList.add("random");
// p.classList.remove("random");
// p.classList.toggle("random");
// console.log(p.classList.contains("random"))

// p.dataset.HelloDosto = "hii";



// creating appending element in dody through backwend

// let div =document.createElement("div")
// let div1 =document.createElement("div")
// let div2 =document.createElement("div")

// div.textContent = "heelo";
// div1.textContent = "helo";
// div2.textContent = "heeo";

// let body = document.querySelector("body");
// body.append(div,div1,div2);//insert in last of body
// body.prepend(div,div1,div2);// insert in start of body



// let products = [
//     {
//         name:"Iphone 20",
//         price: 12345
//     },
//     {
//         name:"Iphone 10",
//         price: 12345
//     },
//     {
//         name:"Iphone 12",
//         price: 12345
//     },
//     {
//         name:"Iphone 30",
//         price: 12345
//     },
//     {
//         name:"Iphone 40",
//         price: 12345
//     }
// ]

// let productList = document.querySelector("#product-list");

// products.forEach((product) => {
//     const card = document.createElement("p");
//     card.textContent = `${product.name} - ${product.price}`
//     productList.append(card)
// })

// let h2  = document.querySelector("#h2");
// body.removeChild(h2)

// h2.remove();


// let clone = productList.cloneNode(true);
// body.append(clone);

// const iten = productList.children
// productList.insertBefore(h2,item[2])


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
    card.classList.add("singleProduct")
    card.innerHTML = `<div>
       <img src=${product.imgUrl} alt="">
    </div>
    <div class="productDetail">
        <p>${product.name}</p>
        <p>${product.price}</p>
    </div>`

    productList.append(card)


});
