let price1=100;
let price2=150;

let shippingCost=50;

function updateCart(){
    let q1=parseInt(document.getElementById("inputOne").value) || 0;
    let q2=parseInt(document.getElementById("inputTwo").value) || 0;

    let subtotal=(price1*q1) + (price2*q2);
    document.getElementById("subTotal").innerText=subtotal;

    let tax=subtotal*0.10;
    document.getElementById("tax").innerText=tax.toFixed(2);

    let enteredCoupon=document.getElementById("coupon").value.trim();
    let discount=0;

    if(enteredCoupon === "SAVE10"){
        discount=subtotal*0.10;
    }

    document.getElementById("discount").innerText=discount.toFixed(2);

    let total=subtotal + tax - discount + shippingCost;
    document.getElementById("total").innerText=total.toFixed(2);

    if (subtotal === 0) {
        document.getElementById("status").innerText = "Cart is empty";
        document.getElementById("status").style.color = "red";
    } else {
        document.getElementById("status").innerText = "Cart is active";
        document.getElementById("status").style.color = "green";
    }
}

document.getElementById("inputOne").addEventListener("input",updateCart);
document.getElementById("inputTwo").addEventListener("input",updateCart);
document.getElementById("coupon").addEventListener("input",updateCart);

updateCart();