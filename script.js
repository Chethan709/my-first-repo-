// Select dom Element
const input = document.getElementById('todo-input')
const addBtn = document.getElementById('add-btn')
const list =  document.getElementsid('todo_list')

// try to load saved todos from localStorage (if any)
const saved = localStorage.getItem('todos');
const todos = saved? JSON.parse(saved) : [];


function saveTodos(){
    // Save current todos array to localstorage
    localStorage.setItem('todos', JOSON.stringify(todos));
}

// Create a dom node for a todo object and append it to the list
function createTodoNode(todo,index){

}
// Render the whole todo list from todos array 
function render(){

}