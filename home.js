class Todo {
  constructor(task, completed = false) {
    this.id = Date.now() + Math.floor(Math.random() * 1000);
    this.task = task;
    this.completed = completed;
  }
}

class TodoList {
  constructor(userEmail) {
    this.userEmail = userEmail;
    this.key = `todos_${userEmail}`;
    this.todos = JSON.parse(localStorage.getItem(this.key)) || [];
  }

  save() {
    localStorage.setItem(this.key, JSON.stringify(this.todos));
  }

  add(task) {
    const t = new Todo(task);
    this.todos.push(t);
    this.save();
    return t;
  }

  toggle(id) {
    this.todos = this.todos.map(t =>
      t.id === id ? { ...t, completed: !t.completed } : t
    );
    this.save();
  }

  edit(id, newTask) {
    this.todos = this.todos.map(t =>
      t.id === id ? { ...t, task: newTask } : t
    );
    this.save();
  }

  delete(id) {
    this.todos = this.todos.filter(t => t.id !== id);
    this.save();
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const currentUser = getCurrentUser();
  if (!currentUser) {
    window.location.href = 'index.html';
    return;
  }

  const todoList = new TodoList(currentUser.email);
  const ul = document.getElementById('todoList');
  const form = document.getElementById('todoForm');
  const input = document.getElementById('todoInput');
  const logoutBtn = document.getElementById('logoutBtn');

  const render = () => {
    ul.innerHTML = '';
    if (todoList.todos.length === 0) {
      const li = document.createElement('li');
      li.textContent = 'No tasks yet.';
      li.style.opacity = '0.7';
      ul.appendChild(li);
      return;
    }

    todoList.todos.forEach(todo => {
      const li = document.createElement('li');

      const span = document.createElement('span');
      span.textContent = todo.task;
      span.style.textDecoration = todo.completed ? 'line-through' : 'none';

      const btnWrap = document.createElement('div');

      const toggleBtn = document.createElement('button');
      toggleBtn.textContent = '✔';
      toggleBtn.title = 'Toggle';
      toggleBtn.addEventListener('click', () => {
        todoList.toggle(todo.id);
        render();
      });

      const editBtn = document.createElement('button');
      editBtn.textContent = '✏';
      editBtn.title = 'Edit';
      editBtn.addEventListener('click', () => {
        const newTask = prompt('Edit task:', todo.task);
        if (newTask && newTask.trim()) {
          todoList.edit(todo.id, newTask.trim());
          render();
        }
      });

      const delBtn = document.createElement('button');
      delBtn.textContent = '🗑';
      delBtn.title = 'Delete';
      delBtn.addEventListener('click', () => {
        if (confirm('Are you sure you want to delete this task?')) {
          todoList.delete(todo.id);
          render();
        }
      });

      btnWrap.appendChild(toggleBtn);
      btnWrap.appendChild(editBtn);
      btnWrap.appendChild(delBtn);

      li.appendChild(span);
      li.appendChild(btnWrap);
      ul.appendChild(li);
    });
  };

  render();

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const task = input.value.trim();
    if (!task) {
      alert('Please enter a task.');
      return;
    }
    todoList.add(task);
    input.value = '';
    render();
  });

  logoutBtn.addEventListener('click', () => {
    logoutUser();
    window.location.href = 'index.html';
  });
});
