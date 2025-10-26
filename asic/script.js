// ==========================
// PART 1: Introduction to JavaScript
// ==========================

// Task 0 - Console and alert
console.log("Name: Demeugaliyev Alikhan, Group: MT-2404");
alert("Hello, JavaScript World!");

// Task 1 - Variables & Operators
let myName = "Demeugaliyev Alikhan";
let myGroup = "MT-2404";
let number1 = 73;
let number2 = 37;
let isStudent = true;

console.log("Sum:", number1 + number2);
console.log("Product:", number1 * number2);
console.log("Hello, " + myName + " from " + myGroup);
console.log("Boolean value:", isStudent);


// ==========================
// PART 2: DOM Manipulation
// ==========================

// Task 2
function changeText() {
    document.getElementById("text").textContent = "The paragraph text has been changed!";
}

// Task 3
function changeColor() {
    document.getElementById("box").style.backgroundColor = "#a2d2ff";
}
function changeFont() {
    document.getElementById("box").style.fontSize = "24px";
}

// Task 4
function addItem() {
    const list = document.getElementById("itemList");
    const newItem = document.createElement("li");
    newItem.textContent = "Item " + (list.children.length + 1);
    list.appendChild(newItem);
}
function removeItem() {
    const list = document.getElementById("itemList");
    if (list.lastChild) list.removeChild(list.lastChild);
}


// ==========================
// PART 3: Events
// ==========================

// Task 5 - Mouse Events
const hoverBox = document.getElementById("hoverBox");
if (hoverBox) {
    hoverBox.addEventListener("mouseover", () => hoverBox.style.backgroundColor = "#ffadad");
    hoverBox.addEventListener("mouseout", () => hoverBox.style.backgroundColor = "#ccc");
}

// Task 6 - Keyboard Events
const inputField = document.getElementById("textInput");
const displayInput = document.getElementById("displayInput");
if (inputField) {
    inputField.addEventListener("keyup", () => {
        displayInput.textContent = inputField.value;
    });
}

// Task 7 - Form Validation
const form = document.getElementById("myForm");
if (form) {
    form.addEventListener("submit", (e) => {
        const name = document.getElementById("nameField").value.trim();
        const email = document.getElementById("emailField").value.trim();
        const pass = document.getElementById("passField").value.trim();
        const errorMsg = document.getElementById("errorMsg");

        if (!name || !email || !pass) {
            e.preventDefault();
            errorMsg.textContent = "Please fill in all fields!";
        } else {
            errorMsg.textContent = "";
            alert("Form submitted successfully!");
        }
    });
}


// ==========================
// PART 4: Mini Project (To-Do List)
// ==========================
const addTaskBtn = document.getElementById("addTaskBtn");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
let tasks = [];

if (addTaskBtn) {
    addTaskBtn.addEventListener("click", () => {
        const taskText = taskInput.value.trim();
        if (taskText === "") return;

        const li = document.createElement("li");
        li.textContent = taskText;

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.style.marginLeft = "10px";
        deleteBtn.onclick = () => {
            taskList.removeChild(li);
        };

        li.onclick = () => {
            li.style.textDecoration = li.style.textDecoration === "line-through" ? "none" : "line-through";
        };

        li.appendChild(deleteBtn);
        taskList.appendChild(li);
        tasks.push(taskText);
        taskInput.value = "";
    });
}
