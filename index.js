const inputBox = document.getElementById("input-box");
const listconatiner = document.getElementById("list-container");

function addtask() {
  if (inputBox.value === "") {
    alert("you must write Something");
  } else {
    let li = document.createElement("li");
    li.innerHTML = inputBox.value;
    listconatiner.appendChild(li);
    let span = document.createElement("span");
    span.innerHTML = "\u00d7";
    li.appendChild(span);
  }
  inputBox.value = "";
  saveData();
}
listconatiner.addEventListener(
  "click",
  function (e) {
    if (e.target.tagName === "LI") {
      e.target.classList.toggle("checked");
    } else if (e.target.tagName === "SPAN") {
      e.target.parentElement.remove();
    }
  },
  false
);
function saveData() {
  localStorage.setItem("data", listconatiner.innerHTML);
}
function showTask() {
  listconatiner.innerHTML = localStorage.getItem("data");
}
showTask();
