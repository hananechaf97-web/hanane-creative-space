
document.addEventListener("DOMContentLoaded", () => {

  // 1. DARK / LIGHT MODE
  const themeBtn = document.getElementById("themeBtn");

  if (localStorage.getItem("hananeTheme") === "dark") {
    document.body.classList.add("dark");
  }

  function updateTheme() {
    themeBtn.textContent =
      document.body.classList.contains("dark")
        ? "☀️ Light"
        : "🌙 Dark";
  }

  updateTheme();

  themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    localStorage.setItem(
      "hananeTheme",
      document.body.classList.contains("dark") ? "dark" : "light"
    );

    updateTheme();
  });


  // 2. MOBILE MENU
  const menuBtn = document.getElementById("menuBtn");
  const navLinks = document.getElementById("navLinks");

  menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("open");
    menuBtn.textContent =
      navLinks.classList.contains("open") ? "✕" : "☰";
  });

  navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuBtn.textContent = "☰";
    });
  });


  // 3. DAILY PLANNER
  const taskInput = document.getElementById("taskInput");
  const addTaskBtn = document.getElementById("addTaskBtn");
  const taskList = document.getElementById("taskList");
  const taskCount = document.getElementById("taskCount");
  const completedCount = document.getElementById("completedCount");
  const emptyMessage = document.getElementById("emptyMessage");

  let tasks = [];

  try {
    tasks = JSON.parse(localStorage.getItem("hananeTasks")) || [];
    if (!Array.isArray(tasks)) tasks = [];
  } catch {
    tasks = [];
  }

  function saveTasks() {
    localStorage.setItem("hananeTasks", JSON.stringify(tasks));
  }

  function renderTasks() {
    taskList.innerHTML = "";

    const completed = tasks.filter(task => task.done).length;

    taskCount.textContent = tasks.length + " tasks";
    completedCount.textContent = completed + " completed";

    emptyMessage.style.display =
      tasks.length === 0 ? "block" : "none";

    tasks.forEach(task => {
      const li = document.createElement("li");

      const label = document.createElement("label");
      label.className = "task-label";

      if (task.done) label.classList.add("done");

      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.checked = task.done;

      checkbox.addEventListener("change", () => {
        task.done = checkbox.checked;
        saveTasks();
        renderTasks();
      });

      const span = document.createElement("span");
      span.textContent = task.text;

      label.append(checkbox, span);

      const deleteBtn = document.createElement("button");
      deleteBtn.textContent = "✕";
      deleteBtn.className = "delete-task";

      deleteBtn.addEventListener("click", () => {
        tasks = tasks.filter(item => item.id !== task.id);
        saveTasks();
        renderTasks();
      });

      li.append(label, deleteBtn);
      taskList.appendChild(li);
    });
  }

  function addTask() {
    const text = taskInput.value.trim();

    if (!text) {
      taskInput.focus();
      return;
    }

    tasks.push({
      id: Date.now() + Math.random(),
      text: text,
      done: false
    });

    saveTasks();
    renderTasks();
    taskInput.value = "";
    taskInput.focus();
  }

  addTaskBtn.addEventListener("click", addTask);

  taskInput.addEventListener("keydown", event => {
    if (event.key === "Enter") addTask();
  });

  renderTasks();


  // 4. FOCUS TIMER
  const timerDisplay = document.getElementById("timerDisplay");
  const timerStatus = document.getElementById("timerStatus");

  const startTimer = document.getElementById("startTimer");
  const pauseTimer = document.getElementById("pauseTimer");
  const resetTimer = document.getElementById("resetTimer");

  const initialTime = 25 * 60;
  let remainingTime = initialTime;
  let timerInterval = null;

  function displayTime() {
    const minutes = Math.floor(remainingTime / 60);
    const seconds = remainingTime % 60;

    timerDisplay.textContent =
      String(minutes).padStart(2, "0") + ":" +
      String(seconds).padStart(2, "0");
  }

  function stopTimer() {
    clearInterval(timerInterval);
    timerInterval = null;
  }

  startTimer.addEventListener("click", () => {
    if (timerInterval !== null) return;

    if (remainingTime <= 0) {
      remainingTime = initialTime;
      displayTime();
    }

    timerStatus.textContent = "You're doing great! ✨";

    timerInterval = setInterval(() => {
      remainingTime--;
      displayTime();

      if (remainingTime <= 0) {
        stopTimer();
        timerStatus.textContent = "Session completed! 🎉";
        alert("Congratulations Hanane! 🌸");
      }
    }, 1000);
  });

  pauseTimer.addEventListener("click", () => {
    stopTimer();
    timerStatus.textContent = "Timer paused ♡";
  });

  resetTimer.addEventListener("click", () => {
    stopTimer();
    remainingTime = initialTime;
    displayTime();
    timerStatus.textContent = "Ready to focus?";
  });

  displayTime();


  // 5. DAILY INSPIRATION
  const quotes = [
    ["Believe in yourself and all that you are.", "Daily Reminder"],
    ["Small progress is still progress.", "Keep Growing"],
    ["Your dreams are worth working for.", "Never Give Up"],
    ["You are capable of amazing things.", "Believe in Yourself"],
    ["Create a life that feels good inside.", "Choose Happiness"],
    ["Every day is a new opportunity to shine.", "New Beginnings"],
    ["Be proud of how far you have come.", "A Little Reminder"],
    ["Great things take time. Be patient.", "Trust the Journey"]
  ];

  const quoteText = document.getElementById("quoteText");
  const quoteAuthor = document.getElementById("quoteAuthor");
  const newQuoteBtn = document.getElementById("newQuoteBtn");

  let previousQuote = -1;

  newQuoteBtn.addEventListener("click", () => {
    let randomIndex;

    do {
      randomIndex = Math.floor(Math.random() * quotes.length);
    } while (randomIndex === previousQuote);

    previousQuote = randomIndex;

    quoteText.textContent = quotes[randomIndex][0];
    quoteAuthor.textContent = "— " + quotes[randomIndex][1];
  });


  // 6. CONTACT ME
  const contactForm = document.getElementById("contactForm");
  const formMessage = document.getElementById("formMessage");

  const contactEmail = "YOUR_EMAIL@example.com";

  contactForm.addEventListener("submit", event => {
    event.preventDefault();

    if (!contactForm.reportValidity()) return;

    if (contactEmail === "YOUR_EMAIL@example.com") {
      formMessage.textContent =
        "Please add your email address in script.js first.";
      return;
    }

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    const subject = encodeURIComponent("Message from " + name);

    const body = encodeURIComponent(
      "Name: " + name +
      "\nEmail: " + email +
      "\n\nMessage:\n" + message
    );

    formMessage.textContent = "Opening your email application... 💌";

    window.location.href =
      "mailto:" + contactEmail +
      "?subject=" + subject +
      "&body=" + body;
  });


  // 7. FOOTER YEAR
  const footer = document.querySelector("footer p:last-child");

  if (footer) {
    footer.textContent =
      "Made with ♡ by Hanane | © " + new Date().getFullYear();
  }

});
