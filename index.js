const inputValue = document.getElementById("inputValue");
const convertBtn = document.getElementById("convertBtn");
const lengthResult = document.getElementById("lengthResult");
const volumeResult = document.getElementById("volumeResult");
const massResult = document.getElementById("massResult");

convertBtn.addEventListener("click", function () {
  inputValue.value = Number(inputValue.value);
  let length = inputValue.value;
  let volume = inputValue.value;
  let mass = inputValue.value;

  let meterToFeet = (length * 3.28084).toFixed(3);
  let feetToMeter = (length / 3.28084).toFixed(3);
  lengthResult.textContent = `${length} meters = ${meterToFeet} feet | ${length} feet = ${feetToMeter} meters`;

  let literToGallon = (volume * 0.264172).toFixed(3);
  let gallonToLiter = (volume / 0.264172).toFixed(3);
  volumeResult.textContent = `${volume} liters = ${literToGallon} gallons | ${volume} gallons = ${gallonToLiter} liters`;

  let kilogramToPound = (mass * 2.20462).toFixed(3);
  let poundToKilogram = (mass / 2.20462).toFixed(3);
  massResult.textContent = `${mass} kilograms = ${kilogramToPound} pounds | ${mass} pounds = ${poundToKilogram} kilograms`;
});
