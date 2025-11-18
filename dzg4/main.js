const input = document.getElementById("todo-input");
const list = document.getElementById("todo-list");


input.addEventListener("keypress", function (e) {
    if (e.key === "Enter" && input.value.trim() !== "") {
        addTask(input.value);
        input.value = ""; 
    }
});

function addTask(text) {
    const li = document.createElement("li");

    const span = document.createElement("span");
    span.textContent = text;

    const del = document.createElement("span");
    del.textContent = "✖";
    del.classList.add("delete");

    
    span.addEventListener("click", () => {
        li.classList.toggle("done");
    });

   
    span.addEventListener("dblclick", () => {
        editTask(span);
    });

    del.addEventListener("click", () => li.remove());

    li.appendChild(span);
    li.appendChild(del);
    list.appendChild(li);
}

function editTask(span) {
    const oldText = span.textContent;
    const input = document.createElement("input");
    input.value = oldText;

    span.replaceWith(input);
    input.focus();

  
    input.addEventListener("keypress", (e) => {
        if (e.key === "Enter") {
            const newSpan = document.createElement("span");
            newSpan.textContent = input.value || oldText;

            newSpan.addEventListener("click", () =>
                newSpan.parentElement.classList.toggle("done")
            );

            newSpan.addEventListener("dblclick", () => editTask(newSpan));

            input.replaceWith(newSpan);
        }
    });

   
    input.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
            input.replaceWith(span);
        }
    });
}