// 获取 DOM 元素
const todoInput = document.getElementById('todoInput');
const addBtn = document.getElementById('addBtn');
const todoList = document.getElementById('todoList');

// 加载本地存储的待办事项
function loadTodos() {
  const todos = JSON.parse(localStorage.getItem('todos') || '[]');
  todos.forEach(todo => addTodoToDOM(todo.text, todo.completed));
}

// 保存待办事项到本地存储
function saveTodos() {
  const todos = [];
  document.querySelectorAll('#todoList li').forEach(li => {
    todos.push({
      text: li.querySelector('span').textContent,
      completed: li.classList.contains('completed')
    });
  });
  localStorage.setItem('todos', JSON.stringify(todos));
}

// 添加待办事项到页面
function addTodoToDOM(text, completed = false) {
  const li = document.createElement('li');
  if (completed) li.classList.add('completed');

  // 复选框（标记完成）
  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  checkbox.checked = completed;
  checkbox.addEventListener('change', () => {
    li.classList.toggle('completed');
    saveTodos(); // 同步更新本地存储
  });

  // 待办文字
  const textSpan = document.createElement('span');
  textSpan.textContent = text;

  // 删除按钮
  const deleteBtn = document.createElement('button');
  deleteBtn.className = 'delete-btn';
  deleteBtn.textContent = '删除';
  deleteBtn.addEventListener('click', () => {
    li.remove();
    saveTodos(); // 同步更新本地存储
  });

  // 组装元素
  li.append(checkbox, textSpan, deleteBtn);
  todoList.appendChild(li);
}

// 添加新待办事项
function addNewTodo() {
  const text = todoInput.value.trim();
  if (text) {
    addTodoToDOM(text);
    todoInput.value = ''; // 清空输入框
    saveTodos(); // 保存到本地存储
  }
}

// 绑定事件
addBtn.addEventListener('click', addNewTodo);
todoInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') addNewTodo(); // 按回车添加
});

// 初始化：加载已保存的待办事项
loadTodos();