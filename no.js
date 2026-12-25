const addBtn = document.getElementById("add-btn");
const formBox = document.querySelector(".hoverto");
const closeBtn = document.getElementById("close-btn"); // زر الإغلاق

if (addBtn && formBox) {
  addBtn.addEventListener("click", function () {
    formBox.classList.toggle("show");
  });
}

if (closeBtn && formBox) {
  closeBtn.addEventListener("click", function () {
    formBox.classList.remove("show");
  });
}

// 1. قائمة btnYou / meunAss
const btnYou = document.getElementById("btnYou");
const meunAss = document.getElementById("meunAss");

if (btnYou && meunAss) {
  btnYou.addEventListener("click", (e) => {
    e.stopPropagation();
    meunAss.classList.toggle("l");
  });

  document.addEventListener("click", (e) => {
    if (!meunAss.contains(e.target) && !btnYou.contains(e.target)) {
      meunAss.classList.add("l");
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") meunAss.classList.add("l");
  });
}

// 2. قائمة navBorn / alownBorn
const ssa = document.getElementById("navBorn");
const alownBorn = document.getElementById("alownBorn");

if (ssa && alownBorn) {
  ssa.addEventListener("click", (m) => {
    m.stopPropagation();
    alownBorn.classList.toggle("nenga");
  });

  document.addEventListener("click", (m) => {
    if (!alownBorn.contains(m.target) && !ssa.contains(m.target)) {
      alownBorn.classList.add("nenga");
    }
  });

  document.addEventListener("keydown", (m) => {
    if (m.key === "Escape") alownBorn.classList.add("nenga");
  });
}

// 3. قائمة rool / toor
const loor = document.getElementById("rool");
const toor = document.getElementById("toor");
const clBtn = document.getElementById("cl_btn");

if (loor && toor) {
  loor.addEventListener("click", (f) => {
    f.stopPropagation();
    toor.classList.toggle("mohamed");
  });
}

if (clBtn && toor) {
  clBtn.addEventListener("click", (f) => {
    f.stopPropagation();
    toor.classList.add("mohamed");
  });
}

// 4. مودال melover (بزر ilove_you وكلاس closed) ومودال head (بزر UTtF وكلاس hahaha)
const iloveyou = document.getElementById("ilove_you");
const melover = document.getElementById("melover");

const UTF = document.getElementById("UTtF");
const head = document.getElementById("head");

if (iloveyou && melover) {
  iloveyou.addEventListener("click", (e) => {
    e.preventDefault();
    e.stopPropagation();
    melover.classList.toggle("closed");
  });

  melover.addEventListener("click", (e) => {
    if (e.target === melover) {
      melover.classList.add("closed");
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      melover.classList.add("closed");
    }
  });
}

if (UTF && head) {
  UTF.addEventListener("click", (d) => {
    d.preventDefault();
    d.stopPropagation();
    head.classList.toggle("hahaha");
  });

  head.addEventListener("click", (d) => {
    if (d.target === head) {
      head.classList.add("hahaha");
    }
  });

  document.addEventListener("keydown", (d) => {
    if (d.key === "Escape") {
      head.classList.add("hahaha");
    }
  });
}

// 5. أزرار الإغلاق داخل الفورم (.close-modal)
document.querySelectorAll(".close-modal").forEach((btn) => {
  btn.addEventListener("click", (e) => {
    e.stopPropagation();

    const meloverModal = btn.closest("#melover");
    const headModal = btn.closest("#head");

    if (meloverModal) meloverModal.classList.add("closed");
    if (headModal) headModal.classList.add("hahaha");
  });
});

// التسجيل
const tabBtns = document.querySelectorAll(".tab-btn");
const forms = document.querySelectorAll(".auth-form");

tabBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    tabBtns.forEach(b => b.classList.remove("active"));
    forms.forEach(f => f.classList.remove("active"));

    btn.classList.add("active");
    const target = btn.dataset.tab === "login" ? "loginForm" : "signupForm";
    const targetForm = document.getElementById(target);
    if (targetForm) targetForm.classList.add("active");
  });
});

document.querySelectorAll(".toggle-pass").forEach(btn => {
  btn.addEventListener("click", () => {
    const input = btn.previousElementSibling;
    const icon = btn.querySelector("i");
    if (input && input.type === "password") {
      input.type = "text";
      if (icon) icon.classList.replace("fa-eye", "fa-eye-slash");
    } else if (input) {
      input.type = "password";
      if (icon) icon.classList.replace("fa-eye-slash", "fa-eye");
    }
  });
});




// ===== وضع النهار والليل =====
const themeToggle = document.getElementById("themeToggle");
const savedTheme = localStorage.getItem("theme");

function applyTheme(isLight) {
  document.body.classList.toggle("light-mode", isLight);
  localStorage.setItem("theme", isLight ? "light" : "dark");

  if (themeToggle) {
    const icon = themeToggle.querySelector("i");
    const label = themeToggle.querySelector("span");
    if (icon) {
      icon.classList.toggle("fa-sun", !isLight);
      icon.classList.toggle("fa-moon", isLight);
    }
    if (label) {
      label.textContent = isLight ? "Dark" : "Light";
    }
  }
}

applyTheme(savedTheme === "light");

if (themeToggle) {
  themeToggle.addEventListener("click", function () {
    const isCurrentlyLight = document.body.classList.contains("light-mode");
    applyTheme(!isCurrentlyLight);
  });
}


// ===== نظام الليستات =====
const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const taskCounter = document.getElementById("taskCounter");
const taskEmpty = document.getElementById("taskEmpty");
const searchInput = document.getElementById("valyou"); // خانة البحث
const filterBtns = document.querySelectorAll(".task-filters button[data-filter]");

let tasks = (JSON.parse(localStorage.getItem("tasks")) || []).map(function (t) {
  return typeof t === "string" ? { name: t, done: false } : t;
});
let filter = "all";
let editing = null;

function update() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
  showTasks();
}

function makeButton(text, action) {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.textContent = text;
  btn.addEventListener("click", action);
  return btn;
}

function showTasks() {
  if (!taskList) return;
  taskList.innerHTML = "";
  const word = searchInput ? searchInput.value.trim().toLowerCase() : "";

  const visible = tasks.filter(function (t) {
    if (!(t.name + " " + (t.text || "")).toLowerCase().includes(word)) return false;
    if (filter === "active") return !t.done;
    if (filter === "done") return t.done;
    return true;
  });

  visible.forEach(function (task) {
    const li = document.createElement("li");
    li.className = task.done ? "task-item done" : "task-item";

    const check = document.createElement("input");
    check.type = "checkbox";
    check.checked = task.done;
    check.addEventListener("change", function () {
      task.done = check.checked;
      update();
    });

    const span = document.createElement("span");
    span.textContent = (task.open ? "▼ " : "▶ ") + task.name;
    span.style.cursor = "pointer";
    span.addEventListener("click", function () {
      task.open = !task.open;
      update();
    });
const edit = makeButton("Edit", function () {
  editing = task;
  taskInput.value = task.name;
  document.getElementById("taskText").value = task.text || "";
  taskForm.querySelector("button").textContent = "Save";
  taskInput.focus();
});

    const del = makeButton("Delete", function () {
      tasks.splice(tasks.indexOf(task), 1);
      update();
    });

    const body = document.createElement("p");
    body.className = "task-body";
    body.textContent = task.text || "No co.ntent";
    body.hidden = !task.open;
    li.append(check, span, edit, del, body);
    taskList.append(li);
  });

  const doneCount = tasks.filter(function (t) { return t.done; }).length;
  if (taskCounter) {
    taskCounter.textContent = "All: " + tasks.length + " | Finished: " + doneCount + " | Remaining: " + (tasks.length - doneCount);
  }
  if (taskEmpty) {
    taskEmpty.hidden = visible.length > 0;
  }
}


if (taskForm && taskInput) {
  taskForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const name = taskInput.value.trim();
    if (name === "") return;
    const taskTextEl = document.getElementById("taskText");
    const text = document.getElementById("taskText").value.trim();

if (editing && tasks.includes(editing)) {
  editing.name = name;   // تعديل ليستا موجودة
  editing.text = text;
} else {
  tasks.push({ name: name, text: text, done: false }); // ليستا جديدة
}
editing = null;
taskForm.querySelector("button").textContent = "Add List";
    taskForm.reset();
    update();
  });
}

filterBtns.forEach(function (btn) {
  btn.addEventListener("click", function () {
    filter = btn.dataset.filter;
    filterBtns.forEach(function (b) { b.classList.toggle("active", b === btn); });
    showTasks();
  });
});

const clearDoneBtn = document.getElementById("clearDone");
if (clearDoneBtn) {
  clearDoneBtn.addEventListener("click", function () {
    tasks = tasks.filter(function (t) { return !t.done; });
    update();
  });
}

if (searchInput) {
  searchInput.addEventListener("input", showTasks);
  searchInput.addEventListener("keydown", function (e) {
    if (e.key === "Enter" && taskList) {
      taskList.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  });
}

const newListLinks = document.querySelectorAll('a[title="New List"]');
newListLinks.forEach(function (link) {
  link.addEventListener("click", function (e) {
    e.preventDefault();
    if (alownBorn) alownBorn.classList.add("nenga");
    if (taskForm) taskForm.scrollIntoView({ behavior: "smooth", block: "center" });
    if (taskInput) taskInput.focus({ preventScroll: true });
  });
});

showTasks();