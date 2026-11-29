// タグを変数に入れる
const taskInput = document.getElementById("task-input");
const addButton = document.getElementById("add-button");
const taskList = document.getElementById("task-list");

// 追加ボタンがクリックされたときの処理
addButton.addEventListener("click", function () {
  const text = taskInput.value;

  // 空のときは追加しない
  if (text === "") {
    alert("やることを入力してください");
    return;
  }

  // タスクを入れるdivタグを作成
  const task = document.createElement("div");
  task.className = "task";

  // 文章を入れるpタグを作成
  const taskText = document.createElement("span");
  taskText.innerText = text;

  // 削除ボタンを作成
  const deleteButton = document.createElement("button");
  deleteButton.innerText = "削除";
  deleteButton.className = "delete-button";
  deleteButton.addEventListener("click", function () {
    task.remove();
  });

  // タグを組み立てて表示エリアに追加
  task.appendChild(taskText);
  task.appendChild(deleteButton);
  taskList.appendChild(task);

  // 入力欄を空にする
  taskInput.value = "";
});
