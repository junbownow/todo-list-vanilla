// ===========================
//// ポイント
// ===========================
// 前のステップではli.textContentに直接テキストをいれていた。削除ボタンを追加するためにテキストとボタンを別々の要素として管理する必要がある。
// ===========================

// 要素の取得
const inputText = document.getElementById('inputText');
const addButton = document.getElementById('addButton');
const todoList = document.getElementById('todoList');

// 追加ボタンをクリックしたときの処理
const handleAdd = () => {
  // 入力欄に空白がある場合削除してリストに追加はしない
  if (inputText.value.trim() === '') {
    inputText.value = ''
    return;
  }

  // li要素を作成
  const li = document.createElement('li');
  li.className = 'todo-item';

  // テキストを作成
  const span = document.createElement('span');
  span.textContent = inputText.value.trim(); //前後に空白がある場合、空白を削除して追加

  // 削除ボタンを作成
  const deleteButton = document.createElement('button');
  deleteButton.textContent = '削除';

  // 削除ボタンをクリックしたときの処理
  deleteButton.addEventListener('click', () => {
    todoList.removeChild(li);
  });

  // li に span と削除ボタンを追加
  li.appendChild(span);
  li.appendChild(deleteButton);

  // リストに追加
  todoList.appendChild(li);

  // 入力欄をリセット
  inputText.value = '';
};

addButton.addEventListener('click', handleAdd);


//// 動作確認

// 空白だけ入力して「追加」を押しても何も起きない
// 前後に空白がある文字を入力すると空白が取り除かれて追加される
// ToDoを追加すると削除ボタンが一緒に表示される
// 削除ボタンで該当のToDoだけ消える
// 他のToDoは残っている