$(document).ready(function () {
    const COOKIE_NAME = "todoList";

    function saveTodos() {
        const todos = [];

        $("#ft_list .todo-item").each(function () {
            todos.push($(this).text());
        });

        // Cookie lifetime: one year. Cookie size is limited by browsers.
        document.cookie = COOKIE_NAME + "=" +
            encodeURIComponent(JSON.stringify(todos)) +
            "; max-age=31536000; path=/; SameSite=Lax";
    }

    function createTodo(text, addToTop) {
        const $todo = $("<div></div>")
            .addClass("todo-item")
            .text(text);

        $todo.on("click", function () {
            if (confirm("Do you want to remove this TO DO?")) {
                $todo.remove();
                saveTodos();
            }
        });

        if (addToTop) {
            $("#ft_list").prepend($todo);
        } else {
            $("#ft_list").append($todo);
        }
    }

    function loadTodos() {
        const cookiePrefix = COOKIE_NAME + "=";
        const cookieParts = document.cookie ? document.cookie.split("; ") : [];

        for (let i = 0; i < cookieParts.length; i++) {
            if (cookieParts[i].startsWith(cookiePrefix)) {
                try {
                    const encodedValue = cookieParts[i].substring(cookiePrefix.length);
                    const todos = JSON.parse(decodeURIComponent(encodedValue));

                    if (Array.isArray(todos)) {
                        todos.forEach(function (text) {
                            if (typeof text === "string" && text.trim() !== "") {
                                // Append during loading to preserve saved order.
                                createTodo(text, false);
                            }
                        });
                    }
                } catch (error) {
                    console.error("Could not read the saved TO DO list.", error);
                }
                return;
            }
        }
    }

    $("#new").on("click", function () {
        const text = prompt("Enter a new TO DO:");

        if (text !== null && text.trim() !== "") {
            createTodo(text.trim(), true);
            saveTodos();
        }
    });

    loadTodos();
});
