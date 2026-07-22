//getting elements

const todoInput = document.getElementById("todoInput");
const addBtn = document.getElementById("addBtn");
const todoList = document.getElementById("todoList");


//array to store tasks

let todos = [];



//load tasks when page starts

window.onload = function(){

    const savedTodos = localStorage.getItem("todos");

    if(savedTodos){

        todos = JSON.parse(savedTodos);

    }

    renderTodo();

};




//save data in local storage

function saveTodo(){

    localStorage.setItem(
        "todos",
        JSON.stringify(todos)
    );

}




//add task

function addTodo(){

    const task = todoInput.value.trim();

    if(task === ""){

        alert("Please enter a task.");
        return;

    }

    const todoObject = {

        text:task,
        completed:false

    };


    todos.push(todoObject);

    saveTodo();

    renderTodo();

    todoInput.value="";

}



//display tasks

function renderTodo(){

    todoList.innerHTML="";


    todos.forEach((todo,index)=>{

        createTodoItem(todo,index);

    });

}



//create list item

function createTodoItem(todo,index){

    const li = document.createElement("li");



    //task section

    const taskDiv = document.createElement("div");

    taskDiv.className="task";


    const checkbox = document.createElement("input");

    checkbox.type="checkbox";

    checkbox.checked=todo.completed;


    checkbox.addEventListener("change",()=>{

        todo.completed=!todo.completed;

        saveTodo();

        renderTodo();

    });



    const span = document.createElement("span");

    span.textContent=todo.text;


    if(todo.completed){

        span.classList.add("completed");

    }


    taskDiv.appendChild(checkbox);

    taskDiv.appendChild(span);




    //buttons section

    const actionDiv = document.createElement("div");

    actionDiv.className="actions";


    //edit button

    const editBtn = document.createElement("button");

    editBtn.textContent="Edit";

    editBtn.className="edit";


    editBtn.addEventListener("click",()=>{

        editTodo(index);

    });



    //delete button

    const deleteBtn = document.createElement("button");

    deleteBtn.textContent="Delete";

    deleteBtn.className="delete";


    deleteBtn.addEventListener("click",()=>{

        deleteTodo(index);

    });



    actionDiv.appendChild(editBtn);

    actionDiv.appendChild(deleteBtn);



    li.appendChild(taskDiv);

    li.appendChild(actionDiv);


    todoList.appendChild(li);

}



//delete task

function deleteTodo(index){

    todos.splice(index,1);

    saveTodo();

    renderTodo();

}



//edit task

function editTodo(index){

    const updatedTask = prompt(
        "Edit your task:",
        todos[index].text
    );


    if(updatedTask!==null &&
        updatedTask.trim()!==""){

        todos[index].text =
        updatedTask.trim();

        saveTodo();

        renderTodo();

    }

}



//button event

addBtn.addEventListener(
    "click",
    addTodo
);


//enter key support

todoInput.addEventListener(
    "keypress",
    function(event){

        if(event.key==="Enter"){

            addTodo();

        }

    }
);