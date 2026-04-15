const tasks = [];
const taskList = document.querySelector('#task-list');
const todoInput = document.querySelector('#todo-input');
const submit = document.querySelector('#submit');
const todoForm = document.querySelector('#todo-form');

function isDuplicateTask(newTitle, excludeIndex = -1) {
    const isDuplicate = tasks.some(
        (task, index) => task.title.toLowerCase() === newTitle.toLowerCase() && excludeIndex !== index
    );
    return isDuplicate;
}

taskList.onclick = function (e) {
    const taskItem = e.target.closest(".task-item")
    const taskIndex = +taskItem.getAttribute('task-index')
    const task = tasks[taskIndex];
    if (e.target.closest('.edit')) {
        let newTitle = prompt("Enter the new task title:", task.title)
        if (newTitle === null) return;
        newTitle = newTitle.trim()
        if (!newTitle) {
            alert("Tiêu đề không được trống");
            return;
        }
        if (isDuplicateTask(newTitle, taskIndex)) {
            alert("Công việc đã tồn tại");
            return;
        }
        task.title = newTitle;
        render();
    }
    if (e.target.closest('.done')) {
        task.completed = !task.completed;
        render();
        return;
    }
    if (e.target.closest(".delete")) {
        if (confirm("Chac chan xoa?")) {
            tasks.splice(taskIndex, 1)
            render();
        }
    }
}

todoForm.onsubmit = function (e) {
    e.preventDefault();
    const value = todoInput.value.trim();
    if (isDuplicateTask(value)) {
        alert("Công việc đã tồn tại");
        return;
    };

    if (!value) {
        alert("Vui long khong de trong!")
        return;
    };

    const newTask = {
        title: value,
        completed: false
    }
    tasks.push(newTask);
    render();
    todoInput.value = "";
}
function render() {
    if (!tasks.length) {
        taskList.innerHTML = '<li class="empty-message">Hiện không có công việc nào</li>';
        return;
    }
    const html = tasks.map((task, index) => ` 
    <li id="task-item" class="task-item ${task.completed ? "completed" : ""}" task-index = "${index}">
        <span class="task-title">${task.title}</span>
        <div class="task-action">
            <button class="task-btn edit">Edit</button>
            <button class="task-btn done">${task.completed ? "Hoan Thanh" : "Chua hoan thanh"}</button>
            <button class="task-btn delete">Delete</button>
        </div>
    </li>
`).join("")
    taskList.innerHTML = html;
}

render();