/*
* @Author: Marte
* @Date:   2026-12-18 17:16:17
* @Last Modified by:   Marte
* @Last Modified time: 2026-12-18 17:34:29
*/

'use strict';
//============1.数据层===========
const STORAGE_KEY = 'my_todos';
function loadTodos(){
    try{
        const saved = localStorage.getItem(STORAGE_KEY);
        return saved ? JSON.parse(saved):[
        {id:1,text:'回顾let/const',done:false},
        {id:2,text:'练习数组高阶方法',done:true}
        ];
    }catch(err) {
        console.error('读取本地数据失败：',err);
        return[];
    }
}
   let todos = loadTodos();
   let currentFilter = "all";

    function saveTodos(){
    localStorage.setItem(STORAGE_KEY,JSON.stringify(todos));
   }
   //============2.DOM元素===========
   const todoInput = document.querySelector('#todoinput');
   const addBtn = document.querySelector('#addBtn');
   const todoList = document.querySelector('#todoList');
   const statsEl = document.querySelector('#stats');
   const emptyTip = document.querySelector('#emptyTip');
   const filterBtns = document.querySelectorAll('.filter-btn');

  //============3.渲染函数===========

   function render(){

    //根据筛选条件过滤
    const filteredTodos = todos.filter((item) => {
        if(currentFilter === 'active') return  !item.done;
        if(currentFilter === 'done') return item.done;
        return true;
    });

    //清空列表
    todoList.innerHTML = '';


    //动态创建节点
    filteredTodos.forEach((item) =>{
        const li = document.createElement('li');
        li.className = `todo-item  ${item.done ? 'done' : ''}`;

        const span = document.createElement('span');
        span.className = 'todo-text';
        span.textContent =  item.text;
        span.dataset.id = item.id;

        const delBtn = document.createElement('button');
        delBtn.className = 'delete-btn';
        delBtn.textContent =  '删除';
        delBtn.dataset.id = item.id;

        li.appendChild(span);
        li.appendChild(delBtn);
        todoList.appendChild(li);

    });

    //空状态
    emptyTip.classList.toggle('hidden',filteredTodos.length > 0);

    //统计用reduce练手
    const total = todos.length;
    const doneCount = todos.reduce((sum,item) => sum + (item.done ? 1 : 0),0);
    const activeCount = total - doneCount;
    statsEl.textContent = `全部 ${total} 条 | 未完成${activeCount}条 | 已完成 ${doneCount}条`;

    //高亮当前筛选按钮
    filterBtns.forEach((btn) => {
        btn.classList.toggle('active',btn.dataset.filter === currentFilter);
    });
   }


   //===============4.操作函数===========
   function addTodo() {
    const text = todoInput.value.trim();
     if(!text) {
        alert('请输入内容');
        return;
     }
     todos.push({
        id:Date.now(),
        text,
        done:false
     });
     todoInput.value = '';
     saveTodos();
     render();

   }
   function deleteTodo(id){
    const index = todos.findIndex((item) => item.id === Number(id));
    if (index !== -1){
        todos.splice(index,1);
        saveTodos();
        render();

    }
}
    function toggleTodo(id){
        const target = todos.find((item) => item.id === Number(id));
        if(target) {
            target.done = !target.done;
            saveTodos();
            render();
        }
    }
    //================5.事件绑定================

    addBtn.addEventListener('click', addTodo);



    //输入框：只负责按回车添加
    todoList.addEventListener('keydown',(e) =>{
        if(e.key === 'Enter') {
            addTodo();
        }
    });

    //2.列表：负责点击删除/切换完成状态（事件委托）

    todoList.addEventListener('click',(e) => {
        const id = e.target.dataset.id;
        if(!id) return;

        if(e.target.classList.contains('delete-btn')){
            deleteTodo(id);

        }else if(e.target.classList.contains('todo-text')){
            toggleTodo(id);
        }
    });
    filterBtns.forEach((btn) => {
        btn.addEventListener('click',() => {
            currentFilter = btn.dataset.filter;
        render();
    });
    });
        
   