const tasks = [ // mang chinh de luu cong viec
    {
        title: "Them cong viec",
        completed: true
    },
];
const taskList = document.querySelector('#task-list'); // khai bao the ul
const todoInput = document.querySelector('#todo-input'); // khai bao o input
const submit = document.querySelector('#submit'); // khai bao button
const todoForm = document.querySelector('#todo-form');// khai bao form 

todoForm.onsubmit = function (e) {
    e.preventDefault(); // Ngan chan hanh vi reload lai trang cua google
    const value = todoInput.value.trim(); // tao 1 bien value va lay gia tri cua input gan lai vao bien, va gia tri nay falsy
    if (!value) { // kiem tra bien value
        alert("Vui long khong de trong!") // neu trong value co khoang trang va khong co gia tri thi in ra man hinh
        return; // ket thuc vong lap dieu kien
    }// kiem tra xem bien value co sai hay khong 
    const newTask = { // tao bien newtask moi de luu lai gia tri cua nguoi dung khi nhap vao
        title: value, // phan title nay se lay gia tri value tuc la nguoi dunng nhap vao
        completed: false // phan muc tieu hoan thanh luon mac dinh khi moi them vao la fale
    }
    tasks.push(newTask);// mang tong dung push de nhap gia tri o ham newtask vao
    render(); // chay lai ham render ra giao dien
    todoInput.value = ""; // sau khi chay xong gan lai o input la chuoi rong de tran thon tin
}
function render() { // tao ham render de hien thi ra giao dien
    const html = tasks.map(task => ` // tao ham moi de hien thi ra giao dien, trong mang chinh dung map() de duyet qua mang
    <li class="task-item ${task.completed ? "completed" : ""}">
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

render(); // goi lai ham de hien thi ra giao dien