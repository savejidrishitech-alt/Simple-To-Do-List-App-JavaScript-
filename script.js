(function () {
    const todoInput = document.getElementById("todo-input");
    const addButton = document.getElementById("add-btn");
    const todoList = document.getElementById("todo-list");

    // load from localStorage
    const savedTodos = localStorage.getItem("todos");
    const todos = savedTodos ? JSON.parse(savedTodos) : [];

    function savetodos() {
        localStorage.setItem("todos", JSON.stringify(todos));
    }

    // create node with all interactions (preserves your original behaviour)
    function createtodonode(todo, index) {
        const li = document.createElement("li");

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = todo.completed;

        checkbox.addEventListener("change", () => {
            todo.completed = checkbox.checked;
            savetodos();
            render(); // re-render to reflect line-through (and maintain consistency)
        });

        const textspan = document.createElement("span");
        textspan.textContent = todo.text;
        textspan.style.margin = "0 10px"; // keep original inline margin, but we have css

        // apply line-through based on completed (inline fallback + css class)
        if (todo.completed) {
            textspan.style.textDecoration = "line-through";
        }

        // double‑click to edit
        textspan.addEventListener("dblclick", () => {
            const newText = prompt("Edit todo:", todo.text);
            if (newText !== null) {
                todo.text = newText.trim() || todo.text; // avoid empty erase
                savetodos();
                render();
            }
        });

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", () => {
            todos.splice(index, 1);
            savetodos();
            render();
        });

        li.appendChild(checkbox);
        li.appendChild(textspan);
        li.appendChild(deleteButton);

        return li;
    }

    function render() {
        todoList.innerHTML = "";
        todos.forEach((todo, index) => {
            const node = createtodonode(todo, index);
            todoList.appendChild(node);
        });
        // after render, if you want to keep the line‑through via css also, fine.
    }

    function addtodo() {
        const text = todoInput.value.trim();
        if (text === "") return;

        todos.push({ text, completed: false });
        todoInput.value = "";
        savetodos();
        render();
    }

    addButton.addEventListener("click", addtodo);

    // Enter key support
    todoInput.addEventListener("keypress", function (e) {
        if (e.key === "Enter") {
            addtodo();
        }
    });

    // initial render
    render();
})();
const todoInput = document.getElementById("todo-input");
const addButton = document.getElementById("add-btn");
const todoList = document.getElementById("todo-list");

const savedTodos = localStorage.getItem("todos");
const todos = savedTodos ? JSON.parse(savedTodos) : [];

function savetodos() {
    localStorage.setItem("todos", JSON.stringify(todos));
}

function createtodonode(todo, index) {
    const li = document.createElement("li");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = todo.completed;

    checkbox.addEventListener("change", () => {
        todo.completed = checkbox.checked;
        savetodos();
        render();
    });

    const textspan = document.createElement("span");
    textspan.textContent = todo.text;
    textspan.style.margin = "0 10px";

    if (todo.completed) {
        textspan.style.textDecoration = "line-through";
    }

    textspan.addEventListener("dblclick", () => {
        const newText = prompt("Edit todo:", todo.text);
        if (newText !== null) {
            todo.text = newText.trim();
            savetodos();
            render();
        }
    });

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";

    deleteButton.addEventListener("click", () => {
        todos.splice(index, 1);
        savetodos();
        render();
    });

    li.appendChild(checkbox);
    li.appendChild(textspan);
    li.appendChild(deleteButton);

    return li;
}

function render() {
    todoList.innerHTML = "";
    todos.forEach((todo, index) => {
        const node = createtodonode(todo, index);
        todoList.appendChild(node);
    });
}

function addtodo() {
    const text = todoInput.value.trim();
    if (text === "") return;

    todos.push({ text, completed: false });
    todoInput.value = "";
    savetodos();
    render();
}

addButton.addEventListener("click", addtodo);

// Enter key support 🔥
todoInput.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
        addtodo();
    }
});

render();
