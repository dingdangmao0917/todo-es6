import { loadTodos,saveTodos } from './storage.js';
import {
    todoList,
    filterBtns,
    renderTodos,
    renderStats,
    highlightFilter
} from './ui.js';

let todos = loadTodos();
let currentFilter = "all";
let searchKeyword = "";

const toggleAllBtn = document.querySelector('#toggleAllBtn');
const clearDoneBtn = document.querySelector('#clearDoneBtn');
const searchInput = document.querySelector('#searchInput');
const todoInput = document.querySelector('#todoinput');
const addBtn = document.querySelector('#addBtn');

function render(){

    //根据筛选条件过滤
    // const filteredTodos = todos.filter((item) => {
    //     if(currentFilter === 'active') return  !item.done;
    //     if(currentFilter === 'done') return item.done;
    //     return true;
    // });
      const filteredTodos = todos.filter((item) => {
      const matchFilter = currentFilter === 'active' ? !item.done :
      currentFilter === 'done' ? item.done :
      true;

      const matchkeyword = item.text.includes(searchKeyword);
      return matchFilter && matchkeyword;
    });
     renderTodos(filteredTodos);
    const stats = todos.reduce(
      (acc,item) => {
        acc.total++;
        if (item.done) acc.done++;
        else acc.active++;
        return acc;
      },
      { total:0, done:0,active:0}
      );
      renderStats(stats.total,stats.active,stats.done);
      highlightFilter(currentFilter);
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
     saveTodos(todos);
     render();

   }
   function deleteTodo(id){
    const index = todos.findIndex((item) => item.id === Number(id));
    if (index !== -1){
        todos.splice(index,1);
        saveTodos(todos);
        render();

    }
}
    function toggleTodo(id){
        const target = todos.find((item) => item.id === Number(id));
        if(target) {
            target.done = !target.done;
            saveTodos(todos);
            render();
        }
    }
    function toggleAll() {
      const allDone = todos.length > 0 && todos.every((item) => item.done);
      todos = todos.map((item) => ({
        ...item,
        done: !allDone
      }));
      saveTodos(todos);
      render();
    }
    function clearDone() {
      todos = todos.filter((item) => !item.done);
      saveTodos(todos);
      render();
    }

    function startEdit(id) {
        const target = todos.find((item) => item.id === Number(id));
        if (!target) return;

        const newText = prompt('修改待办内容:',target.text);
        if (newText === null) return;

        const trimmed= newText.trim();
        if (!trimmed ) {
            alert('内容不能为空');
            return;
        }

        target.text = trimmed;
        saveTodos(todos);
        render();
    }
    //================5.事件绑定================

    addBtn.addEventListener('click', addTodo);
    //输入框：只负责按回车添加
    todoInput.addEventListener('keydown',(e) =>{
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
        else if (e.target.classList.contains('edit-btn')) {
            startEdit(id);
        }
    });

    filterBtns.forEach((btn) => {
        btn.addEventListener('click',() => {
            currentFilter = btn.dataset.filter;
        render();
    });
    });

    toggleAllBtn.addEventListener('click',toggleAll);
    clearDoneBtn.addEventListener('click',clearDone);

    searchInput.addEventListener('input',(e) =>{
              searchKeyword = e.target.value.trim();
              render();
          });
   //初始化
   render();       