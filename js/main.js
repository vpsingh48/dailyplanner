
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('input').forEach(input => {
    input.addEventListener('focus', () => input.placeholder = '');
  });
});

function signup() {
  const email = document.getElementById('signupEmail').value;
  const password = document.getElementById('signupPassword').value;
  localStorage.setItem('user', JSON.stringify({ email, password }));
  alert('Signup successful! Please login.');
  window.location.href = 'index.html';
}

function login() {
  const email = document.getElementById('loginEmail').value;
  const password = document.getElementById('loginPassword').value;
  const user = JSON.parse(localStorage.getItem('user'));
  if (user && user.email === email && user.password === password) {
    window.location.href = 'planner.html';
  } else {
    alert('Invalid credentials');
  }
}

function getDateKey() {
  const date = document.getElementById('datePicker').value;
  return `tasks_${date}`;
}

function loadTasks() {
  const key = getDateKey();
  const tasks = JSON.parse(localStorage.getItem(key)) || [];
  const taskList = document.getElementById('taskList');
  taskList.innerHTML = '';
  tasks.forEach((task, index) => {
    const li = document.createElement('li');
    li.innerHTML = `<span>${task.time} - ${task.text}</span>
                    <button onclick="deleteTask(${index})">❌</button>`;
    taskList.appendChild(li);
  });
}

function addTask() {
  const time = document.getElementById('timeInput').value;
  const text = document.getElementById('taskInput').value;
  if (!time || !text) return;
  const key = getDateKey();
  const tasks = JSON.parse(localStorage.getItem(key)) || [];
  tasks.push({ time, text });
  localStorage.setItem(key, JSON.stringify(tasks));
  loadTasks();
  document.getElementById('timeInput').value = '';
  document.getElementById('taskInput').value = '';
}

function deleteTask(index) {
  const key = getDateKey();
  let tasks = JSON.parse(localStorage.getItem(key)) || [];
  tasks.splice(index, 1);
  localStorage.setItem(key, JSON.stringify(tasks));
  loadTasks();
}
