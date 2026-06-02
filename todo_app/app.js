'use strict';

// ─── 1. State ─────────────────────────────────────────────────────────────────
// Toàn bộ dữ liệu nằm ở đây. Mỗi todo là object { id, text, completed }
let todos = [];
let currentFilter = 'all';

// ─── 2. DOM refs ──────────────────────────────────────────────────────────────
const todoInput  = document.getElementById('todoInput');
const addBtn     = document.getElementById('addBtn');
const todoList   = document.getElementById('todoList');
const countLabel = document.getElementById('countLabel');
const clearBtn   = document.getElementById('clearBtn');
const filterBtns = document.querySelectorAll('.filter-btn');

// ─── 3. LocalStorage ──────────────────────────────────────────────────────────
function saveTodos() {
  localStorage.setItem('todos_v1', JSON.stringify(todos));
}

function loadTodos() {
  const raw = localStorage.getItem('todos_v1');
  if (raw) todos = JSON.parse(raw);
}

// ─── 4. CRUD functions ────────────────────────────────────────────────────────
function addTodo(text) {
  text = text.trim();
  if (!text) return;                          // Không thêm nếu rỗng
  todos.push({ id: Date.now(), text, completed: false });
  saveTodos();
  render();
}

function deleteTodo(id) {
  todos = todos.filter(t => t.id !== id);     // Lọc bỏ item có id đó
  saveTodos();
  render();
}

function toggleTodo(id) {
  const todo = todos.find(t => t.id === id);
  if (todo) {
    todo.completed = !todo.completed;         // Đổi ngược trạng thái
    saveTodos();
    render();
  }
}

function editTodo(id, newText) {
  newText = newText.trim();
  const todo = todos.find(t => t.id === id);
  if (!todo) return;
  if (newText) todo.text = newText;           // Chỉ lưu nếu không rỗng
  saveTodos();
  render();
}

function clearCompleted() {
  todos = todos.filter(t => !t.completed);
  saveTodos();
  render();
}

// ─── 5. Render ────────────────────────────────────────────────────────────────
// Lọc todos theo filter đang chọn
function getFiltered() {
  if (currentFilter === 'active')    return todos.filter(t => !t.completed);
  if (currentFilter === 'completed') return todos.filter(t => t.completed);
  return todos;
}

// Tạo 1 <li> bằng createElement (KHÔNG dùng innerHTML)
function createTodoEl(todo) {
  const li = document.createElement('li');
  li.className = 'todo-item' + (todo.completed ? ' completed' : '');
  li.dataset.id = todo.id;                    // Gắn id vào data attribute

  // Circle check
  const check = document.createElement('div');
  check.className = 'todo-check';
  check.dataset.action = 'toggle';            // Event delegation đọc cái này

  // Text
  const span = document.createElement('span');
  span.className = 'todo-text';
  span.textContent = todo.text;
  span.dataset.action = 'toggle';

  // Nút xóa
  const del = document.createElement('button');
  del.className = 'todo-delete';
  del.textContent = '×';
  del.dataset.action = 'delete';
  del.setAttribute('aria-label', 'Delete');

  li.appendChild(check);
  li.appendChild(span);
  li.appendChild(del);
  return li;
}

function updateCount() {
  const left = todos.filter(t => !t.completed).length;
  countLabel.textContent = `${left} item${left !== 1 ? 's' : ''} left`;
}

function render() {
  const filtered = getFiltered();
  todoList.textContent = '';                  // Xóa list hiện tại

  if (filtered.length === 0) {
    const hint = document.createElement('li');
    hint.className = 'empty-hint';
    hint.textContent = currentFilter === 'completed'
      ? 'no completed tasks yet'
      : currentFilter === 'active'
      ? 'nothing active — good job!'
      : 'no tasks yet — add something above';
    todoList.appendChild(hint);
  } else {
    filtered.forEach(todo => todoList.appendChild(createTodoEl(todo)));
  }

  updateCount();
}

// ─── 6. Event listeners ───────────────────────────────────────────────────────

// Thêm todo
addBtn.addEventListener('click', () => {
  addTodo(todoInput.value);
  todoInput.value = '';
  todoInput.focus();
});

todoInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    addTodo(todoInput.value);
    todoInput.value = '';
  }
});

// ★ EVENT DELEGATION — bind 1 lần lên #todoList, không bind từng <li>
todoList.addEventListener('click', (e) => {
  const action = e.target.dataset.action;
  if (!action) return;

  const li = e.target.closest('li.todo-item');
  if (!li) return;
  const id = Number(li.dataset.id);           // Lấy id từ data attribute của <li>

  if (action === 'toggle') toggleTodo(id);
  if (action === 'delete') deleteTodo(id);
});

// Double-click để edit (cũng dùng delegation)
todoList.addEventListener('dblclick', (e) => {
  if (e.target.className !== 'todo-text') return;

  const li = e.target.closest('li.todo-item');
  if (!li) return;
  const id = Number(li.dataset.id);
  const originalText = e.target.textContent;

  // Thay <span> thành <input>
  const input = document.createElement('input');
  input.className = 'todo-edit-input';
  input.value = originalText;
  e.target.replaceWith(input);
  input.focus();
  input.select();

  function commitEdit() {
    editTodo(id, input.value || originalText);
  }

  input.addEventListener('keydown', (ev) => {
    if (ev.key === 'Enter')  commitEdit();
    if (ev.key === 'Escape') editTodo(id, originalText); // Hủy edit
  });

  input.addEventListener('blur', commitEdit); // Click ra ngoài cũng lưu
});

// Filter
filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentFilter = btn.dataset.filter;
    render();
  });
});

// Clear completed
clearBtn.addEventListener('click', clearCompleted);

// ─── 7. Khởi chạy ─────────────────────────────────────────────────────────────
loadTodos();   // Đọc từ localStorage trước
render();      // Render lần đầu