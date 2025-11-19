const todoForm = document.getElementById('form');
const todoInput = document.getElementById('todoInput');
const todoList = document.getElementById('todoList');

let allTodos = getTodos();
updateTodoList();

todoForm.addEventListener('submit', function(e){
  e.preventDefault();
  addTodo();
})

function addTodo() {
  const todoText = todoInput.value.trim();
  if (todoText.length > 0) {
    const todoObject = {
      text: todoText,
      completed: false
    }
    allTodos.push(todoObject);
    updateTodoList();
    saveTodos();
    todoInput.value = "";
  }
}

function updateTodoList() {
  todoList.innerHTML = "";
  allTodos.forEach((todo, todoIndex)=> {
    todoItem = createTodoItem(todo, todoIndex);
    todoList.append(todoItem);
  })
}

function createTodoItem(todo, todoIndex) {
  const todoId = "todo-"+ todoIndex;
  const todoLI = document.createElement("li");
  const todoText = todo.text;
  todoLI.className = "todo"
  todoLI.innerHTML = `
        <input type="checkbox" id="${todoId}">
        <label for="${todoId}" class="custom-checkbox">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path fill="transparent" d="m9.55 18l-5.7-5.7l1.425-1.425L9.55 15.15l9.175-9.175L20.15 7.4z"/></svg>
        </label>
        <span for="${todoId}" class="todo-name"> ${todoText} </span>
        <svg id="deleteBtn" class="delete" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path fill="currentColor" d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V9c0-1.1-.9-2-2-2H8c-1.1 0-2 .9-2 2zM18 4h-2.5l-.71-.71c-.18-.18-.44-.29-.7-.29H9.91c-.26 0-.52.11-.7.29L8.5 4H6c-.55 0-1 .45-1 1s.45 1 1 1h12c.55 0 1-.45 1-1s-.45-1-1-1"/></svg>
  `
  const deleteBtn = todoLI.querySelector('.delete ');
  deleteBtn.addEventListener('click', ()=> {
    deleteTodoItem(todoIndex);
  })
  const checkbox = todoLI.querySelector("input");
  checkbox.addEventListener("change", ()=> {
    allTodos[todoIndex].completed = checkbox.checked;
    saveTodos();
  })
  checkbox.checked = todo.completed;
  return todoLI;
}

function saveTodos() {
  const todosJson = JSON.stringify(allTodos)
  localStorage.setItem("todos", todosJson);
}

function getTodos() {
  const todos = localStorage.getItem("todos") || "[]";
  return JSON.parse(todos);
}

function deleteTodoItem(todoIndex) {
  allTodos = allTodos.filter((_, i)=> i !== todoIndex);
  saveTodos();
  updateTodoList();
}