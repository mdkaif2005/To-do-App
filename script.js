let tasks =
JSON.parse(
localStorage.getItem("tasks")
) || [];
let addBtn =
document.getElementById("add-btn");

let taskInput =
document.getElementById("task-input");

let taskList =
document.getElementById("task-list");

let taskCount =
document.getElementById("task-count");

let clearBtn =
document.getElementById("clear-btn");

function updateTaskCount(){

    taskCount.innerText =
    "Tasks: " + tasks.length;

}
function createTask(taskText){

    let li =
    document.createElement("li");

    let deleteBtn =
    document.createElement("button");

    li.innerText =
    taskText;

    deleteBtn.innerText =
    "❌";

    li.appendChild(deleteBtn);

    deleteBtn.addEventListener(
        "click",
        function(event){

    event.stopPropagation();

    tasks = tasks.filter(function(task){

        return task !== taskText;

    });

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );

    li.remove();
    updateTaskCount();

});


    li.addEventListener(
    "click",
    function(){

        li.classList.toggle(
        "completed");

    });

    taskList.appendChild(li);
    updateTaskCount();

}
tasks.forEach(function(task){

    createTask(task);

});

addBtn.addEventListener(
"click",
function(){

    let taskText =
    taskInput.value;

    

    if(taskText === ""){

    alert("Please enter a task!");

    return;

}
tasks.push(taskText);

    console.log(tasks);

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
);

createTask(taskText);
taskInput.value = "";

});
taskInput.addEventListener(
"keypress",
function(event){

    if(event.key === "Enter"){

        addBtn.click();

    }

});
clearBtn.addEventListener(
"click",
function(){

    tasks = [];

    localStorage.setItem(
    "tasks",
    JSON.stringify(tasks)
    );

    taskList.innerHTML = "";

    updateTaskCount();

});
updateTaskCount();