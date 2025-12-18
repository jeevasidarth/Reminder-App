//For login button
function login(){
  
}










// To add the task and the date to the list
function setDateText(node, dateStr) {
  node.textContent = dateStr ? ` (Due: ${dateStr})` : "";
}

function addTask() {
  const taskInput = document.getElementById("inputtask");
  const taskText = taskInput.value.trim();
  if (!taskText) {
    alert("Please enter a task!");
    return;
  }

  const taskList = document.getElementById("listofwork");
  const li = document.createElement("li");

  // Task text
  const textSpan = document.createElement("span");
  textSpan.className = "task-text";
  textSpan.textContent = taskText;

  // Due date
  let dueDate = (document.getElementById("duedate")?.value || "").trim();
  const dateSpan = document.createElement("small");
  dateSpan.className = "task-date";
  dateSpan.style.marginLeft = "10px";
  dateSpan.style.color = "orange";
  setDateText(dateSpan, dueDate);

  li.appendChild(textSpan);
  li.appendChild(dateSpan);

  // 🔴 overdue check helper
  function checkOverdue(li, dueDate) {
    if (!dueDate) return; // if no due date, skip

    const today = new Date().toISOString().split("T")[0]; // YYYY-MM-DD
    if (dueDate < today) {
      li.style.backgroundColor = "#ffcccc";   // light red
      li.style.border = "1px solid red";
    } else {
      li.style.backgroundColor = ""; // reset if not overdue
      li.style.border = "";
    }
  }

  // Edit button
  const editBtn = document.createElement("button");
  editBtn.className = "edit-btn";
  editBtn.textContent = "✏️";

  editBtn.addEventListener("click", () => {
    const editing = li.dataset.editing === "true";

    if (!editing) {
      // --- enter edit mode ---
      const textInput = document.createElement("input");
      textInput.type = "text";
      textInput.value = textSpan.textContent;

      const dateInput = document.createElement("input");
      dateInput.type = "date";
      dateInput.value = dueDate;

      li.replaceChild(textInput, textSpan);
      li.replaceChild(dateInput, dateSpan);

      li.dataset.editing = "true";
      editBtn.textContent = "💾";
      textInput.focus();

      const saveIfEnter = (e) => { if (e.key === "Enter") editBtn.click(); };
      textInput.addEventListener("keydown", saveIfEnter);
      dateInput.addEventListener("keydown", saveIfEnter);

    } else {
      // --- save mode ---
      const textInput = li.querySelector('input[type="text"]');
      const dateInput = li.querySelector('input[type="date"]');

      textSpan.textContent = textInput.value.trim();
      dueDate = dateInput.value.trim();
      setDateText(dateSpan, dueDate);

      li.replaceChild(textSpan, textInput);
      li.replaceChild(dateSpan, dateInput);

      li.dataset.editing = "false";
      editBtn.textContent = "✏️";

      // 🔴 check overdue again after editing
      checkOverdue(li, dueDate);
    }
  });

  // Delete button
  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "❌";
  deleteBtn.onclick = () => taskList.removeChild(li);

  // Add buttons
  li.appendChild(editBtn);
  li.appendChild(deleteBtn);

  // Insert into list
  taskList.appendChild(li);

  // Clear inputs
  taskInput.value = "";
  const duedateInput = document.getElementById("duedate");
  if (duedateInput) duedateInput.value = "";

  // 🔴 check overdue immediately when adding
  checkOverdue(li, dueDate);
}


function clearall(){
    const taskList = document.getElementById('listofwork')
    taskList.innerHTML = ''

}

function darkmode() {
  document.body.classList.toggle("dark-theme");

  const btn = document.getElementById("darkmode");
  if (document.body.classList.contains("dark-theme")) {
    btn.textContent = "🌞";
  } else {
    btn.textContent = "🌙";
  }
}

document.getElementById("login").addEventListener("click", function() {
  window.location.href = "login.html";
});


