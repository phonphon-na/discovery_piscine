$(document).ready(function () {
    $("#change").on("click", function () {
        const randomColor = "#" + Math.floor(Math.random() * 16777216)
            .toString(16)
            .padStart(6, "0");

        $("body").css("background-color", randomColor);
    });
});
