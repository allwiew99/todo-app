(() => {
  const STORAGE_KEY = 'todo-app.tasks.v1';
  const form = document.querySelector('#todo-form');
  const input = document.querySelector('#todo-input');
  const list = document.querySelector('#todo-list');
  const emptyState = document.querySelector('#empty-state');
  const remainingCount = document.querySelector('#remaining-count');
  const completedCount = document.querySelector('#completed-count');
  const clearCompleted = document.querySelector('#clear-completed');
  const announcer = document.querySelector('#announcer');
  const todayLabel = document.querySelector('#today-label');

  let tasks = loadTasks();

  todayLabel.textContent = new Intl.DateTimeFormat('ro-RO', {
    weekday: 'long', day: 'numeric', month: 'long'
  }).format(new Date());

  function loadTasks() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
      if (!Array.isArray(saved)) return [];
      return saved.filter(task => task && typeof task.id === 'string' && typeof task.text === 'string')
        .map(task => ({ id: task.id, text: task.text.slice(0, 240), completed: task.completed === true }));
    } catch {
      return [];
    }
  }

  function saveTasks() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch {
      announcer.textContent = 'Salvarea locală nu este disponibilă în acest browser.';
    }
  }

  function render() {
    list.replaceChildren();
    for (const task of tasks) {
      const item = document.createElement('li');
      item.className = `todo-item${task.completed ? ' is-complete' : ''}`;

      const checkbox = document.createElement('input');
      checkbox.className = 'todo-check';
      checkbox.type = 'checkbox';
      checkbox.checked = task.completed;
      checkbox.dataset.taskId = task.id;
      checkbox.setAttribute('aria-label', `${task.completed ? 'Marchează ca nefinalizată' : 'Marchează ca finalizată'}: ${task.text}`);
      checkbox.addEventListener('change', () => {
        const focusedTaskId = task.id;
        task.completed = checkbox.checked;
        saveTasks();
        render();
        for (const nextCheckbox of list.querySelectorAll('.todo-check')) {
          if (nextCheckbox.dataset.taskId === focusedTaskId) {
            nextCheckbox.focus();
            break;
          }
        }
        announcer.textContent = checkbox.checked ? 'Sarcină finalizată.' : 'Sarcină redeschisă.';
      });

      const text = document.createElement('span');
      text.className = 'todo-text';
      text.textContent = task.text;

      const remove = document.createElement('button');
      remove.className = 'delete-button';
      remove.type = 'button';
      remove.textContent = '×';
      remove.setAttribute('aria-label', `Șterge sarcina: ${task.text}`);
      remove.addEventListener('click', () => {
        tasks = tasks.filter(candidate => candidate.id !== task.id);
        saveTasks();
        render();
        announcer.textContent = 'Sarcină ștearsă.';
      });

      item.append(checkbox, text, remove);
      list.append(item);
    }

    const completed = tasks.filter(task => task.completed).length;
    remainingCount.textContent = String(tasks.length - completed);
    completedCount.textContent = String(completed);
    emptyState.hidden = tasks.length > 0;
    clearCompleted.hidden = completed === 0;
  }

  form.addEventListener('submit', event => {
    event.preventDefault();
    const text = input.value.trim();
    if (!text) {
      input.focus();
      announcer.textContent = 'Scrie o sarcină înainte să o adaugi.';
      return;
    }
    tasks.unshift({ id: globalThis.crypto?.randomUUID?.() || `${Date.now()}-${Math.random()}`, text, completed: false });
    saveTasks();
    render();
    input.value = '';
    input.focus();
    announcer.textContent = 'Sarcină adăugată.';
  });

  clearCompleted.addEventListener('click', () => {
    const count = tasks.filter(task => task.completed).length;
    tasks = tasks.filter(task => !task.completed);
    saveTasks();
    render();
    announcer.textContent = `${count} ${count === 1 ? 'sarcină finalizată ștearsă.' : 'sarcini finalizate șterse.'}`;
  });

  render();
})();
