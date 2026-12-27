const express = require('express');
const path = require('path');

const app = express();
app.use(express.json());

// 先假装数据库，用内存数组
let todos = [
  { id: 1, text: '回顾let/const', done: false },
  { id: 2, text: '练习数组高阶方法', done: true }
];

// 获取全部
app.get('/api/todos', (req, res) => {
  res.json(todos);
});

// 新增
app.post('/api/todos', (req, res) => {
  const text = String(req.body.text || '').trim();
  if (!text) {
    return res.status(400).json({ message: '内容不能为空' });
  }

  const todo = {
    id: Date.now(),
    text,
    done: false
  };

  todos.push(todo);
  res.status(201).json(todo);
});

// 修改文字 / 完成状态
app.patch('/api/todos/:id', (req, res) => {
  const id = Number(req.params.id);
  const target = todos.find((item) => item.id === id);
  if (!target) {
    return res.status(404).json({ message: '未找到该待办' });
  }

  if (typeof req.body.done === 'boolean') {
    target.done = req.body.done;
  }

  if (typeof req.body.text === 'string') {
    const text = req.body.text.trim();
    if (!text) {
      return res.status(400).json({ message: '内容不能为空' });
    }
    target.text = text;
  }

  res.json(target);
});

// 删除
app.delete('/api/todos/:id', (req, res) => {
  const id = Number(req.params.id);
  const index = todos.findIndex((item) => item.id === id);
  if (index === -1) {
    return res.status(404).json({ message: '未找到该待办' });
  }

  todos.splice(index, 1);
  res.json({ message: '删除成功' });
});

// 托管当前目录里的前端文件，同源避免 CORS
app.use(express.static(path.join(__dirname)));

app.listen(3000, () => {
  console.log('服务已启动：http://localhost:3000');
});