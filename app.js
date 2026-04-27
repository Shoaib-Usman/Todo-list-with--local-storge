var toDoList = JSON.parse(localStorage.getItem('Todos')) || [];
var userInput = document.getElementById("user-input");
var currentEditIndex = null;

renderToDoList();

function getUserInput() {
    var value = userInput.value.trim();
    if (value === "") {
        return;
    }
    toDoList.push(value);
    userInput.value = "";
    localStorage.setItem('Todos', JSON.stringify(toDoList)); 
    renderToDoList();
}

function renderToDoList() {
    var list = document.getElementById("todo-list");
    list.innerHTML = "";

    for (var i = 0; i < toDoList.length; i++) {
        list.innerHTML += `
        <div class="todo-items">
            <span class="todo-text">${i + 1} : ${toDoList[i]}</span>
            <div class="btns">
                <button type="button" class="edit-btn" onclick="editTodo(${i})">Edit</button>
                <button type="button" class="dlt-btn" onclick="deleteTodo(${i})">Delete</button>
            </div>
        </div>`;
    }
}

function editTodo(editIndex) {
    var addButton = document.getElementById('add-btn');
    currentEditIndex = editIndex;

    addButton.innerHTML = 'Update';
    addButton.setAttribute('onclick', 'updateButton()');
    userInput.value = toDoList[editIndex];
}

function updateButton() {
    var addButton = document.getElementById('add-btn');

    if (userInput.value.trim() !== "") {
        toDoList[currentEditIndex] = userInput.value;
        localStorage.setItem('Todos', JSON.stringify(toDoList)); 
    }

    userInput.value = "";
    addButton.innerHTML = 'Add';
    addButton.setAttribute('onclick', 'getUserInput()');

    currentEditIndex = null;
    renderToDoList();
}

function deleteTodo(index) {
    toDoList.splice(index, 1);
    localStorage.setItem('Todos', JSON.stringify(toDoList)); 
    renderToDoList();
}