// console.log("salam");

// let elements = document.querySelectorAll(".header");
// let element = document.querySelector(".header");
// console.log(element);

//let element = document.getElementById("header1");

// for (const e of elements) {
//     console.log(element);

// }

// let element = document.querySelectorAll(".header1");

// var element = document.getElementsByClassName("header1");

// var element = document.querySelector(".header1");

// element.style.color = "red";
// element.style.backgroundColor = "black";
// element.style.fontSize = "30px";

// var title = classList.add("title");
// console.log(title);

// var add = document.querySelector(".add");

// add.addEventListener("click", function() {

//     var ul = document.querySelector("ul");

//     var li = document.createElement("li");
//     li.innerHTML = input.value;

//     ul.append(li);

// });

// input1 = prompt("eded daxil et");
// input2 = prompt("eded daxil et");

// input1.style.position = "absolute";
// input1.style.top = "50px";
// input1.style.left = "200px";

// input2.style.position = "absolute";
// input2.style.top = "50px";
// input2.style.left = "500px";
// Seçimlər

let input1 = document.querySelector("#input1");
let input2 = document.querySelector("#input2");
let inputSection = document.querySelector(".input-section");

let buttonSection = document.querySelector(".button-section");
let plusButton = document.querySelector(".btn-plus");
let minusButton = document.querySelector(".btn-minus");
let multiplyButton = document.querySelector(".btn-multiply");
let divideButton = document.querySelector(".btn-divide");

let resultInput = document.querySelector("#result");
let resultSection = document.querySelector(".result-section");

inputSection.style.marginTop = "200px";
inputSection.style.display = "flex";
inputSection.style.justifyContent = "center";
inputSection.style.alignItems = "center";
inputSection.style.gap = "40px";

input1.style.width = "350px";
input1.style.height = "30px";
input1.style.padding = "5px";

input2.style.width = "350px";
input2.style.height = "30px";
input2.style.padding = "5px";

buttonSection.style.marginTop = "50px";
buttonSection.style.display = "flex";
buttonSection.style.justifyContent = "center";
buttonSection.style.alignItems = "center";
buttonSection.style.gap = "20px";

plusButton.style.backgroundColor = "blue";
plusButton.style.width = "200px";
plusButton.style.height = "40px";
plusButton.style.color = "white";
plusButton.style.cursor = "pointer";

minusButton.style.backgroundColor = "red";
minusButton.style.width = "200px";
minusButton.style.height = "40px";
minusButton.style.color = "white";
minusButton.style.cursor = "pointer";

multiplyButton.style.backgroundColor = "green";
multiplyButton.style.width = "200px";
multiplyButton.style.height = "40px";
multiplyButton.style.color = "white";
multiplyButton.style.cursor = "pointer";

divideButton.style.backgroundColor = "orange";
divideButton.style.width = "200px";
divideButton.style.height = "40px";
divideButton.style.color = "white";
divideButton.style.cursor = "pointer";

resultSection.style.marginTop = "50px";
resultSection.style.display = "flex";
resultSection.style.justifyContent = "center";

resultInput.style.width = "500px";
resultInput.style.height = "35px";
resultInput.style.fontSize = "18px";
resultInput.style.textAlign = "center";

plusButton.addEventListener("click", function () {
  let sum = Number(input1.value) + Number(input2.value);
  resultInput.value = "Netice: " + sum;
});

minusButton.addEventListener("click", function () {
  let difference = Number(input1.value) - Number(input2.value);
  resultInput.value = "Netice: " + difference;
});

multiplyButton.addEventListener("click", function () {
  let product = Number(input1.value) * Number(input2.value);
  resultInput.value = "Netice: " + product;
});

divideButton.addEventListener("click", function () {
  let quotient = Number(input1.value) / Number(input2.value);
  resultInput.value = "Netice: " + quotient;
});
