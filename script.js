const calculateButton = document.querySelector("#calculate-button");
const subtotalInput = document.querySelector("#subtotal");
const tipPercentInput = document.querySelector("#tip-percent");
const errorMessage = document.querySelector("#error-message");
const subtotalOutput = document.querySelector("#subtotal-output");
const tipPercentOutput = document.querySelector("#tip-percent-output");
const tipAmountOutput = document.querySelector("#tip-amount");
const totalAmountOutput = document.querySelector("#total-amount");


function calculate() {

  errorMessage.textContent =  "";
  subtotalOutput.textContent =  "";
  tipPercentOutput.textContent =  "";
  tipAmountOutput.textContent =  "";
  totalAmountOutput.textContent =  "";
  
  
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

  
  const tipDecimal = tipPercent / 100;
  const tipAmount = Number((subtotal * tipDecimal).toFixed(2));
  const totalAmount = subtotal + tipAmount;

  subtotalOutput.textContent = subtotal.toFixed(2);
  tipPercentOutput.textContent = tipPercent.toFixed(2);
  tipAmountOutput.textContent = tipAmount.toFixed(2);
  totalAmountOutput.textContent = totalAmount.toFixed(2);
  
 
}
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
