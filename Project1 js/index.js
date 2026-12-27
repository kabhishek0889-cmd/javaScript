let todos = [
    {
        id: Date.now() + 1,
        text: "Go to GYM",
        isCompleted: false
    },
    {
        id: Date.now() + 2,
        text: "Revision Web Dev",
        isCompleted: true
    },
    {
        id: Date.now() + 3,
        text: "Take Class",
        isCompleted: false
    }
]



const todoform = document.querySelector("#todo-form");
const todoInput = document.querySelector("#todo-input");
const todoList = document.querySelector("#todo-list");
const formBtn = document.querySelector("#form-btn");
const taskCount = document.querySelector("#task-count");
const completeCount = document.querySelector("#complete-count");

let editTodoId = null
todoform.addEventListener("submit", (e) => {
    e.preventDefault();

    const todoValue = todoInput.value.trim();
    //ager todo ke value input hi means then we do true
    if (!todoValue) {
        return
    }

    console.log({ editTodoId, todoValue })

    if (editTodoId) {
        todos = todos.map((todo) => {
            if (todo.id === Number(editTodoId)) {
                return {
                    ...todo,
                    text: todoValue
                }
            }
            return todo
        })
        // editing part
    } else {
        //adding part
        let newTodo = {
            id: Date.now(),
            text: todoValue,
            isCompleted: false
        }
        // addTodo(newTodo)
        todos.push(newTodo)


    }
    todoInput.value = ""
    renderTodo();





})

function renderTodo() {
    todoList.innerHTML = ""
    todos.forEach(function (todo) {
        addTodo(todo)
    })+
}
renderTodo();

function addTodo(todo) {
    const li = document.createElement("li");
    li.dataset.id = todo.id
    // li.textContent = todo.text;
    li.className = `flex gap-2 border border-slate-300 p-4 rounded-xl`
    li.innerHTML =
        `
   
                
                    <input data-action = "toogle" ${todo.isCompleted ? "checked" : ""} type="checkbox">
                    <p class="flex-1 ${todo.isCompleted ? "line-through" : ""} ">${todo.text}  </p>
                    <div class="flex gap-2">
                        <button data-action="Edit"  data-id =${todo.id}>Edit</button>
                        <button data-action="Delete"  data-id =${todo.id}>Delete</button>
                    </div>
                </li>
            
     `
    todoList.append(li);

    taskCount.textContent = `TASKS (${todos.length})`
    completeCount.textContent = `COMPLETED ${todos.filter((todo) => todo.isCompleted).length}`

}

//event delegation
todoList.addEventListener('click', (e) => {
    let li = e.target.closest('li');
    let btn = e.target.closest('button')
    let action = btn?.dataset.action;
    let id = btn?.dataset?.id;
    // let checkbox = e.target.closest('input[type ="checkbox"]') // css selector

    if (action === "Edit") {
        startEdit(id);

    }
    if (action === "Delete") {
        deleteTodo(e, id);
        // renderTodo()
    }
    if (action === "toogle") {
        todos = todos.map((todo) => {
            if (todo.id === Number(id)) {
                return {
                    ...todo,
                    isCompleted: !todo.isCompleted
                }
            }
            return todo;
        })
        renderTodo()

    }

})

function deleteTodo(e, id) {
    e.target.closest('li').remove()

    todos = todos.filter((todo) => {
        if (todo.id !== Number(id)) {
            return todo
        }
    })
    renderTodo()


}
function startEdit(id) {
    editTodoId = id;
    let currentTodo = todos.find((todo) => {
        if (todo.id === Number(id)) {
            return todo
        }

    })
    todoInput.value = currentTodo.text
    formBtn.textContent = "Update"

}