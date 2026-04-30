const API_URL = "http://localhost:8080/tasks";


/* LOAD TASKS */

async function loadTasks(){

const response = await fetch(API_URL + "?sort=date,desc");

const tasks = await response.json();

renderTasks(tasks);
updateStats(tasks);

}


/* RENDER TASKS */

function renderTasks(tasks){

const list = document.getElementById("taskList");
list.innerHTML = "";

const today = new Date().toISOString().split("T")[0];

let todayTasks = [];
let completedTasks = [];
let otherTasks = [];

tasks.forEach(task => {

if(task.date === today && task.status === "Pending"){
todayTasks.push(task);
}
else if(task.status === "Completed"){
completedTasks.push(task);
}
else{
otherTasks.push(task);
}

});


if(todayTasks.length > 0){

const header = document.createElement("h3");
header.innerText = "Today's Tasks";
list.appendChild(header);

todayTasks.forEach(task => createTaskElement(task));

}

if(otherTasks.length > 0){

const header = document.createElement("h3");
header.innerText = "Pending Tasks";
list.appendChild(header);

otherTasks.forEach(task => createTaskElement(task));

}

if(completedTasks.length > 0){

const header = document.createElement("h3");
header.innerText = "Completed Tasks";
list.appendChild(header);

completedTasks.forEach(task => createTaskElement(task));

}

}


/* CREATE TASK */

function createTaskElement(task){

const list = document.getElementById("taskList");

const li = document.createElement("li");

li.innerHTML = `
${task.title} - ${task.status} - ${task.date}

<div>
<button onclick="editTask(${task.id}, \`${task.title}\`)">Edit</button>
<button onclick="completeTask(${task.id}, \`${task.title}\`)">Completed</button>
<button class="delete-btn" onclick="deleteTask(${task.id})">Delete</button>
</div>
`;

list.appendChild(li);

}


/* UPDATE STATS */

function updateStats(tasks){

let total = tasks.length;
let completed = 0;
let pending = 0;

tasks.forEach(task => {

if(task.status === "Completed"){
completed++;
}else{
pending++;
}

});

document.getElementById("totalTasks").innerText = total;
document.getElementById("completedTasks").innerText = completed;
document.getElementById("pendingTasks").innerText = pending;

}


/* ADD TASK */

async function addTask(){

const title = document.getElementById("taskTitle").value;

if(title.trim() === ""){
alert("Task cannot be empty");
return;
}

await fetch(API_URL,{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify({
title:title,
status:"Pending"
})
});

document.getElementById("taskTitle").value="";

loadTasks();

}


/* DELETE */

async function deleteTask(id){

await fetch(API_URL + "/" + id,{
method:"DELETE"
});

loadTasks();

}


/* EDIT */

async function editTask(id, oldTitle){

const newTitle = prompt("Edit task:", oldTitle);

if(!newTitle) return;

await fetch(API_URL + "/" + id,{
method:"PUT",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify({
title:newTitle,
status:"Pending"
})
});

loadTasks();

}


/* COMPLETE */

async function completeTask(id,title){

await fetch(API_URL + "/" + id,{
method:"PUT",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify({
title:title,
status:"Completed"
})
});

loadTasks();

}


/* SEARCH */

async function searchTasks(){

const keyword = document.getElementById("searchBox").value;

if(keyword.trim() === ""){
loadTasks();
return;
}

const response = await fetch(API_URL + "/search?title=" + keyword);

const tasks = await response.json();

renderTasks(tasks);
updateStats(tasks);

}


/* FILTER */

async function filterTasks(status){

const response = await fetch(API_URL);
const tasks = await response.json();

const filtered = tasks.filter(task => task.status === status);

renderTasks(filtered);
updateStats(filtered);

}


/* LOAD ON START */

window.onload = loadTasks;