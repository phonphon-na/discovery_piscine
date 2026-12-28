const newButton = document.getElementById("new");
const ftList = document.getElementById("ft_list");

const COOKIE_NAME = "todoList";

// Save TO DO list into cookie
function saveTodos() {
    const todos = [];

    const items = ftList.children;

    for (let i = 0; i < items.length; i++) {
        todos.push(items[i].textContent);
    }

    document.cookie = COOKIE_NAME + "=" +
        encodeURIComponent(JSON.stringify(todos)) +
        "; max-age=31536000; path=/; SameSite=Lax";
}

// Create a new TO DO element
function createTodo(text) {
    const todo = document.createElement("div");

    todo.textContent = text;

    // Remove TO DO when clicked
    todo.addEventListener("click", function () {
        const confirmDelete = confirm("Do you want to delete this TO DO?");

        if (confirmDelete) {
            todo.remove();
            saveTodos();
        }
    });

    // Add new TO DO at the top
    ftList.prepend(todo);
}

// Load TO DO list from cookie
function loadTodos() {
    const cookies = document.cookie.split("; ");

    for (let i = 0; i < cookies.length; i++) {
        const cookie = cookies[i].split("=");

        if (cookie[0] === COOKIE_NAME) {
            try {
                const todos = JSON.parse(
                    decodeURIComponent(cookie.slice(1).join("="))
                );

                if (Array.isArray(todos)) {
                    todos.forEach(function (text) {
                        if (typeof text === "string" && text.trim() !== "") {
                            createTodo(text);
                        }
                    });
                }
            } catch (error) {
                console.error("Invalid TO DO cookie");
            }

            return;
        }
    }
}

// Create TO DO when New button is clicked
newButton.addEventListener("click", function () {
    const text = prompt("Enter a new TO DO:");

    if (text !== null && text.trim() !== "") {
        createTodo(text.trim());
        saveTodos();
    }
});

// Load saved TO DOs when page opens
loadTodos();