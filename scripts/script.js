// Amount
let totalAmountPaid = document.getElementById("total-amount-paid");
let totalAmountToPay = document.getElementById("total-amount-to-pay");
let totalItemsInCart = 0;

// Iced Coffee
let icedCoffeeQuantity = document.getElementById("iced-coffee-quantity");
let icedCoffeePrice = document.getElementById("iced-coffee-price");
const icedCoffeeSubtract = document.getElementById("subtract-iced-coffee");
const icedCoffeeAdd = document.getElementById("add-iced-coffee");

// Tea
let teaQuantity = document.getElementById("tea-quantity");
let teaPrice = document.getElementById("tea-price");
const teaSubtract = document.getElementById("subtract-tea");
const teaAdd = document.getElementById("add-tea");

// Cupcake
let cupcakeQuantity = document.getElementById("cupcake-quantity");
let cupcakePrice = document.getElementById("cupcake-price");
const cupcakeSubtract = document.getElementById("subtract-cupcake");
const cupcakeAdd = document.getElementById("add-cupcake");

// Button and Modal
const submitButton = document.getElementById("submit-button");
const modalConfirmation = document.getElementById("order-confirmation");

// Eventlisteners for incrementing and decrementing items
icedCoffeeAdd.addEventListener("click", function () {
  if (checkLimit(totalAmountToPay, icedCoffeePrice) === false) {
    console.log("Maksgrense nådd");
    return;
  }
  icedCoffeeQuantity.textContent = parseInt(icedCoffeeQuantity.textContent) + 1;
  totalItemsInCart++;
  totalAmountPaid.textContent =
    parseInt(totalAmountPaid.textContent) +
    parseInt(icedCoffeePrice.textContent) +
    ",-";
  totalAmountToPay.textContent = totalAmountPaid.textContent;
});
icedCoffeeSubtract.addEventListener("click", function () {
  if (parseInt(icedCoffeeQuantity.textContent) > 0) {
    icedCoffeeQuantity.textContent =
      parseInt(icedCoffeeQuantity.textContent) - 1;
    totalItemsInCart--;
    totalAmountPaid.textContent =
      parseInt(totalAmountPaid.textContent) -
      parseInt(icedCoffeePrice.textContent) +
      ",-";
    totalAmountToPay.textContent = totalAmountPaid.textContent;
  }
});

teaAdd.addEventListener("click", function () {
  if (checkLimit(totalAmountToPay, teaPrice) === false) {
    console.log("Maksgrense nådd");
    return;
  }
  teaQuantity.textContent = parseInt(teaQuantity.textContent) + 1;
  totalItemsInCart++;
  totalAmountPaid.textContent =
    parseInt(totalAmountPaid.textContent) +
    parseInt(teaPrice.textContent) +
    ",-";
  totalAmountToPay.textContent = totalAmountPaid.textContent;
});
teaSubtract.addEventListener("click", function () {
  if (parseInt(teaQuantity.textContent) > 0) {
    teaQuantity.textContent = parseInt(teaQuantity.textContent) - 1;
    totalItemsInCart--;
    totalAmountPaid.textContent =
      parseInt(totalAmountPaid.textContent) -
      parseInt(teaPrice.textContent) +
      ",-";
    totalAmountToPay.textContent = totalAmountPaid.textContent;
  }
});

cupcakeAdd.addEventListener("click", function () {
  if (checkLimit(totalAmountToPay, cupcakePrice) === false) {
    console.log("Maksgrense nådd");
    return;
  }
  cupcakeQuantity.textContent = parseInt(cupcakeQuantity.textContent) + 1;
  totalItemsInCart++;
  totalAmountPaid.textContent =
    parseInt(totalAmountPaid.textContent) +
    parseInt(cupcakePrice.textContent) +
    ",-";
  totalAmountToPay.textContent = totalAmountPaid.textContent;
});
cupcakeSubtract.addEventListener("click", function () {
  if (parseInt(cupcakeQuantity.textContent) > 0) {
    cupcakeQuantity.textContent = parseInt(cupcakeQuantity.textContent) - 1;
    totalItemsInCart--;
    totalAmountPaid.textContent =
      parseInt(totalAmountPaid.textContent) -
      parseInt(cupcakePrice.textContent) +
      ",-";
    totalAmountToPay.textContent = totalAmountPaid.textContent;
  }
});

// Array for prices and items
let itemArray = [
  {
    name: "Iced Coffee",
    price: parseInt(icedCoffeePrice.textContent),
    newPrice: 69,
  },
  {
    name: "Tea",
    price: parseInt(teaPrice.textContent),
    newPrice: 49,
  },
  {
    name: "Cupcake",
    price: parseInt(cupcakePrice.textContent),
    newPrice: 59,
  },
];

for (let i = 0; i < itemArray.length; i++) {
  if (itemArray[i].name === "Tea") {
    teaPrice.textContent = itemArray[i].newPrice + ",-";
  } else if (itemArray[i].name === "Iced Coffee") {
    icedCoffeePrice.textContent = itemArray[i].newPrice + ",-";
  } else if (itemArray[i].name === "Cupcake") {
    cupcakePrice.textContent = itemArray[i].newPrice + ",-";
  }
}
// Eventlistener for submit button to not show modal
submitButton.addEventListener("click", function () {
  if (totalItemsInCart === 0) {
    alert("Du har ikke lagt til noen varer i handlekurven.");
    submitButton.command = "hide-modal";
  } else {
    submitButton.command = "show-modal";
  }
});

// Functions
function checkLimit(totalAmountToPay, itemPrice) {
  let limitCheckSum =
    parseInt(totalAmountToPay.textContent) + parseInt(itemPrice.textContent);
  if (parseInt(limitCheckSum) > 500) {
    alert(
      "Beklager, men du har overskredet maksgrensen på 500 kr for bestillingen din."
    );
    return false;
  }
}
