const taskInput = document.getElementById("task-text");
const taskDate = document.getElementById("task-date");
const addTaskBtn = document.getElementById("add-task");
const taskList = document.getElementById("task-list");
const themeToggle = document.getElementById("theme-toggle");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let darkMode = JSON.parse(localStorage.getItem("darkMode")) || false;

function saveTasks(){
localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks(){

taskList.innerHTML="";

tasks.forEach((task,index)=>{

const li=document.createElement("li");
li.className="task";

if(task.completed){
li.classList.add("completed");
}

const left=document.createElement("div");

const span=document.createElement("span");
span.textContent=task.text;

span.addEventListener("click",()=>{
toggleTask(index);
});

left.appendChild(span);

if(task.date){
const small=document.createElement("small");
small.textContent="Due: "+task.date;
left.appendChild(small);
}

const right=document.createElement("div");

const editBtn=document.createElement("button");
editBtn.textContent="✏️";

editBtn.addEventListener("click",()=>{
editTask(index);
});

right.appendChild(editBtn);

const delBtn=document.createElement("button");
delBtn.textContent="❌";

delBtn.addEventListener("click",()=>{
deleteTask(index);
});

right.appendChild(delBtn);

li.appendChild(left);
li.appendChild(right);

taskList.appendChild(li);

});

}

function addTask(){

const text=taskInput.value.trim();
const date=taskDate.value;

if(text===""){
alert("Please enter a task");
return;
}

tasks.push({
text:text,
date:date,
completed:false
});

saveTasks();
renderTasks();

taskInput.value="";
taskDate.value="";
}

addTaskBtn.addEventListener("click",addTask);

taskInput.addEventListener("keydown",(e)=>{
if(e.key==="Enter"){
addTask();
}
});

function toggleTask(index){

tasks[index].completed=!tasks[index].completed;

saveTasks();
renderTasks();

}

function deleteTask(index){

tasks.splice(index,1);

saveTasks();
renderTasks();

}

function editTask(index){

const newText = prompt("Edit your task", tasks[index].text);

if(newText !== null && newText.trim() !== ""){

tasks[index].text = newText.trim();

saveTasks();
renderTasks();

}}

function applyTheme(){

if(darkMode){
document.body.classList.add("dark");
themeToggle.textContent="☀️";
}else{
document.body.classList.remove("dark");
themeToggle.textContent="🌙";
}

}

themeToggle.addEventListener("click",()=>{

darkMode=!darkMode;

localStorage.setItem("darkMode",JSON.stringify(darkMode));

applyTheme();

});

applyTheme();
renderTasks();