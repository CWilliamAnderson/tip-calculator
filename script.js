//const declarations for use by functions and output
const calculateButton = document.querySelector("#calculate-button");
const subtotalInput = document.querySelector("#subtotal");
const tipPercentInput = document.querySelector("#tip-percent");
const errorMessage = document.querySelector("#error-message");
const subtotalOutput = document.querySelector("#subtotal-output");
const tipPercentOutput = document.querySelector("#tip-percent-output");
const tipAmountOutput = document.querySelector("#tip-amount");
const totalAmountOutput = document.querySelector("#total-amount");
const lastFiveCalculations = [];

let count = 0;

//Calculate function that contains the calculations and validation checks
function calculate() {

  //Calculation counter increment
  count = count + 1;

  //Clear output fields on run to remove stale data from previous runs
  errorMessage.textContent =  "";
  subtotalOutput.textContent =  "";
  tipPercentOutput.textContent =  "";
  tipAmountOutput.textContent =  "";
  totalAmountOutput.textContent =  "";
  
  //Validation cases
  if (subtotalInput.value === "") {
  errorMessage.textContent =  "Type an amount please.";
    return;
}

  if (tipPercentInput.value === "") {
  errorMessage.textContent =  "Type a percentage please.";
  return;
}
  
  const subtotal = Number(subtotalInput.value);
  const tipPercent = Number(tipPercentInput.value);

  if (Number.isNaN(subtotal)) {
    errorMessage.textContent = "Enter an amount in numbers please.";
    return;
  }

  if (Number.isNaN(tipPercent)) {
    errorMessage.textContent = "Enter a percentage in numbers please.";
    return;
  }

  if (subtotal < 0) {
    errorMessage.textContent = "Enter an amount of 0 or more please.";
   return;
  }
  
  if (tipPercent < 0) {
    errorMessage.textContent =  "Enter a percentage of 0 or more please.";
   return;
  }

  //Tip calculation
  const tipDecimal = tipPercent / 100;
  const tipAmount = Number((subtotal * tipDecimal).toFixed(2));
  const totalAmount = subtotal + tipAmount;
  const calculationNumber = count;

  //Array management for console log
  lastFiveCalculations.push({calculationNumber: calculationNumber, subtotal: subtotal, tipPercent: tipPercent, tipAmount: tipAmount, totalAmount:totalAmount});

  if (lastFiveCalculations.length > 5) {
    lastFiveCalculations.shift();
  }
  
  //for loop to print the last five calculations in the console
  for (const calculation of lastFiveCalculations) {
  console.log(`Calculation ${calculation.calculationNumber}: Subtotal:${calculation.subtotal}, Tip Percentage: ${calculation.tipPercent}, Tip Amont:${calculation.tipAmount}, Total Amount:${calculation.totalAmount}`);
}

  //Final output to page
  subtotalOutput.textContent = subtotal.toFixed(2);
  tipPercentOutput.textContent = tipPercent.toFixed(2);
  tipAmountOutput.textContent = tipAmount.toFixed(2);
  totalAmountOutput.textContent = totalAmount.toFixed(2);
}

//Event Listeners for button and enter key
calculateButton.addEventListener("click", calculate);
subtotalInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    calculate();
  }
});

tipPercentInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    calculate();
  }
});
