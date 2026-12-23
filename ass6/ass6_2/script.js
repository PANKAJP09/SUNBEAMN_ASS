let task = document.getElementById("task");
let add = document.getElementById("add");
let taskList = document.getElementById("taskList");
let total = document.getElementById("total");

let completed = document.getElementById("completed");

  function updateCount() {

    let allTasks = document.querySelectorAll(".task-item");

    let doneTasks = document.querySelectorAll(".task-item input:checked");

    total.innerText = allTasks.length;

    completed.innerText = doneTasks.length;

}
add.addEventListener("click", function() {
    let value = task.value.trim();
    if(value == "") {
        alert("Please enter a task");
    }
    else {
        let div = document.createElement("div");
        div.className = "task-item";
     let check = document.createElement("input");
        check.type = "checkbox";
     let span = document.createElement("span");
        span.innerText = value;
        let del = document.createElement("button");
        del.innerText = "Delete";
        check.addEventListener("change", function() {
            updateCount();
        });
        del.addEventListener("click", function() {
            div.remove();
            updateCount();
        });
      div.appendChild(check);
 div.appendChild(span);
  div.appendChild(del);
    taskList.appendChild(div);
 task.value = "";  
   updateCount();
    }

});
