import {
  fetchTodos,
  createTodo,
  updateTodo,
  removeTodo
} from './api.js';

import {
  todoList,
  filterBtns,
  renderTodos,
  renderStats,
  highlightFilter
} from './ui.js';

let todos = [];
let currentFilter = 'all';
let searchKeyword = '';

const toggleAllBtn = document.querySelector('#toggleAllBtn');
const clearDoneBtn = document.querySelector('#clearDoneBtn');
const searchInput = document.querySelector('#searchInput');
const todoInput = document.querySelector('#todoinput');
const addBtn = document.querySelector('#addBtn');

function render() {
  const filteredTodos = todos.filter((item) => {
    const matchFilter =
      currentFilter === 'active' ? !item.done :
      currentFilter === 'done' ? item.done :
      true;

    const matchKeyword = item.text.includes(searchKeyword);
    return matchFilter && matchKeyword;
  });

  renderTodos(filteredTodos);

  const stats = todos.reduce(
    (acc, item) => {
      acc.total++;
      if (item.done) acc.done++;
      else acc.active++;
      return acc;
    },
    { total: 0, done: 0, active: 0 }
  );

  renderStats(stats.total, stats.active, stats.done);
  highlightFilter(currentFilter);
}

async function refresh() {
  try {
    todos = await fetchTodos();
    render();
  } catch (err) {
    console.error(err);
    alert(err.message || '加载失败');
  }
}

async function addTodo() {
  const text = todoInput.value.trim();
  if (!text) {
    alert('请输入内容');
    return;
  }

  try {
    await createTodo(text);
    todoInput.value = '';
    await refresh();
  } catch (err) {
    alert(err.message || '新增失败');
  }
}

async function deleteTodo(id) {
  try {
    await removeTodo(id);
    await refresh();
  } catch (err) {
    alert(err.message || '删除失败');
  }
}

async function toggleTodo(id) {
  const target = todos.find((item) => item.id === Number(id));
  if (!target) return;

  try {
    await updateTodo(target.id, { done: !target.done });
    await refresh();
  } catch (err) {
    alert(err.message || '修改失败');
  }
}

async function startEdit(id) {
  const target = todos.find((item) => item.id === Number(id));
  if (!target) return;

  const newText = prompt('修改待办内容：', target.text);
  if (newText === null) return;

  const text = newText.trim();
  if (!text) {
    alert('内容不能为空');
    return;
  }

  try {
    await updateTodo(target.id, { text });
    await refresh();
  } catch (err) {
    alert(err.message || '编辑失败');
  }
}

async function toggleAll() {
  const allDone = todos.length > 0 && todos.every((item) => item.done);

  try {
    await Promise.all(
      todos.map((item) => updateTodo(item.id, { done: !allDone }))
    );
    await refresh();
  } catch (err) {
    alert(err.message || '批量操作失败');
  }
}

async function clearDone() {
  const doneItems = todos.filter((item) => item.done);

  try {
    await Promise.all(doneItems.map((item) => removeTodo(item.id)));
    await refresh();
  } catch (err) {
    alert(err.message || '清空失败');
  }
}

// 事件绑定
addBtn.addEventListener('click', addTodo);

todoInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') addTodo();
});

todoList.addEventListener('click', (e) => {
  const id = e.target.dataset.id;
  if (!id) return;

  if (e.target.classList.contains('delete-btn')) {
    deleteTodo(id);
  } else if (e.target.classList.contains('todo-text')) {
    toggleTodo(id);
  } else if (e.target.classList.contains('edit-btn')) {
    startEdit(id);
  }
});

filterBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    currentFilter = btn.dataset.filter;
    render();
  });
});

toggleAllBtn.addEventListener('click', toggleAll);
clearDoneBtn.addEventListener('click', clearDone);

searchInput.addEventListener('input', (e) => {
  searchKeyword = e.target.value.trim();
  render();
});

// 初始化：从后端拿数据
refresh();