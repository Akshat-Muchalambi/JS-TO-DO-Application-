// Select elements
let input = document.querySelector("#taskInput");
let button = document.querySelector("#addBtn");
let list = document.querySelector("#taskList");

// Add event listener
button.addEventListener("click", function() {

    let task = input.value;

    if (task !== "") {
        let li = document.createElement("li");
        li.textContent = task;

        list.appendChild(li);

        input.value = ""; // clear input
    }
});