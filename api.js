const BASE_URL = '/api/todos';

export async function fetchTodos() {
  const res = await fetch(BASE_URL);
  if (!res.ok) throw new Error('获取待办失败');
  return res.json();
}

export async function createTodo(text) {
  const res = await fetch(BASE_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text })
  });

  const data = await res.json();
  if (!res.ok) throw new Error(data.message || '新增失败');
  return data;
}

export async function updateTodo(id, payload) {
  const res = await fetch(`${BASE_URL}/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });

  const data = await res.json();
  if (!res.ok) throw new Error(data.message || '修改失败');
  return data;
}

export async function removeTodo(id) {
  const res = await fetch(`${BASE_URL}/${id}`, {
    method: 'DELETE'
  });

  const data = await res.json();
  if (!res.ok) throw new Error(data.message || '删除失败');
  return data;
}