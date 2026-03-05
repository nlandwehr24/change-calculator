let totalDue = document.getElementById("total-due");
let customerTotal = document.getElementById("customer-money");

//MANUAL INPUTS AND MAKING SURE THEY ARE NUMBERS ONLY

//total due input manual.
totalDue.addEventListener("input", function () {
  let cleanVersion = "";
  let hasDecimal = false;
  let decimalCount = 0;

  for (let character of this.value) {
    if (character >= "0" && character <= "9") {
      if (hasDecimal) {
        if (decimalCount < 2) {
          cleanVersion += character;
          decimalCount++;
        }
      } else {
        cleanVersion += character;
      }
    } else if (character === "." && !hasDecimal) {
      cleanVersion += character;
      hasDecimal = true;
    }
  }
  this.value = cleanVersion;
});

//20 dollar input manual

let count20dollar = document.getElementById("20-dollar-count");
count20dollar.addEventListener("input", function () {
  let cleanVersion = "";
  for (let character of this.value) {
    if (character >= "0" && character <= "9") {
      cleanVersion += character;
    }
  }
  this.value = cleanVersion;
});

//10 dollar input manual
let count10dollar = document.getElementById("10-dollar-count");
count10dollar.addEventListener("input", function () {
  let cleanVersion = "";
  for (let character of this.value) {
    if (character >= "0" && character <= "9") {
      cleanVersion += character;
    }
  }
  this.value = cleanVersion;
});

//5 dollar input manual
let count5dollar = document.getElementById("5-dollar-count");
count5dollar.addEventListener("input", function () {
  let cleanVersion = "";
  for (let character of this.value) {
    if (character >= "0" && character <= "9") {
      cleanVersion += character;
    }
  }
  this.value = cleanVersion;
});

//2 dollar input manual
let count2dollar = document.getElementById("2-dollar-count");
count2dollar.addEventListener("input", function () {
  let cleanVersion = "";
  for (let character of this.value) {
    if (character >= "0" && character <= "9") {
      cleanVersion += character;
    }
  }
  this.value = cleanVersion;
});

//1 dollar input manual

let count1dollar = document.getElementById("1-dollar-count");
count1dollar.addEventListener("input", function () {
  let cleanVersion = "";
  for (let character of this.value) {
    if (character >= "0" && character <= "9") {
      cleanVersion += character;
    }
  }
  this.value = cleanVersion;
});

//25 cent input manual
let count25cent = document.getElementById("25-cent-count");

count25cent.addEventListener("input", function () {
  let cleanVersion = "";
  for (let character of this.value) {
    if (character >= "0" && character <= "9") {
      cleanVersion += character;
    }
  }
  this.value = cleanVersion;
});

//10 cent input manual
let count10cent = document.getElementById("10-cent-count");
count10cent.addEventListener("input", function () {
  let cleanVersion = "";
  for (let character of this.value) {
    if (character >= "0" && character <= "9") {
      cleanVersion += character;
    }
  }
  this.value = cleanVersion;
});

//5 cent input manual
let count5cent = document.getElementById("5-cent-count");
count5cent.addEventListener("input", function () {
  let cleanVersion = "";
  for (let character of this.value) {
    if (character >= "0" && character <= "9") {
      cleanVersion += character;
    }
  }
  this.value = cleanVersion;
});

//1 cent input manual
let count1cent = document.getElementById("1-cent-count");
count1cent.addEventListener("input", function () {
  let cleanVersion = "";
  for (let character of this.value) {
    if (character >= "0" && character <= "9") {
      cleanVersion += character;
    }
  }
  this.value = cleanVersion;
});

//// CREATING ALL THE + AND - BUTTONS AND LETTING THEM BE READY TO BE CLICKED

//buttons... lots of buttons

//20 dollars down
let dollarDown20 = document.getElementById("20-dollar-down");
dollarDown20.addEventListener("click", down20dollar);

//20 dollars up
let dollarUp20 = document.getElementById("20-dollar-up");
dollarUp20.addEventListener("click", up20dollar);

//10 dollars down
let dollarDown10 = document.getElementById("10-dollar-down");
dollarDown10.addEventListener("click", down10dollar);

//10 dollars up
let dollarUp10 = document.getElementById("10-dollar-up");
dollarUp10.addEventListener("click", up10dollar);

//5 dollars down
let dollarDown5 = document.getElementById("5-dollar-down");
dollarDown5.addEventListener("click", down5dollar);

//5 dollars up
let dollarUp5 = document.getElementById("5-dollar-up");
dollarUp5.addEventListener("click", up5dollar);

//2 dollars down
let dollarDown2 = document.getElementById("2-dollar-down");
dollarDown2.addEventListener("click", down2dollar);

//2 dollars up
let dollarUp2 = document.getElementById("2-dollar-up");
dollarUp2.addEventListener("click", up2dollar);

//1 dollar down
let dollarDown1 = document.getElementById("1-dollar-down");
dollarDown1.addEventListener("click", down1dollar);

//1 dollar up
let dollarUp1 = document.getElementById("1-dollar-up");
dollarUp1.addEventListener("click", up1dollar);

//25 cent down
let centDown25 = document.getElementById("25-cent-down");
centDown25.addEventListener("click", down25cent);

//25 cent up
let centUp25 = document.getElementById("25-cent-up");
centUp25.addEventListener("click", up25cent);

//10 cent down
let centDown10 = document.getElementById("10-cent-down");
centDown10.addEventListener("click", down10cent);

//10 cent up
let centUp10 = document.getElementById("10-cent-up");
centUp10.addEventListener("click", up10cent);

//5 cent down
let centDown5 = document.getElementById("5-cent-down");
centDown5.addEventListener("click", down5cent);

//5 cent up
let centUp5 = document.getElementById("5-cent-up");
centUp5.addEventListener("click", up5cent);

//1 cent down
let centDown1 = document.getElementById("1-cent-down");
centDown1.addEventListener("click", down1cent);

//1 cent up
let centUp1 = document.getElementById("1-cent-up");
centUp1.addEventListener("click", up1cent);

// MAKING ALL OF THE BUTTONS ACTUALLY DO THINGS.

function down20dollar(e) {
  if (Number(count20dollar.value) > 0) {
    count20dollar.value = Number(count20dollar.value) - 1;
  }
  calcCustomerTotal();
}

function up20dollar(e) {
  count20dollar.value = Number(count20dollar.value) + 1;
  calcCustomerTotal();
}

function down10dollar(e) {
  if (Number(count10dollar.value) > 0) {
    count10dollar.value = Number(count10dollar.value) - 1;
  }
  calcCustomerTotal();
}

function up10dollar(e) {
  count10dollar.value = Number(count10dollar.value) + 1;
  calcCustomerTotal();
}

function down5dollar(e) {
  if (Number(count5dollar.value) > 0) {
    count5dollar.value = Number(count5dollar.value) - 1;
  }
  calcCustomerTotal();
}

function up5dollar(e) {
  count5dollar.value = Number(count5dollar.value) + 1;
  calcCustomerTotal();
}

function down2dollar(e) {
  if (Number(count2dollar.value) > 0) {
    count2dollar.value = Number(count2dollar.value) - 1;
  }
  calcCustomerTotal();
}

function up2dollar(e) {
  count2dollar.value = Number(count2dollar.value) + 1;
  calcCustomerTotal();
}

function down1dollar(e) {
  if (Number(count1dollar.value) > 0) {
    count1dollar.value = Number(count1dollar.value) - 1;
  }
  calcCustomerTotal();
}

function up1dollar(e) {
  count1dollar.value = Number(count1dollar.value) + 1;
  calcCustomerTotal();
}

function down25cent(e) {
  if (Number(count25cent.value) > 0) {
    count25cent.value = Number(count25cent.value) - 1;
  }
  calcCustomerTotal();
}

function up25cent(e) {
  count25cent.value = Number(count25cent.value) + 1;
  calcCustomerTotal();
}

function down10cent(e) {
  if (Number(count10cent.value) > 0) {
    count10cent.value = Number(count10cent.value) - 1;
  }
  calcCustomerTotal();
}

function up10cent(e) {
  count10cent.value = Number(count10cent.value) + 1;
  calcCustomerTotal();
}

function down5cent(e) {
  if (Number(count5cent.value) > 0) {
    count5cent.value = Number(count5cent.value) - 1;
  }
  calcCustomerTotal();
}

function up5cent(e) {
  count5cent.value = Number(count5cent.value) + 1;
  calcCustomerTotal();
}

function down1cent(e) {
  if (Number(count1cent.value) > 0) {
    count1cent.value = Number(count1cent.value) - 1;
  }
  calcCustomerTotal();
}

function up1cent(e) {
  count1cent.value = Number(count1cent.value) + 1;
  calcCustomerTotal();
}
// CALCULATING TOTAL CUSTOMER HAS GIVEN YOU

function calcCustomerTotal() {
  let total =
    Number(count20dollar.value) * 20 +
    Number(count10dollar.value) * 10 +
    Number(count5dollar.value) * 5 +
    Number(count2dollar.value) * 2 +
    Number(count1dollar.value) * 1 +
    Number(count25cent.value) * 0.25 +
    Number(count10cent.value) * 0.1 +
    Number(count5cent.value) * 0.05 +
    Number(count1cent.value) * 0.01;

  customerTotal.value = total.toFixed(2);
}

//// ALL THE FUN MATH AND DEALING WITH RETURN TO CUSTOMER BUTTON////

let returnChangeButton = document.getElementById("calculate");
returnChangeButton.addEventListener("click", returnChange);

let return20dollar = document.getElementById("return-20-dollar");
let return10dollar = document.getElementById("return-10-dollar");
let return5dollar = document.getElementById("return-5-dollar");
let return2dollar = document.getElementById("return-2-dollar");
let return1dollar = document.getElementById("return-1-dollar");
let return25cent = document.getElementById("return-25-cent");
let return10cent = document.getElementById("return-10-cent");
let return5cent = document.getElementById("return-5-cent");
let return1cent = document.getElementById("return-1-cent");

function returnChange() {
  return20dollar.value = "0";
  return10dollar.value = "0";
  return5dollar.value = "0";
  return2dollar.value = "0";
  return1dollar.value = "0";
  return25cent.value = "0";
  return10cent.value = "0";
  return5cent.value = "0";
  return1cent.value = "0";
  let changeCents =
    Math.round(Number(customerTotal.value) * 100) -
    Math.round(Number(totalDue.value) * 100);

  if (changeCents < 0) {
    alert("Customer still owes money!");
    return;
  } else if (changeCents === 0) {
    alert("Exact amount given, no change due!");
    return;
  } else {
    while (changeCents > 0) {
      if (changeCents >= 2000) {
        changeCents -= 2000;
        return20dollar.value = Number(return20dollar.value) + 1;
      } else if (changeCents >= 1000) {
        changeCents -= 1000;
        return10dollar.value = Number(return10dollar.value) + 1;
      } else if (changeCents >= 500) {
        changeCents -= 500;
        return5dollar.value = Number(return5dollar.value) + 1;
      } else if (changeCents >= 200) {
        changeCents -= 200;
        return2dollar.value = Number(return2dollar.value) + 1;
      } else if (changeCents >= 100) {
        changeCents -= 100;
        return1dollar.value = Number(return1dollar.value) + 1;
      } else if (changeCents >= 25) {
        changeCents -= 25;
        return25cent.value = Number(return25cent.value) + 1;
      } else if (changeCents >= 10) {
        changeCents -= 10;
        return10cent.value = Number(return10cent.value) + 1;
      } else if (changeCents >= 5) {
        changeCents -= 5;
        return5cent.value = Number(return5cent.value) + 1;
      } else if (changeCents >= 1) {
        changeCents -= 1;
        return1cent.value = Number(return1cent.value) + 1;
      }
    }
  }
}
