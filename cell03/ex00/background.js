const button = document.getElementById("colorButton");

function randomColor() {
    const number = Math.floor(Math.random() * 16777216);
    return "#" + number.toString(16).padStart(6, "0");
}

button.addEventListener("click", function () {
    document.body.style.backgroundColor = randomColor();
});
