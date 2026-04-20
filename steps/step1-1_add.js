// ===========================
//// ポイント
// ===========================
// ・getElementById で要素を取得する
// ・createElement でHTML要素を作成する
// ・appendChild でリストに追加する
// ・addEventListener でクリックイベントを登録する
// ===========================

// 要素の取得
const inputText = document.getElementById('inputText');
const addButton = document.getElementById('addButton');
const todoList = document.getElementById('todoList');

// 追加ボタンをクリックしたときの処理
const handleAdd = () => {
  if (inputText.value === '') return;

  // li要素を作成
  const li = document.createElement('li');
  li.className = 'todo-item';
  li.textContent = inputText.value;

  // リストに追加
  todoList.appendChild(li);

  // 入力欄をリセット
  inputText.value = '';
};

addButton.addEventListener('click', handleAdd);


//// 動作確認

// 入力欄に文字を入れて「追加」を押す
// リストに表示される
// 空のまま「追加」を押しても何も起きない