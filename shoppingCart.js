let cart=[];
// Addding iteam in Cart
function addItem(name,price,qty=1){
    let iteamExist=cart.find((iteam)=>{
      return iteam.name===name;
    });
    if(iteamExist){
      iteamExist.qty += qty;
    }
    else{
      cart.push(
        {
          name : name,
          price:price,
          qty:qty
        }
      );
    };
};

// Get total amount 
function getTotal(){
let sum = cart.reduce((acc,value)=>{
  return acc += value.price *value.qty;
},0);
return sum;
}

// removeItem
function removeItem(name){
  cart = cart.filter((iteam)=>{
    return iteam.name!==name;
  })
}

// Show iteam in cart

function show(){
  cart.forEach((iteam)=>{
   console.log(`Name : ${iteam.name} * ${iteam.qty}  ${iteam.qty*iteam.price}`);
  });
  console.log(`Total amount = ${getTotal()}`);
}
addItem("Pen",40,3);
addItem("Notebook", 50, 2);
addItem("Notebook", 50);
show();
console.log("---------");
removeItem("Pen");
show();