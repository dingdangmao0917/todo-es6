export const todoList = document.querySelector('#todoList');
export const statsEl = document.querySelector('#stats');
export const emptyTip = document.querySelector('#emptyTip');
export const filterBtns = document.querySelectorAll('.filter-btn');

export function renderTodos(filteredTodos) {
  todoList.innerHTML = '';

  filteredTodos.forEach((item) => {
    const li = document.createElement('li');
    li.className = `todo-item ${item.done ? 'done' : ''}`;

    const span = document.createElement('span');
    span.className = 'todo-text';
    span.textContent = item.text;
    span.dataset.id = item.id;

    const editBtn = document.createElement('button');
    editBtn.className = 'edit-btn';
    editBtn.textContent = '编辑';
    editBtn.dataset.id = item.id;

    const delBtn = document.createElement('button');
    delBtn.className = 'delete-btn';
    delBtn.textContent = '删除';
    delBtn.dataset.id = item.id;

    li.appendChild(span);
    li.appendChild(editBtn);
    li.appendChild(delBtn);
    todoList.appendChild(li);
  });

  emptyTip.classList.toggle('hidden', filteredTodos.length > 0);
}

export function renderStats(total, active, done) {
  statsEl.textContent = `全部 ${total} 条 | 未完成 ${active} 条 | 已完成 ${done} 条`;
}

export function highlightFilter(currentFilter) {
  filterBtns.forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.filter === currentFilter);
  });
}