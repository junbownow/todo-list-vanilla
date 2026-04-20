// ===========================
// ポイント：createTodoItem 関数を切り出した理由
// ===========================
// ToDoのli要素を作る処理を関数にまとめました。
// 追加時と読み込み時の両方で同じ処理が必要
// 
// todoList.appendChild(createTodoItem(todo));  // 追加時
// todos.forEach((todo) => {                    // 読み込み時
//   todoList.appendChild(createTodoItem(todo));
// });
// 
// 同じ処理を2回書かなくて済むので、関数にまとめるのが良い
// ===========================


// 要素の取得
const inputText = document.getElementById('inputText');
const addButton = document.getElementById('addButton');
const todoList = document.getElementById('todoList');

// localStorageからデータを取得（なければ空配列）
let todos = JSON.parse(localStorage.getItem('todos')) || [];

// ① localStorageを更新する関数
const saveTodos = () => {
  localStorage.setItem('todos', JSON.stringify(todos));
};

// ② li要素を作成する関数
const createTodoItem = (todo) => {
  const li = document.createElement('li');
  li.className = 'todo-item';

  // チェックボックスを作成
  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  checkbox.checked = todo.completed;

  // チェックボックスをクリックしたときの処理
  checkbox.addEventListener('change', () => {
    todo.completed = !todo.completed;
    span.classList.toggle('completed');
    saveTodos();
  });

  // テキストを作成
  const span = document.createElement('span');
  span.textContent = todo.text;
  if (todo.completed) span.classList.add('completed');

  // 削除ボタンを作成
  const deleteButton = document.createElement('button');
  deleteButton.textContent = '削除';

  // 削除ボタンをクリックしたときの処理
  deleteButton.addEventListener('click', () => {
    todos = todos.filter((t) => t.id !== todo.id);
    todoList.removeChild(li);
    saveTodos();
  });

  // li に各要素を追加
  li.appendChild(checkbox);
  li.appendChild(span);
  li.appendChild(deleteButton);

  return li;
};

// ③ 追加ボタンをクリックしたときの処理
const handleAdd = () => {
  if (inputText.value.trim() === '') {
    inputText.value = '';
    return;
  }

  // 新しいToDoオブジェクトを作成
  const todo = {
    id: Date.now(),
    text: inputText.value.trim(),
    completed: false,
  };

  // 配列に追加
  todos.push(todo);

  // li要素を作成してリストに追加
  todoList.appendChild(createTodoItem(todo));

  // localStorageを更新
  saveTodos();

  // 入力欄をリセット
  inputText.value = '';
};

addButton.addEventListener('click', handleAdd);

// ④ ページ読み込み時にlocalStorageのデータを表示
todos.forEach((todo) => {
  todoList.appendChild(createTodoItem(todo));
});