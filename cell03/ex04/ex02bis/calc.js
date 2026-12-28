$(document).ready(function () {
    $("#calculator-form").on("submit", function (event) {
        event.preventDefault();

        const leftText = $("#left").val().trim();
        const rightText = $("#right").val().trim();
        const operator = $("#operator").val();

        // Accept digits only: zero and positive integers.
        if (!/^\\d+$/.test(leftText) || !/^\\d+$/.test(rightText)) {
            alert("Error :(");
            return;
        }

        const left = Number(leftText);
        const right = Number(rightText);

        if (!Number.isSafeInteger(left) || !Number.isSafeInteger(right)) {
            alert("Error :(");
            return;
        }

        if ((operator === "/" || operator === "%") && right === 0) {
            alert("It's over 9000!");
            return;
        }

        let result;

        switch (operator) {
            case "+":
                result = left + right;
                break;
            case "-":
                result = left - right;
                break;
            case "*":
                result = left * right;
                break;
            case "/":
                result = left / right;
                break;
            case "%":
                result = left % right;
                break;
            default:
                alert("Error :(");
                return;
        }

        alert(result);
        console.log(result);
    });
});
