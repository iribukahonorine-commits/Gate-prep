
        //QUESTION1
       var products = [
    { name: "Rice", price: 1500, quantity: 10 },
    { name: "Sugar", price: 1200, quantity: 5 },
    { name: "Cooking Oil", price: 3000, quantity: 8 }
];
function totalValue() {
    for (let i = 0; i < products.length; i++) {
        total=total+products[i].price*products[i].quantity
        
    }
    return total;
    
} 
//QUESTION2
function searchProducts(productName) {
   for (let i = 0; i < products.length; i++) {
        if (products[i].name===productName) {
        return products[i];    
        } 
    return null;
   }
    
}
//QUESTION3
function updateQuantity(productName,soldQuantity) {
    for (let i = 0; i < products.length; i++) {
        if (products[i].name===productName) {
          products[i].quantity=products[i].quantity-soldQuantity;
          
           return products[i];
        }
       
    }
    return "products not found";
}
console.log(updateQuantity("Sugar",2))

    //QUESTION 4
    