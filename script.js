
let tasks = JSON.parse(localStorage.getItem("eduSparkTasks")) || [];
let seconds = 25 * 60;
let timerInterval = null;

function addTask() {
  const input = document.getElementById("taskInput");
  const name = input.value.trim();

  if (!name) {
    alert("اكتبي المهمة الأول!");
    return;
  }

  tasks.push({name, completed: false});
  input.value = "";
  renderTasks();
}

function renderTasks() {
  const list = document.getElementById("taskList");
  list.innerHTML = "";localStorage.setItem("eduSparkTasks", JSON.stringify(tasks));

  tasks.forEach((task, index) => {
    const item = document.createElement("div");
    item.className = "task" + (task.completed ? " completed" : "");

    const name = document.createElement("span");
    name.textContent = task.name;

    const done = document.createElement("button");
    done.textContent = task.completed ? "تم ✓" : "إنجاز";
    done.onclick = () => {
      tasks[index].completed = !tasks[index].completed;
      renderTasks();
    };

    const del = document.createElement("button");
    del.textContent = "حذف";
    del.onclick = () => {
      tasks.splice(index, 1);
      renderTasks();
    };

    item.append(name, done, del);
    list.appendChild(item);
  });

  const completed = tasks.filter(t => t.completed).length;
  const total = tasks.length;

  document.getElementById("total").textContent = total;
  document.getElementById("done").textContent = completed;
  document.getElementById("progress").textContent =
    (total ? Math.round(completed / total * 100) : 0) + "%";
}

function showTime() {
  document.getElementById("timer").textContent =
    String(Math.floor(seconds / 60)).padStart(2, "0") + ":" +
    String(seconds % 60).padStart(2, "0");
}

function startTimer() {
  if (timerInterval !== null) return;

  timerInterval = setInterval(() => {
    if (seconds > 0) {
      seconds--;
      showTime();
    } else {
      pauseTimer();
      alert("أحسنتِ! انتهت جلسة المذاكرة 🎉");
    }
  }, 1000);
}

function pauseTimer() {
  clearInterval(timerInterval);
  timerInterval = null;
}

function resetTimer() {
  pauseTimer();
  seconds = 25 * 60;
  showTime();
}

function checkAnswer(correct) {
  const result = document.getElementById("result");
  result.textContent = correct
    ? "إجابة صحيحة! ممتاز 🎉"
    : "حاولي مرة تانية 💡";
  result.style.color = correct ? "green" : "red";
}

showTime();
renderTasks();
