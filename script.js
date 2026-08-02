const input = document.getElementById("todoInput");
const addBtn = document.getElementById("addBtn");
const todoList = document.getElementById("todoList");
const completedCount = document.getElementById("completedCount");

let completed = 0;

addBtn.addEventListener("click", addTodo);

function addTodo(){

    if(input.value.trim()==="") return;

    const todo=document.createElement("div");
    todo.className="todo";

    const text=document.createElement("span");
    text.innerText=input.value;

    const actions=document.createElement("div");
    actions.className="actions";

    const done=document.createElement("button");
    done.innerText="✔";

    const del=document.createElement("button");
    del.innerText="❌";

    done.onclick=function(){

        if(!text.classList.contains("completed")){
            text.classList.add("completed");
            completed++;
            completedCount.innerText=completed;
        }

    }

    del.onclick=function(){

        if(text.classList.contains("completed")){
            completed--;
            completedCount.innerText=completed;
        }

        todo.remove();

    }

    actions.append(done);
    actions.append(del);

    todo.append(text);
    todo.append(actions);

    todoList.append(todo);

    input.value="";

}