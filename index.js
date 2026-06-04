const lengthUnit = document.getElementById("length-unit")
const volumeUnit = document.getElementById("volume-unit")
const massUnit = document.getElementById("mass-unit")
let inputEl = document.getElementById("input-el")
inputEl.value = 0

inputEl.addEventListener("input", function () {
    inputEl.style.width = (inputEl.value.length + 1) + "ch";
});

function convert() {
     if(inputEl.value < 0){
        alert("Values cannot be negative")
        return;

    }
   else if (inputEl.value < 1 ) {
        alert("Input a value to get started")
        return
    }
   
    feet = Number(inputEl.value) * 3.281
    meter = Number(inputEl.value)/3.281
    gallon = Number(inputEl.value) * 0.264
    liter = Number(inputEl.value)/0.264
    pound = Number(inputEl.value)* 2.204
    kilogram = Number(inputEl.value)/2.204

    
    let statement1 =   `${inputEl.value} meters = ${feet.toFixed(3)} feet |
     ${inputEl.value} feet = ${meter.toFixed(3)} meters`

     
    let statement2 =   `${inputEl.value} liters = ${gallon.toFixed(3)} gallons |
    ${inputEl.value} gallons = ${liter.toFixed(3)} liters`

    
    let statement3 =   `${inputEl.value} kilos = ${pound.toFixed(3)} pounds |
     ${inputEl.value} pounds = ${kilogram.toFixed(3)} kilos`

    lengthUnit.textContent = statement1
    volumeUnit.textContent = statement2
    massUnit.textContent = statement3
}

function reset() {
    lengthUnit.textContent = ""
    volumeUnit.textContent = ""
    massUnit.textContent = ""
    inputEl.value = 0
}
