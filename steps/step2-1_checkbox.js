// ===========================
//// ポイント：classList.toggle()
// ===========================
// 
// クラスがなければ追加、あれば削除を自動でやってくれる
// span.classList.toggle('completed');
// ===========================

// 要素の取得
const inputText = document.getElementById('inputText');
const addButton = document.getElementById('addButton');
const todoList = document.getElementById('todoList');

// 追加ボタンをクリックしたときの処理
const handleAdd = () => {
  if (inputText.value.trim() === '') {
    inputText.value = '';
    return;
  }

  // li要素を作成
  const li = document.createElement('li');
  li.className = 'todo-item';

  // チェックボックスを作成
  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';

  // チェックボックスをクリックしたときの処理
  checkbox.addEventListener('change', () => {
    span.classList.toggle('completed');
  });

  // テキストを作成
  const span = document.createElement('span');
  span.textContent = inputText.value.trim();

  // 削除ボタンを作成
  const deleteButton = document.createElement('button');
  deleteButton.textContent = '削除';

  // 削除ボタンをクリックしたときの処理
  deleteButton.addEventListener('click', () => {
    todoList.removeChild(li);
  });

  // li に各要素を追加
  li.appendChild(checkbox);
  li.appendChild(span);
  li.appendChild(deleteButton);

  // リストに追加
  todoList.appendChild(li);

  // 入力欄をリセット
  inputText.value = '';
};

addButton.addEventListener('click', handleAdd);


//// 動作確認

// チェックボックスを押すと打ち消し線がつく
// もう一度押すと打ち消し線が消える