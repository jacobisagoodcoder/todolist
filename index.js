const addHabitBtn = document.getElementById("addHabit");
const habitInput = document.getElementById("habitInput");
let habitCount = Number(localStorage.getItem("habitCount"));
const checkboxes = document.getElementsByClassName("checkbox");

if (!habitCount) {
  localStorage.setItem("habitCount", 0);
}

addHabitBtn.addEventListener("click", () => {
  const habitValue = habitInput.value;
  appendHabit(habitValue);
  clearForm();
  habitInput.focus();
});

habitInput.addEventListener("keypress", (event) => {
  console.log("added event listener to keypress");
  if (event.key === "Enter") {
    event.preventDefault();
    addHabitBtn.click();
  }
});

function appendHabit(value) {
  if (value.length > 0) {
    habitCount = Number(localStorage.getItem("habitCount"));
    const habitList = document.getElementById("habitList");
    const habitListItem = document.createElement("li");
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.id = `habit_${habitCount}`;
    checkbox.setAttribute("class", "checkbox");
    checkbox.setAttribute("onClick", "removeHabitFromLocalStorage(this.id)");
    habitListItem.append(checkbox);
    habitListItem.append(" ");
    habitListItem.append(value);
    habitList.appendChild(habitListItem);
      saveHabitToLocalStorage(value);

  } else {
    //replace with css warning later
    alert("Please enter a habit.");
  }
}

function incrementHabitKeyCount(count) {
    console.log('begin incrementing habit count');
  return (localStorage.setItem('habitCount', count + 1));
}

function saveHabitToLocalStorage(value) {
  if (value.length > 0) {
    localStorage.setItem(`habit_${habitCount}`, value);
    localStorage.setItem("habitCount", habitCount);
    console.log('incrementing habit count');
    incrementHabitKeyCount(habitCount);
  }
}

function clearForm() {
  habitInput.value = "";
  habitInput.textContent = "";
}

document.addEventListener("DOMContentLoaded", () => {
  const storedHabits = Object.keys(localStorage).filter((key) =>
    key.startsWith("habit_")
  );




  storedHabits.forEach((habit) => {
  const value = localStorage.getItem(habit);

  const habitList = document.getElementById("habitList");
  const habitListItem = document.createElement("li");
  const checkbox = document.createElement("input");

  checkbox.type = "checkbox";
  checkbox.id = habit;
  checkbox.setAttribute("class", "checkbox");
  checkbox.setAttribute("onClick", "removeHabitFromLocalStorage(this.id)");

  habitListItem.append(checkbox);
  habitListItem.append(" ");
  habitListItem.append(value);
  habitList.appendChild(habitListItem);
});

});

function removeHabitFromLocalStorage(id) {
  localStorage.removeItem(id);
  const thisCheckbox = document.getElementById(id);
  thisCheckbox.parentElement.remove();
}
