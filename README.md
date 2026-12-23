Day 3：编辑功能 + ES6 模块化拆分

目标

1. 补齐 CRUD 中的“编辑”功能；
2. 将单文件拆分为 storage.js / ui.js / main.js；
3. 使用本地服务器运行 ES6 模块。

新增功能：编辑待办

· 每条待办动态生成“编辑”按钮；
· 点击后通过 prompt 修改文字；
· 点取消不修改，空内容不允许保存；
· 修改成功后保存并重新渲染。

核心逻辑：

```js
function startEdit(id) {
  const target = todos.find((item) => item.id === Number(id));
  if (!target) return;

  const newText = prompt('修改待办内容：', target.text);
  if (newText === null) return;

  const text = newText.trim();
  if (!text) {
    alert('内容不能为空');
    return;
  }

  target.text = text;
  saveTodos(todos);
  render();
}
```

模块职责拆分

· storage.js：只负责 localStorage 读写与 JSON 转换；
· ui.js：只负责获取 DOM、渲染列表、统计文字、筛选按钮高亮；
· main.js：负责状态、增删改查操作函数、事件绑定与初始化。

index.html 引入方式改为：

```html
<script type="module" src="./js/main.js"></script>
```

遇到的问题与修复

· storage.js 拼写错误导致模块加载失败、页面不渲染；
· 模块化后 saveTodos() 必须传参：saveTodos(todos)；
· reduce 统计未完成数量漏写 acc.active++；
· editBtn 创建后需统一 appendChild 挂载；
· 事件委托中编辑分支建议使用 else if；
· dataset.id 为字符串，比较前需 Number(id)；
· Live Server 需打开整个项目文件夹，不能只打开单个文件；
· 控制台部分报错来自浏览器插件，需过滤查看 main.js / ui.js / storage.js。

---

当前功能清单

☑ 添加待办（按钮 / 回车）
☑ 空内容与纯空格校验
☑ 切换完成 / 未完成
☑ 编辑待办文字
☑ 删除单条待办
☑ 全部完成 / 取消全部
☑ 清空已完成
☑ 全部 / 未完成 / 已完成筛选
☑ 关键字实时搜索
☑ reduce 统计总数 / 未完成 / 已完成
☑ localStorage 持久化
☑ ES6 模块拆分