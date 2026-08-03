const input = document.getElementById("todoInput");
const addBtn = document.getElementById("addBtn");
const todoList = document.getElementById("todoList");
const completedCount = document.getElementById("completedCount");

const API_URL = "http://localhost:8080/todos";

let completed = 0;

// Load todos when page opens
window.onload = function () {
    loadTodos();
};

// Add Todo button
addBtn.addEventListener("click", addTodo);


// Load all todos from database

function loadTodos() {

    todoList.innerHTML = "";
    completed = 0;

    fetch(API_URL)
        .then(response => response.json())
        .then(todos => {

            todos.forEach(todo => {

                createTodoCard(todo);

            });

            completedCount.innerText = completed;

        })
        .catch(error => console.log(error));

}


// Add Todo

function addTodo() {

    const text = input.value.trim();

    if (text === "") return;

    fetch(API_URL, {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({

            text: text,
            completed: false

        })

    })

        .then(response => response.json())

        .then(savedTodo => {

            createTodoCard(savedTodo);

            input.value = "";

        })

        .catch(error => console.log(error));

}


function createTodoCard(todoData) {

    const todo = document.createElement("div");
    todo.className = "todo";

    todo.dataset.id = todoData.id;

    const text = document.createElement("span");
    text.innerText = todoData.text;

    if (todoData.completed) {

        text.classList.add("completed");

        completed++;

    }

    const actions = document.createElement("div");
    actions.className = "actions";

    const done = document.createElement("button");
    done.innerText = "✔";

    const del = document.createElement("button");
    del.innerText = "❌";

    

    done.onclick = function () {

        if (text.classList.contains("completed"))
            return;

        fetch(`${API_URL}/${todo.dataset.id}`, {

            method: "PUT",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({

                text: text.innerText,
                completed: true

            })

        })

            .then(response => response.json())

            .then(() => {

                text.classList.add("completed");

                completed++;

                completedCount.innerText = completed;

            });

    };

    
    // delete

    del.onclick = function () {

        fetch(`${API_URL}/${todo.dataset.id}`, {

            method: "DELETE"

        })

            .then(() => {

                if (text.classList.contains("completed")) {

                    completed--;

                    completedCount.innerText = completed;

                }

                todo.remove();

            });

    };

    actions.append(done);
    actions.append(del);

    todo.append(text);
    todo.append(actions);

    todoList.append(todo);

    completedCount.innerText = completed;

}