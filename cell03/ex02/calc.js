
const left = document.getElementById("left");
const right = document.getElementById("right");
const operator = document.getElementById("operator");
const calculate = document.getElementById("calculate");

calculate.addEventListener("click", function () {
    const a = left.value;
    const b = right.value;
    const op = operator.value;

    if (!/^\d+$/.test(a) || !/^\d+$/.test(b)) {
        alert("Error :(");
        return;
    }

    const num1 = Number(a);
    const num2 = Number(b);

    if (!Number.isSafeInteger(num1) || !Number.isSafeInteger(num2)) {
        alert("Error :(");
        return;
    }

    if ((op === "/" || op === "%") && num2 === 0) {
        alert("It's over 9000!");
        return;
    }

    let result;

    switch (op) {
        case "+":
            result = num1 + num2;
            break;
        case "-":
            result = num1 - num2;
            break;
        case "*":
            result = num1 * num2;
            break;
        case "/":
            result = num1 / num2;
            break;
        case "%":
            result = num1 % num2;
            break;
    }

    alert(result);
    console.log(result);
});

// Display a reminder every 30 seconds
setInterval(function () {
    alert("Please, use me...");
}, 30000);
