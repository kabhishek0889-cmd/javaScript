let product = {
    name:"phone",
    price:5999,
    avgRating:4.5,
    totalreview:75,
    Discount:"10%",
    "first-name":43,
    Product_name : "iphone18",
    printProductName : function(){
        console.log(this.Product_name);
    },
    printDiscount(){
        console.log(this.Discount)
    }

}
// console.log(product);
// console.log(product["name"]);
// product.printDiscount()
// product.printProductName();
// console.log(Object.keys(product))
// console.log(Object.values(product))
// console.log(Object.entries(product))

// for(value in product){
//     console.log(product[value]);
// }
// for(let i =0;i<product.length;i++){
//     console.log(product[i]); 
// }

// for(value of Object.keys(product)){
//     console.log(value)
// }
// for([key,value] of Object.entries(product)){
//     console.log(value)
// }


function add(...number){
    let total=0;
    for(value of number){
        total += value;
    }
    return total;

}
console.log(add(23,4,5,6,7,7,));
