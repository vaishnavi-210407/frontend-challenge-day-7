const input = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const list = document.getElementById("taskList");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Save to localStorage
function saveTasks(){
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function render(){
  list.innerHTML = "";

  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    if(task.completed) li.classList.add("completed");

    li.innerHTML = `
      <div class="task-left">
        <input type="checkbox" ${task.completed ? "checked" : ""} 
          onchange="toggleComplete(${index})">
        <span>${task.text}</span>
      </div>

      <div class="actions">
        <span class="edit" onclick="editTask(${index})">✏️</span>
        <span class="delete" onclick="deleteTask(${index})">🗑️</span>
      </div>
    `;

    list.appendChild(li);
  });
}

// Add Task
function addTask(){
  const text = input.value.trim();
  if(text === "") return;

  tasks.push({ text, completed:false });
  input.value = "";
  saveTasks();
  render();
}

addBtn.onclick = addTask;

input.addEventListener("keypress",(e)=>{
  if(e.key==="Enter") addTask();
});

// Delete
function deleteTask(index){
  tasks.splice(index,1);
  saveTasks();
  render();
}

// Toggle Complete
function toggleComplete(index){
  tasks[index].completed = !tasks[index].completed;
  saveTasks();
  render();
}

// Edit
function editTask(index){
  const newText = prompt("Edit task:", tasks[index].text);
  if(newText !== null && newText.trim() !== ""){
    tasks[index].text = newText;
    saveTasks();
    render();
  }
}

// Initial Load
render();