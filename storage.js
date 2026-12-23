const STORAGE_KEY = 'my_todos';
export function loadTodos(){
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
   let searchKeyword = "";

   export function saveTodos(todos){
    localStorage.setItem(STORAGE_KEY,JSON.stringify(todos));
   }