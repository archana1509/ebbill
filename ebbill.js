function calculateBill(){

    let units = Number(document.getElementById("units").value);

    let energyCharge = 0;

    if(units <=100){
        energyCharge = units * 1.5;
    }
    else if(units<=200){
        energyCharge =
        (100*1.5)+((units-100)*2.5);
    }
    else if(units<=500){
        energyCharge =
        (100*1.5)+
        (100*2.5)+
        ((units-200)*4);
    }
    else{
        energyCharge =
        (100*1.5)+
        (100*2.5)+
        (300*4)+
        ((units-500)*6);
    }

    let discount = 0;

    if(units < 50){
        discount = energyCharge * 0.10;
        energyCharge -= discount;
    }

    let meterCharge = 150;

    let subtotal = energyCharge + meterCharge;

    let gst = 0;

    if(subtotal > 2000){
        gst = subtotal * 0.18;
    }

    let total = subtotal + gst;

    document.getElementById("result").style.display="block";

    document.getElementById("u").innerHTML = units;

    document.getElementById("energy").innerHTML =
    "₹"+energyCharge.toFixed(2);

    document.getElementById("meter").innerHTML =
    "₹"+meterCharge.toFixed(2);

    document.getElementById("discount").innerHTML =
    "₹"+discount.toFixed(2);

    document.getElementById("gst").innerHTML =
    "₹"+gst.toFixed(2);

    document.getElementById("total").innerHTML =
    "₹"+total.toFixed(2);

}
