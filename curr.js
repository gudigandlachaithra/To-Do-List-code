const inputext = document.getElementById("input");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

addBtn.addEventListener("click",()=>{
    const text = inputext.value.trim();

    if(text === ""){
        return;
    }

    const li = document.createElement("li");
    li.textContent = text;
    li.style.paddingLeft ="10px";

    const delBtn = document.createElement("button");
    delBtn.textContent = "X";
    delBtn.style.marginLeft = "10px";
    delBtn.style.width = "20px";

    li.addEventListener("click", () => {
        li.classList.toggle("completed");
    });

    delBtn.addEventListener("click",()=>{
        li.remove();
    });

    li.appendChild(delBtn);
    taskList.appendChild(li);
    inputext.value = "";
});