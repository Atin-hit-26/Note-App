const input = document.getElementById("input");
const addBtn = document.getElementById("butn");
const list = document.getElementById("list");
const theme = document.getElementById("theme");
const icon=document.getElementById("theme-icon");

let editTodo = null;

function createTask(taskText) {
    const li = document.createElement("li");
    li.className = "flex items-center justify-between border-b border-blue-400 pb-2 px-2";

    // left div
    const leftDiv = document.createElement("div");
    leftDiv.className = "flex items-center";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "mr-3 w-5 h-5 text-blue-600 cursor-pointer";

    const span = document.createElement("span");
    span.className = "font-semibold text-blue-800 dark:text-white";
    span.innerText = taskText;

    leftDiv.appendChild(checkbox);
    leftDiv.appendChild(span);

    // right div
    const btnDiv = document.createElement("div");
    btnDiv.className = "flex gap-3";

    const editBtn = document.createElement("button");
    editBtn.innerHTML = "Edit";
    editBtn.className = "text-green-500 font-semibold";
    btnDiv.appendChild(editBtn);

    const deleteBtn = document.createElement("button");
    deleteBtn.innerHTML = "Delete";
    deleteBtn.className = "text-red-500 font-semibold";
    btnDiv.appendChild(deleteBtn);

    li.appendChild(leftDiv);
    li.appendChild(btnDiv);
    list.appendChild(li);

    input.value = "";
}

const updateList = (event) => {
    const target = event.target;

    if (target.innerHTML === "Delete") {
        const listItem = target.closest("li");
        list.removeChild(listItem);
    }

    if (target.innerHTML === "Edit") {
        const listItem = target.closest("li");
        const taskText = listItem.querySelector("span");

        input.value = taskText.innerText;
        input.focus();
        addBtn.value = "Edit";
        editTodo = listItem;
    }
};

addBtn.addEventListener("click", () => {
    const task = input.value.trim();

    if (task === "") {
        alert("Please write something before adding.");
        return;
    }

    if (addBtn.value === "Edit" && editTodo) {
        const taskText = editTodo.querySelector("span");
        taskText.innerHTML = task;

        addBtn.value = "Add";
        input.value = "";
        editTodo = null;
        return;
    }

    createTask(task);
    input.value = "";
});

list.addEventListener("click", updateList);


theme.addEventListener("click", () => {
    document.documentElement.classList.toggle("dark");

    const html=document.documentElement;

    //if dark,show sun icon.
    if(html.classList.contains("dark")){
        icon.src="icons8-sun (1).svg";
        
    }
    //if light,show moon icon.
    else{
        icon.src="icons8-dark-mode-32.png";
    }

});
