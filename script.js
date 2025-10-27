const list = document.getElementById('taskList');
const search = document.getElementById('search');
const addBtn = document.getElementById('addBtn');
const newTask = document.getElementById('newTask');
const newDate = document.getElementById('newDate');

let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

function saveTasks() {
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

function renderTasks(filter = '') {
  list.innerHTML = '';

  tasks
    .filter(t => t.text.toLowerCase().includes(filter.toLowerCase()))
    .forEach((task, index) => {
      const li = document.createElement('li');
      const text = document.createElement('span');
      text.innerHTML = highlight(task.text, filter);
      text.addEventListener('click', () => editTask(index, text));
      
      const date = document.createElement('small');
      date.textContent = task.date ? ` (${task.date})` : '';

      const del = document.createElement('button');
      del.textContent = '🗑️';
      del.addEventListener('click', () => deleteTask(index));

      li.appendChild(text);
      li.appendChild(date);
      li.appendChild(del);
      list.appendChild(li);
    });
}

function highlight(text, filter) {
  if (!filter) return text;
  const regex = new RegExp(`(${filter})`, 'gi');
  return text.replace(regex, '<span class="highlight">$1</span>');
}

function addTask() {
  const text = newTask.value.trim();
  const date = newDate.value;

  if (text.length < 3 || text.length > 255) {
    alert('Zadanie musi mieć od 3 do 255 znaków.');
    return;
  }

  if (date && new Date(date) < new Date()) {
    alert('Data musi być pusta lub w przyszłości.');
    return;
  }

  tasks.push({ text, date });
  saveTasks();
  renderTasks(search.value);
  newTask.value = '';
  newDate.value = '';
}

function deleteTask(index) {
  tasks.splice(index, 1);
  saveTasks();
  renderTasks(search.value);
}

function editTask(index, element) {
  const input = document.createElement('input');
  input.type = 'text';
  input.value = tasks[index].text;
  element.replaceWith(input);
  input.focus();

  input.addEventListener('blur', () => {
    const newText = input.value.trim();
    if (newText.length >= 3 && newText.length <= 255) {
      tasks[index].text = newText;
      saveTasks();
      renderTasks(search.value);
    } else {
      alert('Niepoprawna długość zadania (3–255 znaków).');
      renderTasks(search.value);
    }
  });
}

addBtn.addEventListener('click', addTask);
search.addEventListener('input', () => {
  if (search.value.length >= 2 || search.value.length === 0) {
    renderTasks(search.value);
  }
});

// Inicjalizacja
renderTasks();
